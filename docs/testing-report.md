# Testing report

This report records the stages completed so far. The full QA pass (responsive, accessibility and performance) is Stage 6.

## Stage 4: visual and interactive reconstruction (4 December 2026)

**Environment:** as below. The reference is the original site in the existing Chrome window and the captures in `reference/`. The original's access protections were not bypassed.

### Stage 4 automated checks

| Check | Result |
| --- | --- |
| `npm test` | **124 passed**, 0 failed (6 files). New: no team card links to another person's social accounts; the contact token fails safely when `CONTACT_FORM_SECRET` is missing in production |
| `npm run typecheck` | Passed, 0 errors |
| `npx eslint .` | Passed, 0 problems |
| `npm run build` | **Succeeded**; the article is prerendered; no `instant-shell-url-data` errors |

### Page heights, original vs reconstruction (CSS px, headless Chrome)

| Page | 1440 original / new | 390 original / new |
| --- | --- | --- |
| Home | 4612 / 4611 | 7789 / 7789 |
| About | 2839 / 2840 | 4737 / 4737 |
| Services | 3266 / 3266 | 5376 / 5376 |
| Vineyard Insights | 1334 / 1334 | 1506 / 1506 |
| Article | 2325 / 2325 | 2929 / 2929 |
| Contact | 1677 / 1677 | 1879 / 1879 |

Element positions were also compared box by box at both widths. The remaining differences are measurement artefacts: shrink-wrapped box widths; breadcrumb items whose boxes include the separator; the live hit counter (the static copy shows 35); and the carousel slide in view when the capture was taken.

### Responsive sweep (production server)

Eight pages (all six pages, a search result and a 404) at 375, 390, 430, 768, 1024, 1366, 1440 and 1920: **no horizontal overflow and no console errors or warnings** (64 of 64 checks).

### Interactions (headless Chrome)

| Component | Result |
| --- | --- |
| Hero slider (Home) | Dots switch slides; no autoplay, matching `autoplay=false` on the original |
| Counters, wow fade-ins | Count up and fade in when scrolled into view; reduced motion is respected |
| Accordion (About) | One panel open at a time; the open heading closes its panel; the Values panel is 460.6 px tall (461 px on the original) |
| Bio pop-ups (About) | 760×440 block at the original's position; closes with Esc, the backdrop or ×; focus returns to the button; the page does not scroll behind |
| Team card hover | Gradient overlay on hover and keyboard focus |
| Typing heading (Services) | The word animates between 141 px and 2 px wide with the original's timings |
| Book carousel (Services) | Autoplays every 4.5 s, loops, dots work, swipe works, pauses on focus |
| Sticky header, off-canvas menu, search | Match the original; search returns results and the menu closes after navigation |
| Unknown article | 404 |
| Contact form, production build, no email provider | Empty and invalid submissions show the original Joomla messages. A valid submission shows the **failure** message and keeps the typed text. No false success |
| Contact page, production, `CONTACT_FORM_SECRET` missing | Previously crashed during render (React #441). Now renders, logs the problem, and every submission fails safely |

### Deliberate differences from the original

- **Images:** the award photo and the carousel images are cropped with `object-fit: cover` instead of stretched.
- **Search:** returns real results (the original's search is broken). There is no "Advanced Search" toggle.
- **Off-canvas menu:** Sign In is omitted.
- **Doctors' cards:** social links that pointed at other people's accounts are removed (decision I-11).
- **Article rating:** read-only.

### Stage 4: not yet tested

- **Email delivery end to end:** no Resend credentials are configured. See the go-live checklist in [contact-form.md](contact-form.md).
- **Lighthouse and the full accessibility audit:** Stage 6.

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
| Visual comparison against the reference screenshots | Done in Stage 4 (see above) |
| Mobile, accessibility and Lighthouse checks | Stage 6 |
