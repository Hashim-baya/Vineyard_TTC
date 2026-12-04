import { Fragment } from "react";
import type { Rich } from "@/lib/content/types";

/** Renders rich content segments: plain text, <strong> and <br> exactly where the original had them. */
export function RichText({ value }: { value: Rich }) {
  if (typeof value === "string") return <>{value}</>;
  return (
    <>
      {value.map((s, i) =>
        typeof s === "string" ? <Fragment key={i}>{s}</Fragment> : "b" in s ? <strong key={i}>{s.b}</strong> : <br key={i} />,
      )}
    </>
  );
}
