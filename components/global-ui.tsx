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

  // While the page is moving, content slides under a resting cursor and would fire hover effects one after
  // another (services switching, portfolio windows starting to scroll). Mark the scroll so CSS can pause them.
  useEffect(() => {
    const root = document.documentElement;
    let timer: ReturnType<typeof setTimeout> | undefined, moving = false, pressed = false;
    const stop = () => { moving = false; root.classList.remove("is-scrolling"); };
    const onScroll = () => {
      // A held button means a drag, such as selecting text past the edge of the screen. Leave that alone.
      if (pressed) return;
      if (!moving) { moving = true; root.classList.add("is-scrolling"); }
      clearTimeout(timer);
      timer = setTimeout(stop, 140);
    };
    const down = () => { pressed = true; }, up = () => { pressed = false; };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointercancel", up, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      clearTimeout(timer);
      stop();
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
