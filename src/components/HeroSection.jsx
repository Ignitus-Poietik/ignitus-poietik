import { motion } from 'framer-motion';
import { BRAND } from '../data/siteContent';
import { IgnitionCoreCanvas } from './IgnitionCoreCanvas';
import './HeroSection.css';

export function HeroSection({ onRequestInquiry }) {
  return (
    <section id="top" className="hero-section">
      <div className="shell">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="kicker-label">Ignitus Poietik · Ghana</div>

            <h1 className="display-xl">{BRAND.tagline}</h1>

            <p className="lead-copy hero-lead">
              {BRAND.summary}
            </p>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onRequestInquiry({ track: 'Digital Solutions' })}
              >
                Request a Quote
              </button>
              <a href="#live-work" className="btn-secondary">
                Explore Live Work
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-canvas-stage"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <IgnitionCoreCanvas />
          </motion.div>
        </div>

        <div className="hero-division-dock" aria-label="Ignitus Poietik divisions">
          <a href="#solutions" className="division-card">
            <span className="division-label">Digital Solutions</span>
            <h2 className="display-md">Software for businesses</h2>
            <p className="division-copy">
              Websites, web applications, online ordering, local payment integrations, and custom
              software built around daily operations.
            </p>
          </a>

          <a href="#academy" className="division-card">
            <span className="division-label">Poietik Academy</span>
            <h2 className="display-md">Practical tech training</h2>
            <p className="division-copy">
              Hands-on software training starting with WebTech (HTML, CSS, JavaScript, Git, and
              GitHub) to prepare developers for real product delivery.
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
