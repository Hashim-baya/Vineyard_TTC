# Migration report

*Draft. It is updated at each stage and finalised in Stage 7.*

## What changed compared with the original site

### Technology

| | Original | New |
| --- | --- | --- |
| Platform | Joomla 4/5, PHP, Helix Ultimate template (preset 5), SP Page Builder | Next.js 16.5 (App Router, Cache Components, Partial Prefetching), React 19, TypeScript, Tailwind CSS 4 |
| Content storage | MySQL database, edited in the Joomla admin | Typed TypeScript modules in `lib/content/`, edited in the code |
| Images | `/images/YYYY/MM/DD/…` | `public/images/<section>/<descriptive-name>`, driven by `lib/image-manifest.json` |
| URLs | `/index.php/<page>` | `/<page>`, with 301 redirects from every old URL ([route-mapping.md](route-mapping.md)) |

### Fixes and owner decisions

| Item | Original behaviour | New behaviour |
| --- | --- | --- |
| Main-menu "Contact Us" | 403 error | Goes to the working contact page; the label and look are unchanged |
| WhatsApp number | Plain text | The same text, now a `wa.me` link, with no visual change |
| Social icons (off-canvas) | All linked to `#` | Same icons; destinations come from `lib/social.ts`. They stay non-navigating until verified URLs are added |
| Off-canvas search | Joomla Smart Search with an empty index (never returned results) | Working site search over the published content, at `/search` |
| Contact form | Joomla `com_contact` | Server Action → Resend, with validation, spam protection and duplicate prevention. **Delivery is not yet verified** ([contact-form.md](contact-form.md)) |
| Very large photographs | 6–16 MB originals served as-is | 2400 px q90 delivery copies (PSNR 44.8–50.3 dB); the originals are preserved in `reference/original-assets/images/` |
| Unknown URLs | Joomla error page | The same standalone error-page design, with a real 404 status |
| Award photo (About, Services) and book carousel images | Stretched to fixed boxes (distorted) | Same boxes, filled with `object-fit: cover`, so the images are cropped rather than distorted |
| SEO | Same description on every page; no canonical tags or sitemap | Original titles and description kept; canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt` added |

## Deliberately not reconstructed

| Element | Reason |
| --- | --- |
| "Sign In" icon in the off-canvas menu (Joomla login) | No CMS, so there is nothing to sign in to. `/index.php/component/users/…` redirects to `/` |
| "Advanced Search" toggle on the search page | Joomla Smart Search filter UI with no equivalent in a static site search |
| "Uncategorised" contact-category list (breadcrumb target) | An empty Joomla list page. The breadcrumb item keeps its wording and links to `/contact` |
| Article star rating (interactive voting) | Shown as on the original (five empty stars, "(0)") but **read-only**: no rating submission or storage was invented (Stage 4 instruction). The original stored votes in Joomla's database |
| Social links on the About page doctors' cards | Stage 4 decision (I-11): links that pointed at other people's accounts were removed. Only links that belong to the person are kept (Dr Adeya's LinkedIn); the other icons are not rendered |

## Wording that is new by design

There was nothing on the original to copy for these. Each is listed in [content-inventory.md](content-inventory.md#wording-that-is-new-by-design).

- **Contact form success:** "Thank you for your email." This is Joomla's own standard string for that state.
- **Contact form failure, too fast and rate-limited messages.**
- **Search:** the result-count line and the empty-query prompt.

## Open items for the owner

1. **Resend setup:** sender domain verification (DNS), an API key, then an end-to-end test ([contact-form.md](contact-form.md#go-live-checklist)).
2. **Social profile URLs** for the five off-canvas icons, if they exist.
3. **Team-card social links (I-11):** both doctors' cards link to Susan Daisy Muga's Facebook and Twitter profiles. Correct URLs are needed, or confirmation that the links should go.
