# Website audit: vineyardttc.co.ke (Stage 1 reconnaissance)

Captured: 4 December 2026, from `https://www.vineyardttc.co.ke` using a standard Chrome session.
Raw captures (rendered HTML, visible text, extracted data, desktop and mobile screenshots) are in
[`reference/pages/`](../reference/pages/). Original downloaded files are in [`reference/original-assets/`](../reference/original-assets/).

## 1. Platform and access

| Item | Finding |
| --- | --- |
| CMS | Joomla 4/5 (PHP), with the **Helix Ultimate** template (`shaper_helixultimate`, colour preset 5) and the **SP Page Builder** add-on for the Home, About and Services pages |
| Domains | `https://www.vineyardttc.co.ke`, `https://vineyardttc.co.ke` and `http://vineyardttc.co.ke` all serve the same site. `www` is the form used in every internal link and in `og:url` |
| Bot protection | The hosting provider puts a JavaScript verification page ("One moment, please...") in front of every URL. Automated and headless clients receive only that page. Content was captured through a normal Chrome browser session |
| URL style | Joomla SEF URLs that keep `index.php`, e.g. `/index.php/about` |
| sitemap.xml | Does not exist (404) |
| robots.txt | Joomla default (disallows `/administrator/`, `/bin/`, `/cache/` and other system folders) |
| RSS | Joomla featured-articles feed exists but contains no items |
| Language | `en-gb` |

## 2. Page inventory

### 2.1 Public pages to reconstruct

| # | Original URL | Title | Type | Notes |
| --- | --- | --- | --- | --- |
| 1 | `/` and `/index.php` | Home | SP Page Builder page | Main homepage |
| 2 | `/index.php/about` | About | SP Page Builder page | Accordion and team pop-ups |
| 3 | `/index.php/services` | Services | SP Page Builder page | Image carousel and animated headline |
| 4 | `/index.php/vineyard-insights` | Vineyard Insights | Joomla blog category | Lists 1 article |
| 5 | `/index.php/vineyard-insights/the-making-of-a-legacy-first-steps-in-the-trump-era` | The Making of a Legacy: First Steps in the Trump Era | Joomla article | See issue I-2 |
| 6 | `/index.php/contact?view=contact&id=1:contact&catid=4` | Contact | Joomla contact form | **The working contact page.** Target of every "BOOK NOW" button |
| 7 | `/index.php/contact2` | Contact | Joomla contact form | Same form without breadcrumb banner. Linked from the footer "Quick Links" |
| 8 | `/index.php/home2` | Home | SP Page Builder page | Exact duplicate of the homepage. Linked from footer "Quick Links → Home" |

### 2.2 Other URLs discovered (system pages)

| URL | Status | Finding |
| --- | --- | --- |
| `/index.php/contact` | **403** | The main-menu "Contact Us" item, which is **broken on the live site**: it shows Joomla's "You don't have permission to access this" error (see issue I-1) |
| `/index.php/contact?view=form&layout=edit` | 403 | Same permission error |
| `/index.php/contact?view=category&id=4` | 200 | Bare Joomla contact-category list ("Uncategorised", one contact) reached through the breadcrumb |
| `/index.php/component/search` | 200 | Joomla's built-in search page |
| `/index.php/component/finder` | 200 | Joomla Smart Search results page. The off-canvas menu has a search box that submits here |
| `/index.php/component/users/login?Itemid=101` | not crawled | Joomla login. The off-canvas menu links to it through a user icon |
| `/sitemap.xml` | 404 | n/a |

## 3. Shared layout (every page)

**Header** (white, 86 px high, shadow `0 0 4px rgba(0,0,0,.1)`, sticky when scrolled)
- Logo on the left: `images/vineyard-logo.png`, shown at 210 × 87, links to `/`
- Main menu on the right: Home · About · Services · Vineyard Insights · Contact Us. Montserrat 14 px, weight 500, colour #252525; the active item is #00aeef
- Hamburger icon on the far right opens an **off-canvas panel from the right**. The panel contains a search box, the same five menu items, `tel:+254706671468`, `mailto:info@vineyardttc.co.ke`, social icons (Facebook, Twitter/X, YouTube, LinkedIn, Instagram, all linking to `#`) and a login-icon link
- Below 992 px the inline menu is hidden and only the hamburger is shown

**Page-title banner** (inner Joomla pages: About, Insights, Contact, article)
- Solid #00aeef bar with a white page heading and the breadcrumb "You are here: Home / …"
- Services and Home use their own SP Page Builder heroes instead

**Footer**
- Upper area (`#sp-bottom`): #171717 background, padding 60 px / 30 px, two columns:
  - **Information**: the logo again (`vineyard-logo.png`, 300 × 124)
  - **Quick Links**: Home (`/index.php/home2`), About, Services, Contact (`/index.php/contact2`)
- Copyright bar: "© 2026 Vineyard Transformative Training & Counseling." The year is generated automatically
- A scroll-to-top button (circle with an angle-up icon) appears after scrolling

## 4. Page sections, in order

The full verbatim text of each page is in `reference/pages/<page>/text.txt`. Hidden text (accordions, pop-ups, slides) is in [content-inventory.md](content-inventory.md).

### 4.1 Home (`/`)
1. **Hero slider**: 600 px high, full width, 2 slides with dot navigation, auto-advancing. Background photos: slide 1 `trainer-7.jpg`, slide 2 `trainer-14.jpg`, each with a dark overlay
   - Slide 1: "EXPERIENCE EXCELLENCE WITH THE WORLD'S TOP" / "COUNSELING AND LIFE COACHING EXPERTS" with the buttons LEARN MORE (→ about) and BOOK NOW (→ contact)
   - Slide 2: "ALLOWING WHAT WE KNOW, SKILLS AND ENCOUNTERS" / "TO BENEFIT OTHERS TO BLOSSOM AND ABOUND" with the button LEARN MORE (→ services)
2. **Three feature boxes**: Counselling Psychology, Training Consultancy, Mentor & Coach. Each has a circular icon, a light-blue border and centred text. The boxes contain **no links** (corrected in Stage 2: the links seen during the audit belong to the hero slider buttons and their carousel clones)
3. **Why choose us**: grey background (#f6f8f9). Kicker "WHY CHOOSE US", an H2 and a divider, then four columns (Dependable, Privacy, Competence, Expertise), each with a coloured left border
4. **Who we are**: image `consultation.jpg` on the left (rounded corners), H3 and paragraph on the right, ABOUT US button
5. **What we offer for you**: four purple-overlay image cards: Training Consultancy (`trainer-7.jpg`), Coaching & Mentoring (`trainer-14.jpg`), Public Speaking (`lnr-1.jpg`), Counselling (`consulting2.jpg`)
6. **Counters**: dark photo background (`lnr-7.jpg`), four icons, animated numbers **30** Years of Experience, **3** Counselling Psychologists, **3** Life Coaches, **3** Medical Practioners
7. **Book session**: "Get a Free **CONSULTATION** Right Now", paragraph, "Just WhatsApp to us: +254 706 671 468." (plain text, not a link), BOOK NOW button, image `book-now.jpg`
8. **Our Clients**: four logos: National Treasury, KPC, `treasury3.png` (crest), KENASA
9. Footer

### 4.2 About (`/index.php/about`)
1. Title banner "About" with breadcrumb
2. "WHO WE ARE" kicker, a large centred H2 and divider, then a long centred paragraph
3. Two columns: `award.jpg` with the caption "PAYA 2019 Award Winner"; an **accordion** (Our Mission open by default, then Our Vision and Our Values)
4. "Meet The Team" on a grey background with an intro paragraph, then three person cards (photo, name, role, **Learn More** button that opens a pop-up biography):
   - Susan Daisy Anyango Muga (Professional Secretary/Counsellor)
   - Dr Favours Adeya, MBChB (Medical Practioner)
   - Dr Saida Salim (Medical Practitioner)
5. Our Clients (same four logos)
6. Footer

### 4.3 Services (`/index.php/services`)
1. Image hero (`trainer-9.jpg` with overlay) and the centred title "Our Services"
2. "WHAT WE OFFER" with an H2. A 2 × 2 grid of icon features (Training Consultancy, Counselling Services, Coaching & Mentoring with a numbered list 1–5, Public Speaking) next to a photo (`img_9063.jpg`, the award)
3. "OUR KEY FOCUS AREA" with an H2. Numbered items 01 Psychological Counselling (2 paragraphs), then a photo (`whatsapp-image-2025-01-29…jpg`) beside 02 Training Consultancy and 03 Mentor and Coach
4. "GET A COPY": the headline "Grab yourself a **COPY** of these inspiring publications." The word "COPY" has a typing animation in blue. Then "Just WhatsApp to us: +254 706 671 468." and a **book carousel** (book.jpg, book4.jpg, book3.jpg, book2.jpg) with 4 dots
5. Footer (no client logos on this page)

### 4.4 Vineyard Insights (`/index.php/vineyard-insights`)
Joomla blog layout: title banner, then one article teaser with image `blog12.jpg`, title, "Blog" category, date 27 August 2021, intro text and "Read more …".

### 4.5 Article
Title banner, image, title, metadata (Blog · 27 August 2021 · Hits: 35 · rating stars (0)), then the body text.

### 4.6 Contact (`?view=contact&id=1:contact&catid=4` and `/contact2`)
"Contact" (H2), "Contact Form", "Send an Email", "* Required field". Fields: **Name\***, **Email\***, **Subject\***, **Message\*** (textarea), **Privacy Note\*** checkbox "By submitting this form you agree to the Privacy Policy of this website and the storing of the submitted information." Button **Send Email** (#00aeef).
The live form posts to Joomla's `com_contact`. Recipient: the Joomla contact record, presumably info@vineyardttc.co.ke (cannot be confirmed from outside).

## 5. Interactive elements

| Element | Where | Behaviour on the live site |
| --- | --- | --- |
| Sticky header | all pages | Becomes fixed after scrolling |
| Off-canvas menu | all pages | Hamburger opens a panel from the right |
| Hero slider | Home | 2 slides, dots. **No autoplay**: the slider is configured with `autoplay=false` (corrected in Stage 4; this table first said it autoplays) |
| Animated counters | Home | Count up from 0 when scrolled into view |
| Scroll reveal animations | Home, Services | SP "wow" fade-ins (800 ms) |
| Accordion | About | Mission / Vision / Values, one open at a time |
| Bio pop-ups | About | Magnific Popup with an inline zoom effect |
| Typing headline | Services | "COPY" types and deletes in a loop |
| Book carousel | Services | 4 images with dots, autoplay |
| Contact form | Contact pages | Validation, privacy checkbox, email send |
| Search | Off-canvas menu | Joomla Smart Search |
| tel / mailto | Off-canvas menu | `tel:+254706671468`, `mailto:info@vineyardttc.co.ke` |
| Scroll-to-top | all pages | Fades in after scrolling |

## 6. Issues found on the live site (decisions needed)

| ID | Issue | Proposed handling |
| --- | --- | --- |
| I-1 | Main-menu **"Contact Us" (`/index.php/contact`) returns a 403 permission error.** | Point the reconstructed "Contact Us" item at the working contact page, and redirect `/index.php/contact` there. This fixes a defect and does not change the design. **Please confirm.** |
| I-2 | The only Vineyard Insights article, "The Making of a Legacy: First Steps in the Trump Era", has a body that is **template demo text** about video games and cassette tapes. It is unrelated to the organisation. | The brief says to keep content, so the default is to reproduce it verbatim. **Please confirm whether to keep it, or omit it and leave Insights empty.** |
| I-3 | Social icons (Facebook, Twitter/X, YouTube, LinkedIn, Instagram) link to `#`. No real profile URLs exist. | Reproduce as-is (links to `#`) unless real URLs are provided. |
| I-4 | No WhatsApp link exists; "Just WhatsApp to us: +254 706 671 468." is plain text. The brief asks for `wa.me` links. | Make that number a link to `https://wa.me/254706671468` with the same visual styling (no visible change). **Please confirm.** |
| I-5 | Duplicate pages: `/index.php/home2` duplicates Home; `/index.php/contact2` duplicates Contact. | Serve one canonical page each and redirect the duplicates (301). |
| I-6 | The Joomla login link, search page and contact-category list are CMS internals with no content. | Not reconstructed. Redirect to Home or Contact. The off-canvas search box needs a decision: drop it, or implement a simple site search. |
| I-7 | Every page has the same meta description, and there is no canonical tag or sitemap. | Keep the original titles and description; add a canonical tag and sitemap as the brief requires. |
| I-8 | Spelling in the original ("Practioners", "focuse", "Counseling/Counselling" mixed, "a successful … professionals"). | Preserved verbatim, per the brief. |
| I-9 | Contact-form recipient address is not visible from outside. | Default to info@vineyardttc.co.ke. **Confirm, and choose an email-sending service** (e.g. Resend, SMTP from the current host). |
| I-10 | Several originals are very large (award.jpg 14 MB at 6000 × 4000, img_9063.jpg 16 MB). | Superseded in Stage 2, on the owner's instruction to add an optimised version only if it stays faithful. The six photographs over 5 MB are served as 2400 px, q90 delivery copies (PSNR 44.8–50.3 dB, visually indistinguishable); the originals are preserved in `reference/original-assets/images/`. See [asset-inventory.md](asset-inventory.md). |
| I-11 | Team-card hover social links do not match the people on the cards. Both doctors' cards link to Susan Daisy Muga's Facebook (`daisy.muga.35`) and Twitter (`daisymuga`), and to a LinkedIn profile for Favours Adeya. | Reproduced exactly as published (the content is preserved). **Flagged for the owner:** supply the correct profile URLs, or confirm removal, in `lib/content/about.ts`. |

### 6.1 Owner decisions (Stage 2/3 authorisation)

| Issue | Decision | Implemented in |
| --- | --- | --- |
| I-1 | Every "Contact Us" link goes to the working contact page; appearance and wording are unchanged; the 403 is not reproduced. | `lib/site.ts` (navigation), `proxy.ts` (`/index.php/contact` 301 → `/contact`) |
| I-2 | Keep the article in full: title, body, formatting and images, without rewriting. | `lib/content/insights.ts` (verbatim `articleBody` HTML) |
| I-3 | Keep all five icons with the same look and placement. Destinations live in a central config; no invented URLs. | `lib/social.ts` (all `href: null` until verified URLs are supplied) |
| I-4 | Make the existing number clickable via `wa.me`, with no visual change and no new button. | `components/ui/WhatsAppNumber.tsx` |
| I-6 | Rebuild the off-canvas search as a functional site search over the published content, without external services. | `lib/search.ts`, `app/(site)/search/page.tsx` |
| I-9 | Contact form sends through Resend to info@vineyardttc.co.ke, server-side only, with validation, spam protection and duplicate prevention. | `lib/contact/*`. See [contact-form.md](contact-form.md). **Delivery is untested** (no API key). |

## 7. Status

- All 8 content pages captured (HTML, text, data, desktop 1440 and mobile 390 screenshots).
- All 28 site images downloaded at original resolution with no failures. See [asset-inventory.md](asset-inventory.md).
- Design tokens recorded in [design-reference.md](design-reference.md).
- Route plan in [route-mapping.md](route-mapping.md).
- The Internet Archive was offline during the audit, so historical pages (if any were removed earlier) could not be checked.
