"use client";

import { useRef, useEffect } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.style.setProperty("--reveal-delay", `${delay}ms`);
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add("is-visible"); obs.disconnect(); }
    }, { rootMargin: "0px 0px -4% 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return <div ref={ref} className={className ? `reveal ${className}` : "reveal"}>{children}</div>;
}
