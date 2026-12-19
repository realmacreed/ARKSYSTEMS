"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { goTo, startProject } from "@/lib/scroll";

const phrases = [
  "You run the business.",
  "We handle the digital.",
  "Your vision. Our code.",
  "Fast. Clean. Built to last.",
  "Sites that actually convert.",
];

function Typewriter() {
  const [text, setText] = useState("");
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      t = setTimeout(() => setText(phrases[2]), 0);
      return () => clearTimeout(t);
    }
    let phraseIdx = 0, charIdx = 0, deleting = false, inView = true;
    // Stop typing while the hero is scrolled away, so the rest of the page scrolls with nothing running.
    const io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; });
    const hero = document.getElementById("hero");
    if (hero) io.observe(hero);
    function type() {
      if (!inView) { t = setTimeout(type, 400); return; }
      const phrase = phrases[phraseIdx];
      if (!deleting) {
        setText(phrase.slice(0, ++charIdx));
        if (charIdx === phrase.length) { deleting = true; t = setTimeout(type, 2400); return; }
      } else {
        setText(phrase.slice(0, --charIdx));
        if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
      }
      t = setTimeout(type, deleting ? 35 : 60);
    }
    t = setTimeout(type, 1000);
    return () => { clearTimeout(t); io.disconnect(); };
  }, []);
  return (
    <p className="hero-terminal">
      <span className="sr-only">{phrases[0]} {phrases[1]}</span>
      <span aria-hidden="true">
        <span className="prompt">&gt;</span>{text}<span className="cursor-blink" />
      </span>
    </p>
  );
}

// Each choice becomes the "What do you need?" line of the contact form. `fx` picks its hover effect.
const needs = [
  { label: "A Website", fx: "web", subject: "New website" },
  { label: "An App", fx: "app", subject: "Application development" },
  { label: "An Online Store", fx: "store", subject: "Online store" },
  { label: "Drone Footage", fx: "drone", subject: "Drone recording" },
  { label: "Smart Home Setup", fx: "home", subject: "Smart home setup" },
];

const visionChars = [..."Your Vision."];

export default function Hero() {
  const [filling, setFilling] = useState(false);
  const visionRef = useRef<HTMLSpanElement>(null);
  const touchTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    // Per-letter stagger for the fill.
    visionRef.current?.querySelectorAll<HTMLElement>(".vc").forEach((el, i) => el.style.setProperty("--vi", String(i)));
    if (matchMedia("(hover: hover)").matches) return;
    // Touch screens can't hover, so play the fill once on load.
    const on = setTimeout(() => setFilling(true), 1500);
    const off = setTimeout(() => setFilling(false), 3600);
    return () => { clearTimeout(on); clearTimeout(off); clearTimeout(touchTimer.current); };
  }, []);

  return (
    <section id="hero">
      <div className="hero-grid-bg" />
      <div className="hero-orb" />
      <div className="hero-content">
        <h1
          className="hero-title"
          onMouseEnter={() => setFilling(true)}
          onMouseLeave={() => setFilling(false)}
          onTouchStart={() => { clearTimeout(touchTimer.current); setFilling(true); }}
          onTouchEnd={() => { touchTimer.current = setTimeout(() => setFilling(false), 600); }}
        >
          <span className="line-1">We Build</span>
          <span ref={visionRef} className={filling ? "line-2 vision-filling" : "line-2"} aria-label="Your Vision.">
            {visionChars.map((ch, i) => (
              <span key={i} className="vc" data-ch={ch === " " ? "\u00A0" : ch} aria-hidden="true">{ch === " " ? "\u00A0" : ch}</span>
            ))}
          </span>
        </h1>
        <Typewriter />
        <div className="starter">
          <p className="starter-label" id="starter-label"><span className="seq-num">{"//"}</span> Start a project. What do you need?</p>
          <div className="starter-chips" role="group" aria-labelledby="starter-label">
            {needs.map(n => (
              <Link key={n.label} href="/contact" prefetch={false} className={`chip chip-${n.fx}`} onClick={e => startProject(e, n.subject)}><span className="chip-fx" aria-hidden="true" />{n.label}</Link>
            ))}
          </div>
          <Link href="/work" prefetch={false} className="starter-alt" onClick={e => goTo(e, "work")}>Or see our work <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
