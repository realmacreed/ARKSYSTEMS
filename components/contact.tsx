"use client";

import { useState } from "react";
import { Reveal } from "./reveal";
import { EMAIL } from "@/lib/site";

const ENDPOINT = "https://formspree.io/f/mwvazowd";

type Status = "idle" | "sending" | "sent" | "error";
const buttonText: Record<Status, string> = {
  idle: "Send Message →",
  sending: "Sending...",
  sent: "Message Sent ✓",
  error: "Failed. Try Again",
};
const statusText: Record<Status, string> = {
  idle: "",
  sending: "",
  sent: "Thanks. Your message came through. Expect a reply right away.",
  error: `That didn't go through. Try again, or email ${EMAIL} directly.`,
};

const info = [
  { label: "Location", value: "Sterling Heights, MI" },
  { label: "Availability", value: "Currently accepting new clients" },
  { label: "Response Time", value: "Instant" },
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    // Spaces alone are not an answer: empty the field and let the browser point at it.
    for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]")) {
      if (!field.value.trim()) { field.value = ""; field.reportValidity(); return; }
    }
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const busy = status === "sending" || status === "sent";
  // The result stays put until the visitor starts typing again, so a failed send never loses its fallback address.
  const clearResult = () => { if (status === "sent" || status === "error") setStatus("idle"); };

  return (
    <section id="contact">
      <Reveal className="section-header">
        <span className="section-num">{"//"} <span className="seq-num">07</span> / Contact</span>
        <h2 className="section-title">Start a Project.</h2>
        <p className="section-sub">Tell me what you&apos;re building. I&apos;ll take it from there.</p>
      </Reveal>
      <div className="contact-layout">
        <Reveal className="contact-info">
          <div className="contact-item">
            <div className="contact-label">Email</div>
            <a className="contact-value contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          {info.map(({ label, value }) => (
            <div key={label} className="contact-item">
              <div className="contact-label">{label}</div>
              <div className="contact-value">{value}</div>
            </div>
          ))}
        </Reveal>
        <Reveal delay={100}>
          <form className="contact-form" onSubmit={handleSubmit} onInput={clearResult}>
            {/* Honeypot: hidden from people, bots fill it in and Formspree drops the submission. */}
            <input className="form-trap" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="name">Name</label>
                <input className="form-input" type="text" id="name" name="name" placeholder="Your name" autoComplete="name" maxLength={100} required />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email</label>
                <input className="form-input" type="email" id="email" name="email" placeholder="your@email.com" autoComplete="email" inputMode="email" maxLength={254} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="subject">What do you need?</label>
              <input className="form-input" type="text" id="subject" name="subject" placeholder="e.g. New website, Shopify store, redesign..." maxLength={150} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="message">Tell me more</label>
              <textarea className="form-textarea" id="message" name="message" placeholder="Share details, timeline, budget, or questions..." maxLength={5000} required />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-submit" data-status={status} disabled={busy}>{buttonText[status]}</button>
              <p className="form-status" data-status={status} role="status" aria-live="polite">{statusText[status]}</p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
