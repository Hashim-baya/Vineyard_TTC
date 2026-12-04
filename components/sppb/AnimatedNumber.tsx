"use client";

import { useEffect, useRef, useState } from "react";

/**
 * SP Page Builder "animated number": counts from 0 to `value` over `duration` ms when it scrolls into view.
 * The final value is rendered on the server, so it is correct without JavaScript and for search engines.
 */
export function AnimatedNumber({ value, duration = 1000, className }: { value: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<number>(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        // Not yet visible: show 0 until it scrolls into view, like the original.
        if (!e.isIntersecting) return setShown(0);
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          setShown(Math.round(value * p));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <div ref={ref} className={className}>
      {shown}
    </div>
  );
}
