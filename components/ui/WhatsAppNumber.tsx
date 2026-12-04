import { contact } from "@/lib/site";
import { whatsappBlock } from "@/lib/content/shared";

/**
 * The original "+254 706 671 468." text, made clickable (owner decision): opens a WhatsApp chat via wa.me.
 * It inherits the surrounding heading's colour and size, so it looks exactly as before.
 */
export function WhatsAppNumber() {
  return (
    <a
      href={contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with us on WhatsApp: ${contact.phoneDisplay}`}
      style={{ color: "inherit" }}
    >
      {whatsappBlock.number}
    </a>
  );
}
