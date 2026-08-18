import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { type OrbitNodeData } from './orbitData';

interface OrbitTooltipProps {
  node: OrbitNodeData | null;
  isCompact: boolean;
  onClose?: () => void;
}

export const OrbitTooltip: React.FC<OrbitTooltipProps> = ({
  node,
  isCompact,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {node && (
        <motion.div
          key={`tooltip-${node.id}`}
          className="orbit-info-panel"
          initial={{ opacity: 0, y: 8, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.94 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-live="polite"
          style={{
            position: 'absolute',
            bottom: isCompact ? '0.25rem' : '0.75rem',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#FFFFFF',
            border: '3px solid var(--ink)',
            borderRadius: '14px',
            boxShadow: '6px 6px 0 var(--ink)',
            padding: isCompact ? '0.75rem 0.875rem' : '0.875rem 1.125rem',
            width: isCompact ? 'calc(100% - 24px)' : '280px',
            maxWidth: '300px',
            pointerEvents: 'auto',
            zIndex: 40,
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  backgroundColor: node.color,
                  border: '2px solid var(--ink)',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--ink)',
                }}
              >
                {node.label} // {node.layer.toUpperCase()}
              </span>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                aria-label="Close details"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--ink-muted)',
                  fontSize: '0.875rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  padding: '2px',
                  display: 'flex',
                }}
              >
                ✕
              </button>
            )}
          </div>

          {/* Metrics summary */}
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ink-secondary)', marginBottom: '0.5rem', lineHeight: 1.4 }}>
            {node.summary}
          </div>

          {/* Structured Telemetry Points */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', borderTop: '2px solid rgba(23, 20, 13, 0.1)', paddingTop: '0.45rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem' }}>
              <span style={{ color: 'var(--ink-muted)', fontWeight: 500 }}>Active Load:</span>
              <span style={{ color: 'var(--ink)', fontWeight: 700 }}>{node.metrics.primary}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem' }}>
              <span style={{ color: 'var(--ink-muted)', fontWeight: 500 }}>Status:</span>
              <span
                style={{
                  color: 'var(--ink)',
                  backgroundColor: `${node.color}30`,
                  padding: '0.1rem 0.35rem',
                  borderRadius: '4px',
                  fontWeight: 700,
                  border: '1px solid var(--ink)',
                }}
              >
                {node.metrics.secondary}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
