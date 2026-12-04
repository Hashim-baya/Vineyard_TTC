"use client";

import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { HeroSlide } from "@/lib/content/home";
import { images } from "@/lib/images";
import s from "./HeroSlider.module.css";

const SPEED = 800; // data-speed
const FIRST_LAYER_DELAY = 800; // text of the first slide appears ~0.8s after load on the original
const LAYER_DELAY = 1000; // "after": 1000 on every layer

type Transition = { from: number; dir: "next" | "prev"; phase: "prepare" | "run" };

/**
 * Home hero slider, reproducing the original SP Page Builder slider: horizontal slide transition (800ms),
 * no autoplay, a one-shot timer line, dots and hover arrows, and layers that rise and fade in after each change.
 */
export function HeroSlider({ slides, label }: { slides: readonly HeroSlide[]; label: string }) {
  const [active, setActive] = useState(0);
  const [transition, setTransition] = useState<Transition | null>(null);
  const [shown, setShown] = useState(false);
  const [layerDelay, setLayerDelay] = useState(FIRST_LAYER_DELAY);
  const [timer, setTimer] = useState(false);
  const busy = useRef(false);

  // First slide: start the layer animation and the timer line once mounted.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setShown(true);
      setTimer(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Two-phase slide change: place the incoming slide off-screen without a transition, then animate.
  useEffect(() => {
    if (!transition) return;
    if (transition.phase === "prepare") {
      const id = requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setTransition({ ...transition, phase: "run" });
          setShown(true);
          setTimer(true);
        }),
      );
      return () => cancelAnimationFrame(id);
    }
    const t = window.setTimeout(() => {
      setTransition(null);
      busy.current = false;
    }, SPEED);
    return () => window.clearTimeout(t);
  }, [transition]);

  const goTo = useCallback(
    (index: number, dir: "next" | "prev") => {
      if (busy.current || index === active) return;
      busy.current = true;
      setShown(false);
      setTimer(false);
      setLayerDelay(LAYER_DELAY);
      setTransition({ from: active, dir, phase: "prepare" });
      setActive(index);
    },
    [active],
  );

  const count = slides.length;
  const next = () => goTo((active + 1) % count, "next");
  const prev = () => goTo((active - 1 + count) % count, "prev");

  return (
    <div
      className={s.slider}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
    >
      <div className={s.stage}>
        {slides.map((slide, i) => {
          const isActive = i === active;
          const isLeaving = transition?.from === i;
          const cls = [s.item];
          if (isActive) {
            cls.push(s.active);
            if (transition?.phase === "prepare") cls.push(s.noTransition, transition.dir === "prev" ? s.fromLeft : "");
            if (shown) cls.push(s.shown);
          } else if (isLeaving) {
            cls.push(s.leaving);
            if (transition?.phase === "run") cls.push(transition.dir === "next" ? s.toLeft : s.toRight);
          }
          const img = images[slide.image];
          return (
            <div
              key={slide.heading}
              className={cls.join(" ")}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!isActive}
              inert={!isActive}
              style={{ "--layer-delay": `${layerDelay}ms` } as React.CSSProperties}
            >
              <div className={s.background} style={{ "--overlay": slide.overlay } as React.CSSProperties}>
                <Image src={img.src} alt="" fill sizes="100vw" quality={90} priority={i === 0} />
              </div>
              <div className={`container-bs ${s.content}`}>
                <div>
                  <div className={s.layer}>
                    <p className={s.kicker}>{slide.kicker}</p>
                  </div>
                  <div className={s.layer}>
                    <h2 className={s.heading}>{slide.headingBold ? <strong>{slide.heading}</strong> : slide.heading}</h2>
                  </div>
                  {slide.buttons.map((b, j) => (
                    <Link
                      key={b.label}
                      href={b.href}
                      className={`${s.layer} ${s.button} ${j === 0 ? s.primary : s.secondary}`}
                    >
                      <span>{b.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={s.indicatorContainer} aria-hidden="true">
        <div key={active} className={`${s.indicator} ${timer ? s.running : ""}`} />
      </div>

      <button type="button" className={`${s.nav} ${s.next}`} aria-label="Next" onClick={next}>
        <Icon icon={faAngleRight} />
      </button>
      <button type="button" className={`${s.nav} ${s.prev}`} aria-label="Previous" onClick={prev}>
        <Icon icon={faAngleLeft} />
      </button>

      <ul className={s.dots}>
        {slides.map((slide, i) => (
          <li key={slide.heading}>
            <button
              type="button"
              className={s.dot}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
              onClick={() => goTo(i, i > active ? "next" : "prev")}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
