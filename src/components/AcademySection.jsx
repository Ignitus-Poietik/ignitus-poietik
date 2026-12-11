import { ArrowUpRight } from 'lucide-react';
import { ACADEMY_MODULES, BRAND } from '../data/siteContent';
import './AcademySection.css';

export function AcademySection({ onRequestInquiry }) {
  return (
    <section id="academy" className="section-white">
      <div className="shell">
        <div className="academy-header">
          <div>
            <div className="kicker-label">Poietik Academy</div>
            <h2 className="display-lg">Practical technology education.</h2>
            <p className="lead-copy academy-lead">
              Poietik Academy trains aspiring developers to build real digital products, beginning
              with our <strong className="academy-highlight">WebTech</strong> programme. Additional
              technology courses and learning programmes will be introduced as the Academy grows.
            </p>
          </div>

          <div className="academy-header-cta">
            <a
              href={BRAND.academyUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Visit Poietik Academy
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="academy-ledger" role="list" aria-label="WebTech curriculum">
          {ACADEMY_MODULES.map((mod) => (
            <div key={mod.id} className="academy-row" role="listitem">
              <div className="academy-module-name">{mod.label}</div>
              <div className="academy-module-topic">{mod.topic}</div>
              <div className="academy-module-outcome">{mod.outcome}</div>
            </div>
          ))}
        </div>

        <div className="academy-footer-note">
          <span>Questions about joining the next WebTech cohort?</span>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onRequestInquiry({ track: 'Poietik Academy' })}
          >
            Ask about upcoming cohorts
          </button>
        </div>
      </div>
    </section>
  );
}
