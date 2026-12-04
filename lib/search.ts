import { about } from "./content/about";
import { contactForm, contactPage } from "./content/contact";
import { home } from "./content/home";
import { articles, insights } from "./content/insights";
import { services } from "./content/services";
import { clients, whatsappBlock } from "./content/shared";
import { plain } from "./content/types";
import { contact, site } from "./site";

/**
 * Site search over the reconstructed site's published content. No external service:
 * the index is built from the same content modules the pages render, so results always match the pages.
 */

export type SearchDocument = { title: string; url: string; text: string };
export type SearchResult = { title: string; url: string; excerpt: string; score: number };

const stripHtml = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");

const join = (...parts: (string | readonly string[] | undefined)[]) =>
  parts
    .flat()
    .filter(Boolean)
    .join(" \n ");

export function buildIndex(): SearchDocument[] {
  return [
    {
      title: home.title,
      url: "/",
      text: join(
        home.hero.slides.flatMap((s) => [s.kicker, s.heading]),
        home.features.flatMap((f) => [f.title, f.text]),
        home.whyChooseUs.kicker,
        home.whyChooseUs.heading,
        home.whyChooseUs.items.flatMap((i) => [i.title, i.text]),
        home.whoWeAre.kicker,
        home.whoWeAre.heading,
        home.whoWeAre.text,
        home.whatWeOffer.kicker,
        home.whatWeOffer.heading,
        home.whatWeOffer.cards.flatMap((c) => [c.title, c.text]),
        home.counters.items.map((c) => `${c.value} ${c.label}`),
        home.bookSession.kicker,
        plain(home.bookSession.heading),
        home.bookSession.text,
        whatsappBlock.lead,
        whatsappBlock.number,
        clients.heading,
      ),
    },
    {
      title: about.title,
      url: "/about",
      text: join(
        about.intro.kicker,
        about.intro.heading,
        about.intro.text,
        about.award.caption,
        about.accordion.flatMap((a) => [a.title, ...(a.paragraphs ?? []), ...(a.list ?? [])]),
        about.team.heading,
        about.team.text,
        about.team.members.flatMap((m) => [m.name, m.role, ...m.bio.paragraphs, ...m.bio.list]),
      ),
    },
    {
      title: services.title,
      url: "/services",
      text: join(
        services.hero.heading,
        services.whatWeOffer.kicker,
        services.whatWeOffer.heading,
        services.whatWeOffer.items.flatMap((i) => [i.title, plain(i.text)]),
        services.keyFocus.kicker,
        services.keyFocus.heading,
        services.keyFocus.items.flatMap((i) => [i.title, ...i.paragraphs]),
        services.getACopy.kicker,
        `${services.getACopy.headingBefore} ${services.getACopy.animatedWords[0]} ${services.getACopy.headingAfter}`,
      ),
    },
    {
      title: insights.title,
      url: "/vineyard-insights",
      text: join(articles.flatMap((a) => [a.title, a.category, stripHtml(a.introHtml)])),
    },
    ...articles.map((a) => ({
      title: a.title,
      url: `/vineyard-insights/${a.slug}`,
      text: join(a.category, a.publishedDisplay, a.bodyHtml.map(stripHtml)),
    })),
    {
      title: "Contact",
      url: "/contact",
      text: join(
        contactPage.bannerTitle,
        contactPage.formHeading,
        contactPage.formLegend,
        Object.values(contactForm.fields).map((f) => f.label),
        contact.phoneDisplay,
        contact.email,
        site.name,
      ),
    },
  ].map((d) => ({ ...d, text: d.text.replace(/\s+/g, " ").trim() }));
}

/** Lower-case and strip accents/typographic punctuation so "counselling’s" matches "counselling". */
export function normalise(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .toLowerCase();
}

export function tokenise(q: string): string[] {
  return normalise(q)
    .split(/[^\p{L}\p{N}+@.]+/u)
    .map((t) => t.replace(/^[.]+|[.]+$/g, ""))
    .filter((t) => t.length > 0)
    .slice(0, 10);
}

function excerptFor(text: string, terms: string[], radius = 110): string {
  const lower = normalise(text);
  let pos = -1;
  for (const t of terms) {
    const i = lower.indexOf(t);
    if (i !== -1 && (pos === -1 || i < pos)) pos = i;
  }
  if (pos === -1) return text.slice(0, radius * 2).trimEnd() + (text.length > radius * 2 ? " …" : "");
  const start = Math.max(0, pos - radius);
  const end = Math.min(text.length, pos + radius);
  return (start > 0 ? "… " : "") + text.slice(start, end).trim() + (end < text.length ? " …" : "");
}

/** All terms must appear (AND). Title hits outrank body hits; more occurrences rank higher. */
export function search(query: string, index: SearchDocument[] = defaultIndex()): SearchResult[] {
  const terms = tokenise(query);
  if (terms.length === 0) return [];
  const results: SearchResult[] = [];
  for (const doc of index) {
    const title = normalise(doc.title);
    const text = normalise(doc.text);
    let score = 0;
    let all = true;
    for (const t of terms) {
      const inTitle = title.includes(t);
      const count = text.split(t).length - 1;
      if (!inTitle && count === 0) {
        all = false;
        break;
      }
      score += (inTitle ? 10 : 0) + Math.min(count, 10);
    }
    if (all) results.push({ title: doc.title, url: doc.url, excerpt: excerptFor(doc.text, terms), score });
  }
  return results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
}

let cached: SearchDocument[] | undefined;
function defaultIndex(): SearchDocument[] {
  return (cached ??= buildIndex());
}
