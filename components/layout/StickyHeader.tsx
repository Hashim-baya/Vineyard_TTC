"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Helix Ultimate sticky header: once the page scrolls past the header, it becomes position:fixed
 * (class "header-sticky", spFadeInDown 0.5s). A placeholder of the same height keeps content from jumping.
 */
export function StickyHeader({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [sticky, setSticky] = useState(false);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setHeight(el.offsetHeight);
    const onScroll = () => setSticky(window.scrollY > el.offsetHeight);
    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <>
      {sticky ? <div aria-hidden="true" style={{ height }} /> : null}
      <header
        ref={ref}
        id="sp-header"
        className={`z-[99] h-[40px] w-full bg-header shadow-[0_0_4px_0_rgba(0,0,0,0.1)] sm:h-[50px] lg:h-[86px] ${
          sticky ? "fixed top-0 left-0 z-[9999] animate-[spFadeInDown_0.5s]" : "relative animate-[spFadeIn_0.5s]"
        }`}
      >
        {children}
      </header>
    </>
  );
}
