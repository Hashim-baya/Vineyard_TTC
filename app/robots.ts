import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** robots.txt: allow everything public, keep search-result pages out of indexes, point to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/search"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
