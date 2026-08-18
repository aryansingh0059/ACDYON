import React, { useState } from 'react';
import { AnimatedReveal } from '../ui/AnimatedReveal';

/**
 * "The Problem" section.
 * Memphis editorial typography · Bold high-contrast scattered tools cards with tactile hover physics.
 */
export const ProblemSection: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingBlock: 'var(--section-gap)',
        backgroundColor: 'var(--bg)',
        borderTop: '3px solid var(--ink)',
      }}
    >
      <div className="container-orbit">
        <div style={{ maxWidth: '740px', marginInline: 'auto' }}>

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
              The Reality
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={80}>
            <h2
              id="problem-heading"
              className="text-section-heading"
              style={{ marginTop: '1.25rem', marginBottom: 0 }}
            >
              You are not{' '}
              <span style={{ color: 'var(--ink-muted)' }}>
                unproductive.
              </span>
              <br />
              You are{' '}
              <span
                className="marker-highlight"
                style={{
                  // @ts-expect-error CSS variable assignment
                  '--highlight-color': 'var(--accent-coral)',
                  '--highlight-rot': '-1.5deg',
                  color: '#FFFFFF',
                }}
              >
                unseen.
              </span>
            </h2>
          </AnimatedReveal>

          <AnimatedReveal delay={160}>
            <p className="text-body-lg" style={{ marginTop: '1.75rem' }}>
              You have a calendar, a task manager, a notes app, a habit tracker, and a dozen browser tabs.
              Each one knows a fragment of your life. None of them know{' '}
              <strong style={{ color: 'var(--ink)', fontWeight: 800 }}>all of it.</strong>
            </p>
          </AnimatedReveal>

          <AnimatedReveal delay={240}>
            <p className="text-body-lg" style={{ marginTop: '1.25rem' }}>
              The result is not a productivity problem. It is a{' '}
              <strong style={{ color: 'var(--ink)', fontWeight: 800 }}>visibility problem.</strong>{' '}
              You cannot prioritize what you cannot see.
            </p>
          </AnimatedReveal>

          {/* The scattered state — Memphis visual metaphor with tactile hover */}
          <AnimatedReveal delay={320}>
            <div
              aria-label="Scattered tools: Calendar, Task lists, Goals doc, Habit tracker, Project notes, Journal, Reading list, Finance sheet"
              style={{
                marginTop: '2.5rem',
                padding: '1.75rem',
                backgroundColor: '#FFFFFF',
                border: '3px solid var(--ink)',
                borderRadius: '18px',
                boxShadow: '8px 8px 0 var(--ink)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.875rem',
                alignItems: 'center',
              }}
            >
              {SCATTERED_ITEMS.map((item, idx) => {
                const isHovered = hoveredIdx === idx;
                return (
                  <div
                    key={item.label}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    style={{
                      padding: '0.55rem 0.95rem',
                      backgroundColor: item.color,
                      border: '2.5px solid var(--ink)',
                      borderRadius: '8px',
                      boxShadow: isHovered ? '6px 6px 0 var(--ink)' : '3px 3px 0 var(--ink)',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.875rem',
                      fontWeight: 800,
                      color: item.textColor || 'var(--ink)',
                      transform: isHovered
                        ? 'translate(-3px, -3px) scale(1.08) rotate(0deg)'
                        : `rotate(${item.rotate}deg)`,
                      cursor: 'pointer',
                      zIndex: isHovered ? 10 : 1,
                      transition: 'transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.18s ease',
                      userSelect: 'none',
                    }}
                  >
                    {item.label}
                  </div>
                );
              })}
              <div
                style={{
                  width: '100%',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  color: 'var(--ink-muted)',
                  marginTop: '0.75rem',
                  fontStyle: 'italic',
                }}
              >
                All the pieces. No unified picture. Hover over any tool to inspect.
              </div>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={400}>
            <div
              style={{
                marginTop: '3rem',
                padding: '1.5rem',
                backgroundColor: 'var(--accent-mustard)',
                border: '3px solid var(--ink)',
                borderRadius: '16px',
                boxShadow: '6px 6px 0 var(--ink)',
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.25rem, 2vw, 1.625rem)',
                  fontWeight: 800,
                  color: 'var(--ink)',
                  lineHeight: 1.3,
                }}
              >
                "Orbit is not another tool. It is the view above your tools."
              </p>
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </section>
  );
};

const SCATTERED_ITEMS = [
  { label: 'Google Calendar', rotate: -2, color: 'var(--card-subtle)', textColor: 'var(--ink)' },
  { label: 'Linear Backlog', rotate: 1.5, color: '#FFFFFF', textColor: 'var(--ink)' },
  { label: 'Goals Doc', rotate: -1, color: 'var(--accent-mustard)', textColor: 'var(--ink)' },
  { label: 'Habit Tracker', rotate: 2, color: '#FFFFFF', textColor: 'var(--ink)' },
  { label: 'Apple Notes', rotate: -1.5, color: 'var(--card-subtle)', textColor: 'var(--ink)' },
  { label: 'Strava Run', rotate: 1, color: 'var(--accent-coral)', textColor: '#FFFFFF' },
  { label: 'Slack Threads', rotate: -2.5, color: '#FFFFFF', textColor: 'var(--ink)' },
  { label: 'Finance Sheet', rotate: 1.5, color: 'var(--accent-sky)', textColor: '#FFFFFF' },
];
