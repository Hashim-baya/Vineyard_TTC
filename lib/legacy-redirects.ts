/**
 * Maps URLs of the original Joomla site (index.php SEF URLs and system components) to the new routes.
 * Used by proxy.ts to answer with a 301 (permanent) redirect. Pure function: see tests/legacy-redirects.test.ts.
 * Mapping is documented in docs/route-mapping.md.
 */

const CONTENT: Record<string, string> = {
  "": "/",
  home2: "/",
  about: "/about",
  services: "/services",
  "vineyard-insights": "/vineyard-insights",
  contact: "/contact", // was a 403 on the original; owner decision: go to the working contact page
  contact2: "/contact",
};

/**
 * Returns the new path (with any query string to keep), or null if the URL is not a legacy URL.
 * `pathname` must be decoded; `search` includes the leading "?" or is empty.
 */
export function legacyRedirect(pathname: string, search: string): string | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  const params = new URLSearchParams(search);

  // Joomla administrator / login: there is no CMS any more.
  if (/^\/administrator(\/|$)/i.test(path)) return "/";

  if (!/^\/index\.php(\/|$)/i.test(path)) {
    // Non-SEF query URLs on "/" (e.g. /?option=com_content…) are handled below via index.php semantics.
    if (path === "/" && params.has("option")) return legacyRedirect("/index.php", search);
    return null;
  }

  const rest = path.replace(/^\/index\.php\/?/i, "");
  const segments = rest.split("/").filter(Boolean).map((s) => s.toLowerCase());

  // Search (Smart Search and classic search): keep the query term only.
  if (segments[0] === "component" && (segments[1] === "finder" || segments[1] === "search")) {
    const q = params.get("q") ?? params.get("searchword") ?? "";
    return q ? `/search?q=${encodeURIComponent(q)}` : "/search";
  }
  if (segments[0] === "component" && segments[1] === "users") return "/";
  if (segments[0] === "component" && segments[1] === "content") return "/";
  if (segments[0] === "component" && segments[1] === "contact") return "/contact";

  // Vineyard Insights article: /index.php/vineyard-insights/<slug>
  if (segments[0] === "vineyard-insights" && segments.length === 2) return `/vineyard-insights/${segments[1]}`;

  if (segments.length <= 1) {
    const key = segments[0] ?? "";
    // Non-SEF component URLs: /index.php?option=com_contact…, /index.php?option=com_content…
    if (key === "" && params.has("option")) {
      const option = params.get("option");
      if (option === "com_contact") return "/contact";
      if (option === "com_finder" || option === "com_search") {
        const q = params.get("q") ?? params.get("searchword") ?? "";
        return q ? `/search?q=${encodeURIComponent(q)}` : "/search";
      }
      return "/";
    }
    // Feed URLs have no equivalent: send readers to the page itself.
    if (key in CONTENT) return CONTENT[key];
  }

  // Unknown index.php URL: strip index.php and let the router 404 if nothing exists there.
  return "/" + segments.join("/");
}
