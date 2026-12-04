/** Inline rich text: plain strings, or segments where `{ b }` is bold (the original's <strong>). */
export type RichSegment = string | { b: string } | { br: true };
export type Rich = string | readonly RichSegment[];

export type Link = { label: string; href: string };

/** Flatten rich text to plain text (used by search and by the content-fidelity tests). */
export function plain(r: Rich): string {
  if (typeof r === "string") return r;
  return r.map((s) => (typeof s === "string" ? s : "b" in s ? s.b : "\n")).join("");
}
