import type { Metadata } from "next";
import { images } from "./images";
import { site } from "./site";

/**
 * Open Graph fields shared by every page. Next.js merges metadata shallowly, so a page that sets `openGraph`
 * replaces the root layout's object entirely; pages spread this in to keep site name, locale, type and image.
 * The share image is the site's own logo (no new artwork is introduced).
 */
export const sharedOpenGraph = {
  siteName: site.name,
  locale: site.locale,
  type: "website",
  images: [{ url: images.logo.src, width: images.logo.width, height: images.logo.height, alt: images.logo.alt }],
} satisfies NonNullable<Metadata["openGraph"]>;
