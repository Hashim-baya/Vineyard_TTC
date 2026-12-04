# Asset inventory

All images were downloaded byte-for-byte from the live site on 4 December 2026, through a normal Chrome session. They are not screenshots and have not been recompressed. Originals are kept at [`reference/original-assets/`](../reference/original-assets/) in the same folder structure as on the server. In Stage 2 they will be copied unchanged into the `public/images/` locations below.

Downloads: **28 images, all returned HTTP 200, no failures.** No original image was found to be missing.

## Images

| Original path | New location | Pixels | Size | Used on (displayed size) | Original alt text |
| --- | --- | --- | --- | --- | --- |
| `/images/2021/08/27/blog12.jpg` | `public/images/blog/blog12.jpg` | 1140×641 | 75 KB | Article (1140×641); Insights (408×229) | The Making of a Legacy: First Steps in the Trump Era |
| `/images/2024/08/07/counter_icon1-140x119.png` | `public/images/icons/counter_icon1-140x119.png` | 140×119 | 3 KB | Home (80×68) | Image |
| `/images/2024/08/07/counter_icon2-100x120.png` | `public/images/icons/counter_icon2-100x120.png` | 100×120 | 3 KB | Home (60×72) | Image |
| `/images/2024/08/07/counter_icon3-140x119.png` | `public/images/icons/counter_icon3-140x119.png` | 140×119 | 4 KB | Home (80×68) | Image |
| `/images/2024/08/07/trainer-14.jpg` | `public/images/homepage/trainer-14.jpg` | 4000×1800 | 685 KB | Home (background) | — |
| `/images/2024/08/07/trainer-7.jpg` | `public/images/homepage/trainer-7.jpg` | 4000×1800 | 513 KB | Home (background) | — |
| `/images/2024/08/13/lnr-1.jpg` | `public/images/homepage/lnr-1.jpg` | 3051×1373 | 780 KB | Home (background) | — |
| `/images/2024/09/03/award.jpg` | `public/images/about/award.jpg` | 6000×4000 | 13,872 KB | About (630×420) | Image |
| `/images/2024/09/03/book.jpg` | `public/images/services/book.jpg` | 3824×4000 | 8,334 KB | Services (630×500); Services (book carousel) | — |
| `/images/2024/09/03/lnr-7.jpg` | `public/images/backgrounds/lnr-7.jpg` | 2048×922 | 220 KB | Home (background); Home (counters background) | — |
| `/images/2024/09/04/img_9063.jpg` | `public/images/services/img_9063.jpg` | 4000×6000 | 15,792 KB | Services (400×600) | Image |
| `/images/2024/09/04/trainer-9.jpg` | `public/images/backgrounds/trainer-9.jpg` | 4000×1800 | 479 KB | Services (background) | — |
| `/images/2024/09/05/adeya.jpg` | `public/images/team/adeya.jpg` | 553×658 | 171 KB | About (410×488) | Dr Favours Adeya, MBChB |
| `/images/2024/09/05/book-now.jpg` | `public/images/homepage/book-now.jpg` | 2001×1333 | 2,535 KB | Home (630×420) | Image |
| `/images/2024/09/05/consultation.jpg` | `public/images/homepage/consultation.jpg` | 2001×1333 | 1,699 KB | Home (630×420) | Image |
| `/images/2024/09/05/consulting2.jpg` | `public/images/homepage/consulting2.jpg` | 2001×1333 | 1,585 KB | Home (background) | — |
| `/images/2024/09/19/book2.jpg` | `public/images/services/book2.jpg` | 3824×4000 | 6,050 KB | Services (630×500); Services (book carousel) | — |
| `/images/2024/09/19/book3.jpg` | `public/images/services/book3.jpg` | 3824×4000 | 5,584 KB | Services (630×500); Services (book carousel) | — |
| `/images/2024/09/19/book4.jpg` | `public/images/services/book4.jpg` | 3824×4000 | 6,664 KB | Services (630×500); Services (book carousel) | — |
| `/images/2024/09/24/medical.png` | `public/images/icons/medical.png` | 428×407 | 16 KB | Home (70×67) | Image |
| `/images/2024/09/26/profile-muga.jpg` | `public/images/team/profile-muga.jpg` | 553×658 | 217 KB | About (410×488) | Susan Daisy Anyango Muga |
| `/images/2024/10/01/whatsapp-image-2024-09-27-at-11.27.03-am.jpeg` | `public/images/team/saida-salim.jpeg` | 1034×1336 | 39 KB | About (410×530) | Dr Saida Salim |
| `/images/2025/04/15/whatsapp-image-2025-01-29-at-1.38.07-pm1.jpg` | `public/images/services/training-session.jpg` | 1600×1200 | 994 KB | Services (630×473) | Image |
| `/images/KENASA.png` | `public/images/clients/KENASA.png` | 347×90 | 16 KB | About (300×78); Home (300×78) | Client 1 |
| `/images/kpc.png` | `public/images/clients/kpc.png` | 347×90 | 11 KB | About (300×78); Home (300×78) | Client 1 |
| `/images/treasury.jpg` | `public/images/clients/treasury.jpg` | 347×90 | 9 KB | About (300×78); Home (300×78) | Client 1 |
| `/images/treasury3.png` | `public/images/clients/treasury3.png` | 347×90 | 11 KB | About (300×78); Home (300×78) | Client 1 |
| `/images/vineyard-logo.png` | `public/images/branding/vineyard-logo.png` | 1004×416 | 39 KB | About (210×87); About (300×124); Article (210×87); Article (300×124); Home (210×87); Home (300×124); Insights (210×87); Insights (300×124); Services (210×87); Services (300×124) | Vineyard Transformative Training & Counseling |

Notes:
- The two WhatsApp-named files get descriptive names (`saida-salim.jpeg`, `training-session.jpg`). The image data is unchanged.
- Client logos all have the alt text "Client 1" on the original. The reconstruction keeps the images and uses the organisation names as alt text (accessibility only, nothing visible changes).
- Large originals (`award.jpg` 6000×4000, `img_9063.jpg`, the book photos) are kept at full resolution. `next/image` generates responsive sizes at request time, so the source files themselves are not recompressed.

## Fonts and icons

| Asset | Source | Plan |
| --- | --- | --- |
| Montserrat (body and headings, weights 400/500/600/700) | Google Fonts | `next/font/google` (self-hosted at build time) |
| Font Awesome 6 Free (solid, regular, brands) | `media/vendor/fontawesome-free/webfonts/*.woff2` (captured) | Reproduce the exact glyphs used (comment-medical, user-pen, list, chalkboard-user, book-open, bullhorn, angle-up, facebook, x-twitter, youtube, linkedin, instagram, bars, magnifying glass) as inline SVG from the same Font Awesome Free set (CC BY 4.0), so icons stay identical |

## Original CSS (for exact measurements)

Captured in `reference/original-assets/`: `templates/shaper_helixultimate/css/template.css`, `presets/preset5.css`, `bootstrap.min.css`, `components/com_sppagebuilder/assets/css/sppagebuilder.css`, `js_slider.css`, `magnific-popup.css`. Per-section styles generated by SP Page Builder are inline in each `reference/pages/*/page.html`.
