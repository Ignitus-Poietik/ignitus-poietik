import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Phone } from 'lucide-react';
import { BRAND, DIGITAL_SOLUTIONS, STUDENT_PACK_SCOPES } from '../data/siteContent';
import './ContactSection.css';

const TRACK_OPTIONS = [
  'Digital Solutions',
  'Book a Demo',
  'Student Entrepreneur Pack',
  'Poietik Academy',
];

export function ContactSection({
  track,
  onTrackChange,
  selectedServices,
  onSelectSingleService,
  submitted,
  onSubmittedChange,
}) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [brief, setBrief] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 1800);
    } catch {
      setCopiedField('');
    }
  };

  const scopeOptions =
    track === 'Student Entrepreneur Pack'
      ? STUDENT_PACK_SCOPES.map((s) => s.title)
      : DIGITAL_SOLUTIONS.map((s) => s.title);

  const selectedFocus = selectedServices[0] || '';

  const buildSummaryMessage = () => {
    const lines = [
      `Hello Ignitus Poietik,`,
      `Inquiry Track: ${track}`,
      `Name: ${name.trim()}`,
      organization.trim() ? `Business / Venture: ${organization.trim()}` : null,
      `Contact: ${contactInfo.trim()}`,
      selectedFocus ? `Focus Area: ${selectedFocus}` : null,
      brief.trim() ? `Project Details: ${brief.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !brief.trim()) {
      setErrorMsg('Please enter your name, phone or email, and a short summary of what you need.');
      return;
    }
    setErrorMsg('');
    onSubmittedChange(true);
  };

  const whatsappDirectUrl = `${BRAND.whatsappHref}?text=${encodeURIComponent(buildSummaryMessage())}`;
  const mailtoDirectUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `${track} Inquiry — ${name.trim() || 'Ignitus Poietik Website'}`,
  )}&body=${encodeURIComponent(buildSummaryMessage())}`;

  return (
    <section id="contact" className="section-white">
      <div className="shell">
        <div className="contact-grid">
          <div>
            <div className="kicker-label">Contact</div>
            <h2 className="display-lg">Request a quote or book a demo.</h2>
            <p className="lead-copy contact-lead">
              Reach out directly on WhatsApp or email, or share a short brief so we can scope your
              project or cohort inquiry.
            </p>

            <div className="channel-list">
              <div className="channel-row">
                <div>
                  <div className="channel-label">WhatsApp and Phone</div>
                  <div className="channel-value">{BRAND.whatsappDisplay}</div>
                </div>
                <div className="channel-actions">
                  <button
                    type="button"
                    className="btn-secondary channel-btn-icon"
                    onClick={() => handleCopy('phone', BRAND.whatsappDisplay)}
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary channel-btn-text"
                  >
                    <MessageSquare size={14} />
                    WhatsApp
                  </a>
                  <a
                    href={BRAND.phoneHref}
                    className="btn-secondary channel-btn-icon"
                    aria-label="Call 0548136155"
                  >
                    <Phone size={14} />
                  </a>
                </div>
              </div>

              <div className="channel-row">
                <div>
                  <div className="channel-label">Email</div>
                  <div className="channel-email-value">{BRAND.email}</div>
                </div>
                <div className="channel-actions">
                  <button
                    type="button"
                    className="btn-secondary channel-btn-icon"
                    onClick={() => handleCopy('email', BRAND.email)}
                    aria-label="Copy email address"
                  >
                    {copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                  <a href={`mailto:${BRAND.email}`} className="btn-secondary channel-btn-text">
                    <Mail size={14} />
                    Email
                  </a>
                </div>
              </div>

              <a
                href={BRAND.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                className="channel-row"
              >
                <div>
                  <div className="channel-label">TikTok</div>
                  <div className="channel-value">@ignituspoietik</div>
                </div>
                <ArrowUpRight size={18} />
              </a>

              <a
                href={BRAND.academyUrl}
                target="_blank"
                rel="noreferrer"
                className="channel-row"
              >
                <div>
                  <div className="channel-label">Poietik Academy Portal</div>
                  <div className="channel-value">poietik-academy.vercel.app</div>
                </div>
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label>Inquiry type</label>
              <div className="track-tabs">
                {TRACK_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`track-tab-btn ${track === option ? 'is-selected' : ''}`}
                    onClick={() => {
                      onTrackChange(option);
                      setErrorMsg('');
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {track !== 'Poietik Academy' && (
              <div className="form-field">
                <label htmlFor="inq-scope">
                  {track === 'Student Entrepreneur Pack' ? 'Student pack scope' : 'Service focus (optional)'}
                </label>
                <select
                  id="inq-scope"
                  className="form-select"
                  value={selectedFocus}
                  onChange={(e) => onSelectSingleService(e.target.value)}
                >
                  <option value="">Select an option...</option>
                  {scopeOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="inq-name">Your name</label>
                <input
                  id="inq-name"
                  type="text"
                  className="form-input"
                  placeholder="Kwame Boateng"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="inq-org">Business, venture, or school</label>
                <input
                  id="inq-org"
                  type="text"
                  className="form-input"
                  placeholder="Optional"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="inq-contact">WhatsApp number or email address</label>
              <input
                id="inq-contact"
                type="text"
                className="form-input"
                placeholder="054... or you@business.com"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="inq-brief">
                {track === 'Student Entrepreneur Pack'
                  ? 'Describe your venture and institution (Student ID verified during onboarding)'
                  : 'Describe what you need built'}
              </label>
              <textarea
                id="inq-brief"
                rows={4}
                className="form-textarea"
                placeholder="Share what your customers or team need, and your preferred timeline."
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                required
              />
            </div>

            {errorMsg && (
              <div role="alert" className="form-error-alert">
                {errorMsg}
              </div>
            )}

            {!submitted ? (
              <div className="form-submit-row">
                <span className="form-submit-note">
                  Custom quote scoped after reviewing your needs.
                </span>
                <button type="submit" className="btn-primary">
                  Send inquiry
                </button>
              </div>
            ) : (
              <div className="form-ready-box">
                <div className="form-ready-title">
                  <Check size={18} color="#ff5a00" />
                  <span>Ready to send</span>
                </div>
                <p className="form-ready-copy">
                  Choose WhatsApp or email below to send your message directly to our team:
                </p>
                <div className="form-ready-actions">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    <MessageSquare size={16} />
                    Send on WhatsApp
                  </a>
                  <a href={mailtoDirectUrl} className="btn-secondary">
                    <Mail size={16} />
                    Send via Email
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
