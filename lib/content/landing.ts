import type { ImageKey } from "@/lib/images";
import { home } from "./home";
import type { Link } from "./types";

/**
 * Full-screen home "poster" (/). New copy for the redesigned landing screen; it is kept apart from
 * lib/content/home.ts, whose strings are checked against the original site by the content-fidelity test.
 * Every link here leads to a page that holds the full content.
 */
export const landing = {
  /**
   * The two hero photos and their text, from the original home slider (its buttons are left out).
   * `focus` is the CSS object-position that keeps the trainer in view however the screen crops the photo.
   */
  slides: home.hero.slides.map((slide, i) => ({
    image: slide.image as ImageKey,
    kicker: slide.kicker,
    heading: slide.heading,
    focus: ["0% 50%", "72% 40%"][i] ?? "50% 50%",
  })),
  /** Time each slide stays on screen (ms). */
  slideInterval: 6000,

  menu: {
    /** The search pill above the list; it opens the site search. */
    search: { label: "What we offer?", href: "/search" },
    items: [
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Publications", href: "/publications" },
      { label: "Vineyard Insights", href: "/vineyard-insights" },
    ] satisfies readonly Link[],
  },

  cta: { label: "Book Now", href: "/contact" },
} as const;

export type LandingSlide = (typeof landing.slides)[number];
