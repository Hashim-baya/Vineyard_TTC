import { describe, expect, it } from "vitest";
import { buildIndex, normalise, search, tokenise } from "@/lib/search";

describe("site search", () => {
  const index = buildIndex();

  it("indexes every published page and the article", () => {
    expect(index.map((d) => d.url).sort()).toEqual(
      ["/", "/about", "/contact", "/services", "/vineyard-insights", "/vineyard-insights/the-making-of-a-legacy-first-steps-in-the-trump-era"].sort(),
    );
    for (const d of index) expect(d.text.length).toBeGreaterThan(50);
  });

  it("normalises case, accents and typographic quotes; tokenises on punctuation", () => {
    expect(normalise("COUNSELLING’s Café")).toBe("counselling's cafe");
    expect(tokenise("Counsell-ING  Café")).toEqual(["counsell", "ing", "cafe"]);
    expect(tokenise("  The  COUNSELLING!! ")).toContain("counselling");
    expect(tokenise("   ")).toEqual([]);
  });

  it("finds counselling content with titles, urls and highlighted-ready excerpts", () => {
    const r = search("counselling", index);
    expect(r.length).toBeGreaterThan(0);
    for (const hit of r) {
      expect(hit.title).toBeTruthy();
      expect(hit.url.startsWith("/")).toBe(true);
      expect(hit.excerpt.toLowerCase()).toContain("counselling");
    }
  });

  it("finds the article by a word from its title", () => {
    expect(search("legacy", index)[0].url).toBe("/vineyard-insights/the-making-of-a-legacy-first-steps-in-the-trump-era");
  });

  it("requires every term (AND)", () => {
    expect(search("counselling zzzqqq", index)).toEqual([]);
  });

  it("returns nothing for empty or unknown queries", () => {
    expect(search("", index)).toEqual([]);
    expect(search("xyzzyplugh", index)).toEqual([]);
  });

  it("orders results by score", () => {
    const r = search("training", index);
    for (let i = 1; i < r.length; i++) expect(r[i - 1].score).toBeGreaterThanOrEqual(r[i].score);
  });
});
