import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { ZeroGravityCanvas } from '../../components/zero-gravity/ZeroGravityCanvas';
import { MemphisConfetti } from '../../components/ui/MemphisConfetti';

/**
 * /zero-gravity — Secret Dedicated Hidden Orbit Experience
 *
 * Activated via Konami Code (↑ ↑ ↓ ↓ ← → ← → B A)
 * Demonstrates a weightless, center-free life system where gravity is temporarily disengaged.
 */
export const ZeroGravityPage: React.FC = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg)',
        color: 'var(--ink)',
        position: 'relative',
        overflowX: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Background Memphis Confetti */}
      <MemphisConfetti />

      {/* Top Navigation Bar */}
      <header
        style={{
          padding: '1.25rem 0',
          borderBottom: '3px solid var(--ink)',
          backgroundColor: 'rgba(245, 239, 226, 0.96)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          className="container-orbit"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Brand Wordmark with Secret Pill */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                backgroundColor: 'var(--accent-coral)',
                border: '2.5px solid var(--ink)',
                borderRadius: '10px',
                boxShadow: '3px 3px 0 var(--ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
              }}
            >
              <Sparkles size={18} strokeWidth={2.5} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--ink)' }}>
                ORBIT
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.625rem',
                  fontWeight: 800,
                  backgroundColor: 'var(--accent-violet)',
                  color: '#FFFFFF',
                  border: '1.5px solid var(--ink)',
                  borderRadius: '4px',
                  padding: '0.15rem 0.45rem',
                  boxShadow: '2px 2px 0 var(--ink)',
                  letterSpacing: '0.06em',
                }}
              >
                HIDDEN MODE
              </span>
            </div>
          </div>

          {/* Return to Orbit Button */}
          <Link
            to="/"
            className="btn-memphis-teal"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              textDecoration: 'none',
              padding: '0.45rem 1rem',
              fontSize: '0.8125rem',
            }}
            aria-label="Return to Orbit homepage"
          >
            <ArrowLeft size={16} strokeWidth={2.5} />
            <span>Back to your orbit</span>
          </Link>
        </div>
      </header>

      {/* Main Secret Stage */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingBlock: 'clamp(2rem, 5vh, 3.5rem)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div className="container-orbit" style={{ width: '100%', textAlign: 'center' }}>

          {/* Header Typography */}
          <div style={{ maxWidth: '680px', marginInline: 'auto', marginBottom: '2.25rem' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.3rem 0.75rem',
                backgroundColor: 'var(--accent-mustard)',
                border: '2px solid var(--ink)',
                borderRadius: '6px',
                boxShadow: '3px 3px 0 var(--ink)',
                fontFamily: 'var(--font-display)',
                fontSize: '0.75rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--ink)',
                marginBottom: '1rem',
              }}
            >
              Experimental Sandbox
            </div>

            <h1
              className="text-hero"
              style={{
                margin: 0,
                color: 'var(--ink)',
                fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
              }}
            >
              ZERO{' '}
              <span
                className="marker-highlight"
                style={{
                  // @ts-expect-error CSS variable assignment
                  '--highlight-color': 'var(--accent-coral)',
                  '--highlight-rot': '-1.5deg',
                  color: '#FFFFFF',
                }}
              >
                GRAVITY
              </span>
            </h1>

            <p
              className="text-body-lg"
              style={{
                marginTop: '1rem',
                maxWidth: '44ch',
                marginInline: 'auto',
                fontWeight: 600,
                color: 'var(--ink-secondary)',
              }}
            >
              “Every system has a center. What happens when you remove it?”
            </p>
          </div>

          {/* Zero Gravity Interactive Canvas */}
          <div style={{ width: '100%', maxWidth: '960px', marginInline: 'auto' }}>
            <ZeroGravityCanvas />
          </div>

          {/* Bottom Return Action */}
          <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'center' }}>
            <Link
              to="/"
              className="btn-memphis-primary"
              style={{
                fontSize: '1rem',
                padding: '0.75rem 1.75rem',
              }}
            >
              <ArrowLeft size={18} strokeWidth={2.5} />
              <span>Restore Gravity & Return to Orbit</span>
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
};
