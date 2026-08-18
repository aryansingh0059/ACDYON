import React from 'react';
import { type OrbitNodeData } from './orbitData';

interface OrbitNodeProps {
  node: OrbitNodeData;
  initialX: number;
  initialY: number;
  isCompact: boolean;
  isActive: boolean;
  isHovered: boolean;
  isDimmed: boolean;
  nodeRef: React.RefObject<HTMLButtonElement | null>;
  labelRef: React.RefObject<HTMLSpanElement | null>;
  onHover: () => void;
  onLeave: () => void;
  onClick: () => void;
}

export const OrbitNode: React.FC<OrbitNodeProps> = ({
  node,
  initialX,
  initialY,
  isCompact,
  isActive,
  isHovered,
  isDimmed,
  nodeRef,
  labelRef,
  onHover,
  onLeave,
  onClick,
}) => {
  const isHighlighted = isActive || isHovered;

  // Node dimensions based on layer and state
  const baseDotSize = isCompact ? 18 : 22;
  const dotSize = isHighlighted ? baseDotSize * 1.25 : baseDotSize;

  return (
    <button
      ref={nodeRef}
      role="button"
      tabIndex={0}
      aria-label={`Focus on ${node.label} — ${node.summary}`}
      aria-pressed={isActive}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        transform: `translate3d(${initialX}px, ${initialY}px, 0) translate(-50%, -50%)`,
        background: 'none',
        border: 'none',
        padding: '8px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: isHighlighted ? 30 : 10,
        opacity: isDimmed ? 0.35 : 1,
        transition: 'opacity 0.25s ease',
        touchAction: 'manipulation',
        willChange: 'transform',
      }}
    >
      {/* Memphis Interactive Node Body (Solid Accent + 3px Black Border + Hard Shadow) */}
      <div
        style={{
          width: `${dotSize}px`,
          height: `${dotSize}px`,
          borderRadius: '50%',
          border: '3px solid var(--ink)',
          backgroundColor: node.color,
          boxShadow: isHighlighted ? '5px 5px 0 var(--ink)' : '3px 3px 0 var(--ink)',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        {/* Inner Solid Point */}
        <div
          style={{
            width: '5px',
            height: '5px',
            borderRadius: '50%',
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--ink)',
          }}
        />
      </div>

      {/* Node Label that travels attached to the node */}
      <span
        ref={labelRef}
        style={{
          position: 'absolute',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          fontFamily: 'var(--font-display)',
          fontSize: isCompact ? '0.625rem' : '0.6875rem',
          fontWeight: 800,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: isHighlighted ? node.color : 'var(--ink)',
          backgroundColor: 'var(--card-bg)',
          border: '2px solid var(--ink)',
          borderRadius: '6px',
          padding: '0.1rem 0.35rem',
          boxShadow: '2px 2px 0 var(--ink)',
          transition: 'color 0.2s ease, border-color 0.2s ease',
          bottom: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
          marginBottom: '5px',
        }}
      >
        {node.label}
      </span>
    </button>
  );
};
