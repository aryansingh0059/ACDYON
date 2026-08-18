import React from 'react';

/**
 * Memphis Footer.
 * Clean, high-contrast footer with 3px black border, mustard logo tile, and clear navigation links.
 */
export const Footer: React.FC = () => {
  return (
    <footer
      role="contentinfo"
      style={{
        backgroundColor: 'var(--bg)',
        borderTop: '3px solid var(--ink)',
        paddingBlock: '3rem 2.5rem',
      }}
    >
      <div className="container-orbit">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            paddingBottom: '2rem',
            borderBottom: '2px solid rgba(23, 20, 13, 0.12)',
          }}
        >
          {/* Logo & Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                backgroundColor: 'var(--accent-mustard)',
                border: '2.5px solid var(--ink)',
                borderRadius: '8px',
                boxShadow: '2px 2px 0 var(--ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="3.5" fill="var(--ink)" />
                <circle cx="12" cy="12" r="7.5" stroke="var(--ink)" strokeWidth="2.5" fill="none" />
              </svg>
            </div>
            <div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--ink)' }}>
                ORBIT
              </span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-muted)', marginLeft: '0.5rem' }}>
                Personal Operating System
              </span>
            </div>
          </div>

          {/* Footer Links */}
          <nav aria-label="Footer navigation" style={{ display: 'flex', gap: '1.75rem', flexWrap: 'wrap' }}>
            <a href="#product" className="memphis-nav-link">Product</a>
            <a href="#how-it-works" className="memphis-nav-link">How it works</a>
            <a href="#capabilities" className="memphis-nav-link">Orbit</a>
            <a href="#philosophy" className="memphis-nav-link">Principles</a>
            <a
              href="https://github.com/aryansingh0059/ACDYON"
              target="_blank"
              rel="noopener noreferrer"
              className="memphis-nav-link"
              aria-label="View Orbit source code on GitHub"
            >
              GitHub ↗
            </a>
          </nav>
        </div>

        {/* Bottom Row */}
        <div
          style={{
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.8125rem',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            color: 'var(--ink-muted)',
          }}
        >
          <div>
            © {new Date().getFullYear()} Orbit. Personal Operating System.
          </div>
          <div>
            Designed for focus, clarity, and life equilibrium.
          </div>
        </div>
      </div>
    </footer>
  );
};
