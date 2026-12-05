# SEO audit (Stage 6)

**Date:** 4 December 2026. **Build:** local production build (`next start`).
**Method:** the HTML of every public route was fetched and inspected (`curl`); `robots.txt`, `sitemap.xml` and every legacy URL shape were requested; internal links were crawled with a headless browser; Lighthouse SEO was run on mobile and desktop.
**Not verified:** anything that needs the live domain, such as Google Search Console, real crawling or the rich-results test.

## Per-route metadata (after fixes)

| Route | `<title>` | Description | Canonical | Robots | h1 |
| --- | --- | --- | --- | --- | --- |
| `/` | Home | Site description (from the original) | `https://www.vineyardttc.co.ke` | index, follow | "Just WhatsApp to us: …" lines (h1 on the original too; see SEO-9) |
| `/about` | About | "We are a team of experts, 3 Counselling Psychologists…" (verbatim page text) | `…/about` | index, follow | "About" (banner) |
| `/services` | Services | "Experience Unmatched Privacy, Dependable Competence…" (verbatim page heading) | `…/services` | index, follow | "Just WhatsApp to us: …" lines (as on the original; see SEO-9) |
| `/vineyard-insights` | Vineyard Insights | Site description | `…/vineyard-insights` | index, follow | "Vineyard Insights" (banner) |
| `/vineyard-insights/the-making-of-a-legacy-…` | The Making of a Legacy: First Steps in the Trump Era | Site description (see SEO-6) | `…/vineyard-insights/the-making-of-a-legacy-…` | index, follow; `og:type` article with `published_time` | Article title |
| `/contact` | Contact | Site description | `…/contact` | index, follow | "Contact Us" (banner) |
| `/search` | Search | Site description | `…/search` | **noindex**, follow; also `Disallow` in robots.txt | "Search Form" (visually hidden) |
| 404 | Error: 404 Page not found | Site description | none | **noindex** | "404" |

- Titles keep the original's bare page names ("Home", "About", …) with no site-name suffix. That decision is recorded in `app/layout.tsx` and was not changed.
- Every canonical URL and `og:url` uses the production origin `https://www.vineyardttc.co.ke` (`metadataBase`), never `localhost`.

## Findings

| ID | Finding | Severity | Status |
| --- | --- | --- | --- |
| SEO-1 | `og:site_name`, `og:locale`, `og:type` and any share image were missing on every page. Pages set their own `openGraph`, and Next.js merges metadata shallowly, so the root layout's fields were dropped | Low | **Fixed**: a shared `lib/seo.ts` object is spread into each page. `og:image` is the site's own logo (1004×416). Retest: all four tags present on all pages; the article keeps `og:type` = article |
| SEO-2 | The same meta description on every page | Low | **Partly fixed**: About and Services now use verbatim sentences from their own page. The others keep the original site description, because no other suitable original text exists and new copy is out of scope |
| SEO-3 | No structured data | Low | **Fixed**: schema.org `Organization` JSON-LD on Home, with name, URL, logo, email and phone, all as published on the site. `sameAs` is empty until social profiles are configured. No ratings, credentials or other claims were added |
| SEO-4 | `robots.txt` contained a non-standard `Host:` line | Info | **Fixed** (removed) |
| SEO-5 | About, Insights, Contact and Search had no h1 (the banner title was an h2, as on the original) | Low | **Fixed**: the banner title is now the h1, with identical styling (pixel comparison: no change). The article keeps an h2 banner, because its own title is the h1 |
| SEO-6 | The article's original intro text ("It won't be a bigger problem to find one video game lover…") is unrelated placeholder text from the original theme | Info | **Not changed** (owner decision: keep content). It is shown on the listing card and is deliberately **not** used as the article's meta description |
| SEO-7 | The 404 page outputs two robots tags (`noindex` from Next.js and `noindex, nofollow` from the page) | Info | Accepted: both say noindex, which is harmless |
| SEO-8 | Lighthouse SEO is 69 on `/search` | Info | By design: search-result pages are `noindex` ("is-crawlable" fails on purpose) |
| SEO-9 | On Home and Services the h1 elements are the "Just WhatsApp to us: +254 …" call-to-action lines (the original marks them up as h1); the page topics (hero heading, "Our Services") are h2 | Low | **Not changed**: it is the original markup, and promoting the hero heading would change the outline of a slider whose two slides each carry a heading. Recommended for a later content pass: make the WhatsApp lines paragraphs styled as now, and the first hero heading / "Our Services" the h1 |

## robots.txt and sitemap

`robots.txt` (after the fix):

```
User-Agent: *
Allow: /
Disallow: /search

Sitemap: https://www.vineyardttc.co.ke/sitemap.xml
```

`sitemap.xml` lists exactly the six indexable pages (`/`, `/about`, `/services`, `/vineyard-insights`, the article and `/contact`) on the production origin. The article carries `lastmod` 2021-08-27, its original publication date. `/search` and the 404 page are correctly absent.

## Legacy Joomla URLs

Every URL shape of the original site was requested against the production build.

| Old URL | Response | Target |
| --- | --- | --- |
| `/index.php` | 301 | `/` |
| `/index.php/about` | 301 | `/about` |
| `/index.php/services`, `/index.php/vineyard-insights`, `/index.php/contact`, `/index.php/contact2` | 301 | the matching new route (unit-tested in `tests/legacy-redirects.test.ts`) |
| `/index.php/vineyard-insights/the-making-of-a-legacy-…` | 301 | `/vineyard-insights/the-making-of-a-legacy-…` |
| `/index.php?option=com_contact` and `/?option=com_contact` | 301 | `/contact` |
| `/index.php/component/finder/search?q=book` | 301 | `/search?q=book` |
| `/administrator` | 301 | `/` |
| `/about/` (trailing slash) | 308 | `/about` (Next.js default) |

- **Permanent:** all legacy redirects are 301.
- **No loops:** every target answers 200 directly; none redirects again.
- **No internal links to PHP routes:** a crawl of every link on all six pages found no `index.php` or `.php` URL (see the regression run in [testing-report.md](testing-report.md)).
- **Real 404s:** `/no-such-page`, `/vineyard-insights/nope` and malformed `/vineyard-insights/%E0%A4%A` all return HTTP **404**. The malformed one returned 500 before Stage 6.

## Images and headings

- **Alt text:** axe reported no `image-alt` violations on any page at 1440 or 390.
  - Content images carry their alt text from `lib/image-manifest.json`.
  - Decorative images (hero backgrounds, the linked card image that duplicates the title link) use `alt=""` on purpose.
- **Heading levels:** the banner and footer fixes above remove the "no h1" and footer level-skip problems. The remaining skips come from the original's kicker lines, which are marked up as h6 under h2 section headings. They are recorded as a low-severity accessibility item in [accessibility-audit.md](accessibility-audit.md) and have no measurable SEO effect.

## Lighthouse SEO

See [performance-audit.md](performance-audit.md) for the full Lighthouse table.

- **Scores:** 100 on every indexable page, except Home at 92.
- **Home's 92:** the one failing audit is `link-text`. The hero buttons read "LEARN MORE", which is the original wording and was kept. Each button sits directly under its slide heading, so the link purpose is clear from context (WCAG 2.4.4).
- **`/search` at 69:** by design (SEO-8).
