import { Reveal } from "./reveal";
import { SectionLink } from "./section-link";

// Screenshots live in public/photos: work-<shot>.webp is the whole home page (960px wide, with a 640px copy)
// and work-<shot>-phone.webp is the same site on a phone.
const projects = [
  {
    tags: ["Shopify", "eCommerce", "Custom Theme"],
    title: "Longitude Marine",
    desc: "Custom Shopify theme for a marine parts distributor with a filterable catalog, call-to-order UX for out-of-stock items, and a mobile-first layout built for trade buyers.",
    host: "longitudemarine.com",
    href: "https://longitudemarine.com",
    shot: "longitude-marine",
    height: 1110,
  },
  {
    tags: ["Next.js", "Branding", "Business Website"],
    title: "JR Barber Haus",
    desc: "Modern website for a Detroit-area barbershop featuring clean layout, service showcase, and a mobile-first experience built to drive bookings.",
    host: "jrbarberhaus.com",
    href: "https://jrbarberhaus.com",
    shot: "jr-barber-haus",
    height: 1767,
  },
];

export default function Work() {
  return (
    <section id="work">
      <Reveal className="section-header">
        <span className="section-num">{"//"} <span className="seq-num">02</span> / Work</span>
        <h2 className="section-title">Recent Projects</h2>
        <p className="section-sub">A selection of work I&apos;m proud to put my name on.</p>
      </Reveal>
      <div className="work-list">
        {projects.map(p => (
          <Reveal key={p.title}>
            <a href={p.href} className="work-item" target="_blank" rel="noopener noreferrer">
              <span className="work-media">
                <span className="work-window">
                  <span className="work-bar" aria-hidden="true"><span className="work-dots" /><span className="work-host">{p.host}</span></span>
                  <span className="work-shot">
                    {/* Plain img: a static export has no image optimizer, and the sizes are pre-built. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/photos/work-${p.shot}.webp`}
                      srcSet={`/photos/work-${p.shot}-640.webp 640w, /photos/work-${p.shot}.webp 960w`}
                      sizes="(min-width: 901px) 620px, 92vw"
                      width={960}
                      height={p.height}
                      alt={`The ${p.title} home page`}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                </span>
                <span className="work-phone">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/photos/work-${p.shot}-phone.webp`} width={360} height={779} alt="" loading="lazy" decoding="async" />
                </span>
              </span>
              <span className="work-info">
                <span className="work-tags">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</span>
                <h3 className="work-title">{p.title}</h3>
                <p className="work-desc">{p.desc}</p>
                <span className="work-link">Visit {p.host}<span className="work-arrow" aria-hidden="true"> →</span></span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal className="work-open">
        <div>
          <h3 className="work-open-title">Your Project</h3>
          <p>Spot open. Every project gets the same level of craft: strategic thinking, sharp execution, and direct communication from brief to launch.</p>
        </div>
        <SectionLink to="contact" className="btn-primary">Start a Project</SectionLink>
      </Reveal>
    </section>
  );
}
