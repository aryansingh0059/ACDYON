import React from 'react';
import { Eye, Compass, GitMerge } from 'lucide-react';
import { AnimatedReveal } from '../ui/AnimatedReveal';

/**
 * Capabilities Section.
 * 3 custom Memphis cards: SEE, PRIORITIZE, ALIGN.
 * White backgrounds, 3px solid black borders, 22px radius, 8px hard offset shadows,
 * colored icon chips, and distinct visual compositions.
 */
export const Capabilities: React.FC = () => {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="section-gap"
      style={{
        position: 'relative',
        backgroundColor: 'var(--bg)',
        borderTop: '3px solid var(--ink)',
      }}
    >
      <div className="container-orbit">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '640px', marginInline: 'auto', marginBottom: '3.5rem' }}>
          <AnimatedReveal>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.3rem 0.75rem',
                backgroundColor: 'var(--accent-violet)',
                border: '2px solid var(--ink)',
                borderRadius: '6px',
                boxShadow: '3px 3px 0 var(--ink)',
                fontFamily: 'var(--font-display)',
                fontSize: '0.75rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#FFFFFF',
              }}
            >
              Capabilities
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={80}>
            <h2 id="capabilities-heading" className="text-section-heading" style={{ marginTop: '1.25rem' }}>
              Designed around clarity,{' '}
              <span
                className="marker-highlight"
                style={{
                  // @ts-expect-error CSS variable assignment
                  '--highlight-color': 'var(--accent-mustard)',
                  '--highlight-rot': '-1.5deg',
                }}
              >
                not busywork.
              </span>
            </h2>
          </AnimatedReveal>

          <AnimatedReveal delay={160}>
            <p className="text-body-lg" style={{ marginTop: '1rem' }}>
              Three foundational subsystems that bring your scattered commitments into one clear picture.
            </p>
          </AnimatedReveal>
        </div>

        {/* 3 Memphis Feature Cards Grid */}
        <div className="capabilities-grid">

          {/* ── CARD 1: SEE ── */}
          <AnimatedReveal delay={100}>
            <div className="memphis-feature-card">
              {/* Icon Chip & Eyebrow */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--accent-teal)',
                    border: '2.5px solid var(--ink)',
                    boxShadow: '3px 3px 0 var(--ink)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                  }}
                >
                  <Eye size={24} strokeWidth={2.5} />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    backgroundColor: 'var(--card-subtle)',
                    border: '2px solid var(--ink)',
                    borderRadius: '6px',
                    padding: '0.2rem 0.5rem',
                  }}
                >
                  SUBSYSTEM 01
                </span>
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.625rem', fontWeight: 800, color: 'var(--ink)', margin: 0, letterSpacing: '-0.02em' }}>
                SEE
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 500, color: 'var(--ink-secondary)', marginTop: '0.625rem', lineHeight: 1.5 }}>
                Understand everything competing for your attention. See Work, Study, Health, Personal, Projects, and Goals together in one living diagram.
              </p>

              {/* Custom Widget: 6 Planes Visual Map */}
              <div
                style={{
                  marginTop: '1.5rem',
                  padding: '1rem',
                  backgroundColor: 'var(--card-subtle)',
                  border: '2px solid var(--ink)',
                  borderRadius: '12px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}
              >
                {[
                  { label: 'Work', color: 'var(--accent-sky)' },
                  { label: 'Study', color: 'var(--accent-teal)' },
                  { label: 'Health', color: 'var(--accent-coral)' },
                  { label: 'Personal', color: 'var(--accent-mustard)' },
                  { label: 'Projects', color: 'var(--accent-violet)' },
                  { label: 'Goals', color: 'var(--accent-teal)' },
                ].map((p) => (
                  <div
                    key={p.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.25rem 0.5rem',
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid var(--ink)',
                      borderRadius: '6px',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.6875rem',
                      fontWeight: 800,
                    }}
                  >
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: p.color, border: '1px solid var(--ink)' }} />
                    {p.label}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedReveal>

          {/* ── CARD 2: PRIORITIZE ── */}
          <AnimatedReveal delay={200}>
            <div className="memphis-feature-card">
              {/* Icon Chip & Eyebrow */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--accent-mustard)',
                    border: '2.5px solid var(--ink)',
                    boxShadow: '3px 3px 0 var(--ink)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--ink)',
                  }}
                >
                  <Compass size={24} strokeWidth={2.5} />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    backgroundColor: 'var(--card-subtle)',
                    border: '2px solid var(--ink)',
                    borderRadius: '6px',
                    padding: '0.2rem 0.5rem',
                  }}
                >
                  SUBSYSTEM 02
                </span>
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.625rem', fontWeight: 800, color: 'var(--ink)', margin: 0, letterSpacing: '-0.02em' }}>
                PRIORITIZE
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 500, color: 'var(--ink-secondary)', marginTop: '0.625rem', lineHeight: 1.5 }}>
                Know what matters now. Filter out peripheral noise so only the top 3 high-impact commitments claim your immediate focus window.
              </p>

              {/* Custom Widget: Attention Aperture */}
              <div
                style={{
                  marginTop: '1.5rem',
                  padding: '1rem',
                  backgroundColor: 'var(--card-subtle)',
                  border: '2px solid var(--ink)',
                  borderRadius: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.6875rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                  <span>ATTENTION APERTURE</span>
                  <span style={{ color: 'var(--accent-coral)' }}>STRICT 3-BLOCK FOCUS</span>
                </div>
                <div style={{ height: '8px', backgroundColor: '#FFFFFF', border: '1.5px solid var(--ink)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '75%', height: '100%', backgroundColor: 'var(--accent-mustard)' }} />
                </div>
              </div>
            </div>
          </AnimatedReveal>

          {/* ── CARD 3: ALIGN ── */}
          <AnimatedReveal delay={300}>
            <div className="memphis-feature-card">
              {/* Icon Chip & Eyebrow */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--accent-coral)',
                    border: '2.5px solid var(--ink)',
                    boxShadow: '3px 3px 0 var(--ink)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                  }}
                >
                  <GitMerge size={24} strokeWidth={2.5} />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    backgroundColor: 'var(--card-subtle)',
                    border: '2px solid var(--ink)',
                    borderRadius: '6px',
                    padding: '0.2rem 0.5rem',
                  }}
                >
                  SUBSYSTEM 03
                </span>
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.625rem', fontWeight: 800, color: 'var(--ink)', margin: 0, letterSpacing: '-0.02em' }}>
                ALIGN
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 500, color: 'var(--ink-secondary)', marginTop: '0.625rem', lineHeight: 1.5 }}>
                Bring your goals, calendar and commitments together. Prevent burnout before it happens by keeping cognitive load in dynamic equilibrium.
              </p>

              {/* Custom Widget: Equilibrium Gauge */}
              <div
                style={{
                  marginTop: '1.5rem',
                  padding: '1rem',
                  backgroundColor: 'var(--card-subtle)',
                  border: '2px solid var(--ink)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 800 }}>
                  WEEKLY EQUILIBRIUM
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.875rem',
                    fontWeight: 800,
                    backgroundColor: 'var(--accent-teal)',
                    color: '#FFFFFF',
                    border: '1.5px solid var(--ink)',
                    borderRadius: '6px',
                    padding: '0.2rem 0.5rem',
                    boxShadow: '2px 2px 0 var(--ink)',
                  }}
                >
                  87 / 100 OPTIMAL
                </div>
              </div>
            </div>
          </AnimatedReveal>

        </div>
      </div>

      <style>{`
        .capabilities-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
        }

        .memphis-feature-card {
          background-color: #FFFFFF;
          border: 3px solid var(--ink);
          border-radius: 22px;
          box-shadow: 8px 8px 0 var(--ink);
          padding: clamp(1.5rem, 3vw, 2rem);
          display: flex;
          flex-direction: column;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .memphis-feature-card:hover {
          transform: translate(-2px, -2px);
          box-shadow: 10px 10px 0 var(--ink);
        }

        @media (max-width: 991px) {
          .capabilities-grid {
            grid-template-columns: 1fr;
            max-width: 540px;
            margin-inline: auto;
          }
        }
      `}</style>
    </section>
  );
};
