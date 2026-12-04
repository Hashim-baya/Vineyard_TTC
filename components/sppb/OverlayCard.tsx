import Image from "next/image";
import type { SiteImage } from "@/lib/images";
import s from "./OverlayCard.module.css";

/** Purple overlay image card ("What we offer for you"). Hover effects are pure CSS, as on the original. */
export function OverlayCard({ image, title, text }: { image: SiteImage; title: string; text: string }) {
  return (
    <div className={s.card}>
      <div className={s.imageWrap} aria-hidden="true">
        <div className={s.image}>
          <Image src={image.src} alt="" fill sizes="(min-width: 768px) 350px, 100vw" />
        </div>
      </div>
      <div className={s.overlay} aria-hidden="true" />
      <div className={s.text}>
        <h4 className={s.title}>{title}</h4>
        <div className={s.subtitle}>{text}</div>
      </div>
    </div>
  );
}
