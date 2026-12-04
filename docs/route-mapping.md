# Route mapping

The original site is Joomla, with SEF URLs that include `index.php`. The new site uses clean routes. Every old URL gets a **301 (permanent) redirect**, so existing links and search-engine results keep working.

### How the redirects are implemented

- **[`lib/legacy-redirects.ts`](../lib/legacy-redirects.ts)** is a pure function covered by `tests/legacy-redirects.test.ts`.
- **[`proxy.ts`](../proxy.ts)** applies it. Proxy is the Next.js 16 replacement for middleware.
- **Scope.** The proxy runs only for legacy URL shapes (`/index.php…`, `/administrator…`, `/?option=…`) and for article URLs; all other requests skip it.
- **Verified against `next start`.** See [testing-report.md](testing-report.md).

Owner decisions are recorded in [website-audit.md §6.1](website-audit.md#61-owner-decisions-stage-23-authorisation).

## Content pages

| Original URL | New route | Handling |
| --- | --- | --- |
| `/` | `/` | Home |
| `/index.php`, `/index.php/` | `/` | 301 |
| `/index.php/home2` | `/` | 301 (duplicate of Home) |
| `/index.php/about` | `/about` | 301 |
| `/index.php/services` | `/services` | 301 |
| `/index.php/vineyard-insights` | `/vineyard-insights` | 301 |
| `/index.php/vineyard-insights/the-making-of-a-legacy-first-steps-in-the-trump-era` | `/vineyard-insights/the-making-of-a-legacy-first-steps-in-the-trump-era` | 301. The article is kept in full (I-2) |
| `/index.php/contact?view=contact&id=1:contact&catid=4` | `/contact` | 301. This is the working contact page |
| `/index.php/contact2` | `/contact` | 301 (duplicate) |
| `/index.php/contact` | `/contact` | 301. It returned a 403 on the original (I-1) |

The `vineyard-insights` segment and the article slug are unchanged, so the URLs stay recognisable. Matching is case-insensitive, and a trailing slash is ignored.

`/vineyard-insights/<unknown-slug>` returns a real **404** status. The proxy checks the slug before the page streams; with Cache Components a `notFound()` inside the page could only produce a 200 status with `noindex`.

## System URLs

| Original URL | Handling |
| --- | --- |
| `/index.php/component/finder/search?q=…`, `/index.php/component/search?searchword=…` | 301 to `/search?q=…` (the search term is kept; I-6) |
| `/index.php?option=com_finder…` or `com_search…`, also on `/` | 301 to `/search?q=…` |
| `/index.php/component/contact/…`, `/index.php?option=com_contact…`, also on `/` | 301 to `/contact` |
| `/index.php/component/users/…` (login), `/administrator…` | 301 to `/` (there is no CMS). `/administrator/` first gets Next's 308 to remove the trailing slash, then the 301 |
| `/index.php/component/content/…`, other `?option=` URLs | 301 to `/` |
| Any other `/index.php/<path>` | 301 to `/<path>`, which shows the 404 page if nothing exists there |

## New routes

| Route | Purpose |
| --- | --- |
| `/search?q=` | The site search behind the off-canvas search box (decision 6). It uses the original Joomla Smart Search wording, is `noindex`, and is disallowed in `robots.txt`. |

## Generated files

| File | Original | New |
| --- | --- | --- |
| `/robots.txt` | Joomla default | `app/robots.ts`: allow all except `/search`; references the sitemap |
| `/sitemap.xml` | Did not exist (404) | `app/sitemap.ts`: the six content pages including the article |
| `/icon.png` | `/images/tripple-e-training--counselling-favicon-black.png` | `app/icon.png`, byte-identical |
| 404 page | Helix Ultimate error page (standalone, without the site header and footer) | `app/not-found.tsx`, reproducing the standalone Helix error page |

## Internal link targets (new site)

All internal targets are defined once, in [`lib/site.ts`](../lib/site.ts) (navigation) and `lib/content/*` (buttons).

| Link | Original target | New target |
| --- | --- | --- |
| Main menu Home | `/index.php` | `/` |
| Main menu Contact Us | `/index.php/contact` (403) | `/contact` (I-1) |
| Footer Quick Links Home | `/index.php/home2` | `/` |
| Footer Quick Links Contact | `/index.php/contact2` | `/contact` |
| All "BOOK NOW" | `/index.php/contact?view=contact&id=1:contact&catid=4` | `/contact` |
| Hero slide 1 "LEARN MORE", "ABOUT US" | `/index.php/about` | `/about` |
| Hero slide 2 "LEARN MORE" | `/index.php/services` | `/services` |
| Home feature boxes | No links on the original | No links |
| Off-canvas search | `/index.php/component/finder/search` (index empty: never returned results) | `/search?q=` |
