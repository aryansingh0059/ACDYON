import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatedReveal } from '../ui/AnimatedReveal';

/**
 * Final CTA Section.
 * High-impact Memphis container with Bricolage display typography and Coral hard-shadow CTA button.
 */
export const FinalCTA: React.FC = () => {
  return (
    <section
      id="explore"
      aria-labelledby="cta-heading"
      className="section-gap"
      style={{
        position: 'relative',
        backgroundColor: 'var(--bg)',
      }}
    >
      <div className="container-orbit">
        <AnimatedReveal>
          <div
            style={{
              backgroundColor: 'var(--accent-mustard)',
              border: '3px solid var(--ink)',
              borderRadius: '28px',
              boxShadow: '10px 10px 0 var(--ink)',
              padding: 'clamp(2.5rem, 6vw, 4.5rem) clamp(1.5rem, 4vw, 3rem)',
              textAlign: 'center',
              maxWidth: '880px',
              marginInline: 'auto',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Pill Eyebrow */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.35rem 0.875rem',
                backgroundColor: '#FFFFFF',
                border: '2px solid var(--ink)',
                borderRadius: '100px',
                boxShadow: '3px 3px 0 var(--ink)',
                fontFamily: 'var(--font-display)',
                fontSize: '0.75rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--ink)',
                marginBottom: '1.5rem',
              }}
            >
              Get Started with Orbit
            </div>

            {/* Headline */}
            <h2
              id="cta-heading"
              className="text-section-heading"
              style={{
                maxWidth: '600px',
                marginInline: 'auto',
                marginBottom: '1.25rem',
                color: 'var(--ink)',
              }}
            >
              Stop reacting to everything.{' '}
              <span
                className="marker-highlight"
                style={{
                  // @ts-expect-error CSS variable assignment
                  '--highlight-color': 'var(--accent-teal)',
                  '--highlight-rot': '1.5deg',
                  color: '#FFFFFF',
                }}
              >
                Start seeing what matters.
              </span>
            </h2>

            <p
              className="text-body-lg"
              style={{
                maxWidth: '46ch',
                marginInline: 'auto',
                marginBottom: '2.5rem',
                color: 'var(--ink)',
                fontWeight: 600,
              }}
            >
              Bring your life into one living gravitational system. No sign-up required to explore the demo.
            </p>

            {/* CTA Button */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <a
                href="#hero"
                className="btn-memphis-primary"
                style={{
                  fontSize: '1.125rem',
                  padding: '1rem 2.25rem',
                  backgroundColor: 'var(--accent-coral)',
                }}
                aria-label="Explore your Orbit now"
              >
                <span>Explore your Orbit</span>
                <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
};
