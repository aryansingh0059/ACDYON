import React, { useState } from 'react';
import { LIFE_AREAS, FOCUS_SCORE, type LifeAreaId } from '../../data/orbit';
import { AnimatedReveal } from '../ui/AnimatedReveal';

/**
 * Interactive product preview section.
 * Memphis-styled product console card with 3px black outline, 8px hard offset shadow,
 * flat bandwidth distribution strip, and active focal tasks.
 */
export const InteractivePreview: React.FC = () => {
  return (
    <section
      id="product"
      aria-labelledby="preview-heading"
      className="section-gap"
      style={{
        position: 'relative',
        backgroundColor: 'var(--bg)',
        borderTop: '3px solid var(--ink)',
      }}
    >
      <div className="container-orbit">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <AnimatedReveal>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.3rem 0.75rem',
                backgroundColor: 'var(--accent-coral)',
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
              Product Preview
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={80}>
            <h2 id="preview-heading" className="text-section-heading" style={{ marginTop: '1.25rem' }}>
              What your week{' '}
              <span
                className="marker-highlight"
                style={{
                  // @ts-expect-error CSS variable assignment
                  '--highlight-color': 'var(--accent-mustard)',
                  '--highlight-rot': '1.5deg',
                }}
              >
                looks like in Orbit
              </span>
            </h2>
          </AnimatedReveal>

          <AnimatedReveal delay={160}>
            <p className="text-body-lg" style={{ maxWidth: '46ch', marginInline: 'auto', marginTop: '1rem' }}>
              An interactive demonstration of the Orbit console. All data shown is sample data.
            </p>
          </AnimatedReveal>
        </div>

        {/* Product Card Screen */}
        <AnimatedReveal>
          <ProductConsoleCard />
        </AnimatedReveal>

        <AnimatedReveal delay={200}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              marginTop: '1.75rem',
              fontSize: '0.8125rem',
              fontWeight: 600,
              color: 'var(--ink-muted)',
            }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-mustard)', border: '1.5px solid var(--ink)' }} />
            <span>Interactive demonstration · Sample workspace telemetry</span>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
};

// ─── Product Console Card ───────────────────────────────────────────────────

const ProductConsoleCard: React.FC = () => {
  const [activeArea, setActiveArea] = useState<LifeAreaId>('work');
  const activeData = LIFE_AREAS.find((a) => a.id === activeArea)!;

  const ALLOCATIONS: Record<LifeAreaId, { pct: number; color: string }> = {
    work: { pct: 38, color: 'var(--accent-sky)' },
    study: { pct: 20, color: 'var(--accent-teal)' },
    health: { pct: 16, color: 'var(--accent-coral)' },
    personal: { pct: 12, color: 'var(--accent-mustard)' },
    projects: { pct: 8, color: 'var(--accent-violet)' },
    goals: { pct: 6, color: 'var(--accent-teal)' },
  };

  return (
    <div
      className="product-card-container"
      style={{
        maxWidth: '920px',
        marginInline: 'auto',
        backgroundColor: '#FFFFFF',
        border: '3px solid var(--ink)',
        borderRadius: '24px',
        boxShadow: '10px 10px 0 var(--ink)',
        overflow: 'hidden',
      }}
    >
      {/* Chrome Header */}
      <div
        style={{
          padding: '0.875rem 1.5rem',
          backgroundColor: 'var(--card-subtle)',
          borderBottom: '3px solid var(--ink)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--accent-coral)', border: '1.5px solid var(--ink)' }} />
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--accent-mustard)', border: '1.5px solid var(--ink)' }} />
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--accent-teal)', border: '1.5px solid var(--ink)' }} />
        </div>

        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.875rem', fontWeight: 800, color: 'var(--ink)' }}>
          orbit.app // This Week
        </div>

        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.6875rem',
          fontWeight: 800,
          backgroundColor: 'var(--accent-mustard)',
          color: 'var(--ink)',
          border: '1.5px solid var(--ink)',
          borderRadius: '6px',
          padding: '0.15rem 0.5rem',
        }}>
          Demo
        </div>
      </div>

      {/* Bandwidth Distribution Bar */}
      <div
        style={{
          padding: '0.875rem 1.5rem',
          backgroundColor: '#FFFFFF',
          borderBottom: '3px solid var(--ink)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.6875rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--ink-muted)', marginBottom: '0.45rem' }}>
          <span>ATTENTION BANDWIDTH DISTRIBUTION</span>
          <span style={{ color: 'var(--ink)' }}>{activeData.label}: {ALLOCATIONS[activeArea].pct}%</span>
        </div>
        <div
          style={{
            height: '14px',
            borderRadius: '6px',
            border: '2px solid var(--ink)',
            display: 'flex',
            overflow: 'hidden',
            backgroundColor: 'var(--card-subtle)',
          }}
        >
          {LIFE_AREAS.map((area) => (
            <div
              key={`bar-${area.id}`}
              onClick={() => setActiveArea(area.id)}
              style={{
                width: `${ALLOCATIONS[area.id].pct}%`,
                height: '100%',
                backgroundColor: ALLOCATIONS[area.id].color,
                opacity: activeArea === area.id ? 1 : 0.6,
                borderRight: '1.5px solid var(--ink)',
                cursor: 'pointer',
                transition: 'opacity 0.2s ease',
              }}
              title={`${area.label}: ${ALLOCATIONS[area.id].pct}%`}
            />
          ))}
        </div>
      </div>

      {/* Main Console Body */}
      <div className="product-console-grid">

        {/* Life Planes Selector */}
        <nav
          className="product-console-nav"
          style={{
            padding: '1.25rem 1rem',
            borderRight: '3px solid var(--ink)',
            backgroundColor: 'var(--card-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.35rem',
          }}
        >
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 800, color: 'var(--ink-muted)', padding: '0 0.5rem', marginBottom: '0.5rem' }}>
            LIFE PLANES
          </div>
          <div className="product-nav-items">
            {LIFE_AREAS.map((area) => {
              const isSelected = activeArea === area.id;
              const color = ALLOCATIONS[area.id].color;
              return (
                <button
                  key={area.id}
                  onClick={() => setActiveArea(area.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '8px',
                    border: '2px solid',
                    borderColor: isSelected ? 'var(--ink)' : 'transparent',
                    backgroundColor: isSelected ? '#FFFFFF' : 'transparent',
                    boxShadow: isSelected ? '3px 3px 0 var(--ink)' : 'none',
                    transform: isSelected ? 'translate(-1px, -1px)' : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    width: '100%',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: color, border: '1.5px solid var(--ink)' }} />
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.875rem', fontWeight: isSelected ? 800 : 700, color: 'var(--ink)' }}>
                      {area.label}
                    </span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 800, color: 'var(--ink-muted)' }}>
                    {ALLOCATIONS[area.id].pct}%
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Main Telemetry & Priority Tasks Panel */}
        <div style={{ padding: 'clamp(1.25rem, 3vw, 2rem)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Header Row */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 800, color: 'var(--ink-muted)', letterSpacing: '0.08em' }}>
                THIS WEEK
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--ink)', margin: '0.2rem 0' }}>
                {activeData.label}
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500, color: 'var(--ink-secondary)', margin: 0 }}>
                {activeData.summary}
              </p>
            </div>

            {/* Focus Score Tile */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.5rem 0.875rem',
                backgroundColor: 'var(--accent-mustard)',
                border: '2.5px solid var(--ink)',
                borderRadius: '12px',
                boxShadow: '4px 4px 0 var(--ink)',
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--ink)' }}>
                {FOCUS_SCORE}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.625rem', fontWeight: 800, color: 'var(--ink)' }}>
                  FOCUS SCORE
                </span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                  Optimal Load
                </span>
              </div>
            </div>
          </div>

          {/* What Matters Now Box */}
          <div
            style={{
              padding: '1.25rem',
              backgroundColor: 'var(--card-subtle)',
              border: '2.5px solid var(--ink)',
              borderRadius: '14px',
              boxShadow: '4px 4px 0 var(--ink)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 800, color: 'var(--ink)', letterSpacing: '0.08em', marginBottom: '0.875rem' }}>
              WHAT MATTERS NOW
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {activeData.tasks.map((task, idx) => (
                <div
                  key={task.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1rem',
                    backgroundColor: '#FFFFFF',
                    border: '2px solid var(--ink)',
                    borderRadius: '10px',
                    boxShadow: idx === 0 ? '3px 3px 0 var(--ink)' : 'none',
                  }}
                >
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      backgroundColor: ALLOCATIONS[activeArea].color,
                      border: '1.5px solid var(--ink)',
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.875rem', fontWeight: 800, color: 'var(--ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {task.title}
                    </div>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-muted)', marginTop: '0.1rem' }}>
                      {task.type} {task.time ? `· ${task.time}` : ''}
                    </div>
                  </div>
                  {idx === 0 && (
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.6875rem',
                        fontWeight: 800,
                        backgroundColor: 'var(--accent-coral)',
                        color: '#FFFFFF',
                        border: '1.5px solid var(--ink)',
                        borderRadius: '6px',
                        padding: '0.2rem 0.5rem',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      NOW
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .product-console-grid {
          display: grid;
          grid-template-columns: 200px 1fr;
          min-height: 400px;
        }

        .product-nav-items {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        @media (max-width: 720px) {
          .product-console-grid {
            grid-template-columns: 1fr;
          }
          .product-console-nav {
            border-right: none !important;
            border-bottom: 3px solid var(--ink);
            padding: 0.75rem 1rem !important;
          }
          .product-nav-items {
            flex-direction: row;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 0.25rem;
          }
          .product-nav-items button {
            flex-shrink: 0;
            width: auto !important;
          }
        }
      `}</style>
    </div>
  );
};
