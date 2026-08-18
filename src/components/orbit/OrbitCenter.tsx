import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { type OrbitNodeData, type OrbitSystemData } from './orbitData';

export type ZeroGravityPhase = 'idle' | 'disengaged' | 'message' | 'restoring';

interface OrbitCenterProps {
  cx: number;
  cy: number;
  activeNode: OrbitNodeData | null;
  systemData: OrbitSystemData;
  isCompact: boolean;
  reducedMotion: boolean;
  zeroGravityPhase?: ZeroGravityPhase;
  onReset: () => void;
}

export const OrbitCenter: React.FC<OrbitCenterProps> = ({
  cx,
  cy,
  activeNode,
  systemData,
  isCompact,
  zeroGravityPhase = 'idle',
  onReset,
}) => {
  const centerSize = isCompact ? 60 : 76;
  const isZeroGravity = zeroGravityPhase !== 'idle';

  return (
    <div
      style={{
        position: 'absolute',
        top: `${cy}px`,
        left: `${cx}px`,
        transform: 'translate(-50%, -50%)',
        zIndex: 20,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'auto',
      }}
    >
      {/* Memphis Central Core Card */}
      <button
        onClick={onReset}
        aria-label={
          isZeroGravity
            ? 'Zero Gravity Mode Active'
            : activeNode
              ? `Reset focus to ${systemData.center.eyebrow}`
              : `System focal core: ${systemData.center.eyebrow}`
        }
        title={isZeroGravity ? 'Zero Gravity Active' : activeNode ? 'Click to return to This Week' : 'Focal core — This Week'}
        style={{
          position: 'relative',
          width: `${centerSize}px`,
          height: `${centerSize}px`,
          borderRadius: '16px',
          border: '3px solid var(--ink)',
          backgroundColor: isZeroGravity
            ? 'var(--accent-coral)'
            : activeNode
              ? '#FFFFFF'
              : 'var(--accent-mustard)',
          boxShadow: isZeroGravity ? '6px 6px 0 var(--accent-mustard)' : '6px 6px 0 var(--ink)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: activeNode || isZeroGravity ? 'pointer' : 'default',
          transition: 'transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease, background-color 0.3s ease',
          padding: 0,
        }}
      >
        {/* Core Glyph — Shifts to Floating Orbit Symbol in Zero Gravity */}
        <svg
          width={isCompact ? 26 : 34}
          height={isCompact ? 26 : 34}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          {isZeroGravity ? (
            <>
              {/* Weightless Floating Orbit Icon */}
              <circle cx="16" cy="16" r="4" fill="#FFFFFF" stroke="var(--ink)" strokeWidth="2" />
              <path
                d="M6 16C6 10.4772 10.4772 6 16 6C21.5228 6 26 10.4772 26 16"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeDasharray="2 3"
              />
              <circle cx="24" cy="8" r="2.5" fill="var(--accent-mustard)" stroke="var(--ink)" strokeWidth="1.5" />
            </>
          ) : (
            <>
              <circle
                cx="16"
                cy="16"
                r="5"
                fill={activeNode ? activeNode.color : 'var(--ink)'}
                stroke="var(--ink)"
                strokeWidth="2"
              />
              <circle
                cx="16"
                cy="16"
                r="10.5"
                stroke="var(--ink)"
                strokeWidth="2.5"
                strokeDasharray="3 3"
                fill="none"
              />
            </>
          )}
        </svg>
      </button>

      {/* Center Label & Spatial Reorganization Metadata */}
      <div
        style={{
          marginTop: isCompact ? '0.45rem' : '0.65rem',
          textAlign: 'center',
          minWidth: '140px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pointerEvents: 'none',
        }}
      >
        <AnimatePresence mode="wait">
          {isZeroGravity ? (
            <motion.div
              key={`zg-${zeroGravityPhase}`}
              initial={{ opacity: 0, y: 4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                backgroundColor: zeroGravityPhase === 'message' ? 'var(--accent-mustard)' : 'var(--card-bg)',
                border: '2.5px solid var(--ink)',
                borderRadius: '8px',
                padding: '0.25rem 0.75rem',
                boxShadow: '3px 3px 0 var(--ink)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: isCompact ? '0.625rem' : '0.6875rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-coral)',
                }}
              >
                {zeroGravityPhase === 'message' ? 'HARMONY' : 'ZERO'}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: isCompact ? '0.6875rem' : '0.75rem',
                  fontWeight: 800,
                  color: 'var(--ink)',
                }}
              >
                {zeroGravityPhase === 'message' ? 'Even chaos has an orbit.' : 'GRAVITY'}
              </span>
            </motion.div>
          ) : activeNode ? (
            <motion.div
              key={`active-${activeNode.id}`}
              initial={{ opacity: 0, y: 4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                backgroundColor: 'var(--card-bg)',
                border: '2px solid var(--ink)',
                borderRadius: '8px',
                padding: '0.2rem 0.6rem',
                boxShadow: '3px 3px 0 var(--ink)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: isCompact ? '0.625rem' : '0.6875rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: activeNode.color,
                }}
              >
                {activeNode.label}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: isCompact ? '0.6875rem' : '0.75rem',
                  fontWeight: 700,
                  color: 'var(--ink)',
                }}
              >
                Focused today
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="default-center"
              initial={{ opacity: 0, y: 4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                backgroundColor: 'var(--card-bg)',
                border: '2px solid var(--ink)',
                borderRadius: '8px',
                padding: '0.2rem 0.6rem',
                boxShadow: '3px 3px 0 var(--ink)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: isCompact ? '0.5625rem' : '0.625rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-muted)',
                }}
              >
                {systemData.center.eyebrow}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: isCompact ? '0.6875rem' : '0.75rem',
                  fontWeight: 800,
                  color: 'var(--ink)',
                }}
              >
                {systemData.center.title}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
