import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LIFE_AREAS, type LifeAreaId } from '../../data/orbit';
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
        <div style={{ maxWidth: '680px', marginInline: 'auto', textAlign: 'center', marginBottom: '3rem' }}>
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
              Interactive Preview
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={80}>
            <h2
              id="preview-heading"
              className="text-section-heading"
              style={{ marginTop: '1.25rem' }}
            >
              What a week looks like{' '}
              <span
                className="marker-highlight"
                style={{
                  // @ts-expect-error CSS variable assignment
                  '--highlight-color': 'var(--accent-teal)',
                  '--highlight-rot': '-1.5deg',
                  color: '#FFFFFF',
                }}
              >
                in Orbit.
              </span>
            </h2>
          </AnimatedReveal>

          <AnimatedReveal delay={160}>
            <p className="text-body-lg" style={{ marginTop: '1rem' }}>
              Select any life plane to see how Orbit synthesizes tasks, habits, and focus into a single balanced picture.
            </p>
          </AnimatedReveal>
        </div>

        {/* Product Console Component */}
        <AnimatedReveal delay={240}>
          <ProductConsole />
        </AnimatedReveal>

        {/* Honest Demo Disclaimer */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '1.5rem',
            fontSize: '0.75rem',
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            color: 'var(--ink-muted)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem',
          }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-mustard)', border: '1px solid var(--ink)' }} />
          <span>Interactive demonstration · Sample workspace telemetry</span>
        </div>
      </div>
    </section>
  );
};

// ─── Memphis Product Console ────────────────────────────────────────────────

const ALLOCATIONS: Record<LifeAreaId, { pct: number; color: string }> = {
  work: { pct: 38, color: 'var(--accent-sky)' },
  study: { pct: 20, color: 'var(--accent-teal)' },
  health: { pct: 16, color: 'var(--accent-coral)' },
  personal: { pct: 12, color: 'var(--accent-mustard)' },
  projects: { pct: 8, color: 'var(--accent-violet)' },
  goals: { pct: 6, color: 'var(--accent-teal)' },
};

const ProductConsole: React.FC = () => {
  const [activeArea, setActiveArea] = useState<LifeAreaId>('work');
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const activeData = LIFE_AREAS.find((a) => a.id === activeArea)!;

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -140, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 140, behavior: 'smooth' });
    }
  };

  const selectArea = (id: LifeAreaId, el?: HTMLElement | null) => {
    setActiveArea(id);
    if (el && scrollRef.current) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  return (
    <div
      className="product-card-container"
      style={{
        maxWidth: '920px',
        width: '100%',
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
            minWidth: 0,
            width: '100%',
          }}
        >
          {/* Section Header with Arrows on Mobile */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 0.25rem', marginBottom: '0.5rem' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 800, color: 'var(--ink-muted)' }}>
              LIFE PLANES (6)
            </span>
            <div className="mobile-nav-arrows" style={{ display: 'none', alignItems: 'center', gap: '0.35rem' }}>
              <button
                type="button"
                onClick={scrollLeft}
                aria-label="Scroll life planes left"
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '6px',
                  border: '1.5px solid var(--ink)',
                  backgroundColor: '#FFFFFF',
                  color: 'var(--ink)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '1px 1px 0 var(--ink)',
                  padding: 0,
                }}
              >
                <ChevronLeft size={14} strokeWidth={3} />
              </button>
              <button
                type="button"
                onClick={scrollRight}
                aria-label="Scroll life planes right"
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '6px',
                  border: '1.5px solid var(--ink)',
                  backgroundColor: '#FFFFFF',
                  color: 'var(--ink)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '1px 1px 0 var(--ink)',
                  padding: 0,
                }}
              >
                <ChevronRight size={14} strokeWidth={3} />
              </button>
            </div>
          </div>

          {/* Horizontally Scrollable Life Planes List */}
          <div
            ref={scrollRef}
            className="product-nav-items"
            tabIndex={0}
            role="region"
            aria-label="Scrollable life planes navigation"
          >
            {LIFE_AREAS.map((area) => {
              const isSelected = activeArea === area.id;
              const color = ALLOCATIONS[area.id].color;
              return (
                <button
                  key={area.id}
                  onClick={(e) => selectArea(area.id, e.currentTarget)}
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
                    flexShrink: 0,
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
        <div style={{ padding: 'clamp(1.25rem, 3vw, 2rem)', display: 'flex', flexDirection: 'column', gap: '1.5rem', minWidth: 0 }}>

          {/* Area Overview */}
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 800, color: 'var(--ink-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              THIS WEEK
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 800, color: 'var(--ink)', margin: '0.25rem 0 0.5rem' }}>
              {activeData.label}
            </h3>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: 'var(--ink-secondary)', margin: 0 }}>
              {activeData.summary}
            </p>
          </div>

          {/* Focal Tasks Stack */}
          <div
            style={{
              backgroundColor: 'var(--card-subtle)',
              border: '2px solid var(--ink)',
              borderRadius: '16px',
              padding: '1.25rem',
            }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 800, color: 'var(--ink)', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '0.875rem' }}>
              WHAT MATTERS NOW
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {activeData.tasks.map((task, idx) => (
                <div
                  key={task.id}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '2px solid var(--ink)',
                    borderRadius: '10px',
                    padding: '0.75rem 1rem',
                    boxShadow: '2px 2px 0 var(--ink)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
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
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.875rem', fontWeight: 800, color: 'var(--ink)' }}>
                        {task.title}
                      </div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-muted)', marginTop: '0.1rem' }}>
                        {task.type} {task.time ? `· ${task.time}` : ''}
                      </div>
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
          grid-template-columns: 210px 1fr;
          min-height: 400px;
          min-width: 0;
          width: 100%;
        }

        .product-nav-items {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          min-width: 0;
        }

        @media (max-width: 720px) {
          .product-console-grid {
            grid-template-columns: 100%;
            display: flex;
            flex-direction: column;
          }
          .product-console-nav {
            border-right: none !important;
            border-bottom: 3px solid var(--ink);
            padding: 0.75rem 1rem !important;
            min-width: 0 !important;
            max-width: 100% !important;
            width: 100% !important;
            overflow: hidden !important;
          }
          .mobile-nav-arrows {
            display: flex !important;
          }
          .product-nav-items {
            display: flex !important;
            flex-direction: row !important;
            gap: 0.5rem !important;
            overflow-x: auto !important;
            overflow-y: hidden !important;
            -webkit-overflow-scrolling: touch !important;
            touch-action: pan-x !important;
            padding-bottom: 0.75rem !important;
            padding-top: 0.25rem !important;
            max-width: 100% !important;
            width: 100% !important;
            scrollbar-width: thin !important;
            scrollbar-color: var(--accent-mustard) rgba(23, 20, 13, 0.12) !important;
          }
          .product-nav-items::-webkit-scrollbar {
            height: 8px !important;
            display: block !important;
          }
          .product-nav-items::-webkit-scrollbar-track {
            background: rgba(23, 20, 13, 0.08) !important;
            border-radius: 6px !important;
            margin: 0 4px !important;
          }
          .product-nav-items::-webkit-scrollbar-thumb {
            background: var(--accent-mustard) !important;
            border: 2px solid var(--ink) !important;
            border-radius: 6px !important;
          }
          .product-nav-items button {
            flex-shrink: 0 !important;
            width: auto !important;
            white-space: nowrap !important;
            padding: 0.45rem 0.85rem !important;
            gap: 0.6rem !important;
            min-width: max-content !important;
          }
        }
      `}</style>
    </div>
  );
};
