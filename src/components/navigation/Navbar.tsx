import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { MobileMenu } from './MobileMenu';

/**
 * Memphis-styled sticky navigation bar.
 * Mustard logo tile · Bold Bricolage Grotesque wordmark · Teal hard-shadow pill CTA.
 */
export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header
        role="banner"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          backgroundColor: 'var(--bg)',
          borderBottom: scrolled ? '3px solid var(--ink)' : '3px solid transparent',
          boxShadow: scrolled ? '0 4px 0 rgba(23, 20, 13, 0.06)' : 'none',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
        }}
      >
        <div
          className="container-orbit"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '72px',
          }}
        >
          {/* Left: Mustard Logo Tile + Wordmark */}
          <a
            href="/"
            aria-label="Orbit home"
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            {/* Mustard Rounded-Square Logo Tile */}
            <div
              style={{
                width: '38px',
                height: '38px',
                backgroundColor: 'var(--accent-mustard)',
                border: '3px solid var(--ink)',
                borderRadius: '10px',
                boxShadow: '3px 3px 0 var(--ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="3.5" fill="var(--ink)" />
                <circle cx="12" cy="12" r="7.5" stroke="var(--ink)" strokeWidth="2.5" fill="none" />
                <circle cx="19" cy="12" r="1.75" fill="var(--accent-coral)" stroke="var(--ink)" strokeWidth="1.5" />
              </svg>
            </div>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.375rem',
                fontWeight: 800,
                color: 'var(--ink)',
                letterSpacing: '-0.03em',
              }}
            >
              ORBIT
            </span>
          </a>

          {/* Center Links (Desktop) */}
          <nav
            aria-label="Main navigation"
            className="hide-mobile"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2.25rem',
            }}
          >
            <a href="#product" className="memphis-nav-link">Product</a>
            <a href="#how-it-works" className="memphis-nav-link">How it works</a>
            <a href="#capabilities" className="memphis-nav-link">Orbit</a>
            <a href="#philosophy" className="memphis-nav-link">Principles</a>
          </nav>

          {/* Right Action (Desktop) */}
          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a
              href="#explore"
              className="btn-memphis-teal"
              aria-label="Explore Orbit — get started"
            >
              Explore Orbit →
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="show-mobile"
            style={{
              width: '42px',
              height: '42px',
              backgroundColor: 'var(--card-bg)',
              border: '3px solid var(--ink)',
              borderRadius: '10px',
              boxShadow: '3px 3px 0 var(--ink)',
              cursor: 'pointer',
              color: 'var(--ink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              touchAction: 'manipulation',
            }}
          >
            {menuOpen ? <X size={22} strokeWidth={2.5} /> : <Menu size={22} strokeWidth={2.5} />}
          </button>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Spacer so content starts cleanly below navbar */}
      <div style={{ height: '72px' }} />

      <style>{`
        .memphis-nav-link {
          font-family: var(--font-body);
          font-size: 0.9375rem;
          font-weight: 700;
          color: var(--ink);
          text-decoration: none;
          padding: 0.25rem 0;
          position: relative;
          transition: color 0.15s ease;
        }

        .memphis-nav-link:hover {
          color: var(--accent-coral);
        }

        @media (max-width: 767px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 768px) {
          .hide-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
};
