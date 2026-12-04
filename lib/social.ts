/**
 * Central configuration for the off-canvas menu's social icons.
 *
 * On the original site all five icons link to "#" (no account addresses were ever set).
 * Owner decision: keep the icons, their order and their appearance; do not invent URLs.
 * When a verified profile URL is available, put it in `href` below. Nothing else needs to change:
 * the icon renders as a real link once `href` is set, and as a non-navigating icon while it is null.
 */

export type SocialNetwork = "facebook" | "x" | "youtube" | "linkedin" | "instagram";

export type SocialLink = {
  network: SocialNetwork;
  /** Accessible name; matches the original aria-label ("Twitter" is now X). */
  label: string;
  /** Verified profile URL, or null while unknown. Must be https. */
  href: string | null;
};

export const socialLinks: readonly SocialLink[] = [
  { network: "facebook", label: "Facebook", href: null },
  { network: "x", label: "X", href: null },
  { network: "youtube", label: "Youtube", href: null },
  { network: "linkedin", label: "Linkedin", href: null },
  { network: "instagram", label: "Instagram", href: null },
];

/** Only https URLs are treated as configured; anything else renders as a non-navigating icon. */
export function isConfigured(link: SocialLink): link is SocialLink & { href: string } {
  return typeof link.href === "string" && /^https:\/\/\S+$/.test(link.href);
}
