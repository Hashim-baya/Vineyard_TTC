"use client";

import { useEffect, useRef, useState } from "react";
import s from "./AnimatedHeading.module.css";

const START_DELAY = 2500; // animationDelay
const REVEAL = 600; // revealDuration
const HOLD = 1500; // revealAnimationDelay

/**
 * SP Page Builder "Animated Heading" addon, "text-clip" style: the highlighted word is wiped away behind a thin
 * cursor bar and revealed again (the next word in the list each time), timings from sppagebuilder.js.
 * The whole sentence is real text, so it reads normally to assistive technology and without JavaScript.
 */
export function AnimatedHeading({ before, words, after }: { before: string; words: readonly string[]; after: string }) {
  const word = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const full = () => (word.current?.offsetWidth ?? 0) + 10;

    // Start: the wrapper is sized to the visible word plus 10px.
    later(() => setWidth(full()), 0);
    let i = 0;
    const hide = () => {
      setWidth(2);
      later(() => {
        i = (i + 1) % words.length;
        setIndex(i);
        // Reveal after the new word has rendered so its width can be read.
        later(() => {
          setWidth(full());
          later(hide, REVEAL + HOLD);
        }, 0);
      }, REVEAL);
    };
    later(hide, START_DELAY);
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [words.length]);

  return (
    <h3 className={s.title}>
      <span className={s.before}>{before}</span>{" "}
      <span className={s.words} style={width === null ? undefined : { width }}>
        {words.map((w, i) => (
          <span key={i} ref={i === index ? word : undefined} className={i === index ? s.visible : s.hidden} aria-hidden={i !== index}>
            {w}
          </span>
        ))}
      </span>{" "}
      <span className={s.after}>{after}</span>
    </h3>
  );
}
