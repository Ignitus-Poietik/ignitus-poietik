import { PHILOSOPHY_STEPS } from '../data/siteContent';
import './PhilosophyScrollSection.css';

export function PhilosophyScrollSection() {
  return (
    <section className="section-paper" id="philosophy">
      <div className="shell">
        <div className="kicker-label">How we work</div>
        <h2 className="display-lg philosophy-statement">
          Understand a problem. Create a solution. Make an impact.
        </h2>

        <div className="philosophy-columns">
          {PHILOSOPHY_STEPS.map((step) => (
            <div key={step.id} className="philosophy-col">
              <span className="philosophy-col-kicker">{step.label}</span>
              <h3 className="display-md">{step.title}</h3>
              <p className="philosophy-col-copy">{step.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
