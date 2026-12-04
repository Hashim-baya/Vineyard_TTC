import type { Metadata } from "next";
import { PageTitle } from "@/components/layout/PageTitle";
import { about } from "@/lib/content/about";
import { clients } from "@/lib/content/shared";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: about.title,
  alternates: { canonical: "/about" },
  openGraph: { title: about.title, url: "/about" },
};

/**
 * About. Stage 3: banner + all original content (including accordion and pop-up text) in original order.
 * Stage 4 adds the faithful layout: award image, accordion, team cards with hover social icons and pop-ups.
 */
export default function AboutPage() {
  return (
    <>
      <PageTitle title={about.title} crumbs={[{ label: "Home", href: "/" }, { label: about.title, href: null }]} />
      <div className="container-bs py-[60px]">
        <section className="mb-8">
          <p>{about.intro.kicker}</p>
          <h2>{about.intro.heading}</h2>
          <p>{about.intro.text}</p>
        </section>
        <section className="mb-8">
          <p>{about.award.caption}</p>
          {about.accordion.map((a) => (
            <div key={a.title}>
              <h3>{a.title}</h3>
              {a.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {a.list ? (
                <ul>
                  {a.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </section>
        <section className="mb-8">
          <h2>{about.team.heading}</h2>
          <p>{about.team.text}</p>
          {about.team.members.map((m) => (
            <article key={m.name} className="mb-6">
              <h3>{m.name}</h3>
              <p>{m.role}</p>
              {m.bio.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {m.bio.list.length ? (
                <ul>
                  {m.bio.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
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
    </>
  );
}
