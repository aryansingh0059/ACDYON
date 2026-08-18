import React from 'react';
import { WEEK_DATA, LIFE_AREAS, type LifeAreaId } from '../../data/orbit';
import { AnimatedReveal } from '../ui/AnimatedReveal';

const WORK_HOURS = { start: 8, end: 22 };
const TOTAL_HOURS = WORK_HOURS.end - WORK_HOURS.start;

const getAreaColor = (id: LifeAreaId) => {
  switch (id) {
    case 'work': return 'var(--accent-sky)';
    case 'study': return 'var(--accent-teal)';
    case 'health': return 'var(--accent-coral)';
    case 'personal': return 'var(--accent-mustard)';
    case 'projects': return 'var(--accent-violet)';
    case 'goals': return 'var(--accent-teal)';
    default: return 'var(--accent-mustard)';
  }
};

/**
 * "How Orbit thinks about your week" section.
 * Memphis timeline strip with thick black borders, flat colored blocks, and hard offset shadows.
 */
export const WeekView: React.FC = () => {
  return (
    <section
      id="week-view"
      aria-labelledby="week-heading"
      className="section-gap"
      style={{
        position: 'relative',
        backgroundColor: 'var(--bg)',
        borderTop: '3px solid var(--ink)',
        overflow: 'hidden',
      }}
    >
      <div className="container-orbit">
        {/* Header */}
        <div style={{ maxWidth: '580px', marginBottom: '3rem' }}>
          <AnimatedReveal>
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
              }}
            >
              Weekly Rhythm
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={80}>
            <h2 id="week-heading" className="text-section-heading" style={{ marginTop: '1.25rem' }}>
              Every hour has{' '}
              <span
                className="marker-highlight"
                style={{
                  // @ts-expect-error CSS variable assignment
                  '--highlight-color': 'var(--accent-teal)',
                  '--highlight-rot': '-1.5deg',
                  color: '#FFFFFF',
                }}
              >
                a reason.
              </span>
            </h2>
          </AnimatedReveal>

          <AnimatedReveal delay={160}>
            <p className="text-body-lg" style={{ marginTop: '1rem' }}>
              Orbit maps your week as a living picture rather than a static list. See where your attention actually goes before the week begins.
            </p>
          </AnimatedReveal>
        </div>

        {/* Week Timeline Strip (Memphis Card) */}
        <AnimatedReveal delay={240}>
          <div
            role="region"
            aria-label="Weekly schedule visualization"
            style={{
              backgroundColor: '#FFFFFF',
              border: '3px solid var(--ink)',
              borderRadius: '24px',
              boxShadow: '8px 8px 0 var(--ink)',
              padding: 'clamp(1.25rem, 3vw, 2rem)',
              overflowX: 'auto',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            <div style={{ minWidth: '500px' }}>
              {/* Day Headers */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '50px repeat(5, 1fr)',
                gap: '8px',
                marginBottom: '0.875rem',
              }}>
                <div />
                {WEEK_DATA.map((d) => (
                  <div
                    key={d.day}
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.875rem',
                      fontWeight: 800,
                      color: 'var(--ink)',
                      textAlign: 'center',
                      backgroundColor: 'var(--card-subtle)',
                      border: '2px solid var(--ink)',
                      borderRadius: '8px',
                      padding: '0.25rem 0',
                    }}
                  >
                    {d.day}
                  </div>
                ))}
              </div>

              {/* Grid with Time Blocks */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '50px repeat(5, 1fr)',
                gap: '8px',
                alignItems: 'start',
              }}>
                {/* Hour Labels */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                  {Array.from({ length: 4 }).map((_, i) => {
                    const hour = WORK_HOURS.start + i * (TOTAL_HOURS / 3);
                    return (
                      <div
                        key={i}
                        style={{
                          height: '80px',
                          display: 'flex',
                          alignItems: 'flex-start',
                          paddingTop: '2px',
                          fontFamily: 'var(--font-display)',
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          color: 'var(--ink-muted)',
                        }}
                      >
                        {Math.round(hour)}:00
                      </div>
                    );
                  })}
                </div>

                {/* Day Columns */}
                {WEEK_DATA.map((day) => (
                  <div
                    key={day.day}
                    style={{
                      position: 'relative',
                      height: '240px',
                      backgroundColor: 'var(--card-subtle)',
                      border: '2px solid var(--ink)',
                      borderRadius: '12px',
                      overflow: 'hidden',
                    }}
                    aria-label={`${day.day} schedule`}
                  >
                    {/* Background Grid Lines */}
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          left: 0,
                          right: 0,
                          top: `${(i / 3) * 100}%`,
                          height: '1px',
                          backgroundColor: 'rgba(23, 20, 13, 0.12)',
                        }}
                      />
                    ))}

                    {/* Time blocks */}
                    {day.blocks.map((block, i) => {
                      const top = ((block.start - WORK_HOURS.start) / TOTAL_HOURS) * 240;
                      const height = (block.duration / TOTAL_HOURS) * 240;
                      const color = getAreaColor(block.area);

                      return (
                        <div
                          key={`${block.area}-${i}`}
                          style={{
                            position: 'absolute',
                            left: '3px',
                            right: '3px',
                            top: `${top}px`,
                            height: `${Math.max(height - 4, 22)}px`,
                            backgroundColor: color,
                            border: '2px solid var(--ink)',
                            borderRadius: '6px',
                            padding: '2px 5px',
                            overflow: 'hidden',
                            boxShadow: '1px 1px 0 var(--ink)',
                          }}
                        >
                          <div
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: '0.6875rem',
                              fontWeight: 800,
                              color: 'var(--ink)',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {block.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Area Legend */}
              <div
                style={{
                  marginTop: '1.5rem',
                  paddingTop: '1.25rem',
                  borderTop: '2px solid rgba(23, 20, 13, 0.1)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.875rem',
                  justifyContent: 'center',
                }}
              >
                {LIFE_AREAS.map((area) => (
                  <div key={area.id} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '4px', backgroundColor: getAreaColor(area.id), border: '1.5px solid var(--ink)' }} />
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 800, color: 'var(--ink)' }}>
                      {area.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
};
