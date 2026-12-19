"use client";

import { useRef } from "react";

/** Grid wrapper that feeds the cursor position to whichever `.spot` card is under it, for the hover glow. */
export function SpotlightGrid({ className, children }: { className: string; children: React.ReactNode }) {
  const frame = useRef(0);
  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || frame.current) return;
    const card = (e.target as Element).closest<HTMLElement>(".spot");
    if (!card) return;
    const { clientX, clientY } = e;
    // At most one update per painted frame, however fast the mouse reports.
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${clientX - r.left}px`);
      card.style.setProperty("--my", `${clientY - r.top}px`);
    });
  }
  return <div className={className} onPointerMove={onMove}>{children}</div>;
}
