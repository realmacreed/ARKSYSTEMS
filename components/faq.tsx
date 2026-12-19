"use client";

import { useState } from "react";
import { Reveal } from "./reveal";
import { SectionLink } from "./section-link";

const faqs = [
  {
    q: "What does ARK Systems build?",
    a: "Websites, web applications, and online stores, each designed and coded from scratch. We also record drone footage and set up smart home systems.",
  },
  {
    q: "Do you use templates?",
    a: "No. Every project is a custom build, designed around your goals, your audience, and your brand.",
  },
  {
    q: "How much does a website cost?",
    a: "A landing page or simple site starts at $300, and a multi-page business site at $800. Anything with a store, logins, or a database is quoted to the job, and you get that quote before any work starts.",
  },
  {
    q: "How soon will I hear back?",
    a: "Right away. Your message comes straight to us, not to a ticket queue.",
  },
  {
    q: "What if I want changes?",
    a: "Ask for them. Revisions aren't capped, and we keep working until the site is right.",
  },
  {
    q: "I already have a website. Can you redesign it?",
    a: "Yes. We work with established businesses that want to modernize what they have, as well as people launching their first site.",
  },
  {
    q: "Do you only work with businesses in Sterling Heights?",
    a: "No. We're based in Sterling Heights, MI and work with businesses here and beyond.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq">
      <div className="faq-layout">
        <Reveal>
          <div className="section-header">
            <span className="section-num">{"//"} <span className="seq-num">06</span> / FAQ</span>
            <h2 className="section-title">Good Questions.</h2>
            <p className="section-sub">Short answers to what people ask first. Anything else, just ask.</p>
          </div>
          <SectionLink to="contact" className="btn-primary">Let&apos;s Talk</SectionLink>
        </Reveal>
        <Reveal delay={100}>
          {faqs.map((f, i) => (
            <div key={f.q} className={open === i ? "faq-item is-open" : "faq-item"}>
              <h3 className="faq-row">
                <button type="button" className="faq-q" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                  <span>{f.q}</span>
                  <span className="svc-mark" aria-hidden="true" />
                </button>
              </h3>
              <div id={`faq-${i}`} className="faq-a">
                <div className="faq-a-inner"><p>{f.a}</p></div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
