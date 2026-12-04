"use client";

import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { useId, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import s from "./Accordion.module.css";

export type AccordionItem = { title: string; content: ReactNode };

/**
 * SP Page Builder accordion (sppb-panel-default, data-keep-open=0): one panel open at a time, the first open on
 * load, the open panel's heading can be clicked again to close it. Panels slide open and closed like the
 * original's jQuery slideToggle, and the chevron turns 90° on the open panel.
 */
export function Accordion({ items, defaultOpen = 0 }: { items: readonly AccordionItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();

  return (
    <div className={s.group}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const headingId = `${id}-heading-${i}`;
        const contentId = `${id}-content-${i}`;
        return (
          <div key={item.title} className={s.panel}>
            <button
              type="button"
              id={headingId}
              className={`${s.heading} ${isOpen ? s.active : ""}`}
              aria-expanded={isOpen}
              aria-controls={contentId}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className={s.title}>{item.title}</span>
              <span className={s.toggle} aria-hidden="true">
                <Icon icon={faChevronRight} />
              </span>
            </button>
            <div
              id={contentId}
              role="region"
              aria-labelledby={headingId}
              className={`${s.collapse} ${isOpen ? s.open : ""}`}
              inert={!isOpen}
            >
              <div className={s.clip}>
                <div className={s.body}>{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
