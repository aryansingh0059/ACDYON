import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { OrbitVisualization } from '../orbit/OrbitVisualization';
import { MemphisConfetti } from '../ui/MemphisConfetti';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const reveal = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.5, ease: EASE },
});

/**
 * Memphis Hero Section.
 * Asymmetric editorial composition with floating confetti, marker-highlighted typography,
 * hard-shadow pill CTAs, and living continuous Orbit visualization.
 */
export const Hero: React.FC = () => {
  const reduced = useReducedMotion();

  const wrap = (delay: number) =>
    reduced ? {} : reveal(delay);

  return (
    <section
      id="hero"
      aria-labelledby="hero-headline"
      style={{
        position: 'relative',
        minHeight: 'calc(100vh - 72px)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingBlock: 'clamp(3rem, 6vh, 5.5rem)',
        backgroundColor: 'var(--bg)',
      }}
    >
      {/* Decorative Memphis Confetti (CSS-animated geometric SVGs) */}
      <MemphisConfetti />

      <div className="container-orbit" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-grid">

          {/* ── Left: Editorial Typography & CTAs ── */}
          <div className="hero-text-col">

            {/* Violet Eyebrow Pill */}
            <motion.div {...wrap(0)}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.4rem 1rem',
                  backgroundColor: 'var(--accent-violet)',
                  border: '3px solid var(--ink)',
                  borderRadius: '100px',
                  boxShadow: '5px 5px 0 var(--ink)',
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent-mustard)',
                    border: '1.5px solid var(--ink)',
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#FFFFFF',
                  }}
                >
                  Personal Operating System
                </span>
              </div>
            </motion.div>

            {/* Headline with Marker Highlights */}
            <motion.div {...wrap(0.1)}>
              <h1
                id="hero-headline"
                className="text-hero"
                style={{
                  marginTop: '1.5rem',
                  marginBottom: 0,
                  color: 'var(--ink)',
                }}
              >
                Your life has<br />
                too many{' '}
                <span
                  className="marker-highlight"
                  style={{
                    // @ts-expect-error CSS variable assignment
                    '--highlight-color': 'var(--accent-mustard)',
                    '--highlight-rot': '-2deg',
                  }}
                >
                  tabs
                </span>{' '}
                <span
                  className="marker-highlight"
                  style={{
                    // @ts-expect-error CSS variable assignment
                    '--highlight-color': 'var(--accent-teal)',
                    '--highlight-rot': '1.5deg',
                    color: '#FFFFFF',
                  }}
                >
                  open.
                </span>
              </h1>
            </motion.div>

            {/* Body Text */}
            <motion.div {...wrap(0.2)}>
              <p
                className="text-body-lg"
                style={{
                  marginTop: '1.5rem',
                  maxWidth: '44ch',
                  fontSize: 'clamp(1.0625rem, 1.2vw, 1.25rem)',
                  fontWeight: 500,
                  color: 'var(--ink-secondary)',
                }}
              >
                Orbit brings your work, goals, health and time into one living system so you can see what actually deserves your attention.
              </p>
            </motion.div>

            {/* Dual CTAs */}
            <motion.div {...wrap(0.3)}>
              <div className="hero-cta-group">
                <a
                  href="#explore"
                  className="btn-memphis-primary"
                  aria-label="Explore your Orbit — get started"
                >
                  <span>Explore your Orbit</span>
                  <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
                </a>

                <button
                  onClick={() => {
                    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-memphis-secondary"
                  aria-label="Scroll to how Orbit works"
                >
                  <Play size={15} strokeWidth={2.5} fill="var(--ink)" aria-hidden="true" />
                  <span>See how it works</span>
                </button>
              </div>
            </motion.div>

            {/* Honest Supporting Note */}
            <motion.div {...wrap(0.4)}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginTop: '2rem',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--ink-muted)',
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-teal)', border: '1px solid var(--ink)' }} />
                <span>No sign-up required to explore. No vanity metrics. Just the idea.</span>
              </div>
            </motion.div>
          </div>

          {/* ── Right: Living Planetary Orbit Visualization ── */}
          <div className="hero-canvas-col" aria-label="Interactive Orbit visualization">
            <motion.div
              {...wrap(0.2)}
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <OrbitVisualization size={520} />
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          gap: clamp(2rem, 5vw, 4rem);
          align-items: center;
        }

        .hero-text-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .hero-canvas-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 100%;
        }

        .hero-cta-group {
          display: flex;
          flex-wrap: wrap;
          gap: 1.25rem;
          margin-top: 2.25rem;
          align-items: center;
          width: 100%;
        }

        @media (max-width: 991px) {
          .hero-grid {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 3rem;
          }
          .hero-text-col {
            align-items: center;
            text-align: center;
          }
          .hero-cta-group {
            justify-content: center;
          }
          .hero-canvas-col {
            order: -1;
          }
        }

        @media (max-width: 600px) {
          .hero-cta-group {
            flex-direction: column;
            align-items: stretch;
            gap: 1rem;
          }
          .hero-cta-group a,
          .hero-cta-group button {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};
