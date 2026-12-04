import type { ImageKey } from "@/lib/images";

/** "Our Clients" logo strip (Home and About). Original order. */
export const clients = {
  heading: "Our Clients",
  logos: ["clientTreasury", "clientKpc", "clientApk", "clientKenasa"] as const satisfies readonly ImageKey[],
} as const;

/** "Just WhatsApp to us:" block (Home "Book session" and Services "Get a copy"). */
export const whatsappBlock = {
  lead: "Just WhatsApp to us:",
  /** Shown exactly like this on the original, including the full stop. */
  number: "+254 706 671 468.",
} as const;

/** Breadcrumb lead-in used on inner Joomla pages. */
export const breadcrumbLead = "You are here:";
