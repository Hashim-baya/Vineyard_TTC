import { describe, expect, it } from "vitest";
import { legacyRedirect } from "@/lib/legacy-redirects";

describe("legacy Joomla URL redirects", () => {
  it.each([
    ["/index.php", "", "/"],
    ["/index.php/", "", "/"],
    ["/index.php/home2", "", "/"],
    ["/index.php/about", "", "/about"],
    ["/index.php/services", "", "/services"],
    ["/index.php/vineyard-insights", "", "/vineyard-insights"],
    ["/index.php/contact", "", "/contact"],
    ["/index.php/contact2", "", "/contact"],
    ["/index.php/About/", "", "/about"],
    [
      "/index.php/vineyard-insights/the-making-of-a-legacy-first-steps-in-the-trump-era",
      "",
      "/vineyard-insights/the-making-of-a-legacy-first-steps-in-the-trump-era",
    ],
    ["/index.php/component/finder/search", "?q=counselling&Itemid=101", "/search?q=counselling"],
    ["/index.php/component/finder/search", "", "/search"],
    ["/index.php/component/search/", "?searchword=a%20b", "/search?q=a%20b"],
    ["/index.php/component/users/login", "", "/"],
    ["/index.php/component/contact/contact/contact", "?catid=4&id=1", "/contact"],
    ["/index.php", "?option=com_contact&view=contact&id=1", "/contact"],
    ["/index.php", "?option=com_content&view=article&id=1", "/"],
    ["/", "?option=com_finder&q=book", "/search?q=book"],
    ["/administrator", "", "/"],
    ["/administrator/index.php", "", "/"],
    ["/index.php/no-such-page", "", "/no-such-page"],
  ])("%s%s → %s", (p, s, to) => {
    expect(legacyRedirect(p, s)).toBe(to);
  });

  it.each([["/"], ["/about"], ["/contact"], ["/search"], ["/vineyard-insights/x"]])("%s is not a legacy URL", (p) => {
    expect(legacyRedirect(p, "")).toBeNull();
  });
});
