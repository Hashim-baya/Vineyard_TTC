"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { LandingSlide } from "@/lib/content/landing";
import { images } from "@/lib/images";
import s from "./Poster.module.css";

/** Two heavy closing quotation marks (block + tail), like the reference quote card. */
function QuoteMarks() {
  return (
    <svg className={s.quoteMarks} viewBox="0 0 120 110" aria-hidden="true" focusable="false">
      <path d="M0 0h48v62L20 110H0l14-48H0z" />
      <path d="M68 0h48v62l-28 48H68l14-48H68z" />
    </svg>
  );
}

/**
 * Hero slider: the photos fill the whole screen and cross-fade every `interval` ms; each slide's text shows over
 * the photo with the quotation marks. The rotation pauses while the pointer is on the text, and does not run at
 * all when the visitor's system asks for reduced motion.
 */
export function PosterHero({ slides, interval }: { slides: readonly LandingSlide[]; interval: number }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const running = !hovered && slides.length > 1;

  useEffect(() => {
    if (!running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % slides.length), interval);
    return () => window.clearInterval(id);
  }, [running, interval, slides.length]);

  return (
    <>
      <div className={s.hero} aria-hidden="true">
        {slides.map((slide, i) => {
          const img = images[slide.image];
          return (
            <div key={slide.image} className={`${s.heroSlide} ${i === active ? s.heroSlideActive : ""}`}>
              <Image
                src={img.src}
                alt=""
                fill
                sizes="100vw"
                quality={85}
                priority={i === 0}
                loading={i === 0 ? undefined : "eager"}
                style={{ objectPosition: slide.focus }}
              />
            </div>
          );
        })}
      </div>

      <section
        className={s.quote}
        aria-roledescription="carousel"
        aria-label="Highlights"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className={s.quoteBody}>
          {slides.map((slide, i) => (
            <div
              key={slide.heading}
              className={`${s.quoteSlide} ${i === active ? s.quoteSlideActive : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={i !== active}
            >
              <p className={s.quoteKicker}>{slide.kicker}</p>
              <p className={s.quoteHeading}>{slide.heading}</p>
            </div>
          ))}
        </div>
        <QuoteMarks />
      </section>
    </>
  );
}
