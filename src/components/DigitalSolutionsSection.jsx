import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DIGITAL_SOLUTIONS, TARGET_SECTORS } from '../data/siteContent';
import './DigitalSolutionsSection.css';

export function DigitalSolutionsSection({ onRequestInquiry }) {
  const [activeId, setActiveId] = useState(DIGITAL_SOLUTIONS[0].id);
  const activeService =
    DIGITAL_SOLUTIONS.find((item) => item.id === activeId) || DIGITAL_SOLUTIONS[0];

  return (
    <section id="solutions" className="section-white">
      <div className="shell">
        <div className="solutions-header">
          <div className="kicker-label">Digital Solutions</div>
          <h2 className="display-lg">Software engineered around daily operations.</h2>
          <p className="lead-copy solutions-lead">
            We build practical systems that simplify customer interaction, ordering, scheduling,
            and payments without locking teams into rigid templates.
          </p>
        </div>

        <div className="solutions-explorer">
          <div className="solutions-rail" role="tablist" aria-label="Digital Solutions services">
            {DIGITAL_SOLUTIONS.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`solution-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveId(service.id)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="solutionActiveBar"
                      className="solution-active-bar"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="solution-tab-title">{service.title}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              className="solution-stage"
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <h3 className="display-md solution-stage-title">{activeService.title}</h3>
                <p className="solution-stage-desc">{activeService.description}</p>
              </div>

              <ul className="solution-deliverables">
                {activeService.deliverables.map((item) => (
                  <li key={item} className="solution-deliverable-item">
                    <span className="solution-deliverable-dash" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="solution-stage-footer">
                <span className="solution-footer-note">
                  Scoped to your operational goals and timeline.
                </span>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() =>
                    onRequestInquiry({
                      track: 'Digital Solutions',
                      services: [activeService.title],
                    })
                  }
                >
                  Request a Quote
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="sectors-note">
          <strong>Who we work with:</strong>
          {TARGET_SECTORS.join(', ')}.
        </p>
      </div>
    </section>
  );
}
