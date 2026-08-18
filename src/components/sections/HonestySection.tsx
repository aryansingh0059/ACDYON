import React from 'react';
import { AnimatedReveal } from '../ui/AnimatedReveal';

/**
 * Product Philosophy / Radical Honesty Section.
 * High-impact near-black container with cream typography and saturated Memphis accent pills.
 * Explicit rejection of fabricated social proof.
 */
export const HonestySection: React.FC = () => {
  return (
    <section
      id="philosophy"
      aria-labelledby="honesty-heading"
      style={{
        position: 'relative',
        backgroundColor: 'var(--dark-section-bg)',
        color: 'var(--ink-light)',
        paddingBlock: 'var(--section-gap)',
        borderTop: '3px solid var(--ink)',
        borderBottom: '3px solid var(--ink)',
      }}
    >
      <div className="container-orbit">
        <div style={{ maxWidth: '780px', marginInline: 'auto' }}>

          <AnimatedReveal>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.3rem 0.75rem',
                backgroundColor: 'var(--accent-mustard)',
                border: '2px solid #FFFFFF',
                borderRadius: '6px',
                boxShadow: '3px 3px 0 #FFFFFF',
                fontFamily: 'var(--font-display)',
                fontSize: '0.75rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--ink)',
              }}
            >
              Product Philosophy
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={80}>
            <h2
              id="honesty-heading"
              className="text-section-heading"
              style={{
                marginTop: '1.25rem',
                color: '#FFFFFF',
                lineHeight: 1.1,
              }}
            >
              Your attention is{' '}
              <span style={{ color: 'var(--accent-coral)' }}>
                not a dashboard.
              </span>
            </h2>
          </AnimatedReveal>

          <AnimatedReveal delay={160}>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1.125rem, 1.3vw, 1.35rem)',
                lineHeight: 1.6,
                color: 'rgba(245, 239, 226, 0.9)',
                marginTop: '1.75rem',
                fontWeight: 500,
              }}
            >
              Most productivity tools want you to live inside them. They measure engagement in daily active minutes and notification clicks. Orbit measures success by how quickly you understand your week and get back to your life.
            </p>
          </AnimatedReveal>

          {/* Statement Box: No Fake Social Proof */}
          <AnimatedReveal delay={240}>
            <div
              style={{
                marginTop: '2.5rem',
                padding: 'clamp(1.5rem, 4vw, 2.25rem)',
                backgroundColor: '#FFFFFF',
                border: '3px solid #000000',
                borderRadius: '20px',
                boxShadow: '8px 8px 0 var(--accent-mustard)',
                color: 'var(--ink)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  color: 'var(--ink)',
                  marginBottom: '1rem',
                  letterSpacing: '-0.02em',
                }}
              >
                Built around clarity, not vanity metrics.
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { text: 'No fake user counts. We won\'t invent 50,000 users.', tag: 'AUTHENTICITY', color: 'var(--accent-coral)' },
                  { text: 'No borrowed logos. We won\'t pretend Fortune 500 teams use this.', tag: 'HONESTY', color: 'var(--accent-mustard)' },
                  { text: 'No invented testimonials. We won\'t write fictional praise.', tag: 'INTEGRITY', color: 'var(--accent-teal)' },
                ].map((item) => (
                  <div
                    key={item.text}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      fontSize: '0.9375rem',
                      fontFamily: 'var(--font-body)',
                      fontWeight: 600,
                      color: 'var(--ink)',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.625rem',
                        fontWeight: 800,
                        backgroundColor: item.color,
                        color: item.color === 'var(--accent-coral)' ? '#FFFFFF' : 'var(--ink)',
                        border: '1.5px solid var(--ink)',
                        borderRadius: '4px',
                        padding: '0.15rem 0.4rem',
                        flexShrink: 0,
                      }}
                    >
                      {item.tag}
                    </span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedReveal>

        </div>
      </div>
    </section>
  );
};
