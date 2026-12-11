import { ArrowUpRight } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/siteContent';
import './TeamSection.css';

export function TeamSection() {
  return (
    <section id="team" className="section-paper">
      <div className="shell">
        <div className="team-header">
          <div className="kicker-label">Team</div>
          <h2 className="display-lg">The people behind Ignitus Poietik.</h2>
          <p className="lead-copy team-lead">
            A compact team in Ghana spanning software architecture, business development, MERN
            engineering, and communications.
          </p>
        </div>

        <div className="team-grid">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.name} className="team-card">
              <h3 className="display-md team-member-name">{member.name}</h3>
              <div className="team-member-role">{member.role}</div>
              <p className="team-member-focus">{member.focus}</p>
              {member.profileLink && (
                <a
                  href={member.profileLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="team-member-link"
                  aria-label={`${member.name} on ${member.profileLink.label}`}
                >
                  <span>{member.profileLink.label}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
