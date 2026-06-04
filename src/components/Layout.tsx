import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="header">
        <div className="container nav">
          <a href="/" className="logo">Temple Tourism</a>
          <nav>
            <a href="/tours" className="btn btn-primary">Our Tours</a>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="footer">
        <div className="container">
          <h3>Contact Us</h3>
          <p className="contact-info">
            <Mail size={18} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
            <a href="mailto:hello@justharigscom" style={{ color: 'inherit', textDecoration: 'none' }}>
              hello@justharigscom
            </a>
          </p>
          <p style={{ marginTop: '1rem', color: '#666', fontSize: '0.875rem' }}>
            © 2026 Mathirimangala Temple Tourism. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
