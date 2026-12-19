"use client";

import { useState, useEffect } from "react";
import { navTo } from "@/lib/scroll";
import { SECTIONS } from "@/lib/site";
import { LogoMark } from "./logo-mark";
import { SectionLink } from "./section-link";

// Contact is reached through the "Get a Quote" button, so it has no link of its own.
const links = SECTIONS.filter(s => s.id !== "contact");

const pathId = () => window.location.pathname.replace(/^\/+|\/+$/g, "");

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const init = pathId();
    const t = init ? setTimeout(() => navTo(init), 150) : undefined;
    const onPop = () => navTo(pathId());
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("popstate", onPop);
    window.addEventListener("scroll", onScroll, { passive: true });

    // Whichever section crosses the middle of the screen is the current one.
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main > section[id]").forEach(s => io.observe(s));

    return () => {
      clearTimeout(t);
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const desktop = matchMedia("(min-width: 1121px)");
    document.body.classList.add("menu-open");
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <nav className={scrolled || open ? "is-scrolled" : undefined}>
        <SectionLink to="" onNavigate={close} className="nav-logo" aria-label="ARK Systems, back to top">
          <LogoMark className="logo-mark" />
          <span className="nav-word">
            ARK <span className="blue">SYSTEMS</span>
            <span className="glitch-r" aria-hidden="true">ARK SYSTEMS</span>
            <span className="glitch-b" aria-hidden="true">ARK SYSTEMS</span>
          </span>
        </SectionLink>
        <ul className="nav-links">
          {links.map(({ id, label }) => (
            <li key={id}>
              <SectionLink to={id} onNavigate={close} aria-current={active === id ? "true" : undefined}>{label}</SectionLink>
            </li>
          ))}
          <li><SectionLink to="contact" onNavigate={close} className="btn-nav">Get a Quote</SectionLink></li>
        </ul>
        <button
          type="button"
          className={open ? "hamburger is-open" : "hamburger"}
          onClick={() => setOpen(o => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobileMenu"
        >
          <span /><span /><span />
        </button>
      </nav>

      <div id="mobileMenu" className={open ? "mobile-menu is-open" : "mobile-menu"} inert={!open}>
        {links.map(({ id, label }, i) => (
          <SectionLink key={id} to={id} onNavigate={close} className="menu-link" aria-current={active === id ? "true" : undefined}>
            <span className="menu-num">0{i + 1}</span>{label}
          </SectionLink>
        ))}
        <SectionLink to="contact" onNavigate={close} className="btn-primary menu-cta">Get a Quote</SectionLink>
      </div>
    </>
  );
}
