/**
 * Hands a freshly signed-in marketing-site session to the web app.
 *
 * The cookie shared on .yrdly.ng is not enough on its own: the two sites store sessions in
 * different shapes, and a large Google session can exceed the 4 KB cookie limit. So the
 * tokens also travel in the URL fragment (never sent to a server, never logged) and the app
 * restores the session from them.
 */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.yrdly.ng';

export interface HandoffSession {
  access_token: string;
  refresh_token: string;
}

export function appHandoffUrl(
  session: Partial<HandoffSession> | null | undefined,
  next: string,
  appUrl: string = APP_URL,
): string {
  const base = appUrl.replace(/\/$/, '');
  const safeNext = next.startsWith('/') && !next.startsWith('//') ? next : '/home';
  if (!session?.access_token || !session.refresh_token) return `${base}${safeNext}`;
  const fragment = new URLSearchParams({
    access_token: session.access_token,
    refresh_token: session.refresh_token,
  });
  return `${base}/auth/handoff?next=${encodeURIComponent(safeNext)}#${fragment.toString()}`;
}
