# Design reference

Measured from the live site at 1440 × 900 (computed styles) and the captured template CSS: Helix Ultimate preset 5 and SP Page Builder.
The original CSS is in `reference/original-assets/`. Use it as the authority when a value here is unclear.

## Colours

| Token | Value | Used for |
| --- | --- | --- |
| Primary | `#00aeef` | Links, active menu item, title banner background, primary buttons, "Send Email" |
| Primary hover | `#044CD0` | Link hover, button hover |
| Text | `#252525` | Body text, menu items, headings |
| Page background | `#FFFFFF` | Body, header |
| Light section background (Home) | `#f6f8f9` | "Why choose us", "What we offer", "Book session" |
| Light section background (About/Services) | `#f9f9f9` | "Meet The Team", Services "What we offer", accordion headings |
| Footer background | `#171717` | `#sp-bottom` and the copyright bar |
| Footer link | `#A2A2A2`, hover `#FFFFFF` | Quick Links |
| Footer heading | `#FFFFFF`, 18 px / 700 | "Information", "Quick Links" |
| Button (SP Page Builder) | `rgb(78,170,200)` = `#4eaac8` (About: `#50abc8`), white text | ABOUT US, BOOK NOW, Learn More |
| Feature box border (Home row 1) | `1px solid #4eaac8`, radius 10 px | Counselling Psychology / Training Consultancy / Mentor & Coach |
| Offer card overlay | `linear-gradient(45deg, rgba(127,0,255,.8) 0%, rgba(225,0,255,.7) 100%)` over the photo | "What we offer for you" cards |
| Typing headline | static text `#333333`, animated word `#3366ff` | "Grab yourself a COPY…" on Services |
| Counter section | `lnr-7.jpg` with overlay `rgba(0,0,0,.6)`, white text, padding 75/75 | Home counters |
| Services hero | `trainer-9.jpg` with overlay `rgba(0,0,0,.5)`, padding 100/100 | "Our Services" |
| Off-canvas backdrop | `rgba(0,0,0,.7)` | Mobile/hamburger menu |
| Services feature titles | `#4a4a4a`, 16 px / 700 | Training Consultancy etc. |
| Person role text | `rgba(0,0,0,.4)`, 14 px / 500 | About team cards |

Exact per-section colours (borders of the "Why choose us" columns, button fills, gradients) are in the inline `<style>` blocks of `reference/pages/root/page.html` and `reference/pages/index_php_services/page.html`, keyed by `#sppb-addon-…` and `#section-id-…`. Stage 4 copies values from there rather than estimating them from screenshots.

## Typography

Single family: **Montserrat**, sans-serif (Google Fonts).

| Element | Size | Weight | Line height |
| --- | --- | --- | --- |
| Body | 16 px | 400 | 1.56 (24.96 px) |
| Main menu | 14 px | 500 | 86 px (fills header height) |
| H2 section heading | 32 px | 500 | 1.2 |
| Feature box title | 28 px | 500 | 1.2 |
| H6 kicker ("WHY CHOOSE US") | 16 px | 500 | 1.2 |
| Hero line 1 | 20 px | 400 | uppercase, white |
| Hero line 2 | per slider inline CSS (renders ≈32 px bold at 1440; the base class is 16 px) | — | uppercase, white. Exact value to be copied from `#sppb-addon-31fd8c19…` CSS in Stage 4 |
| Page-title banner heading | 24 px | 500 | white |
| Person name (About) | 16 px | 700 | `#252525` |
| Accordion heading (About) | 16 px | 400 (bold label inside) | `#000` on `#f9f9f9` |
| Counter number | 45 px | 700 | 70 px, white |
| Footer text and links | 14 px | 400 | 1.6 |
| Footer heading | 18 px | 700 | 1.2 |

## Layout

| Item | Value |
| --- | --- |
| Container | Bootstrap 5 `.container`: 1320 px max at ≥1400, 1140 at ≥1200, 960 at ≥992, 720 at ≥768, 540 at ≥576, padding 15 px |
| Header | 86 px high, white, `box-shadow: 0 0 4px rgba(0,0,0,.1)`, sticky after scroll |
| Logo | 210 × 87 (header), 300 × 124 (footer) |
| Menu breakpoint | Inline menu hidden below 992 px; hamburger always visible; off-canvas panel slides in from the right |
| Hero (Home) | 600 px high, full width |
| Section padding | typically 75 px top (varies per SP section; see inline CSS) |
| Title banner (inner pages) | `#00aeef` background, white H2 (~24 px) and breadcrumb |
| Footer | `#sp-bottom` padding 60 px top / 30 px bottom; two columns at desktop |
| Mobile | All grids collapse to one column; hero text shrinks; counters stack vertically |

## Components

- **Buttons**: `#4eaac8` fill, white text, radius 4 px, padding 8 × 12, 16 px ("ABOUT US", "Learn More"). The Home "BOOK NOW" uses radius 5 px, padding 8 × 16, 20 px. The hero has a filled "LEARN MORE" and a white "BOOK NOW" (styles from the slider inline CSS).
- **Feature boxes (Home row 1)**: `1px solid #4eaac8`, radius 10 px, centred circular icon, title 28 px / 500.
- **"Why choose us" columns**: coloured left border (teal and purple alternating, as in the screenshot). The exact colours are to be copied from the inline CSS in Stage 4.
- **Images**: radius 10 px on content photos (`consultation.jpg`, `book-now.jpg`, `award.jpg`, `img_9063.jpg`, the Services training photo). Book carousel images use radius 8 px.
- **Accordion (About)**: bordered panels, bold 14 px headings, chevron on the right, light-grey heading background.
- **Person cards (About)**: photo, white panel with name (bold) and grey role, then a "Learn More" button below.
- **Numbered items (Services)**: a blue circle containing "01/02/03" beside a 24 px title.
- **Scroll-to-top**: grey circle with an angle-up icon at the bottom right.
- **Animations**: SP "wow" fade-ins (800 ms, 100 ms delay), counter count-up, typing headline, the hero slider (no autoplay; `autoplay=false` on the original) and the autoplaying book carousel.
