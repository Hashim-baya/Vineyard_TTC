import type { Metadata } from "next";
import Link from "next/link";
import { RichText } from "@/components/sections/RichText";
import { WhatsAppNumber } from "@/components/ui/WhatsAppNumber";
import { home } from "@/lib/content/home";
import { clients, whatsappBlock } from "@/lib/content/shared";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: home.title,
  alternates: { canonical: "/" },
  openGraph: { title: home.title, url: "/" },
};

/**
 * Home. Stage 3: all original content wired in original order.
 * Stage 4 replaces this structural rendering with the faithful section layouts (slider, boxes, cards, counters).
 */
export default function HomePage() {
  return (
    <div className="container-bs py-[60px]">
      {home.hero.slides.map((s) => (
        <section key={s.heading} className="mb-8">
          <p>{s.kicker}</p>
          <h2>{s.heading}</h2>
          {s.buttons.map((b) => (
            <Link key={b.label} href={b.href} className="mr-4">
              {b.label}
            </Link>
          ))}
        </section>
      ))}
      <section className="mb-8">
        {home.features.map((f) => (
          <div key={f.title}>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        ))}
      </section>
      <section className="mb-8">
        <h6>{home.whyChooseUs.kicker}</h6>
        <h2>{home.whyChooseUs.heading}</h2>
        {home.whyChooseUs.items.map((i) => (
          <div key={i.title}>
            <h3>{i.title}</h3>
            <p>{i.text}</p>
          </div>
        ))}
      </section>
      <section className="mb-8">
        <p>{home.whoWeAre.kicker}</p>
        <h3>{home.whoWeAre.heading}</h3>
        <p>{home.whoWeAre.text}</p>
        <Link href={home.whoWeAre.button.href}>{home.whoWeAre.button.label}</Link>
      </section>
      <section className="mb-8">
        <p>{home.whatWeOffer.kicker}</p>
        <h3>{home.whatWeOffer.heading}</h3>
        {home.whatWeOffer.cards.map((c) => (
          <div key={c.title}>
            <h4>{c.title}</h4>
            <p>{c.text}</p>
          </div>
        ))}
      </section>
      <section className="mb-8">
        {home.counters.items.map((c) => (
          <p key={c.label}>
            {c.value} {c.label}
          </p>
        ))}
      </section>
      <section className="mb-8">
        <p>{home.bookSession.kicker}</p>
        <h2>
          <RichText value={home.bookSession.heading} />
        </h2>
        <p>{home.bookSession.text}</p>
        <h1>{whatsappBlock.lead}</h1>
        <h1>
          <WhatsAppNumber />
        </h1>
        <Link href={home.bookSession.button.href}>{home.bookSession.button.label}</Link>
      </section>
      <section>
        <h3>{clients.heading}</h3>
        <ul className="list-none p-0">
          {clients.logos.map((k) => (
            <li key={k}>{images[k].alt}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
