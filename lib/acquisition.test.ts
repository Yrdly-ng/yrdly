import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { campaignTouch, mergeTouch, parseRecord, rememberMarketingTouch, marketingSignupAttribution, appendMarketingOAuthAttribution, marketingOAuthAttribution } from './acquisition'
import { readFileSync } from 'node:fs'
import { reportMarketingNewAccount } from './signup-events'

describe('privacy-bounded YRDLY acquisition tags', () => {
  it('recognizes explicit Instagram and TikTok campaign tags', () => {
    expect(campaignTouch(
      new URL('https://yrdly.ng/?utm_source=instagram&utm_medium=social&utm_campaign=bio_launch'),
      '',
    )).toMatchObject({
      source: 'instagram', medium: 'social', campaign: 'bio_launch',
    })
    expect(campaignTouch(
      new URL('https://yrdly.ng/?utm_source=tiktok&utm_medium=social&utm_campaign=creator_01'),
      '',
    )).toMatchObject({
      source: 'tiktok', campaign: 'creator_01',
    })
  })
  it('counts Google campaign with gclid but omitted medium as paid CPC', () => {
    const actual = campaignTouch(new URL('https://yrdly.ng/?utm_source=google&gclid=do-not-store'), '')
    expect(actual?.source).toBe('google')
    expect(actual?.medium).toBe('cpc')
    expect(JSON.stringify(actual)).not.toContain('do-not-store')
  })
  it('recognizes a Google ad without retaining the gclid', () => {
    const touch = campaignTouch(new URL('https://yrdly.ng/?gclid=do-not-save-click-id'), '')
    expect(touch).toMatchObject({ source: 'google', medium: 'cpc' })
    expect(JSON.stringify(touch)).not.toContain('do-not-save-click-id')
  })
  it('recognizes organic search from a referrer domain, never the search query', () => {
    const touch = campaignTouch(new URL('https://yrdly.ng/about'), 'https://www.google.com/search?q=private')
    expect(touch).toMatchObject({ source: 'google', medium: 'organic' })
    expect(JSON.stringify(touch)).not.toContain('private')
  })
  it('never trusts arbitrary URL queries, emails or internal referrers', () => {
    expect(campaignTouch(new URL('https://yrdly.ng/?utm_source=user%40email.com'), '')).toBeNull()
    expect(campaignTouch(new URL('https://yrdly.ng/'), 'https://app.yrdly.ng/home')).toBeNull()
  })
  it('stores first and latest touches without overwriting first source', () => {
    const first = campaignTouch(new URL('https://yrdly.ng/?utm_source=instagram&utm_medium=social'), '')
    const last = campaignTouch(new URL('https://yrdly.ng/?utm_source=google&utm_medium=cpc'), '')
    if (!first || !last) throw Error('Missing test sources')
    const initial = mergeTouch(null, first, '2026-11-01T00:00:00.000Z')
    const updated = mergeTouch(initial, last, '2026-11-13T00:00:00.000Z')
    expect(updated.first.source).toBe('instagram')
    expect(updated.last.source).toBe('google')
    expect(updated.captured_at).toBe(initial.captured_at)
    expect(parseRecord(JSON.stringify(updated))).toEqual(updated)
  })
  afterEach(() => vi.unstubAllGlobals())

  it('preserves Instagram first touch across marketing homepage to /signup without cookies', () => {
    const stored = new Map<string, string>()
    const mockStorage = {
      getItem: (name: string) => stored.get(name) ?? null,
      setItem: (name: string, value: string) => { stored.set(name, value) },
    }
    vi.stubGlobal('window', {
      sessionStorage: mockStorage,
      location: { href: 'https://yrdly.ng/signup' },
    })
    vi.stubGlobal('document', { cookie: '', referrer: 'https://yrdly.ng/' })
    const instagram = campaignTouch(new URL('https://yrdly.ng/?utm_source=instagram&utm_medium=social&utm_campaign=profile_bio'), '')
    if (!instagram) throw Error('Missing Instagram attribution')
    rememberMarketingTouch(instagram)
    const saved = marketingSignupAttribution()
    expect(saved.first.source).toBe('instagram')
    expect(saved.last.campaign).toBe('profile_bio')
    expect(saved.version).toBe(1)
  })

  it('carries only sanitized Google OAuth campaign values through marketing callback', () => {
    const stored = new Map<string, string>()
    vi.stubGlobal('window', {
      sessionStorage: { getItem: (n: string) => stored.get(n) ?? null,
        setItem: (n: string, v: string) => { stored.set(n, v) } },
      location: { href: 'https://yrdly.ng/login?utm_source=tiktok&utm_medium=social&utm_campaign=profile_bio' },
    })
    vi.stubGlobal('document', { cookie: '', referrer: '' })
    const callback = new URL('https://yrdly.ng/auth/callback?next=%2Fhome')
    appendMarketingOAuthAttribution(callback, marketingSignupAttribution())
    expect(callback.searchParams.get('next')).toBe('/home')
    expect(marketingOAuthAttribution(callback).first.source).toBe('tiktok')
    expect(marketingOAuthAttribution(callback).last.campaign).toBe('profile_bio')
    expect(callback.toString()).not.toContain('gclid')
    const signupForm = readFileSync('components/auth/HeroLoginForm.tsx', 'utf8')
    expect(signupForm).toContain('signup_attribution: attribution')
    expect(signupForm).toContain('reportMarketingNewAccount(signUpData.user.id')
    expect(signupForm).toContain('signUpData.user.identities.length === 0')
  })

  it('rejects corrupt stored payloads and PII-bearing source values', () => {
    expect(parseRecord('not JSON')).toBeNull()
    expect(parseRecord(JSON.stringify({
      first: { source: 'x@private.com', medium: 'social' },
      last: { source: 'instagram', medium: 'social' },
      captured_at: '2026-11-13T00:00:00Z',
    }))).toBeNull()
  })
})


describe('Google measurement privacy defaults', () => {
  it('fails closed on absent, denied or conflicting cross-subdomain cookie choices', async () => {
    const { hasGoogleConsent, hasGoogleConsentChoice } = await import('./google-consent')
    expect(hasGoogleConsent('')).toBe(false)
    expect(hasGoogleConsent('yrdly_cookie_consent=true; yrdly_cookie_consent=false')).toBe(false)
    expect(hasGoogleConsent('yrdly_cookie_consent=true')).toBe(true)
    expect(hasGoogleConsentChoice('yrdly_cookie_consent=false')).toBe(true)
  })
  it('denies ad user data and personalization even after measurement opt-in', async () => {
    const { queueGoogleConsent, maskedPath } = await import('./google-consent')
    const queue: unknown[] = []
    queueGoogleConsent(queue, 'default', false)
    queueGoogleConsent(queue, 'update', true)
    queueGoogleConsent(queue, 'update', false)
    const commands = queue.map(command => Array.from(command as ArrayLike<unknown>))
    expect(commands[0]).toEqual(['consent', 'default', {analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'}])
    expect(commands[1][2]).toMatchObject({analytics_storage: 'granted', ad_user_data: 'denied', ad_personalization: 'denied'})
    expect(commands[2][2]).toMatchObject({analytics_storage: 'denied', ad_storage: 'denied'})
    expect(maskedPath('/marketplace/private-listing-id')).toBe('/marketplace/detail')
    expect(maskedPath('/auth/callback')).toBe('/other')
  })
})


describe('marketing signup measurement consent', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_POSTHOG_KEY', 'test-public-token')
    vi.stubEnv('NEXT_PUBLIC_POSTHOG_HOST', 'https://us.i.posthog.com')
  })

  const userId = '123e4567-e89b-12d3-a456-426614174000'
  const attribution = {
    version: 1 as const,
    first: { source: 'instagram', medium: 'social', campaign: 'profile_bio' },
    last: { source: 'instagram', medium: 'social', campaign: 'profile_bio' },
    captured_at: '2026-11-30T12:00:00.000Z',
  }

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  it('does not send Google Ads or PostHog signup events when optional measurement is declined', async () => {
    const getItem = vi.fn(() => null)
    const setItem = vi.fn()
    const dataLayer: unknown[] = []
    const fetchSpy = vi.fn()
    vi.stubGlobal('window', {
      location: { hostname: 'yrdly.ng' },
      sessionStorage: { getItem, setItem },
      crypto: { randomUUID: () => '00000000-0000-4000-8000-000000000000' },
      dataLayer,
    })
    vi.stubGlobal('document', { cookie: 'yrdly_cookie_consent=false' })
    vi.stubGlobal('fetch', fetchSpy)

    await reportMarketingNewAccount(userId, 'email', attribution)

    expect(setItem).not.toHaveBeenCalled()
    expect(dataLayer).toHaveLength(0)
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('records the signup conversion after explicit measurement consent', async () => {
    const getItem = vi.fn(() => null)
    const setItem = vi.fn()
    const dataLayer: unknown[] = []
    const fetchSpy = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('window', {
      location: { hostname: 'yrdly.ng' },
      sessionStorage: { getItem, setItem },
      crypto: { randomUUID: () => '00000000-0000-4000-8000-000000000000' },
      dataLayer,
    })
    vi.stubGlobal('document', { cookie: 'yrdly_cookie_consent=true' })
    vi.stubGlobal('fetch', fetchSpy)

    await reportMarketingNewAccount(userId, 'email', attribution)

    expect(setItem).toHaveBeenCalledWith('yrdly_marketing_signup_sent_' + userId, '1')
    expect(dataLayer).toHaveLength(1)
    expect(dataLayer[0]).toEqual(['event', 'conversion', {
      send_to: 'AW-18468457055/8KtMCNjnzYEdEN-UueZE',
      transaction_id: '00000000-0000-4000-8000-000000000000',
    }])
    expect(fetchSpy).toHaveBeenCalledTimes(1)
    const request = fetchSpy.mock.calls[0][1] as RequestInit
    const payload = JSON.parse(String(request.body))
    expect(payload.event).toBe('account_created')
    expect(payload.properties.acquisition_first_source).toBe('instagram')
  })

  it('fails closed when consent cookies conflict', async () => {
    const fetchSpy = vi.fn()
    const dataLayer: unknown[] = []
    vi.stubGlobal('window', {
      location: { hostname: 'yrdly.ng' },
      sessionStorage: { getItem: () => null, setItem: vi.fn() },
      crypto: { randomUUID: () => '00000000-0000-4000-8000-000000000000' },
      dataLayer,
    })
    vi.stubGlobal('document', { cookie: 'yrdly_cookie_consent=true; yrdly_cookie_consent=false' })
    vi.stubGlobal('fetch', fetchSpy)

    await reportMarketingNewAccount(userId, 'email', attribution)

    expect(dataLayer).toHaveLength(0)
    expect(fetchSpy).not.toHaveBeenCalled()
  })
})
