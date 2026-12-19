"use client";

import { useState } from "react";
import { Reveal } from "./reveal";

// Photos live in public/photos (not public/services, which would shadow the /services page address) as <name>.webp (960px) and <name>-640.webp.
const services = [
  {
    title: "Web Design",
    price: "From $300",
    photo: "web-design-designer-at-screen",
    desc: "Pixel-perfect interfaces built to convert. Every design reflects your brand, communicates your value, and keeps visitors engaged from first scroll to final click.",
  },
  {
    title: "Application Development",
    price: "Custom quote",
    photo: "app-development-code-screen",
    desc: "Clean, fast, scalable code. Whether it's a marketing site, web app, or custom platform. Built with performance and maintainability at the core. No shortcuts, no bloat.",
  },
  {
    title: "eCommerce Consulting",
    price: "Custom quote",
    photo: "ecommerce-neon-open-sign",
    desc: "Launch and scale your online store with confidence. Shopify, WooCommerce, or custom builds. You get help picking the right platform, setting it up right, and getting it selling.",
  },
  {
    title: "Drone Recording",
    price: "Custom quote",
    photo: "drone-city-storm-sky",
    desc: "Cinematic aerial footage for real estate, events, and promotional content. Flight, capture, and delivery are all handled. High-resolution video and stills that make your project stand out from the ground up.",
  },
  {
    title: "Smart Home Setup",
    price: "Custom quote",
    photo: "smart-home-apartment-city-view",
    desc: "Full smart home installation and integration. Lighting, climate, and automation, all configured to work together seamlessly. It gets set up, walked through with you, and tested until everything just works.",
  },
];

// Side-by-side layout (list on the left, display panel on the right) versus the stacked accordion.
const sideBySide = () => matchMedia("(min-width: 901px)").matches;

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services">
      <Reveal className="section-header">
        <span className="section-num">{"//"} <span className="seq-num">01</span> / Services</span>
        <h2 className="section-title">What You Get</h2>
        <p className="section-sub">Websites, apps, and online stores, plus drone footage and smart home installs.</p>
      </Reveal>
      <Reveal>
        <div className="svc">
          {services.map((s, i) => {
            const open = i === active;
            const num = String(i + 1).padStart(2, "0");
            return (
              <div key={s.title} className={open ? "svc-item is-open" : "svc-item"}>
                <h3 className="svc-row">
                  <button
                    type="button"
                    className="svc-head"
                    id={`svc-head-${i}`}
                    aria-expanded={open}
                    aria-controls={`svc-detail-${i}`}
                    // Stacked: tapping the open one closes it. Side by side: one is always showing.
                    onClick={() => setActive(a => (a === i && !sideBySide() ? -1 : i))}
                    onPointerEnter={e => { if (e.pointerType === "mouse" && sideBySide()) setActive(i); }}
                  >
                    <span className="svc-num">{num}</span>
                    <span className="svc-title">{s.title}</span>
                    <span className="svc-mark" aria-hidden="true" />
                  </button>
                </h3>
                <div className="svc-detail" id={`svc-detail-${i}`} role="region" aria-labelledby={`svc-head-${i}`}>
                  <div className="svc-detail-inner">
                    <div className="svc-photo">
                      {/* Plain img: a static export has no image optimizer, and the two sizes are pre-built. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/photos/${s.photo}.webp`}
                        srcSet={`/photos/${s.photo}-640.webp 640w, /photos/${s.photo}.webp 960w`}
                        sizes="(min-width: 901px) 520px, 92vw"
                        width={960}
                        height={600}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="svc-fig" aria-hidden="true"><span>FIG. {num}</span><span>{num} / 05</span></span>
                    </div>
                    <p className="svc-price">{s.price}</p>
                    <p className="svc-desc">{s.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="svc-frame" aria-hidden="true" />
        </div>
      </Reveal>
    </section>
  );
}
