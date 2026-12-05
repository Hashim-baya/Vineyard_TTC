import { landing } from "@/lib/content/landing";
import { site } from "@/lib/site";
import s from "./Poster.module.css";
import { PosterCta } from "./PosterCta";
import { PosterHero } from "./PosterHero";
import { PosterMenu } from "./PosterMenu";
import { PosterTopBar } from "./PosterTopBar";

/** The home screen: a single, non-scrolling poster whose links lead to the full pages. */
export function Poster() {
  return (
    <div className={s.poster}>
      {/* The page heading: not shown on the poster, but read by screen readers and search engines. */}
      <h1 className="visually-hidden">{site.name}</h1>
      <PosterTopBar />
      <PosterHero slides={landing.slides} interval={landing.slideInterval} />
      <PosterMenu search={landing.menu.search} items={landing.menu.items} />
      <PosterCta cta={landing.cta} />
    </div>
  );
}
