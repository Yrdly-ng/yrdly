# YRDLY Lighthouse preview audit — 28 November 2026

## Scope and method

- Target: YRDLY public marketing homepage, current PR preview for `ed9146d75e498b608908512f4c2b2b7f49b54f72`.
- Preview: `https://yrdly-e30rb6l22-calebs-projects-98954387.vercel.app/`
- Tool: Lighthouse 13.4.0, simulated mobile and desktop runs.
- Synthetic lab measurements only. They are not Chrome UX Report field data or real-user 75th-percentile Core Web Vitals. Scores and timings vary between runs.
- Authenticated app preview was not measured: it is behind Vercel Deployment Protection. A protected app route fetch returned the app shell, but did not execute an authenticated browser session.

## Latest measured marketing preview

| Metric | Mobile | Desktop |
|---|---:|---:|
| Lighthouse performance | 80–86 | 97 |
| Lighthouse accessibility | 100 | 100 |
| Lighthouse best practices | 100 | 100 |
| First Contentful Paint | 1.3 s | 0.8 s |
| Largest Contentful Paint | 3.6 s | 1.1 s |
| Total Blocking Time | 200–400 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 |
| Total transfer size | about 1,126 KiB | not recorded in this run |

Repeated runs on the current and immediately preceding previews varied from mobile performance 80 to 88 and LCP 2.8 to 3.6 s; the latest current-preview run was performance 80, LCP 3.6 s, TBT 400 ms. Treat the higher LCP and TBT readings as the conservative current baseline. Lighthouse variability is material, so compare repeated runs on the same deployment and device profile.

## Current LCP diagnosis

- The mobile LCP element is the homepage hero `h1` (“Good things. Good people. Closer than you think.”), not the editorial image.
- Latest breakdown: time to first byte about 33 ms; element render delay about 297 ms. The network dependency trace shows a locally served font file completing around 367 ms after navigation start.
- This points toward font/render scheduling and mobile main-thread work as the next profiling targets. Do not change the headline typography or font family without checking visual parity.
- The hero editorial image is not the LCP element in the mobile trace. Lighthouse still estimates about 26 KiB image savings by increasing compression, but this is a secondary optimization.

## Third-party and JavaScript observations

- Lighthouse estimates about 289 KiB of unused JavaScript on mobile.
- The largest reported unused resources include Google AdSense and Google Ads measurement scripts, alongside app-owned chunks.
- Paid-ad and measurement scripts were intentionally left unchanged in this pass. Any future loading-strategy change needs a separate consent, attribution, and campaign-measurement review.
- Render-blocking CSS savings are estimated around 140 ms. This is lower priority than validating the hero's actual LCP and app-owned JavaScript.

## Changes made in this pass

- Replaced the 1280×1280 raw header logo request (displayed at roughly 30–42 px) with Next.js Image optimization.
- Corrected discovery-card `sizes` hints to match their rendered layout: two-column marketplace cards, compact business thumbnails, and narrow event thumbnails.
- Deferred the events API request until the Events tab is selected, avoiding an unnecessary request during the initial marketplace homepage render.
- Added project-specific Modern Web Guidance standards and scanner workflow.

The earlier comparison showed transfer size falling from about 1,323 KiB to about 1,126 KiB. This is a synthetic preview comparison, not a guaranteed per-user saving.

## Verification limits and remaining work

- Accessibility and best-practices category scores were 100 in these synthetic runs; this does not replace manual keyboard, screen-reader, zoom, and color-contrast checks.
- The app visual-review workflow now passes with 20 Playwright tests and 326 evidence files. Those tests cover authenticated responsive screens and key interactions, but do not yet exercise the Google Maps route.
- The isolated QA environment does not currently receive a Google Maps API key in its generated `.env.qa`; therefore a real map-tile/API smoke test cannot be truthfully marked passed from that QA run. The provider is scoped to the map route in code, but runtime map rendering remains unverified.
- No production deployment or production data change was made.

## SEO and standards follow-through

- Aligned the page title, description, Open Graph and Twitter metadata with the YRDLY name and Nigerian/British English copy.
- Added server-rendered Schema.org `Organization` and `WebSite` JSON-LD using verified brand, canonical URL, logo and language information.
- The official Modern Web Guidance legacy scan completed with **0 findings across 137 marketing-site files** (52 deterministic rules across 38 guides).
- Marketing verification passed, including frozen-lockfile install, TypeScript, attribution tests, lint, production build, and the Google guidance legacy scan.


## Live production spot-check (currently deployed site)

A separate set of mobile Lighthouse runs against `https://yrdly.ng/` was taken as a baseline only; no production changes were made. Across three runs, performance varied from 88 to 93, FCP from 1.1 to 1.7s, LCP from 3.0 to 4.1s, and TBT from 37 to 41ms; CLS remained 0. In the latest run (2026-11-27 23:54:05 UTC), performance was 88, accessibility 100, Best Practices 77, FCP 1.4s, LCP 3.8s, TBT 37ms, and CLS 0. Root-document response time varied materially (about 755–1,391ms).

The production audit also reported:
- 403 responses for some Next.js RSC prefetches to `/terms` and `/privacy-policy`. These may involve edge/security handling; they need a controlled browser/network investigation before changing Cloudflare rules.
- A Cloudflare challenge-platform deprecated API warning. This is emitted by the edge challenge script, not YRDLY application code; do not alter challenge/security settings based on Lighthouse alone.
- About 239 KiB of potential image-delivery savings, including the production `/logo.png` asset (1280×1280, about 158 KiB, displayed around 53×53 px) and some discovery images. The current PR already switches the header logo to Next.js Image and supplies responsive discovery image sizing; re-audit the preview after the changes rather than treating the older production finding as proof that the PR fix failed.
- The live production page is not the PR preview. These findings are a baseline for a later controlled comparison after an explicitly approved production release.

Paid-ad and measurement scripts remain untouched. No Cloudflare security configuration was changed.


## Fresh preview validation — 29 November 2026

A new deployment of the current PR head was measured after the mobile hero-image loading adjustment.

- Preview: `https://yrdly-ayl64eapv-calebs-projects-98954387.vercel.app/`
- Commit: `bb903c41c5e9ab75ac312aa1b5036dfa73916d43`
- Lighthouse 13.4.0; performance-only repeat at 08:01 UTC, with no CPU-calibration warning.

| Metric | Mobile | Desktop |
|---|---:|---:|
| Performance | 88 | 99 |
| First Contentful Paint | 1.08 s | 0.33 s |
| Largest Contentful Paint | 3.17 s | 0.89 s |
| Total Blocking Time | 254 ms | 0 ms |
| Speed Index | 1.78 s | 0.56 s |
| Time to Interactive | 7.20 s | 0.89 s |
| Cumulative Layout Shift | 0 | 0 |

### Interpretation

- The mobile LCP remains the hero headline, not the editorial image. Its measured LCP is still above the 2.5-second Core Web Vitals good threshold.
- The LCP insight reported about 32 ms to first byte and 367 ms element-render delay. The insight did not expose a complete text-element timing breakdown, so do not attribute the entire 3.17 seconds to fonts or CSS.
- Render-blocking CSS estimates about 140 ms of savings. This is a real but relatively small opportunity.
- Unused-JavaScript estimates remain about 290 KiB. The largest resources are AdSense and Google Ads measurement; these were intentionally left unchanged. An app-owned chunk was also flagged, and the trace recorded six long tasks, including work attributed to Google measurement, AdSense, and one first-party chunk.
- A further earlier mobile run on this same preview reported performance 55–56 and TBT around 5 seconds with a CPU-calibration warning. The clean repeat above returned performance 88 and TBT 254 ms without that warning. This spread demonstrates material lab-run variability; use repeated clean runs rather than a single score.
- The latest desktop repeat is strong (99, LCP 0.89 s), so avoid broad CSS/font changes that could destabilize the desktop result.

### Decision

The mobile headline LCP remains an open optimization item. The evidence does not justify changing the headline, font family, campaign-banner placement, paid-ad scripts, or measurement setup. The hero-image lazy-loading change should not be presented as a mobile LCP fix because the image is not the mobile LCP element. Keep the current implementation for review and profile the first-party JavaScript/render path with a more detailed browser trace before making a targeted code change.

These are synthetic lab results, not field Core Web Vitals or a production release validation. No production deployment, PR merge, Cloudflare change, or paid-ad/measurement change was made.


## Follow-up profiling — 29 November 2026, 08:20 UTC

A further mobile Lighthouse performance trace on the same preview produced an LCP of **2.4 seconds** (compared with 3.17 seconds in the previous clean repeat). The H1 remains the LCP element. This is an encouraging run around the 2.5-second good threshold, but one lab run is not enough to claim a stable pass.

The trace gives more useful attribution than the earlier summaries:

- The longest critical network dependency chain reaches a locally hosted WOFF2 font at approximately 397 ms after navigation start. It is discovered through the small route CSS chunk. This makes font/CSS scheduling worth investigating, but does not prove that the font alone explains the remaining LCP time.
- Three font files are preloaded early; another font file is discovered through CSS. Before changing font weights, subsets, or preload hints, confirm which family and weight the hero H1 actually uses and inspect the generated production font CSS.
- Script execution is the larger main-thread concern in this run. Lighthouse attributes about 502 ms of boot-up work to first-party chunk `139b8d6110c534ba.js` and about 384 ms to first-party chunk `5632132ab5090cd6.js`. Google Ads measurement and AdSense scripts are also substantial contributors; leave them unchanged pending a separate consent/attribution review.
- The root layout mounts several client-side components globally: the theme provider, acquisition bridge, marketing traffic tracker, cookie consent, and Vercel Analytics. The homepage also hydrates the header, discovery browser, newsletter form, and install-instructions tabs. These are concrete profiling candidates, not proof that any one component maps to a particular emitted chunk.
- The browser-rendered HTML audit independently reported a mobile LCP of 924 ms and TTI of 1.48 s for its own browser profile. Its results differ materially from Lighthouse's simulated mobile profile; do not combine the two measurement systems as if they were the same test.

### Next engineering action

Do not change ad/measurement code, remove consent or acquisition functionality, or rewrite the hero. Obtain a production build profile or browser Performance trace with source maps for the two first-party chunks, then attribute their execution to actual modules and long tasks. Separately inspect generated font CSS to verify the hero font's preload/discovery path. Only then split or defer a demonstrably below-the-fold client component, or adjust a verified font preload. Re-run at least three clean mobile Lighthouse tests and compare the median before accepting a change.

No code changes were made in this profiling pass because the available reports identify emitted chunks but do not provide their source-module mapping. No production deployment, PR merge, Cloudflare change, or paid-ad/measurement change was made.


## Source-level follow-up — 29 November 2026

A source inspection of the current PR branch confirms the following:

- `app/layout.tsx` loads Google `Fraunces` with weights 300, 400, 600, and 700 in normal and italic styles, and `Work Sans` with weights 300, 400, 500, 600, and 700. Both font variables are attached to the document body, so their generated CSS/font assets are available across the marketing site.
- A static scan of explicit declarations in `app/astra.css` and `app/globals.css` found use of weights 400, 500, 600, and 700; it found no explicit 300 declaration in those two stylesheets. This is not yet proof that weight 300 is unused: utility classes, component styles, and dynamically composed classes still need a repository-wide scan. Italic styling is used in the homepage and other editorial copy, so removing italic Fraunces without a complete audit would risk visual regressions.
- The root layout globally mounts the theme provider, acquisition bridge, marketing traffic tracker, cookie consent, and Vercel Analytics. The first four have client-side code; the traffic tracker and acquisition bridge perform work from effects, while cookie consent also owns visible state. This confirms they are valid bundle-inspection candidates, but source inspection alone does not establish which emitted chunk contains them or whether moving them improves LCP.
- The homepage's discovery browser is a client component with filtering state and event loading; the existing implementation already defers the events API request until the Events tab is selected. The homepage also mounts a client newsletter form and install-instructions tabs. These should be evaluated individually rather than removing useful interactions wholesale.

### Decision after source inspection

Do not change font weights or global providers yet. The source scan narrows the font investigation but does not replace inspecting Next.js's generated font CSS, preload links, and the exact hero's computed font/weight. The two Lighthouse chunk hashes still cannot be mapped to source modules from the available trace and repository source alone. A production build artifact with webpack/Turbopack module statistics or a browser Performance trace with usable source maps is still required before a safe code-level split can be selected.

The Vercel preview associated with the current PR was reported Ready by the Vercel GitHub integration on 29 November. A later deployment attempt was separately rejected by Vercel's free-plan daily deployment limit; do not assume that attempt produced a new preview. Continue using the already-ready preview and avoid unnecessary redeployments.

No application code, font configuration, analytics, consent, acquisition, or advertising behavior was changed during this source inspection.


## CI build regression check — 29 November 2026

The verification workflow for commit `105109492230423700350c9be6dca44b6a67ead2` completed with a failed `pnpm build` step (run 46242533235). Frozen-lockfile installation, TypeScript, attribution tests (11/11), and ESLint all passed. The failure is isolated to the production build under Next.js 16.1.6's default Turbopack builder:

- Turbopack reported 24 errors while processing `next/font/google` for Fraunces (imported by `app/layout.tsx`).
- The repeated resolver error is `Can't resolve '@vercel/turbopack-next/internal/font/google/font'`; the trace also reports `next/font/google queries have exactly one entry`.
- This does not demonstrate that the font files or the selected weights are invalid. It is a bundler/module-resolution failure in the CI build environment.
- The Modern Web Guidance legacy scan still completed with zero findings across 137 files, 52 rules, and 38 guides, but it does not override the failed build check.

Do not merge PR #20 while this required build check is red. Next diagnostic should compare the same commit with the supported Webpack build path (`next build --webpack`) in an isolated CI run and compare with Vercel's deployment build logs. Do not change the application's font declarations or switch the project-wide build command until that controlled comparison establishes whether this is Turbopack-specific and whether the deployed preview uses a different builder. No code/configuration change was made in response to this failure.



## Latest preview verification — 29 November 2026, 08:31–08:33 UTC

The latest preview for branch `chore/modern-web-guidance`, commit `b797b434071a3a1ef81630382c34b4e54ea64049`, is READY:

- Preview: `https://yrdly-lppp7l4bw-calebs-projects-98954387.vercel.app/`
- Vercel deployment: `dpl_9CnZsPsk6Xoc6fpFwocRqKFKwkSH`
- Vercel build completed successfully in 34 seconds. It compiled successfully with Next.js 16.1.6 (Turbopack), passed TypeScript, generated all 32 static pages, and completed deployment.
- GitHub Actions run `46242705395` passed all verification steps: frozen-lockfile install, TypeScript, attribution tests, lint, production build, and the Modern Web Guidance legacy scan.
- This resolves the earlier build failure as a non-reproducing CI/build attempt on the latest head; it does not prove the earlier error's precise cause. No font or bundler configuration was changed to force the pass.

### Fresh Lighthouse and rendered-page results

Lighthouse 13.4.0 was run against this exact preview.

| Metric | Mobile run A | Mobile run B | Desktop |
|---|---:|---:|---:|
| Performance | 59 | 71 | 99 |
| First Contentful Paint | 1.25 s | 1.36 s | 0.33 s |
| Largest Contentful Paint | 3.77 s | 3.69 s | 0.85 s |
| Speed Index | 4.73 s | 2.93 s | 0.73 s |
| Total Blocking Time | 3,692 ms | 725 ms | 0 ms |
| Time to Interactive | 7.97 s | 8.13 s | 0.85 s |
| Cumulative Layout Shift | 0 | 0 | 0 |

Both mobile Lighthouse runs warned that the test device appeared to have a slower CPU than Lighthouse expects. The large TBT/score spread is therefore not a stable regression measurement. Desktop did not report a CPU calibration warning; it scored 99 with 100 accessibility and 100 best practices. The mobile LCP remains above the 2.5-second good threshold in these two runs. Treat these as diagnostic signals and repeat with a stable, calibrated device profile before accepting any score change.

The independent rendered-page audit returned HTTP 200, the expected YRDLY title, description, canonical URL, Open Graph/Twitter metadata, seven images, and no broken resources or links. Its separate browser profile reported LCP 1.3 s and TTI 1.27 s; this is a different measurement system/profile and must not be blended with Lighthouse readings. The rendered-page audit reported a resource parsing error ("The given token cannot be inserted here", status 501); investigate only if it is reproducible in a normal browser, because the page itself rendered and the audit reported no broken resources.

### Main-thread and network attribution

- Mobile LCP continues to be the hero H1, selector `main#main-content > section.home-hero > div.hero-copy > h1`, not the editorial image.
- The second mobile trace's LCP breakdown reported about 61 ms TTFB and 391 ms element-render delay. The critical network chain reached `57dc28f7118abe14-s.5a75f564.woff2` at about 585 ms, discovered through `17cd016ff756c917.css`. This warrants inspection of generated font CSS and actual computed hero font/weight; it does not establish that the font is the sole LCP cause.
- The mobile trace attributed about 1.54 seconds of boot-up time to scripts. Major entries included first-party `5632132ab5090cd6.js` (~499 ms), AdSense managed script (~457 ms), Google Ads measurement (~276 ms), and first-party `139b8d6110c534ba.js` (~212 ms). A separate run attributed a 193 ms long task to the `5632132ab5090cd6.js` chunk and another 186 ms task to `393f4f96a711cf90.js`.
- Lighthouse estimated about 289–290 KiB unused JavaScript. AdSense and Google Ads measurement account for the largest reported third-party opportunities; a first-party chunk `02ae7c5dcaa24d69.js` was also reported as almost entirely unused in this navigation trace. These findings do not establish that removing or delaying any script is safe.
- Source inspection of `app/layout.tsx` and its global client components confirms the global theme provider, acquisition bridge, marketing traffic tracker, cookie consent, and Vercel Analytics. The layout also includes Google Ads measurement and legacy AdSense scripts when GTM mode is not enabled. These source modules are candidates for bundle attribution, but the available Lighthouse output does not map the emitted chunk hashes to exact modules.
- The latest desktop trace attributed about 118 ms to first-party `5632132ab5090cd6.js` and about 59 ms to `139b8d6110c534ba.js`, with zero TBT. This reinforces that the mobile execution cost is the priority.

### Next action and guardrails

Obtain the generated Next.js build manifests/module statistics or a browser Performance trace with usable source maps for the first-party chunks. Inspect the generated font CSS and the hero's computed font/weight. Then select one proven below-the-fold or non-critical first-party component for a narrow code-splitting/defer experiment, if the trace supports it. Re-run at least three calibrated mobile Lighthouse runs on the same preview and compare medians.

Do not change Google Ads, AdSense, consent, attribution, analytics, Cloudflare protections, or font declarations based only on these traces. No source-code optimization was made in this measurement pass. The preview is not production; PR #20 remains open and unmerged, and no production deployment was performed.


## Reproduced Turbopack failure and isolated Webpack diagnostic — 29 November 2026

The verification run for commit `eb565eb4595452904ab5f2d8129b90672de8d9c4` (GitHub run `46243187723`) reproduced the production-build failure:

- Frozen install, TypeScript, attribution tests (11/11), and ESLint passed.
- `pnpm build` failed in Next.js 16.1.6 Turbopack with 15 errors. The generated `next/font/google` CSS for Work Sans (and earlier Fraunces) could not resolve `@vercel/turbopack-next/internal/font/google/font`; the trace again reports `next/font/google queries have exactly one entry`.
- The Modern Web Guidance scan still reported zero findings across 137 files, 52 rules, and 38 guides.
- This is a reproducible CI failure. The prior Vercel preview being READY is not sufficient to override the red CI result; it may have been built under a different environment/cache/path.

A narrowly scoped diagnostic was added to the PR workflow on commit `e947373a38abbf091922e6263cc3d7be29e074c9`: after the normal `pnpm build` step, the workflow now separately attempts `pnpm exec next build --webpack` under an `if: always()` step. This does not change `package.json`, the default build command, application font declarations, or Vercel project settings. It is a controlled comparison to establish whether the failure is specific to Turbopack. GitHub run `46244025266` was queued/in progress at the time of this update.

### Decision gate

- If the Webpack diagnostic passes, review the resulting output and verify Vercel can use the same supported builder before considering a project build-command change. Keep the ordinary Turbopack build failure visible until a deliberate, reviewed resolution is made.
- If Webpack also fails, inspect the exact font loader and environment mismatch rather than changing weights or silently replacing fonts.
- Do not merge while the normal required build step is red. Do not deploy production or alter fonts, ads, analytics, consent, acquisition, attribution, or Cloudflare protections as part of this diagnostic.


## Latest PR-head preview recheck — 29 November 2026, 09:01–09:02 UTC

The latest Vercel preview for the current PR head is READY:

- Preview: https://yrdly-8b28d4pkw-calebs-projects-98954387.vercel.app/
- Commit: f141a23a84f1dbae8b88842aae92e5d8ce28e041
- Deployment: dpl_Djd9bneks734hYp5owrZeLwdqgvf

The successful CI run 46244025266 tested the PR merge revision. Both the default Next.js 16.1.6 Turbopack production build and the isolated `next build --webpack` diagnostic completed successfully; TypeScript, 11/11 attribution tests, lint (0 errors; 19 warnings), and the Modern Web Guidance scan (0 findings across 137 files, 52 rules and 38 guides) also passed. The earlier font-loader failure did not reproduce. Keep the default build command unchanged; there is no evidence to justify switching builders.

### Fresh Lighthouse 13.4 measurements on the current PR-head preview

| Metric | Mobile run 1 | Mobile run 2 | Mobile run 3 | Desktop |
|---|---:|---:|---:|---:|
| Performance | 86 | 64 | 94 | 99 |
| Accessibility | 100 | 100 | 100 | 100 |
| Best Practices | 100 | 100 | 100 | 100 |
| FCP | 1.4 s | 1.7 s | 1.2 s | 0.3 s |
| LCP | 3.5 s | 2.9 s | 2.7 s | 0.9 s |
| TBT | 210 ms | 4,020 ms | 170 ms | 0 ms |
| CLS | 0 | 0 | 0 | 0 |
| Speed Index | 3.4 s | 3.3 s | 1.9 s | 0.7 s |

The mobile run with 4,020 ms TBT and one of the other mobile runs carried Lighthouse's slower-than-expected CPU calibration warning. The measurements are therefore highly variable; do not use the performance score or TBT spread as evidence of a code regression or improvement. The desktop result is stable-looking and strong. Mobile LCP remained above the 2.5-second good threshold in all three readings (2.7–3.5 s), while CLS remained zero. One additional mobile run on the preceding PR preview returned 94 performance, LCP 2.7 s and TBT 170 ms, but it is not the same deployment and must not be pooled into a formal median.

Lighthouse again estimates approximately 297 KiB of unused JavaScript (about 150–170 ms estimated savings). This includes third-party advertising/measurement resources and first-party bundles. Paid-ad and measurement code remain untouched. Source-map/module attribution is still required before selecting a safe code-splitting target. The mobile LCP element remains the hero H1, not the editorial image; do not present hero-image lazy loading as an LCP fix.

### Current decision

- Build regression gate is green on this run; keep Turbopack as the default and retain the Webpack step as a comparison diagnostic for now.
- Desktop performance/accessibility/best-practices scores are 99/100/100.
- Mobile accessibility and best-practices are 100/100, but mobile LCP remains above 2.5 s and synthetic CPU calibration makes TBT/performance scores unreliable.
- Next engineering step remains a source-mapped production profile of first-party JavaScript and inspection of generated font CSS. Do not change ads, measurement, consent, acquisition, Cloudflare, or font declarations without attribution evidence.
- Preview only. No merge, production deployment, or production data change was made.
