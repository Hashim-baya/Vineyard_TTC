import Link from "next/link";

/** Helix ".article-info": category / date (/ hits), 13px, separated by slashes. */
export function ArticleInfo({
  category,
  published,
  publishedDisplay,
  hits,
}: {
  category: string;
  published: string;
  publishedDisplay: string;
  hits?: number;
}) {
  const sep = "before:inline-block before:px-2 before:content-['/']";
  return (
    <div className="mb-4 flex flex-wrap">
      <span className="text-[0.813rem]">
        <Link href="/vineyard-insights" className="text-ink hover:text-[#044cd0]">
          {category}
        </Link>
      </span>
      {/* The original markup has whitespace before <time> and the hits text, rendered as a space after the "/". */}
      <span className={`text-[0.813rem] ${sep}`} title={`Published: ${publishedDisplay}`}>
        {" "}
        <time dateTime={published}>{publishedDisplay}</time>
      </span>
      {hits === undefined ? null : <span className={`text-[0.813rem] ${sep}`}> Hits: {hits}</span>}
    </div>
  );
}
