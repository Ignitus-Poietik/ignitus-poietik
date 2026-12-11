import { useState } from 'react';
import { ArrowUpRight, Lock, Monitor, MousePointerClick, Smartphone } from 'lucide-react';
import { DEMO_PROJECTS } from '../data/siteContent';
import './DemoShowcaseSection.css';

export function DemoShowcaseSection({ onRequestInquiry }) {
  const [activeId, setActiveId] = useState(DEMO_PROJECTS[0].id);
  const [viewportMode, setViewportMode] = useState('desktop');
  const [interactiveEnabled, setInteractiveEnabled] = useState(false);

  const activeDemo = DEMO_PROJECTS.find((p) => p.id === activeId) || DEMO_PROJECTS[0];

  const handleSelectProject = (id) => {
    setActiveId(id);
    setInteractiveEnabled(false);
  };

  return (
    <section id="live-work" className="section-dark">
      <div className="shell">
        <div className="showcase-header">
          <div>
            <div className="kicker-label">Live Demonstrations</div>
            <h2 className="display-lg showcase-heading">Recent websites built for clients.</h2>
          </div>
          <p className="lead-copy showcase-lead">
            Explore our deployed demonstrations for bakeries and food businesses across desktop and
            mobile viewports.
          </p>
        </div>

        <div className="showcase-grid">
          <div className="demo-list">
            {DEMO_PROJECTS.map((project) => {
              const isActive = project.id === activeDemo.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleSelectProject(project.id)}
                  className={`demo-selector-card ${isActive ? 'is-active' : ''}`}
                >
                  <div className="demo-card-sector">{project.sector}</div>
                  <h3 className="display-md demo-card-title">{project.name}</h3>
                  <p className="demo-card-summary">{project.summary}</p>
                </button>
              );
            })}

            <div className="demo-cta-row">
              <button
                type="button"
                className="btn-primary-on-dark"
                onClick={() =>
                  onRequestInquiry({
                    track: 'Book a Demo',
                    services: ['Online ordering and e-commerce systems'],
                  })
                }
              >
                Book a Demo
              </button>
            </div>
          </div>

          <div className="demo-browser-frame">
            <div className="demo-browser-bar">
              <span className="demo-url-text">{activeDemo.url}</span>

              <div className="demo-toolbar-actions">
                <button
                  type="button"
                  onClick={() => setViewportMode('desktop')}
                  aria-label="Desktop preview width"
                  className={`btn-secondary-on-dark demo-toolbar-btn ${viewportMode === 'desktop' ? 'is-active' : ''}`}
                >
                  <Monitor size={14} />
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setViewportMode('mobile')}
                  aria-label="Mobile preview width"
                  className={`btn-secondary-on-dark demo-toolbar-btn ${viewportMode === 'mobile' ? 'is-active' : ''}`}
                >
                  <Smartphone size={14} />
                  Mobile
                </button>
                <button
                  type="button"
                  onClick={() => setInteractiveEnabled((v) => !v)}
                  className={`btn-secondary-on-dark demo-toolbar-btn ${interactiveEnabled ? 'is-active' : ''}`}
                >
                  {interactiveEnabled ? <Lock size={14} /> : <MousePointerClick size={14} />}
                  {interactiveEnabled ? 'Lock scroll' : 'Interact'}
                </button>
                <a
                  href={activeDemo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary-on-dark demo-toolbar-btn"
                >
                  Open site
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="demo-viewport-stage">
              <div className={`demo-iframe-wrap ${viewportMode === 'mobile' ? 'is-mobile' : ''}`}>
                <iframe
                  key={activeDemo.id}
                  src={activeDemo.url}
                  title={`${activeDemo.name} live demonstration`}
                  loading="lazy"
                  className={`demo-iframe ${interactiveEnabled ? 'is-interactive' : ''}`}
                />

                {!interactiveEnabled && (
                  <div className="demo-center-guard">
                    <button
                      type="button"
                      className="demo-interact-pill"
                      onClick={() => setInteractiveEnabled(true)}
                    >
                      <MousePointerClick size={14} />
                      Click to interact inside {activeDemo.name}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
