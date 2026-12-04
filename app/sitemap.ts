import type { MetadataRoute } from "next";
import { articles } from "@/lib/content/insights";
import { site } from "@/lib/site";

/** sitemap.xml (the original site had none). Lists the published content pages on the canonical domain. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority,
  });
  return [
    page("/", 1),
    page("/about", 0.8),
    page("/services", 0.8),
    page("/vineyard-insights", 0.6),
    ...articles.map((a) => ({ ...page(`/vineyard-insights/${a.slug}`, 0.5), lastModified: a.published })),
    page("/contact", 0.7),
  ];
}
