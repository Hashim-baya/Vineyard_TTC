import { faFacebook, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { faStar } from "@fortawesome/free-regular-svg-icons";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleInfo } from "@/components/blog/ArticleInfo";
import { Breadcrumbs, PageTitle } from "@/components/layout/PageTitle";
import { Icon } from "@/components/ui/Icon";
import { articles, getArticle, insights } from "@/lib/content/insights";
import { images } from "@/lib/images";
import { site } from "@/lib/site";
import { sharedOpenGraph } from "@/lib/seo";

/** All articles are prerendered at build time. Unknown slugs get a real 404 (see proxy.ts and notFound()). */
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
    openGraph: {
      ...sharedOpenGraph,
      title: a.title,
      url,
      type: "article",
      publishedTime: a.published,
    },
  };
}

/**
 * Article: Helix Ultimate "article-details" layout. Full image, title, info line, the ratings row with
 * share buttons, then the original body verbatim (owner decision: preserve in full).
 * The rating is shown as on the original (five empty stars, "(0)") but is read-only: no rating submission or
 * storage is implemented. The original has no previous/next article navigation (it is the only article).
 */
export default function ArticlePage({ params }: PageProps<"/vineyard-insights/[slug]">) {
  // The banner is shared by every article; only the URL-specific parts read `params`, inside Suspense, so the
  // route keeps a shared App Shell for instant client navigations (Partial Prefetching / Cache Components).
  return (
    <>
      <PageTitle
        as="h2"
        title={insights.title}
        breadcrumb={
          <Suspense fallback={<Breadcrumbs crumbs={baseCrumbs} />}>
            <ArticleBreadcrumbs params={params} />
          </Suspense>
        }
      />
      <section className="py-[100px]">
        <div className="container-bs">
          <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
            <ArticleDetails params={params} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

const baseCrumbs = [
  { label: "Home", href: "/" },
  { label: insights.title, href: "/vineyard-insights" },
] as const;

async function ArticleBreadcrumbs({ params }: { params: PageProps<"/vineyard-insights/[slug]">["params"] }) {
  const { slug } = await params;
  const a = getArticle(slug);
  return <Breadcrumbs crumbs={a ? [...baseCrumbs, { label: a.title, href: null }] : baseCrumbs} />;
}

async function ArticleDetails({ params }: { params: PageProps<"/vineyard-insights/[slug]">["params"] }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const img = images[a.image];
  const url = `${site.url}/vineyard-insights/${a.slug}`;
  const share = [
    {
      key: "facebook",
      title: "Facebook",
      icon: faFacebook,
      href: `https://www.facebook.com/sharer.php?u=${url}`,
    },
    {
      key: "twitter",
      title: "X (formerly Twitter)",
      icon: faXTwitter,
      href: `https://twitter.com/share?url=${url}&text=${encodeURIComponent(a.title)}`,
    },
    {
      key: "linkedin",
      title: "LinkedIn",
      icon: faLinkedin,
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${url}`,
    },
  ];

  return (
    <article className="relative">
      <figure className="m-0 mb-8">
        <Image
          src={img.src}
          width={img.width}
          height={img.height}
          alt={img.alt}
          priority
          sizes="(min-width: 1200px) 1140px, 100vw"
          className="block h-auto max-w-full rounded-[4px]"
        />
      </figure>
      <div className="relative">
        <h1 className="text-[2.25rem]">{a.title}</h1>
      </div>
      <div className="mb-[10px] flex flex-wrap justify-between" />
      <ArticleInfo category={a.category} published={a.published} publishedDisplay={a.publishedDisplay} hits={a.hits} />

      <div className="mb-4 flex justify-end border-y border-[#f5f5f5] py-4">
        <div className="me-auto self-center">
          <div className="flex items-center">
            <span>Ratings</span>
            <span
              className="ml-[5px] inline-flex text-[1rem]"
              role="img"
              aria-label={`Rated 0 out of 5 (${a.ratingCount} ratings)`}
            >
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="inline-block pr-[5px]">
                  <Icon icon={faStar} />
                </span>
              ))}
            </span>
            <span className="text-[0.785rem] text-[#4c4b4b]" aria-hidden="true">
              ({a.ratingCount})
            </span>
          </div>
        </div>
        <div>
          <ul className="m-0 list-none p-0" aria-label="Share this article">
            {share.map((s, i) => (
              <li key={s.key} className={`inline-block ${i < share.length - 1 ? "mr-[14px]" : ""}`}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.title}
                  aria-label={`Share on ${s.title}`}
                  className="inline-block h-[34px] w-[34px] rounded-full border border-[#ededed] text-center text-[1rem] leading-[34px] text-ink hover:bg-primary hover:text-white focus:bg-primary focus:text-white"
                >
                  <Icon icon={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        {a.bodyHtml.map((html, i) => (
          <p key={i} dangerouslySetInnerHTML={{ __html: html }} />
        ))}
      </div>
    </article>
  );
}
