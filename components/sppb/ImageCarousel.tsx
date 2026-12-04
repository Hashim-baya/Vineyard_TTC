"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SiteImage } from "@/lib/images";
import s from "./ImageCarousel.module.css";

const SPEED = 2500; // data-speed
const INTERVAL = 4500; // data-interval

/**
 * SP Page Builder "Image Carousel" (sppb-carousel-extended, layout1) as configured on the Services page:
 * one image per view, autoplay every 4.5s with a 2.5s "ease" slide, endless loop, dots, no arrows, swipe.
 * Heights 500 / 400 / 300px and the 15px gap above 1140px come from the addon's data attributes (CSS module).
 * Autoplay pauses while the pointer is over the carousel or it has keyboard focus, stops for good when the visitor
 * uses the pause button (WCAG 2.2.2; the button appears on keyboard focus only), and is off with reduced motion.
 */
export function ImageCarousel({ slides, label }: { slides: readonly SiteImage[]; label: string }) {
  const count = slides.length;
  // Track position: 0 is a clone of the last slide, 1..count the real slides, count + 1 a clone of the first.
  const [pos, setPos] = useState(1);
  const [animate, setAnimate] = useState(true);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [stopped, setStopped] = useState(false);
  const paused = focused || hovered || stopped;
  const busy = useRef(false);
  const drag = useRef<number | null>(null);

  const active = (pos - 1 + count) % count;
  const posRef = useRef(pos);
  useEffect(() => {
    posRef.current = pos;
  }, [pos]);

  const go = useCallback((next: number) => {
    if (busy.current) return;
    busy.current = true;
    setAnimate(true);
    setPos(next);
  }, []);

  // After sliding onto a clone, jump to the matching real slide without a transition.
  useEffect(() => {
    const t = window.setTimeout(() => {
      busy.current = false;
      if (pos === 0 || pos === count + 1) {
        setAnimate(false);
        setPos(pos === 0 ? count : 1);
      }
    }, SPEED);
    return () => window.clearTimeout(t);
  }, [pos, count]);

  // Re-enable the transition on the frame after a jump.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  // Autoplay: one step every INTERVAL, timed from the last visible change (the silent clone jump does not count).
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go(posRef.current + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [active, paused, go]);

  const track = [slides[count - 1], ...slides, slides[0]];

  return (
    <div
      className={s.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerDown={(e) => {
        drag.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (drag.current === null) return;
        const dx = e.clientX - drag.current;
        drag.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? pos + 1 : pos - 1);
      }}
      onPointerCancel={() => {
        drag.current = null;
      }}
    >
      <button type="button" className={s.toggle} onClick={() => setStopped((v) => !v)}>
        {stopped ? "Play carousel" : "Pause carousel"}
      </button>
      <div className={s.list}>
        <div
          className={s.stage}
          style={{
            transform: `translate3d(calc(${-pos} * (100% + var(--gap))), 0, 0)`,
            transition: animate ? `transform ${SPEED}ms ease` : "none",
          }}
        >
          {track.map((img, i) => {
            const real = i >= 1 && i <= count;
            return (
              <div
                key={i}
                className={s.item}
                role={real ? "group" : undefined}
                aria-roledescription={real ? "slide" : undefined}
                aria-label={real ? `${i} of ${count}` : undefined}
                aria-hidden={i !== pos}
              >
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 50vw, 100vw" draggable={false} />
              </div>
            );
          })}
        </div>
      </div>
      <div className={s.dots}>
        <ul>
          {slides.map((img, i) => (
            <li key={img.src} className={i === active ? s.activeDot : undefined}>
              <button type="button" aria-label={`Go to slide ${i + 1}`} aria-current={i === active} onClick={() => go(i + 1)}>
                <span />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
