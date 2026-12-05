# Accessibility audit (Stage 6): WCAG 2.2 Level AA

**Date:** 4 December 2026. **Build:** local production build (`next start`).

**Methods:**
1. **axe-core 4.x** with the tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` and `best-practice`.
   - Scope: all 9 routes (including empty search and 404), at 1440 and 390, plus three interactive states (side menu open, bio pop-up open, contact form with errors).
   - Run before and after the fixes; logs are in the testing report.
2. **Lighthouse** accessibility category, mobile and desktop, every route.
3. **Scripted keyboard tests** in Chrome, Edge and Firefox (`regress.mjs`): Tab order, focus trap, Escape, focus return, keyboard operation of every widget.
4. **Focus-visibility scan** (`focus.mjs`): Tab through every page; for each stop, compare the focused and unfocused rendering pixel by pixel.
5. **Manual code review** of every client component's semantics and ARIA.

**Limits:** no screen-reader session (NVDA/JAWS/VoiceOver) was run, so screen-reader behaviour is inferred from the accessibility tree and ARIA, not heard. Automated tools find roughly a third of WCAG problems; the keyboard and code review cover more, but this is not a formal conformance certification.

## Verdict

**The site does not yet conform to WCAG 2.2 AA**, for one reason: **colour contrast of the brand cyan** (A-1). The original uses this palette, and Stage 4 was required to preserve it, so changing it needs the owner's decision. Every other automated violation found was fixed. All keyboard and screen-reader-semantics checks pass.

## Findings

Severity: **High** (blocks a WCAG AA success criterion for many users or pages), **Medium**, **Low**, **Info**.

| ID | Finding | WCAG | Severity | Affected | Status |
| --- | --- | --- | --- | --- | --- |
| A-1 | Brand cyan fails text contrast | 1.4.3 (AA) | **High** | Every page | **Open: owner decision required** (see below) |
| A-2 | Book carousel autoplays indefinitely; the only pause was keyboard focus | 2.2.2 (A) | Medium | Services | **Fixed** |
| A-3 | Side menu (`role="dialog" aria-modal="true"`) did not keep Tab focus inside; focus walked into the hidden page behind | 2.4.3 (A) | Medium | All pages | **Fixed** |
| A-4 | Carousel dots: 12 px targets 22 px apart | 2.5.8 (AA) | Medium | Services | **Fixed** |
| A-5 | Carousel dots' focus outline was clipped by `overflow: hidden`, so focus was invisible | 2.4.7 (AA) | Medium | Services | **Fixed** |
| A-6 | `aria-label` on `<a>` without `href` (unconfigured social icons): prohibited ARIA, name may be dropped | 4.1.2 (A) | Medium | Side menu | **Fixed** |
| A-7 | No level-one heading on About, Insights, Contact, Search | 1.3.1 (best practice) | Low | 4 pages | **Fixed** |
| A-8 | Footer headings h3 directly after the page h1 (skipped level) | 1.3.1 (best practice) | Low | All pages | **Fixed** |
| A-9 | 404 page had no `main` landmark; the scroll-to-top button sat outside all landmarks | 1.3.1 (best practice) | Low | 404, all pages | **Fixed** |
| A-10 | Kicker lines (small coloured line above section titles) are h6 elements under h2 headings, skipping levels | 1.3.1 (best practice) | Low | Home, Services, About | Open (original markup; see below) |
| A-11 | Hero buttons read "LEARN MORE" | 2.4.4 (A), satisfied in context | Info | Home | Accepted |
| A-12 | Form fields' focus ring is Bootstrap's light blue (`#86b7fe` border plus a 25 % blue glow) | 2.4.7 (AA) satisfied; 2.4.13 (AAA) not met | Info | Contact, search | Accepted (original look) |

### A-1. Colour contrast of the brand cyan (High, owner decision)

axe and Lighthouse report these pairs on every page. They are identical on the original site.

| Where | Foreground / background | Ratio | Needed |
| --- | --- | --- | --- |
| Page banner title, breadcrumbs ("You are here", Home / …) | white on `#00aeef` | 2.52:1 | 4.5:1 (3:1 for the 24 px title) |
| Breadcrumb current page | `#cceffc` (white at 80 %) on `#00aeef` | 2.08:1 | 4.5:1 |
| Active main-menu and side-menu item, search-result titles, "404" | `#00aeef` on white | 2.52:1 | 4.5:1 (3:1 for the 96 px "404") |
| Hero "LEARN MORE" button, Services/About buttons ("Learn More") | white on `#4eaac8` | 2.65:1 | 4.5:1 |
| Services numbered circles (1, 2, 3) | white on `#4eabca` | 2.62:1 | 4.5:1 |

- **Root cause:** the original Helix Ultimate theme colour `#00aeef` and the SP Page Builder button colour `#4eaac8` are too light for white text, or as text on white.
- **Why it is not fixed:** the Stage 4 and Stage 6 briefs require preserving the original colours ("Do not unnecessarily change … colours"). Correcting contrast changes the brand palette across the whole site, so it is the owner's decision.
- **Smallest fix that would pass**, for the owner to approve:
  - Darken the cyan to **`#0077a8`** (5.0:1 with white) for the banner, breadcrumbs, active menu item and links.
  - Darken the button blue to **`#2f7f99`** (4.55:1 with white).
  - Keep hover states and everything else as now.
  - Each is a one-line token change in `app/globals.css` / `app/sppb.css`.
- **Retest:** not applicable until a decision is made.

### A-2. Carousel autoplay without a pause control (Medium, fixed)

- **Root cause:** the Services book carousel moves every 4.5 s indefinitely. WCAG 2.2.2 requires a way to pause moving content that starts automatically and lasts more than 5 seconds.
- **Resolution** (`components/sppb/ImageCarousel.tsx`):
  - It pauses while the mouse is over it, and while it has keyboard focus (as before).
  - A **"Pause carousel" / "Play carousel" button** stops it for good. The button is the first focus stop in the carousel and is visually hidden until focused, so the original look is unchanged for mouse users.
  - Autoplay stays off when the visitor prefers reduced motion.
- **Retest** (Chrome, Edge, Firefox): hover pauses; the button is reached with Tab, visible when focused, and stops autoplay after focus leaves; reduced motion stops autoplay.
- **Residual note:** mouse-only visitors pause by hovering; a permanently visible pause button would be the most robust option if the owner accepts a visual addition.

### A-3. Side-menu focus trap (Medium, fixed)

- **Root cause:** `OffCanvas.tsx` moved focus into the panel and handled Escape, but Tab could leave the modal dialog into the page underneath.
- **Resolution:** Tab and Shift+Tab now wrap within the panel's focusable elements while it is open.
- **Retest:** 25 consecutive Tabs and a Shift+Tab stay inside the menu; Escape closes it; focus returns to the Menu button. Passed in all three browsers.

### A-4 and A-5. Carousel dot targets and focus outline (Medium, fixed)

- **Root cause:** each dot `li` had `overflow: hidden` (to round the inner square), which clipped the button's `outline`. The 12 px dots were 22 px apart, so their 24 px target circles overlapped (WCAG 2.5.8 spacing exception not met).
- **Resolution:**
  - The rounding is done with `border-radius: inherit` instead of clipping, so the 2 px `#373bff` focus outline shows.
  - Each button gets an invisible 24 × 24 px hit area.
  - Dot spacing goes from 10 px to 12 px between dots: a 1 px change per side, the only visible change in Stage 6, confirmed by pixel comparison.
- **Retest:** axe `target-size` passes; the focus-visibility scan shows a visible indicator on every dot.

### A-6. Unconfigured social icons (Medium, fixed)

- **Root cause:** icons for profiles that are not configured yet were `<a>` elements without `href`, carrying `aria-label`. An `<a>` without `href` has no role, so the label is prohibited and may not be announced.
- **Resolution:** they are now `<span role="img" aria-label="Facebook (link not yet available)">`, with the same appearance. They are not links and not focusable. Once a URL is configured in `lib/social.ts`, each becomes a real link automatically.
- **Retest:** axe `aria-prohibited-attr` passes.

### A-7 to A-9. Headings and landmarks (Low, fixed)

- **Page banners:** the banner title in `PageTitle.tsx` is now an h1, keeping the explicit 24 px / 500 styling; the article keeps an h2 banner under its own h1. The search page's hidden form heading is an h1.
- **Footer:** column titles are h2 (explicitly styled, so they look the same).
- **Landmarks:** the 404 page is wrapped in `<main>`, and the scroll-to-top link is inside `<footer>`.
- **Retest:** full-page pixel comparison with the Stage 4 build shows no change on any page; axe `page-has-heading-one`, `landmark-one-main` and `region` pass.

### A-10. Kicker h6 elements (Low, open)

- The small lines above section titles (for example "Why choose us", "What we offer") are h6 elements under h2 titles, exactly as on the original. axe flags this as a level skip (best practice; not a WCAG failure on its own).
- Changing them to styled paragraphs is a semantic-only fix with no visual change. It is recommended for a later pass, together with SEO-9 (h1 use on Home and Services).

### A-11. "LEARN MORE" links (Info)

Lighthouse's `link-text` audit flags the generic wording. Each button sits directly under its slide's heading, so WCAG 2.4.4 (Link Purpose, In Context) is met. The original wording is kept.

### A-12. Form focus ring (Info)

Inputs show Bootstrap's focus style: the border turns `#86b7fe` and a light blue glow appears. The change is visible, so 2.4.7 is met, but it is low contrast against white (2.4.13 Focus Appearance is AAA). It is kept as the original design.

## Checks that passed

| Area | Result |
| --- | --- |
| **Landmarks and structure** | `header`, `nav` ("Main Navigation"), `main`, `footer` on every page; one `main`; side menu is `role="dialog"` with `aria-modal` and a label |
| **Page titles** | Unique and meaningful on every route (see [seo-audit.md](seo-audit.md)) |
| **Language** | `<html lang="en-GB">` |
| **Keyboard operation** | Every interactive element is reachable and operable by keyboard: menu, side menu, search, hero arrows and dots (arrow keys too), accordion, "Learn More" pop-ups, carousel dots and pause button, form fields, share links, scroll-to-top. No keyboard trap outside the intended modal traps |
| **Escape and focus return** | Escape closes the side menu and the bio pop-ups (native `<dialog>`); focus returns to the button that opened them |
| **Accessible names** | All icon-only buttons and links have names ("Menu", "Close Off-canvas", "Next", "Previous", "Go to slide n", "Share on Facebook", "Scroll to top", …). No `button-name`, `link-name` or `image-alt` violations |
| **Expanded state** | Accordion headings are buttons with `aria-expanded` and `aria-controls`; closed panels are `inert`. The menu button has `aria-expanded` |
| **Carousels** | Both use `role="region"` with `aria-roledescription="carousel"` and a label. Slides are groups labelled "n of N"; hidden slides are `aria-hidden` (and `inert` in the hero); the current dot has `aria-current` |
| **Forms** | Every field has a `<label for>`. Required fields are marked "*" with the legend "* Required field" and the `required` attribute. Errors set `aria-invalid` and `aria-describedby` pointing at the message; focus moves to the first invalid field; the summary is announced through `role="alert"` (errors) or `role="status"` (success). Values are kept after a failed send. The privacy checkbox group is labelled by its legend |
| **Images** | All content images have alt text; decorative ones use `alt=""` |
| **Reduced motion** | `prefers-reduced-motion: reduce` disables reveal animations (content visible at once), counters (final values shown), the typing headline, slide transitions and carousel autoplay. Verified in Chrome, Edge and Firefox |
| **Reflow and zoom** | No horizontal scrolling at 320–1920 px (the 320 px width equals 1280 px at 400 % zoom); text uses rem/px with no fixed-height clipping found |
| **Touch targets** | No `target-size` violations after A-4 |
