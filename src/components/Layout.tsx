import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import { siteConfig } from '../config/site';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { hash } = useLocation();
  // HashRouter gives us hash like "#/tours/dd-36" — strip the leading #
  const pathname = hash.replace(/^#/, '') || '/';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="header">
        <div className="container nav">
          <Link to="/" className="logo-wrap">
            <span className="logo-main">{siteConfig.nameShort}</span>
            <span className="logo-sub">{siteConfig.tagline}</span>
          </Link>
          <nav className="nav-links">
            <Link to="/" className={`nav-link${pathname === '/' ? ' active' : ''}`}>Home</Link>
            <Link to="/tours" className={`nav-link${pathname.startsWith('/tours') || pathname.startsWith('/temples') ? ' active' : ''}`}>Tours</Link>
            <Link to="/contact" className={`nav-link${pathname === '/contact' ? ' active' : ''}`}>Contact</Link>
            <Link to="/contact" className="btn btn-primary" style={{ padding: '0.55rem 1.2rem', fontSize: '0.83rem' }}>
              Enquire Now
            </Link>
          </nav>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        {children}
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">{siteConfig.nameShort}</div>
              <p style={{ fontSize: '0.875rem', lineHeight: 1.75, marginBottom: '1.5rem', color: 'rgba(255,255,255,0.6)' }}>
                Guided pilgrimage tours to the sacred temples of the Cauvery delta, based from the village of Mathirimangala near Mayiladuthurai.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.85rem' }}>
                <a href="mailto:hello@harigs.com"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseOver={e => (e.currentTarget.style.color = 'var(--gold-light)')}
                  onMouseOut={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>
                  <Mail size={14} /> hello@harigs.com
                </a>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.5)' }}>
                  <MapPin size={14} /> Near Kuthalam, Mayiladuthurai District, TN
                </span>
              </div>
            </div>

            <div>
              <h4 className="footer-heading">Our Tours</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                <Link to="/tours/dd-36"          className="footer-link">36 Divya Desams — 7 Days</Link>
                <Link to="/tours/dd-24"          className="footer-link">24 Divya Desams — 6 Days</Link>
                <Link to="/tours/dd-12"          className="footer-link">12 Divya Desams — 3 Days</Link>
                <Link to="/tours/navagraha-tour" className="footer-link">Navagraha Pilgrimage — 3 Days</Link>
                <Link to="/tours/shivalayam-tour" className="footer-link">15 Shivalayams — 3 Days</Link>
              </div>
            </div>

            <div>
              <h4 className="footer-heading">Our Sites</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                <a href="https://temples.justharigs.com" className="footer-link">temples.justharigs.com</a>
                <a href="https://divyadesam.justharigs.com" className="footer-link">divyadesam.justharigs.com</a>
                <a href="https://navagraha.justharigs.com" className="footer-link">navagraha.justharigs.com</a>
                <a href="https://shivalayam.justharigs.com" className="footer-link">shivalayam.justharigs.com</a>
              </div>
              <div style={{ marginTop: '2rem' }}>
                <Link to="/contact" className="btn btn-gold" style={{ fontSize: '0.8rem', padding: '0.55rem 1.2rem' }}>
                  Plan a Pilgrimage
                </Link>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Mathirimangala Temple Tourism. All rights reserved.</span>
            <span>A Harigs LLC Property</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
