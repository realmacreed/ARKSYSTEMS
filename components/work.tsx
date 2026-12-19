"use client";

import { Reveal } from "./reveal";
import { SpotlightGrid } from "./spotlight-grid";
import { goTo } from "@/lib/scroll";

// live: site is up, the card links to it. pending: built, but the address isn't serving yet, so no link.
// open: the empty slot that sends people to the contact form.
type Project = { status: "live" | "pending" | "open"; tags: string[]; title: string; desc: string; host: string; href: string };

const projects: Project[] = [
  {
    status: "live",
    tags: ["Shopify", "eCommerce", "Custom Theme"],
    title: "Longitude Marine",
    desc: "Custom Shopify theme for a marine parts distributor with a filterable catalog, call-to-order UX for out-of-stock items, and a mobile-first layout built for trade buyers.",
    host: "longitudemarine.com",
    href: "https://longitudemarine.com",
  },
  {
    status: "live",
    tags: ["Next.js", "Branding", "Business Website"],
    title: "JR Barber Haus",
    desc: "Modern website for a Detroit-area barbershop featuring clean layout, service showcase, and a mobile-first experience built to drive bookings.",
    host: "jrbarberhaus.com",
    href: "https://jrbarberhaus.com",
  },
  {
    status: "open",
    tags: ["Available"],
    title: "Your Project",
    desc: "Spot open. Every project we take on gets the same level of craft: strategic thinking, sharp execution, and direct communication from brief to launch.",
    host: "your-domain.com",
    href: "/contact",
  },
];

const linkText = { live: "View Project", pending: "Live link coming soon", open: "Start a Project" };

function Card({ p }: { p: Project }) {
  const body = (
    <>
      <span className="work-bar" aria-hidden="true"><span className="work-dot" />{p.host}</span>
      <span className="work-tags">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</span>
      <h3 className="work-title">{p.title}</h3>
      <p className="work-desc">{p.desc}</p>
      <span className="work-link">
        {linkText[p.status]}
        {p.status !== "pending" && <span className="work-arrow" aria-hidden="true"> →</span>}
      </span>
    </>
  );
  if (p.status === "pending") return <div className="work-card work-card-pending">{body}</div>;
  if (p.status === "open") return <a href={p.href} className="work-card work-card-open spot" onClick={e => goTo(e, "contact")}>{body}</a>;
  return <a href={p.href} className="work-card spot" target="_blank" rel="noopener noreferrer">{body}</a>;
}

export default function Work() {
  return (
    <section id="work">
      <Reveal className="section-header">
        <span className="section-num">{"//"} <span className="seq-num">02</span> / Work</span>
        <h2 className="section-title">Recent Projects</h2>
        <p className="section-sub">A selection of work we&apos;re proud to put our name on.</p>
      </Reveal>
      <SpotlightGrid className="work-grid">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 60}><Card p={p} /></Reveal>
        ))}
      </SpotlightGrid>
    </section>
  );
}
