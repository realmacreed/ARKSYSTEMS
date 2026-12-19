"use client";

import { useSyncExternalStore } from "react";
import { EMAIL, SECTIONS } from "@/lib/site";
import { SectionLink } from "./section-link";
import { LogoMark } from "./logo-mark";

const services = ["Web Design", "Application Development", "eCommerce Consulting", "Drone Recording", "Smart Home Setup"];
const company = SECTIONS.filter(s => s.id !== "services" && s.id !== "contact");
const BUILD_YEAR = new Date().getFullYear();
const noop = () => () => {};

export default function Footer() {
  // Build-time year in the static HTML, the visitor's current year once the page is live in the browser.
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => BUILD_YEAR);

  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <SectionLink to="" className="footer-logo" aria-label="ARK Systems, back to top"><LogoMark className="logo-mark" /><span>ARK <span className="blue">SYSTEMS</span></span></SectionLink>
          <p className="footer-line">Websites, apps, and online stores, built by hand in Sterling Heights, MI.</p>
          <SectionLink to="contact" className="btn-primary">Get a Quote</SectionLink>
        </div>
        <div className="footer-col">
          <h2 className="footer-head">Services</h2>
          <ul>
            {services.map(s => <li key={s}><SectionLink to="services">{s}</SectionLink></li>)}
          </ul>
        </div>
        <div className="footer-col">
          <h2 className="footer-head">Company</h2>
          <ul>
            {company.map(({ id, label }) => <li key={id}><SectionLink to={id}>{label}</SectionLink></li>)}
          </ul>
        </div>
        <div className="footer-col">
          <h2 className="footer-head">Contact</h2>
          <ul>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><SectionLink to="contact">Start a project</SectionLink></li>
            <li><span>Sterling Heights, MI</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© {year} ARK Systems LLC</div>
    </footer>
  );
}
