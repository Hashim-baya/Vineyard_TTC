import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/layout/PageTitle";
import { articles, getArticle, insights } from "@/lib/content/insights";

/** All articles are prerendered at build time. Unknown slugs are handled at request time and 404 via notFound(). */
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/vineyard-insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const url = `/vineyard-insights/${a.slug}`;
  return {
    title: a.title,
    alternates: { canonical: url },
    openGraph: { title: a.title, url, type: "article", publishedTime: a.published },
  };
}

/**
 * Article. Body HTML is the original articleBody, verbatim (owner decision: preserve in full).
 * Stage 4 adds the faithful article layout: full image, info line, ratings, share icons.
 */
export default async function ArticlePage({ params }: PageProps<"/vineyard-insights/[slug]">) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  return (
    <>
      <PageTitle
        title={insights.title}
        crumbs={[
          { label: "Home", href: "/" },
          { label: insights.title, href: "/vineyard-insights" },
          { label: a.title, href: null },
        ]}
      />
      <div className="container-bs py-[100px]">
        <article>
          <h1>{a.title}</h1>
          <p>
            <Link href="/vineyard-insights">{a.category}</Link> / <time dateTime={a.published}>{a.publishedDisplay}</time> / Hits: {a.hits}
          </p>
          {a.bodyHtml.map((html, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: html }} />
          ))}
        </article>
      </div>
    </>
  );
}
