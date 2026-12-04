"use client";

import { useState } from "react";

const styles = {
  danger: { label: "Error", className: "border-[#f4cfce] bg-[#f7dddc] text-[#712b29]" },
  success: { label: "Message", className: "border-[#cadcca] bg-[#d9e6d9] text-[#234423]" },
} as const;

/**
 * Joomla 4 system message (joomla-alert) in Helix's #system-message-container:
 * fixed bottom-right (right 15px, max 350px), 13px text, dismissible with ×.
 */
export function SystemMessage({ type, lines, id }: { type: keyof typeof styles; lines: readonly string[]; id: number }) {
  const [dismissed, setDismissed] = useState<number | null>(null);
  if (dismissed === id || lines.length === 0) return null;
  const s = styles[type];
  return (
    <div className="fixed right-[15px] bottom-0 z-[9999] max-w-[350px]" aria-live="polite">
      <div role={type === "danger" ? "alert" : "status"} className={`relative mb-4 block min-w-[250px] rounded-[0.25rem] border px-5 py-2 text-[13px] leading-[1.5] ${s.className}`}>
        <button
          type="button"
          onClick={() => setDismissed(id)}
          aria-label="Close"
          className="relative -top-2 -right-5 float-right border-0 bg-transparent px-4 py-[0.2rem] text-[1.5rem] leading-none font-bold text-black opacity-50 hover:opacity-75"
        >
          ×
        </button>
        <span className="visually-hidden">{s.label}</span>
        {lines.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
    </div>
  );
}
