import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '../../components/navigation/Navbar';
import { Hero } from '../../components/hero/Hero';
import { ProblemSection } from '../../components/sections/ProblemSection';
import { ProductReveal } from '../../components/sections/ProductReveal';
import { InteractivePreview } from '../../components/sections/InteractivePreview';
import { WeekView } from '../../components/sections/WeekView';
import { Capabilities } from '../../components/sections/Capabilities';
import { HonestySection } from '../../components/sections/HonestySection';
import { FinalCTA } from '../../components/sections/FinalCTA';
import { Footer } from '../../components/footer/Footer';
import { useKonamiCode } from '../../hooks/useKonamiCode';

/**
 * Main Orbit Homepage.
 * Renders all 10 IA sections and listens for the secret Konami Code sequence
 * (↑ ↑ ↓ ↓ ← → ← → B A) to trigger a route transition to /zero-gravity.
 */
export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Trigger smooth transition to /zero-gravity upon Konami code completion
  const handleKonamiSuccess = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    // 450ms transition effect before navigation
    setTimeout(() => {
      navigate('/zero-gravity');
    }, 450);
  }, [navigate, isTransitioning]);

  useKonamiCode(handleKonamiSuccess, !isTransitioning);

  return (
    <>
      {/* Route Warp Overlay on Konami Trigger */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              backgroundColor: 'rgba(23, 20, 13, 0.92)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              gap: '1rem',
              backdropFilter: 'blur(8px)',
            }}
          >
            <motion.div
              initial={{ scale: 0.8, rotate: 0 }}
              animate={{ scale: 1.1, rotate: 180 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                backgroundColor: 'var(--accent-coral)',
                border: '3px solid #FFFFFF',
                boxShadow: '6px 6px 0 var(--accent-mustard)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
              </svg>
            </motion.div>

            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800, letterSpacing: '0.04em' }}>
              [ORBIT_CORE] Gravity disengaged...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip to main content — accessibility */}
      <a
        href="#hero"
        style={{
          position: 'absolute',
          top: '-100px',
          left: 0,
          zIndex: 9999,
          padding: '0.75rem 1.5rem',
          background: 'var(--accent-violet)',
          color: '#fff',
          fontWeight: 700,
          fontSize: '0.875rem',
          textDecoration: 'none',
          borderRadius: '0 0 8px 0',
          border: '2px solid var(--ink)',
          transition: 'top 0.1s ease',
        }}
        onFocus={(e) => { (e.target as HTMLAnchorElement).style.top = '0'; }}
        onBlur={(e) => { (e.target as HTMLAnchorElement).style.top = '-100px'; }}
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        {/* A — Hero with Living Planetary Orbit */}
        <Hero />

        {/* C — The Problem */}
        <ProblemSection />

        {/* D + E — Product Reveal */}
        <ProductReveal />

        {/* Interactive Preview */}
        <InteractivePreview />

        {/* F — How Orbit thinks about your week */}
        <WeekView />

        {/* G — Three core capabilities */}
        <Capabilities />

        {/* H — Honesty / product philosophy */}
        <HonestySection />

        {/* I — Final CTA */}
        <FinalCTA />
      </main>

      {/* J — Footer */}
      <Footer />
    </>
  );
};
