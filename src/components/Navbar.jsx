import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logoTransparent from '../assets/logo-b-removed.png';
import { BRAND, NAV_LINKS } from '../data/siteContent';
import './Navbar.css';

export function Navbar({ onRequestInquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleBookDemo = () => {
    setMobileOpen(false);
    onRequestInquiry({ track: 'Book a Demo' });
  };

  return (
    <header className="nav-header">
      <div className="shell nav-inner">
        <a href="#top" className="nav-brand" aria-label={`${BRAND.name} home`}>
          <img src={logoTransparent} alt={`${BRAND.name} logo`} />
          <span>{BRAND.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn-primary nav-desktop-cta nav-cta-compact"
            onClick={handleBookDemo}
          >
            Book a Demo
          </button>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="mobile-drawer-link"
            >
              {item.label}
            </a>
          ))}
          <button type="button" className="btn-primary" onClick={handleBookDemo}>
            Book a Demo
          </button>
        </div>
      )}
    </header>
  );
}
