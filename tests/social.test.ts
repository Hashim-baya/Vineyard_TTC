import { describe, expect, it } from "vitest";
import { isConfigured, socialLinks } from "@/lib/social";

describe("social links config", () => {
  it("keeps the five original icons in the original order", () => {
    expect(socialLinks.map((s) => s.network)).toEqual(["facebook", "x", "youtube", "linkedin", "instagram"]);
  });
  it("contains no invented URLs (none were published on the original site)", () => {
    expect(socialLinks.every((s) => s.href === null)).toBe(true);
  });
  it("only accepts https URLs as configured", () => {
    const base = { network: "facebook", label: "Facebook" } as const;
    expect(isConfigured({ ...base, href: "https://facebook.com/x" })).toBe(true);
    expect(isConfigured({ ...base, href: "#" })).toBe(false);
    expect(isConfigured({ ...base, href: "javascript:alert(1)" })).toBe(false);
    expect(isConfigured({ ...base, href: "http://facebook.com/x" })).toBe(false);
    expect(isConfigured({ ...base, href: null })).toBe(false);
  });
});
