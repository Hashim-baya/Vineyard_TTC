# Testing report

This report records the stages completed so far. The full QA pass (visual comparison against the reference screenshots, responsive, accessibility and performance) is Stage 6.

## Stages 2–3 (4 December 2026)

**Environment:** Windows 10, Node 26.14.0, Next.js 16.5.0 (Turbopack), React 19.3.1.

### Automated checks

| Check | Command | Result |
| --- | --- | --- |
| Unit and integrity tests | `npm test` | **122 passed**, 0 failed (6 files) |
| Type check | `npm run typecheck` (`next typegen && tsc --noEmit`) | Passed, 0 errors |
| Lint | `npx eslint .` | Passed, 0 problems |
| Production build | `npm run build` | **Succeeded**. 13 static pages generated; `/contact` and `/search` use Partial Prerendering |

#### Test suites

| File | Tests | Covers |
| --- | --- | --- |
| `tests/content-fidelity.test.ts` | 10 | Every copy string in `lib/content/*` and `lib/site.ts` appears verbatim in the original captures (`reference/pages`, `reference/states`). Article HTML is checked verbatim. Only the "new by design" wording is exempt, and it is listed explicitly |
| `tests/images.test.ts` | 60 | Each manifest entry: the file exists, the recorded dimensions match, and non-delivery files are SHA-256 identical to the originals. Every downloaded original is used. Delivery copies have PSNR of at least 40 dB at both display sizes, and the aspect ratio is kept |
| `tests/legacy-redirects.test.ts` | 26 | Every original URL shape maps to the right new route; non-legacy URLs pass through |
| `tests/contact.test.ts` | 16 | Schema rules and the original messages; header-injection stripping; token (valid, too fast, expired, forged, missing); rate limiter; honeypot; invalid input; sent exactly once; duplicates not resent; rate limiting; provider failure never reported as success; retry after failure; recipient default |
| `tests/search.test.ts` | 7 | Index covers all six pages; normalisation; matching with excerpts; AND semantics; empty and unknown queries; ordering |
| `tests/social.test.ts` | 3 | Five icons in the original order; no invented URLs; only `https` URLs count as configured |

### Production server smoke test (`next start`, localhost)

| Request | Result |
| --- | --- |
| `/`, `/about`, `/services`, `/vineyard-insights`, the article, `/contact`, `/search?q=…` | 200 |
| `/robots.txt`, `/sitemap.xml`, `/icon.png`, images under `/images/…` | 200 |
| `/nope` | 404, standalone Helix-style error page, title "Error: 404 Page not found" |
| `/vineyard-insights/nope` | **404**. At first this returned 200, because the streamed shell fixes the status; fixed with a slug check in `proxy.ts` |
| `/index.php`, `/index.php/about`, `/index.php/contact` | 301 → `/`, `/about`, `/contact` |
| `/index.php/component/finder/search?q=book` | 301 → `/search?q=book` |
| `/index.php/vineyard-insights/<article>` | 301 → `/vineyard-insights/<article>` |
| `/?option=com_contact` | 301 → `/contact` |
| `/administrator/` | 308 (trailing slash), then 301 → `/` |

### Browser run (headless Chrome against `next start`)

The server was started with a temporary `CONTACT_FORM_SECRET` and no Resend credentials.

| Scenario | Result |
| --- | --- |
| Contact: submit empty | The original Joomla alert, plus "Please fill in this field" on each field and "One of the options must be selected" on the Privacy Note |
| Contact: invalid email | The original Joomla alert and field message |
| Contact: valid input, Resend not configured | Failure message shown ("Your message could not be sent…"); typed values kept; server log: `send failed: Email is not configured`. **No false success** |
| Off-canvas search: "legacy" | Navigates to `/search?q=legacy`; the first result is the article; the off-canvas menu closes after navigation |
| Console errors | None |

### Not yet tested

| Item | Reason |
| --- | --- |
| **Contact form email delivery (end to end)** | No Resend API key or verified sender domain is available. The form must **not** be considered working until the go-live checklist in [contact-form.md](contact-form.md) passes |
| Visual comparison against the reference screenshots | Stage 4 builds the faithful layouts; Stage 6 compares them |
| Mobile, accessibility and Lighthouse checks | Stage 6 |
