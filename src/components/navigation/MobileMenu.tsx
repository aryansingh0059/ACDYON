import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-label="Navigation menu"
          aria-modal="true"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'fixed',
            top: '72px',
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 99,
            backgroundColor: 'var(--bg)',
            borderTop: '3px solid var(--ink)',
            display: 'flex',
            flexDirection: 'column',
            padding: '2rem 1.5rem',
            gap: '0.75rem',
          }}
        >
          <a
            href="#product"
            onClick={onClose}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              fontWeight: 800,
              color: 'var(--ink)',
              textDecoration: 'none',
              padding: '0.75rem 0',
              borderBottom: '2px solid rgba(23, 20, 13, 0.1)',
            }}
          >
            Product
          </a>
          <a
            href="#how-it-works"
            onClick={onClose}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              fontWeight: 800,
              color: 'var(--ink)',
              textDecoration: 'none',
              padding: '0.75rem 0',
              borderBottom: '2px solid rgba(23, 20, 13, 0.1)',
            }}
          >
            How it works
          </a>
          <a
            href="#capabilities"
            onClick={onClose}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              fontWeight: 800,
              color: 'var(--ink)',
              textDecoration: 'none',
              padding: '0.75rem 0',
              borderBottom: '2px solid rgba(23, 20, 13, 0.1)',
            }}
          >
            Orbit
          </a>
          <a
            href="#philosophy"
            onClick={onClose}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              fontWeight: 800,
              color: 'var(--ink)',
              textDecoration: 'none',
              padding: '0.75rem 0',
              borderBottom: '2px solid rgba(23, 20, 13, 0.1)',
            }}
          >
            Principles
          </a>

          <div style={{ marginTop: 'auto', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <a
              href="#explore"
              onClick={onClose}
              className="btn-memphis-primary"
              style={{ width: '100%', textAlign: 'center' }}
            >
              Explore Orbit →
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
