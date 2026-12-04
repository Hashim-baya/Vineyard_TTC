import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/layout/PageTitle";
import { articles, insights } from "@/lib/content/insights";

export const metadata: Metadata = {
  title: insights.title,
  alternates: { canonical: "/vineyard-insights" },
  openGraph: { title: insights.title, url: "/vineyard-insights" },
};

/** Vineyard Insights (Joomla blog category). Stage 4 adds the faithful blog-card layout with the teaser image. */
export default function InsightsPage() {
  return (
    <>
      <PageTitle title={insights.title} crumbs={[{ label: "Home", href: "/" }, { label: insights.title, href: null }]} />
      <div className="container-bs py-[100px]">
        {articles.map((a) => (
          <article key={a.slug} className="mb-8">
            <h2>
              <Link href={`/vineyard-insights/${a.slug}`}>{a.title}</Link>
            </h2>
            <p>
              {a.category} / <time dateTime={a.published}>{a.publishedDisplay}</time>
            </p>
            <div dangerouslySetInnerHTML={{ __html: `<p>${a.introHtml}</p>` }} />
            <Link href={`/vineyard-insights/${a.slug}`} aria-label={`${insights.readMore} ${a.title}`}>
              {insights.readMore}
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
