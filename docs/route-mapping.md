# Route mapping

The original site is Joomla with SEF URLs that include `index.php`. The new site uses clean routes, and every old URL gets a **301 redirect** (configured in `next.config.ts`) so existing links and search results keep working.

Items marked **(decision)** depend on the open questions in [website-audit.md §6](website-audit.md#6-issues-found-on-the-live-site-decisions-needed).

## Content pages

| Original URL | New route | Handling |
| --- | --- | --- |
| `/` | `/` | Home |
| `/index.php` | `/` | 301 |
| `/index.php/home2` | `/` | 301 (duplicate of Home) |
| `/index.php/about` | `/about` | 301 to the new route |
| `/index.php/services` | `/services` | 301 |
| `/index.php/vineyard-insights` | `/vineyard-insights` | 301 |
| `/index.php/vineyard-insights/the-making-of-a-legacy-first-steps-in-the-trump-era` | `/vineyard-insights/the-making-of-a-legacy-first-steps-in-the-trump-era` | 301 **(decision I-2)** |
| `/index.php/contact?view=contact&id=1:contact&catid=4` | `/contact` | 301. This is the working contact page |
| `/index.php/contact2` | `/contact` | 301 (duplicate) |
| `/index.php/contact` | `/contact` | 301. It was a 403 on the original **(decision I-1)** |

The slug `vineyard-insights` and article slug are kept unchanged so the URLs stay recognisable.

## System URLs

| Original URL | Handling |
| --- | --- |
| `/index.php/contact?view=form…`, `/index.php/contact?view=category…` | 301 to `/contact` |
| `/index.php/component/search`, `/index.php/component/finder…` | 301 to `/` **(decision I-6)** |
| `/index.php/component/users/login…`, `/administrator…` | 404 (no CMS) |
| `/index.php/component/content/featured…` | 301 to `/` |
| any other `/index.php/*` | 301 to the equivalent clean path if it exists, otherwise 404 |

## Generated files

| File | Original | New |
| --- | --- | --- |
| `/robots.txt` | Joomla default | `app/robots.ts`: allow all; reference the sitemap |
| `/sitemap.xml` | did not exist (404) | `app/sitemap.ts`: lists the content pages |
| 404 page | Joomla error page | `app/not-found.tsx` in the site layout |

## Internal link targets (new site)

| Link | Original target | New target |
| --- | --- | --- |
| Main menu Home | `/index.php` | `/` |
| Main menu Contact Us | `/index.php/contact` (403) | `/contact` **(decision I-1)** |
| Footer Quick Links Home | `/index.php/home2` | `/` |
| Footer Quick Links Contact | `/index.php/contact2` | `/contact` |
| All "BOOK NOW" | `/index.php/contact?view=contact&id=1:contact&catid=4` | `/contact` |
| "LEARN MORE", "ABOUT US" | `/index.php/about` | `/about` |
| Home feature-box icons | services / about / contact | `/services`, `/about`, `/contact` |
