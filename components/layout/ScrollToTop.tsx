"use client";

import { faAngleUp } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";

/** Helix ".sp-scroll-up": 36px grey circle, bottom 60px / right 30px, fades in after 100px of scrolling. */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href="#top"
      aria-label="Scroll to top"
      onClick={(e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className={`fixed right-[30px] bottom-[60px] z-[1000] h-9 w-9 rounded-full bg-[rgba(100,100,100,0.4)] text-center text-[16px] leading-9 text-white transition-all duration-300 hover:bg-black hover:text-white focus:bg-black focus:text-white ${
        visible ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <Icon icon={faAngleUp} />
    </a>
  );
}
