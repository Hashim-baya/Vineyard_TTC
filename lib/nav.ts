import { books } from "@/lib/content/books";
import { articles } from "@/lib/content/insights";
import { contact } from "@/lib/site";

/** One dropdown entry. `external` opens in a new tab (WhatsApp); tel:/mailto: links open the phone or mail app. */
export type SubNavItem = { label: string; href: string; external?: boolean };

/**
 * Dropdown links under the main menu items, keyed by the parent's href. Each points at a real page or at a
 * section id on that page. Kept apart from `mainNav`, whose labels are checked against the original site.
 */
export const subNav: Readonly<Record<string, readonly SubNavItem[]>> = {
  "/about": [
    { label: "Who We Are", href: "/about#who-we-are" },
    { label: "Mission, Vision & Values", href: "/about#mission-vision-values" },
    { label: "Why Choose Us", href: "/about#why-choose-us" },
    { label: "Meet The Team", href: "/about#team" },
    { label: "Our Clients", href: "/about#clients" },
  ],
  "/services": [
    { label: "What We Offer", href: "/services#what-we-offer" },
    { label: "Our Key Focus Areas", href: "/services#key-focus" },
    { label: "Publications", href: "/publications" },
    { label: "Book a Session", href: "/services#book-session" },
  ],
  "/publications": [
    { label: "All Publications", href: "/publications" },
    ...books.map((b) => ({ label: b.title, href: `/publications/${b.slug}` })),
  ],
  "/vineyard-insights": [
    { label: "All Articles", href: "/vineyard-insights" },
    ...articles.map((a) => ({ label: a.title, href: `/vineyard-insights/${a.slug}` })),
  ],
  "/contact": [
    { label: "Send Us a Message", href: "/contact#contact-form" },
    { label: "Chat on WhatsApp", href: contact.whatsappHref, external: true },
    { label: `Call ${contact.phoneDisplay}`, href: contact.phoneHref },
    { label: "Email Us", href: contact.emailHref },
  ],
};
