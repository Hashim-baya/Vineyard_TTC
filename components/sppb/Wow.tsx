"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

export type WowAnimation = "fadeIn" | "fadeInUp" | "fadeInLeft" | "fadeInRight";

/**
 * Scroll-reveal wrapper reproducing SP Page Builder's "sppb-wow" animations (WOW.js + animate.css), with the
 * duration and delay set per element on the original. Content is server-rendered and stays visible without
 * JavaScript (it is only hidden while html[data-js] is set and the element has not been revealed yet).
 */
export function Wow({
  animation,
  duration = 800,
  delay = 0,
  as: Tag = "div",
  className = "",
  children,
}: {
  animation: WowAnimation;
  duration?: number;
  delay?: number;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setAnimated(true);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style = { "--wow-duration": `${duration}ms`, "--wow-delay": `${delay}ms` } as CSSProperties;
  return (
    <Tag ref={ref} className={`sppb-wow ${animation} ${animated ? "sppb-animated" : ""} ${className}`} style={style}>
      {children}
    </Tag>
  );
}
