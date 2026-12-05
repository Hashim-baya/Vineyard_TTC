import type { Metadata } from "next";
import Link from "next/link";
import { BookCallHero } from "@/components/books/BookCallHero";
import s from "@/components/books/Books.module.css";
import { CoverArt } from "@/components/books/CoverArt";
import { books, formatPrice, publications } from "@/lib/content/books";
import { sharedOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: publications.title,
  description: publications.description,
  alternates: { canonical: "/publications" },
  openGraph: { ...sharedOpenGraph, title: publications.title, url: "/publications", description: publications.description },
};

/** Lowest set price of a book, for the catalogue card ("Price on request" while none is set). */
function priceLine(formats: (typeof books)[number]["formats"]) {
  const prices = Object.values(formats)
    .filter((f) => f.available && f.price !== null)
    .map((f) => f.price as number);
  return prices.length ? `From ${formatPrice(Math.min(...prices))}` : formatPrice(null);
}

/**
 * Publications catalogue: the "incoming call" hero (each book calls in turn; answering shows a short
 * description and "Read more"), then every book as a card.
 */
export default function PublicationsPage() {
  return (
    <>
      <BookCallHero
        books={books.map(({ slug, title, shortTitle, author, cover, coverAlt, tagline }) => ({ slug, title, shortTitle, author, cover, coverAlt, tagline }))}
        notes={publications.notes}
        closingText={publications.closingText}
      />

      <section className={s.catalogue} aria-labelledby="all-books">
        <div className="container-bs">
          <h2 id="all-books" className={s.catalogueHeading}>
            All books
          </h2>
          <p className={s.catalogueIntro}>{publications.description}</p>
          <ul className={s.grid}>
            {books.map((book, i) => {
              return (
                <li key={book.slug}>
                  <article className={s.card}>
                    <div className={s.cardCover}>
                      <CoverArt book={book} sizes="(min-width: 1200px) 360px, (min-width: 576px) 50vw, 100vw" />
                    </div>
                    <div className={s.cardBody}>
                      <span className={s.cardNumber}>Book {String(i + 1).padStart(2, "0")}</span>
                      <h3 className={s.cardTitle}>{book.title}</h3>
                      {book.author ? <p className={s.cardAuthor}>by {book.author}</p> : null}
                      <p className={s.cardTagline}>{book.tagline}</p>
                      <div className={s.cardFooter}>
                        <span className={s.cardPrice}>{priceLine(book.formats)}</span>
                        <Link href={`/publications/${book.slug}`} className={s.cardLink} aria-label={`Read more about ${book.title}`}>
                          Read more
                        </Link>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
