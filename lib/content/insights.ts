/**
 * Vineyard Insights (blog category) and its single article.
 * Owner decision (Stage 2): the article is preserved in full and verbatim, although its body is
 * leftover template text. The HTML below is copied exactly from the original articleBody.
 * Source: reference/pages/index_php_vineyard_insights (category) and ..._the_making_of_a_legacy_... (article).
 */

export type Article = {
  slug: string;
  title: string;
  category: string;
  /** ISO timestamp from the original <time datetime>. */
  published: string;
  publishedDisplay: string;
  hits: number;
  ratingCount: number;
  image: "blogLegacy";
  /** Teaser shown on the category page (the original intro paragraph). */
  introHtml: string;
  /** Full article body, paragraph by paragraph, original inline HTML. Trusted static content. */
  bodyHtml: readonly string[];
};

export const insights = {
  title: "Vineyard Insights",
  readMore: "Read more …",
} as const;

export const articles: readonly Article[] = [
  {
    slug: "the-making-of-a-legacy-first-steps-in-the-trump-era",
    title: "The Making of a Legacy: First Steps in the Trump Era",
    category: "Blog",
    published: "2021-08-27T11:50:29+00:00",
    publishedDisplay: "27 August 2021",
    hits: 35,
    ratingCount: 0,
    image: "blogLegacy",
    introHtml: "It won’t be a bigger problem to find one video game lover in your neighbor. Since the introduction of Virtual Game.",
    bodyHtml: [
      "It won’t be a bigger problem to find one video game lover in your neighbor. Since the introduction of Virtual Game.",
      "It has been achieving great heights so far as its popularity and technological advancement are concerned. The history of video game is as interesting as a fairy tale. The quality of today’s video game was not at all there when video game first conceptualized and played ever.",
      "<strong>If you are looking at blank cassettes on the web, you may be very confused at the difference in price. You may see some for as low as $.17 each. You may be saying to yourself</strong>, “Wow, what a deal!”. But be careful, check out the quality before you make your purchase. Make sure the tape will fit your needs. If you are using your cassette tapes to record something fast, and the life of the cassette will be short, then maybe the cheap ones are for you. However, if you need a quality recording, or are looking to keep that cassette for some time, then you will need to be prepared to pay a little more. The quality you receive will be well worth the added cost. Spoken word applications are one use that requires a higher quality cassette. Going with cheap blank cassettes will certainly result in poor quality originals and duplicates. If you are involved in recording speeches, sermons, lectures, audio books or teaching tapes, then you will find the points below of great interest. So what are some of the differences, and what should you be looking for? The following is a list of suggestions on the type of tapes to use:",
      "1. The cassette shell should be held together with a five-screw design. This type of design will help to keep the shell from warping. If the shell warps, the tape will not be able to move smoothly for good recording or playback. It may not be able to move at all. The five-screw design also allows the cassette to be taken apart if necessary. So, if the shell got damaged, the tape could be moved to a different shell, for continued use. 2. Using Type I tape is sufficient for spoken word applications. You still need to make sure that the tape is of good quality. Poor quality tape will result in a poor quality recording. It can even cause undue wear on copiers, and more frequent cleaning of the copier heads.",
      "3. Make sure that the felt pad that presses the tape against the head is sufficient. The larger the pad the better the tape to head contact allowing for better quality recording. Even a slight separation between the tape and the head will result in a poor recording.",
      "4. Pins and rollers are also important. The rollers are what guide the tape around the corners of the cassette. The pins hold the rollers in place. Some manufacturers will use plastic pins. This has the potential of the roller and the pin becoming welded under heated conditions. Also, if the rollers are of cheap quality, the tape may not move smoothly while recording or copying. The tape can even become damaged due to friction.",
      "5. Slip sheets are the sleeves between the tape and the case. These are also important since they help the tape to travel smoother. Smooth travel of the tape is critical to a good recording."
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
