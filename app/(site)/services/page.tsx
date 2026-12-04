import type { Metadata } from "next";
import { RichText } from "@/components/sections/RichText";
import { WhatsAppNumber } from "@/components/ui/WhatsAppNumber";
import { services } from "@/lib/content/services";
import { whatsappBlock } from "@/lib/content/shared";

export const metadata: Metadata = {
  title: services.title,
  alternates: { canonical: "/services" },
  openGraph: { title: services.title, url: "/services" },
};

/**
 * Services. Stage 3: all original content in original order.
 * Stage 4 adds the faithful layout: image hero, icon grid, numbered focus areas, typing headline, book carousel.
 */
export default function ServicesPage() {
  const g = services.getACopy;
  return (
    <div className="container-bs py-[60px]">
      <h2>{services.hero.heading}</h2>
      <section className="mb-8">
        <p>{services.whatWeOffer.kicker}</p>
        <h2>{services.whatWeOffer.heading}</h2>
        {services.whatWeOffer.items.map((i) => (
          <div key={i.title}>
            <h3>{i.title}</h3>
            <p>
              <RichText value={i.text} />
            </p>
          </div>
        ))}
      </section>
      <section className="mb-8">
        <p>{services.keyFocus.kicker}</p>
        <h2>{services.keyFocus.heading}</h2>
        {services.keyFocus.items.map((i) => (
          <div key={i.number}>
            <span>{i.number}</span>
            <h3>{i.title}</h3>
            {i.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        ))}
      </section>
      <section>
        <p>{g.kicker}</p>
        <h2>
          {g.headingBefore} {g.animatedWords[0]} {g.headingAfter}
        </h2>
        <h2>{whatsappBlock.lead}</h2>
        <h2>
          <WhatsAppNumber />
        </h2>
      </section>
    </div>
  );
}
