import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import manifest from "@/lib/image-manifest.json";
import fidelity from "@/docs/image-fidelity.json";
import { images } from "@/lib/images";

const ROOT = path.resolve(__dirname, "..");
const ORIG = path.join(ROOT, "reference/original-assets");
const sha = (p: string) => createHash("sha256").update(fs.readFileSync(p)).digest("hex");
type Entry = { original: string; file: string; alt: string; delivery?: boolean };
const entries = Object.entries(manifest.images as Record<string, Entry>);

describe("image manifest", () => {
  it("every manifest key has generated image data", () => {
    expect(Object.keys(images).sort()).toEqual(entries.map(([k]) => k).sort());
  });

  it("covers every original image downloaded from the site", () => {
    const walk = (d: string): string[] =>
      fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
    const originals = walk(path.join(ORIG, "images"))
      .filter((f) => /\.(png|jpe?g|gif|webp|svg)$/i.test(f))
      .map((f) => "/" + path.relative(ORIG, f).split(path.sep).join("/"));
    const used = new Set(entries.map(([, e]) => e.original));
    expect(originals.filter((o) => !used.has(o))).toEqual([]);
  });

  it.each(entries)("%s: file exists with the recorded dimensions", async (key, e) => {
    const file = path.join(ROOT, "public", e.file);
    expect(fs.existsSync(file)).toBe(true);
    const meta = await sharp(file).metadata();
    expect([meta.width, meta.height]).toEqual([images[key as keyof typeof images].width, images[key as keyof typeof images].height]);
    expect(images[key as keyof typeof images].src).toBe(e.file);
  });

  it.each(entries.filter(([, e]) => !e.delivery))("%s: byte-identical to the original", (_k, e) => {
    expect(sha(path.join(ROOT, "public", e.file))).toBe(sha(path.join(ORIG, e.original)));
  });

  it.each(entries.filter(([, e]) => e.delivery))("%s: delivery copy keeps aspect ratio and fidelity (PSNR ≥ 40 dB)", async (key, e) => {
    const f = (fidelity as Record<string, { "psnr@1260px": number; "psnr@630px": number; aspectRatioDrift: number }>)[key];
    expect(f).toBeDefined();
    expect(f["psnr@1260px"]).toBeGreaterThanOrEqual(40);
    expect(f["psnr@630px"]).toBeGreaterThanOrEqual(40);
    expect(f.aspectRatioDrift).toBeLessThan(0.002);
    const o = await sharp(path.join(ORIG, e.original)).metadata();
    expect(Math.max(o.width!, o.height!)).toBeGreaterThan(2400); // the original is kept, untouched, in reference/
  });
});
