import { Reveal } from "./reveal";

const steps = [
  {
    name: "Talk",
    text: "Tell me about the business, who you want to reach, and what the site has to do. You get a quote before any work starts.",
  },
  {
    name: "Design & Build",
    text: "Designed around your brand and built by hand. No templates, nothing you have to assemble yourself.",
  },
  {
    name: "Review",
    text: "You open the working site on your own phone and say what to change. Revisions continue until it's right.",
  },
  {
    name: "Launch",
    text: "Your domain gets connected and the site goes live. After that you still reach me directly.",
  },
];

export default function Process() {
  return (
    <section id="process">
      <Reveal className="section-header">
        <span className="section-num">{"//"} <span className="seq-num">03</span> / Process</span>
        <h2 className="section-title">How It Works</h2>
        <p className="section-sub">Four steps from your first message to a live site.</p>
      </Reveal>
      <Reveal>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.name} className="step">
              <span className="step-num" aria-hidden="true">0{i + 1}</span>
              <h3 className="step-name">{s.name}</h3>
              <p className="step-text">{s.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
