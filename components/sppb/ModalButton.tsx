"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import s from "./ModalButton.module.css";

const FADE = 300; // .mfp-with-zoom transitions: all .3s ease-out

/**
 * SP Page Builder "Modal" addon (Magnific Popup, inline type, "mfp-with-zoom"): a button that opens a white
 * popup block (max-width 760px, height 440px; full width and auto height below 768px) over a dark backdrop.
 * Built on <dialog>, so focus is trapped and returned and Escape closes it; a click outside the block closes it
 * as on the original.
 */
export function ModalButton({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [ready, setReady] = useState(false);
  const closing = useRef<number | null>(null);

  const open = () => {
    const d = dialog.current;
    if (!d || d.open) return;
    d.showModal();
    document.documentElement.classList.add(s.locked);
    requestAnimationFrame(() => setReady(true));
  };

  const close = useCallback(() => {
    const d = dialog.current;
    if (!d?.open || closing.current !== null) return;
    setReady(false);
    closing.current = window.setTimeout(() => {
      closing.current = null;
      d.close();
      document.documentElement.classList.remove(s.locked);
    }, FADE);
  }, []);

  useEffect(
    () => () => {
      if (closing.current !== null) window.clearTimeout(closing.current);
      document.documentElement.classList.remove(s.locked);
    },
    [],
  );

  return (
    <>
      <button type="button" className={`sppb-btn ${s.button}`} onClick={open} aria-haspopup="dialog">
        {label}
      </button>
      <dialog
        ref={dialog}
        className={`${s.dialog} ${ready ? s.ready : ""}`}
        aria-label={title}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          // Clicks on the dark area around the block (the dialog itself or the centring container) close it.
          if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.backdrop !== undefined) close();
        }}
      >
        <div className={s.container} data-backdrop="">
          <div className={s.block}>
            <div className={s.inner}>{children}</div>
            <button type="button" className={s.close} title="Close (Esc)" aria-label="Close" onClick={close}>
              ×
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
