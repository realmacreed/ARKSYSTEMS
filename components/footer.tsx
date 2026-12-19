"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { goTo } from "@/lib/scroll";
import { EMAIL } from "@/lib/site";
import { LogoMark } from "./logo-mark";

const services = ["Web Design", "Application Development", "eCommerce Consulting", "Drone Recording", "Smart Home Setup"];
const company = [
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "pricing", label: "Pricing" },
  { id: "about", label: "About" },
  { id: "faq", label: "FAQ" },
];
const BUILD_YEAR = new Date().getFullYear();
const noop = () => () => {};

export default function Footer() {
  // Build-time year in the static HTML, the visitor's current year once the page is live in the browser.
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => BUILD_YEAR);

  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <Link href="/" onClick={e => goTo(e, "")} className="footer-logo" aria-label="ARK Systems, back to top"><LogoMark className="logo-mark" /><span>ARK <span className="blue">SYSTEMS</span></span></Link>
          <p className="footer-line">Websites, apps, and online stores, built by hand in Sterling Heights, MI.</p>
          <Link href="/contact" prefetch={false} onClick={e => goTo(e, "contact")} className="btn-primary">Get a Quote</Link>
        </div>
        <div className="footer-col">
          <h2 className="footer-head">Services</h2>
          <ul>
            {services.map(s => <li key={s}><Link href="/services" prefetch={false} onClick={e => goTo(e, "services")}>{s}</Link></li>)}
          </ul>
        </div>
        <div className="footer-col">
          <h2 className="footer-head">Company</h2>
          <ul>
            {company.map(({ id, label }) => <li key={id}><a href={"/" + id} onClick={e => goTo(e, id)}>{label}</a></li>)}
          </ul>
        </div>
        <div className="footer-col">
          <h2 className="footer-head">Contact</h2>
          <ul>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><Link href="/contact" prefetch={false} onClick={e => goTo(e, "contact")}>Start a project</Link></li>
            <li><span>Sterling Heights, MI</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© {year} ARK Systems LLC</div>
    </footer>
  );
}
