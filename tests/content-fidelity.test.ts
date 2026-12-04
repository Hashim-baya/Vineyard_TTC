/**
 * Content fidelity: every piece of copy in lib/content and lib/site must appear verbatim in the captures of
 * the original site (reference/pages, reference/states). Only wording that is new by design is exempt,
 * and it is listed explicitly below.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { about } from "@/lib/content/about";
import { contactForm, contactPage } from "@/lib/content/contact";
import { home } from "@/lib/content/home";
import { articles, insights } from "@/lib/content/insights";
import { searchText } from "@/lib/content/search";
import { services } from "@/lib/content/services";
import { breadcrumbLead, clients, whatsappBlock } from "@/lib/content/shared";
import { contact, footer, footerNav, mainNav, site } from "@/lib/site";

const REF = path.resolve(__dirname, "../reference");

const decode = (s: string) =>
  s
    .replace(/&nbsp;|&#160;| /g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&ndash;/g, "–")
    .replace(/&rsquo;/g, "’")
    .replace(/&hellip;/g, "…");
const norm = (s: string) => decode(s).replace(/\s+/g, " ").trim();

function buildCorpus() {
  const parts: string[] = [];
  for (const dir of fs.readdirSync(path.join(REF, "pages"))) {
    const d = path.join(REF, "pages", dir);
    const raw = fs.readFileSync(path.join(d, "page.html"), "utf8");
    const html = raw.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ");
    parts.push(fs.readFileSync(path.join(d, "text.txt"), "utf8"));
    parts.push(html.replace(/<[^>]+>/g, "")); // inline tags removed (keeps "yourself</strong>," together)
    parts.push(html.replace(/<[^>]+>/g, " ")); // tags as spaces (keeps "-<br>1.The" apart)
    parts.push(raw); // raw HTML incl. joomla-script-options (client-side validation strings)
  }
  const states = JSON.parse(fs.readFileSync(path.join(REF, "states/states.json"), "utf8"));
  const walk = (v: unknown): void => {
    if (typeof v === "string") {
      parts.push(v, v.replace(/<[^>]+>/g, ""), v.replace(/<[^>]+>/g, " "));
    } else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(states);
  return norm(parts.join(" \u0000 "));
}
const corpus = buildCorpus();

/** Collects copy strings from a content object, skipping non-copy fields (links, image keys, icons, ids). */
const SKIP_KEYS = new Set(["href", "image", "icon", "logos", "carousel", "slug", "published", "social", "background", "url", "number", "overlay"]);
function collect(value: unknown, out: string[] = [], key = ""): string[] {
  if (SKIP_KEYS.has(key)) return out;
  if (typeof value === "string") {
    if (value.trim()) out.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((v) => collect(v, out));
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if ("br" in (value as object) && k === "br") continue;
      collect(v, out, k);
    }
  }
  return out;
}

function expectAllInOriginal(label: string, strings: string[]) {
  const missing = strings.filter((s) => !corpus.includes(norm(s)));
  expect(missing, `${label}: strings not found verbatim on the original site`).toEqual([]);
}

describe("content matches the original site verbatim", () => {
  it("site identity, contact details, navigation, footer", () => {
    expectAllInOriginal("site", [
      site.name,
      site.description,
      contact.phoneDisplay,
      contact.email,
      ...mainNav.map((n) => n.label),
      ...footerNav.map((n) => n.label),
      footer.informationHeading,
      footer.quickLinksHeading,
      footer.copyright(2026),
      breadcrumbLead,
    ]);
  });

  it("home", () => expectAllInOriginal("home", collect(home)));
  it("about (including accordion and team pop-ups)", () => expectAllInOriginal("about", collect(about)));
  it("services", () => expectAllInOriginal("services", collect(services)));
  it("shared blocks", () => expectAllInOriginal("shared", [...collect(clients), ...collect(whatsappBlock)]));

  it("vineyard insights and the article (HTML verbatim)", () => {
    expectAllInOriginal("insights", collect(insights));
    for (const a of articles) {
      expectAllInOriginal("article meta", [a.title, a.category, a.publishedDisplay, `Hits: ${a.hits}`]);
      expectAllInOriginal("article html", [a.introHtml, ...a.bodyHtml]);
      expect(corpus).toContain(`datetime="${a.published}"`);
    }
  });

  it("contact page and form (original wording only)", () => {
    const { success, sending, failure, tooFast, rateLimited, ...original } = contactForm.messages;
    void success; // Joomla's standard COM_CONTACT_EMAIL_THANKS string; not observable without sending mail
    void sending;
    void failure;
    void tooFast;
    void rateLimited; // new wording by design
    expectAllInOriginal("contact", [
      ...collect(contactPage),
      ...Object.values(contactForm.fields).map((f) => f.label),
      contactForm.consent.legend,
      contactForm.consent.label,
      contactForm.submit,
      ...collect(original),
    ]);
  });

  it("search page (original Joomla Smart Search wording only)", () => {
    expectAllInOriginal("search", [
      searchText.placeholder,
      searchText.label,
      searchText.formHeading,
      searchText.termsLabel,
      searchText.button,
      searchText.noResultsHeading,
      searchText.noResults("counselling"),
    ]);
  });

  it("team-card social links are the original URLs", () => {
    const urls = about.team.members.flatMap((m) => Object.values(m.social));
    expectAllInOriginal("team social links", urls);
  });

  it("no team card links to another person's social accounts (Stage 4 decision, audit I-11)", () => {
    const [susan, adeya, saida] = about.team.members;
    const susanUrls = Object.values(susan.social);
    expect(susanUrls).toHaveLength(3);
    for (const doctor of [adeya, saida]) {
      for (const url of Object.values(doctor.social)) expect(susanUrls).not.toContain(url);
    }
    expect(Object.values(saida.social)).not.toContain(adeya.social.linkedin);
    expect(adeya.social).toEqual({ linkedin: "https://www.linkedin.com/in/favours-adeya-60a800184" });
  });

  it("home counter values match the original data-to attributes", () => {
    expect(home.counters.items.map((c) => c.value)).toEqual([30, 3, 3, 3]);
  });
});
