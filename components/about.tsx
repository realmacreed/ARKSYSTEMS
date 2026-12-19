import { Reveal } from "./reveal";
import { LetsTalkLink } from "./lets-talk-link";

const stats = [
  { num: "100%", label: "Custom Builds" },
  { num: "Instant", label: "Response Time", long: true },
  { num: "∞", label: "Revisions" },
];

const benefits = [
  {
    title: "A first impression you control",
    text: "People size up a business by its website before they ever call. A clean, fast site tells them you are established and worth their time.",
  },
  {
    title: "Found when people search",
    text: "A site with clear structure and quick load times gives search engines what they need to show you to people nearby who are already looking for what you sell.",
  },
  {
    title: "Open when you're closed",
    text: "Your site answers questions, shows your work, and takes inquiries or orders at any hour, so the customer who looks you up at 10 PM still has a way in.",
  },
  {
    title: "Level with bigger competitors",
    text: "Online, a five-person shop can look as sharp as a national chain. Good design and a site that works on every phone close that gap.",
  },
];

export default function About() {
  return (
    <section id="about">
      <div className="about-layout">
        <Reveal>
          <div className="section-header">
            <span className="section-num">{"//"} <span className="seq-num">05</span> / About</span>
            <h2 className="section-title">Built Unique.</h2>
          </div>
          <div className="about-body">
            <p>ARK Systems is a Sterling Heights, MI technology company focused on building digital products that actually perform. We don&apos;t do cookie-cutter. Every project is designed from the ground up to match your goals, your audience, and your brand.</p>
            <p>We work with everyone from solo entrepreneurs launching their first site to established businesses ready to modernize their online presence. If it lives on the internet, we can build it better.</p>
            <p>Fast turnaround, direct communication, and zero bloated agency overhead. Just solid work at a fair price.</p>
          </div>
          <LetsTalkLink />
        </Reveal>
        <Reveal delay={150} className="about-stats">
          {stats.map(s => (
            <div key={s.label} className="stat">
              <div className={s.long ? "stat-num stat-num-long" : "stat-num"}>{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal className="why">
        <div className="why-intro">
          <h3 className="why-title">What a professional site does for your business.</h3>
          <p className="why-lede">Most customers look you up before they call, visit, or buy. What they find decides whether they do. For a small or mid-size business, that makes the website part of the storefront.</p>
        </div>
        <ol className="why-list">
          {benefits.map((b, i) => (
            <li key={b.title} className="why-item">
              <span className="why-num" aria-hidden="true">0{i + 1}</span>
              <h4 className="why-name">{b.title}</h4>
              <p className="why-text">{b.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
