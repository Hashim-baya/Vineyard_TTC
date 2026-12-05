import { formatLabels, type BookFormat } from "@/lib/content/books";
import { contact } from "@/lib/site";

/** WhatsApp chat with the order prefilled ("Hello Vineyard, I would like to order …"). */
export function whatsappOrderHref(title: string, format?: BookFormat) {
  const text = `Hello Vineyard, I would like to order "${title}"${format ? ` (${formatLabels[format]})` : ""}.`;
  return `${contact.whatsappHref}?text=${encodeURIComponent(text)}`;
}
