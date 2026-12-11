import { ArrowUpRight } from 'lucide-react';
import logoTransparent from '../assets/logo-b-removed.png';
import { BRAND, NAV_LINKS } from '../data/siteContent';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div>
            <a href="#top" className="footer-brand">
              <img src={logoTransparent} alt={`${BRAND.name} logo`} />
              <span>{BRAND.name}</span>
            </a>
            <p className="footer-copy">
              {BRAND.tagline} Software engineering and technology education in Ghana.
            </p>
          </div>

          <div>
            <div className="footer-col-title">Navigation</div>
            <div className="footer-link-list">
              {NAV_LINKS.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="footer-col-title">Channels</div>
            <div className="footer-link-list">
              <a href={BRAND.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp: {BRAND.whatsappDisplay}
              </a>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              <a
                href={BRAND.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-ext-link"
              >
                TikTok (@ignituspoietik)
                <ArrowUpRight size={14} />
              </a>
              <a
                href={BRAND.academyUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-portal-link"
              >
                Poietik Academy
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {BRAND.name}. Ghana.</span>
          <span>Digital Solutions and Poietik Academy</span>
        </div>
      </div>
    </footer>
  );
}
