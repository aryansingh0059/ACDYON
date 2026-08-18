import React from 'react';

/**
 * MemphisConfetti — 8-10 decorative geometric shapes framing the hero.
 * Uses flat fills, crisp black outlines, and pure CSS ambient keyframe motion.
 * Pointer-events none and strictly behind main content.
 */
export const MemphisConfetti: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* 1. Mustard Half-Circle (Top Left) */}
      <div
        className="anim-drift"
        style={{
          position: 'absolute',
          top: '8%',
          left: '4%',
        }}
      >
        <svg width="44" height="26" viewBox="0 0 44 26" fill="none">
          <path d="M2 24C2 12.402 11.402 3 23 3C34.598 3 44 12.402 44 24H2Z" fill="var(--accent-mustard)" stroke="var(--ink)" strokeWidth="3" />
        </svg>
      </div>

      {/* 2. Violet Plus (Top Center Left) */}
      <div
        className="anim-spin-slow"
        style={{
          position: 'absolute',
          top: '12%',
          left: '48%',
        }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M11 2H21V11H30V21H21V30H11V21H2V11H11V2Z" fill="var(--accent-violet)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      </div>

      {/* 3. Coral Triangle (Top Right) */}
      <div
        className="anim-drift"
        style={{
          position: 'absolute',
          top: '6%',
          right: '8%',
        }}
      >
        <svg width="36" height="34" viewBox="0 0 36 34" fill="none">
          <path d="M18 3L33 30H3L18 3Z" fill="var(--accent-coral)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      </div>

      {/* 4. Teal Quarter-Arc (Mid Left) */}
      <div
        className="anim-sway"
        style={{
          position: 'absolute',
          top: '46%',
          left: '2%',
        }}
      >
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
          <path d="M3 3H35C35 20.6731 20.6731 35 3 35V3Z" fill="var(--accent-teal)" stroke="var(--ink)" strokeWidth="3" />
        </svg>
      </div>

      {/* 5. Sky Blue Zigzag (Mid Center Right) */}
      <div
        className="anim-bob"
        style={{
          position: 'absolute',
          top: '40%',
          right: '46%',
        }}
      >
        <svg width="42" height="20" viewBox="0 0 42 20" fill="none">
          <path d="M2 18L11 3L21 18L31 3L40 18" stroke="var(--accent-sky)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* 6. Mustard Dotted Circle (Far Right) */}
      <div
        className="anim-spin-slow"
        style={{
          position: 'absolute',
          top: '52%',
          right: '3%',
        }}
      >
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="15" fill="var(--accent-mustard)" stroke="var(--ink)" strokeWidth="3" />
          <circle cx="18" cy="18" r="5" fill="var(--ink)" />
        </svg>
      </div>

      {/* 7. Black Squiggle (Bottom Left) */}
      <div
        className="anim-sway"
        style={{
          position: 'absolute',
          bottom: '12%',
          left: '7%',
        }}
      >
        <svg width="48" height="18" viewBox="0 0 48 18" fill="none">
          <path d="M2 9C7 2 13 2 18 9C23 16 29 16 34 9C39 2 45 2 46 9" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* 8. Coral Striped Capsule / Pill (Bottom Center) */}
      <div
        className="anim-bob"
        style={{
          position: 'absolute',
          bottom: '8%',
          left: '42%',
        }}
      >
        <svg width="34" height="20" viewBox="0 0 34 20" fill="none">
          <rect x="2" y="2" width="30" height="16" rx="8" fill="var(--accent-coral)" stroke="var(--ink)" strokeWidth="3" />
          <circle cx="10" cy="10" r="2.5" fill="var(--ink)" />
          <circle cx="24" cy="10" r="2.5" fill="var(--ink)" />
        </svg>
      </div>

      {/* 9. Small Teal Solid Dot (Bottom Right) */}
      <div
        className="anim-drift"
        style={{
          position: 'absolute',
          bottom: '14%',
          right: '10%',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="8.5" fill="var(--accent-teal)" stroke="var(--ink)" strokeWidth="3" />
        </svg>
      </div>
    </div>
  );
};
