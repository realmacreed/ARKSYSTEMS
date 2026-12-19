"use client";

import { useEffect, useRef } from "react";

function EagleVision() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const handler = (e: KeyboardEvent) => {
      if (e.key !== "v" && e.key !== "V") return;
      // Leave typing and shortcuts alone: V in the contact form, Ctrl/Cmd+V to paste.
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      clearTimeout(timer);
      document.body.classList.add("eagle-active");
      timer = setTimeout(() => document.body.classList.remove("eagle-active"), 3000);
    };
    document.addEventListener("keydown", handler);
    return () => { document.removeEventListener("keydown", handler); clearTimeout(timer); };
  }, []);
  return (
    <>
      <div className="eagle-overlay" aria-hidden="true" />
      <div className="eagle-label" aria-hidden="true">EAGLE VISION ACTIVE</div>
    </>
  );
}

export function GlobalUI() {
  const barRef = useRef<HTMLDivElement>(null);

  // Scroll progress bar. Browsers with scroll-driven animations run it from CSS; this is the fallback,
  // one transform write per painted frame.
  useEffect(() => {
    if (CSS.supports("animation-timeline: scroll()")) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const progress = max > 0 ? Math.min(Math.max(scrollY / max, 0), 1) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const queue = () => { frame ||= requestAnimationFrame(paint); };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={barRef} className="scroll-progress" aria-hidden="true" />
      <div className="hud-corner hud-tl" /><div className="hud-corner hud-tr" />
      <div className="hud-corner hud-bl" /><div className="hud-corner hud-br" />
      <EagleVision />
      <div className="bg-glow" aria-hidden="true" />
    </>
  );
}
