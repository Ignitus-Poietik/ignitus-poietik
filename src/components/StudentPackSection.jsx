import { STUDENT_PACK_SCOPES } from '../data/siteContent';
import './StudentPackSection.css';

export function StudentPackSection({ onRequestInquiry }) {
  return (
    <section className="student-band" id="student-pack">
      <div className="shell">
        <div className="student-split">
          <div>
            <div className="kicker-label">Student Entrepreneur Pack</div>
            <h2 className="display-lg">Built for verified student ventures.</h2>
            <p className="lead-copy student-lead">
              An entry-level digital launch offering tailored for campus founders and student-run
              businesses ready to present products cleanly and take structured orders.
            </p>

            <ul className="student-rules">
              <li>— Requires valid Student ID verification at onboarding</li>
              <li>— Delivered within clearly defined starter scope boundaries</li>
            </ul>

            <div className="student-cta-wrap">
              <button
                type="button"
                className="btn-primary"
                onClick={() =>
                  onRequestInquiry({
                    track: 'Student Entrepreneur Pack',
                    services: [STUDENT_PACK_SCOPES[0].title],
                  })
                }
              >
                Apply with Student ID
              </button>
            </div>
          </div>

          <div className="student-scope-grid">
            {STUDENT_PACK_SCOPES.map((scope) => (
              <div key={scope.id} className="student-scope-item">
                <h3 className="student-scope-title">{scope.title}</h3>
                <p className="student-scope-detail">{scope.detail}</p>
                <p className="student-scope-boundary">{scope.boundary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
