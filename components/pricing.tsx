"use client";

import Link from "next/link";
import { Reveal } from "./reveal";
import { startProject } from "@/lib/scroll";

const plans = [
  {
    name: "Landing Page",
    tagline: "One page or a small, simple site",
    price: "$300",
    from: true,
    note: "No store, no database",
    includes: ["Designed from scratch, no template", "Built to work on every phone", "Contact form", "Put live on your domain"],
    cta: "Start for $300",
    subject: "Landing page or simple site",
  },
  {
    name: "Business Site",
    tagline: "Several pages for an established business",
    price: "$800",
    from: true,
    note: "No store, no database",
    includes: ["Everything in Landing Page", "Separate pages for services, work, and about", "Structured so search engines can read it", "Revisions until it's right"],
    cta: "Start for $800",
    subject: "Multi-page business site",
  },
  {
    name: "Custom Build",
    tagline: "Stores, logins, databases, and apps",
    price: "Custom",
    from: false,
    note: "Quoted before any work starts",
    includes: ["Online stores and checkout", "Accounts, bookings, or saved data", "Web applications", "Drone recording and smart home setup"],
    cta: "Get a Quote",
    subject: "Custom build",
    featured: true,
  },
];

// Draft figures: typical ranges for this kind of work, to be replaced with ARK's own numbers.
const examples = [
  { job: "Online store", scope: "Shopify setup, around 25 products, payments and shipping", range: "$1,200 – $3,500" },
  { job: "Booking site", scope: "Customer accounts, appointments, and a database behind it", range: "$1,500 – $4,000" },
  { job: "Web application", scope: "Custom dashboard or internal tool built to your workflow", range: "$3,000 – $10,000" },
  { job: "Drone shoot", scope: "One property or event, edited video and stills", range: "$150 – $400" },
  { job: "Smart home setup", scope: "Hub, lighting, and climate across a few rooms, plus equipment", range: "$200 – $800" },
];

export default function Pricing() {
  return (
    <section id="pricing">
      <Reveal className="section-header">
        <span className="section-num">{"//"} <span className="seq-num">04</span> / Pricing</span>
        <h2 className="section-title">Straight Prices.</h2>
        <p className="section-sub">Simple sites have a flat starting price. Once a project needs a store or a database, it&apos;s quoted to the job.</p>
      </Reveal>
      <div className="plans">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 90} className={p.featured ? "plan plan-featured" : "plan"}>
            <h3 className="plan-name">{p.name}</h3>
            <p className="plan-tagline">{p.tagline}</p>
            <p className="plan-price">{p.from && <span className="plan-from">From</span>}{p.price}</p>
            <p className="plan-note">{p.note}</p>
            <Link href="/contact" prefetch={false} className="btn-primary plan-cta" onClick={e => startProject(e, p.subject)}>{p.cta}</Link>
            <ul className="plan-list">
              {p.includes.map(line => <li key={line}>{line}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
      <Reveal className="estimates">
        <h3 className="estimates-title">What custom work tends to cost</h3>
        <ul className="estimates-list">
          {examples.map(x => (
            <li key={x.job} className="estimate">
              <span className="estimate-job">{x.job}</span>
              <span className="estimate-scope">{x.scope}</span>
              <span className="estimate-range">{x.range}</span>
            </li>
          ))}
        </ul>
        <p className="estimates-note">Example ranges, not quotes. Your price depends on what the project needs, and you get it in writing before any work starts.</p>
      </Reveal>
    </section>
  );
}
