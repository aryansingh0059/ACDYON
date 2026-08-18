import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ORBIT_SYSTEM_DATA, type OrbitAreaId } from '../orbit/orbitData';
import { OrbitTooltip } from '../orbit/OrbitTooltip';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface FloatingNodeState {
  id: OrbitAreaId;
  baseX: number;
  baseY: number;
  freqX: number;
  freqY: number;
  ampX: number;
  ampY: number;
  phase: number;
}

const FLOAT_CONFIGS: Record<OrbitAreaId, FloatingNodeState> = {
  work:     { id: 'work',     baseX: 0.58,  baseY: -0.42, freqX: 0.0009, freqY: 0.0011, ampX: 28, ampY: 22, phase: 0.2 },
  study:    { id: 'study',    baseX: -0.54, baseY: -0.48, freqX: 0.0011, freqY: 0.0008, ampX: 24, ampY: 26, phase: 1.4 },
  health:   { id: 'health',   baseX: -0.62, baseY: 0.38,  freqX: 0.0008, freqY: 0.0012, ampX: 30, ampY: 20, phase: 2.8 },
  personal: { id: 'personal', baseX: 0.48,  baseY: 0.44,  freqX: 0.0012, freqY: 0.0009, ampX: 22, ampY: 28, phase: 4.1 },
  projects: { id: 'projects', baseX: 0.72,  baseY: 0.06,  freqX: 0.0007, freqY: 0.0013, ampX: 26, ampY: 24, phase: 5.2 },
  goals:    { id: 'goals',    baseX: -0.15, baseY: 0.62,  freqX: 0.0010, freqY: 0.0007, ampX: 25, ampY: 25, phase: 3.6 },
};

export const ZeroGravityCanvas: React.FC = () => {
  const [activeId, setActiveId] = useState<OrbitAreaId | null>(null);
  const [hoveredId, setHoveredId] = useState<OrbitAreaId | null>(null);
  const [revealedMessage, setRevealedMessage] = useState(false);
  const [containerDimensions, setContainerDimensions] = useState({ width: 800, height: 540 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  // Resize listener for fluid responsive bounds
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setContainerDimensions({ width: rect.width, height: Math.max(rect.height, 460) });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Reveal secret philosophical message after 3.2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setRevealedMessage(true);
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  const { width, height } = containerDimensions;
  const cx = width / 2;
  const cy = height / 2;
  const isCompact = width < 560;

  // Selected & Hovered nodes lookup
  const activeNode = useMemo(() => (
    activeId ? ORBIT_SYSTEM_DATA.nodes.find((n) => n.id === activeId) || null : null
  ), [activeId]);

  const hoveredNode = useMemo(() => (
    hoveredId ? ORBIT_SYSTEM_DATA.nodes.find((n) => n.id === hoveredId) || null : null
  ), [hoveredId]);

  const displayedNode = hoveredNode || activeNode;

  // Persistent element ref maps
  const nodeRefsMap = useMemo(() => ({
    work: React.createRef<HTMLButtonElement>(),
    study: React.createRef<HTMLButtonElement>(),
    health: React.createRef<HTMLButtonElement>(),
    personal: React.createRef<HTMLButtonElement>(),
    projects: React.createRef<HTMLButtonElement>(),
    goals: React.createRef<HTMLButtonElement>(),
  }), []);

  const lineRefsMap = useMemo(() => ({
    work: React.createRef<SVGLineElement>(),
    study: React.createRef<SVGLineElement>(),
    health: React.createRef<SVGLineElement>(),
    personal: React.createRef<SVGLineElement>(),
    projects: React.createRef<SVGLineElement>(),
    goals: React.createRef<SVGLineElement>(),
  }), []);

  const hoveredIdRef = useRef<OrbitAreaId | null>(null);
  useEffect(() => {
    hoveredIdRef.current = hoveredId;
  }, [hoveredId]);

  // 60fps Weightless Floating Motion Loop
  useEffect(() => {
    let animId: number;

    const updatePhysics = (now: number) => {
      const spreadX = Math.min(width * 0.42, 340);
      const spreadY = Math.min(height * 0.38, 200);

      ORBIT_SYSTEM_DATA.nodes.forEach((node) => {
        const config = FLOAT_CONFIGS[node.id];
        const isHovered = hoveredIdRef.current === node.id;

        // Weightless undulating drift
        const t = now;
        const driftX = reducedMotion ? 0 : Math.sin(t * config.freqX + config.phase) * config.ampX;
        const driftY = reducedMotion ? 0 : Math.cos(t * config.freqY + config.phase) * config.ampY;

        const x = cx + config.baseX * spreadX + (isHovered ? 0 : driftX);
        const y = cy + config.baseY * spreadY + (isHovered ? 0 : driftY);

        // 1. Update Floating Node position
        const nodeEl = nodeRefsMap[node.id]?.current;
        if (nodeEl) {
          nodeEl.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%)`;
        }

        // 2. Update soft gravitation thread
        const lineEl = lineRefsMap[node.id]?.current;
        if (lineEl) {
          lineEl.setAttribute('x2', x.toFixed(2));
          lineEl.setAttribute('y2', y.toFixed(2));
        }
      });

      animId = requestAnimationFrame(updatePhysics);
    };

    animId = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animId);
  }, [cx, cy, width, height, reducedMotion, nodeRefsMap, lineRefsMap]);

  const handleNodeClick = useCallback((id: OrbitAreaId) => {
    setActiveId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(460px, 65vh, 620px)',
        backgroundColor: '#FFFFFF',
        border: '3px solid var(--ink)',
        borderRadius: '28px',
        boxShadow: '10px 10px 0 var(--ink)',
        overflow: 'hidden',
        margin: '0 auto',
      }}
      aria-label="Zero Gravity Simulation — Nodes floating freely in weightless space"
    >
      {/* Decorative Memphis floating background confetti */}
      <FloatingMemphisShapes />

      {/* SVG Soft Threads Layer */}
      <svg
        width={width}
        height={height}
        style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}
        aria-hidden="true"
      >
        {ORBIT_SYSTEM_DATA.nodes.map((node) => (
          <line
            key={`zg-line-${node.id}`}
            ref={lineRefsMap[node.id]}
            x1={cx}
            y1={cy}
            x2={cx}
            y2={cy}
            stroke="var(--ink)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            opacity={activeId === node.id || hoveredId === node.id ? 0.8 : 0.25}
            style={{ transition: 'opacity 0.25s ease' }}
          />
        ))}
      </svg>

      {/* Central Visual Anchor (ZERO GRAVITY) */}
      <div
        style={{
          position: 'absolute',
          left: `${cx}px`,
          top: `${cy}px`,
          transform: 'translate(-50%, -50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: isCompact ? '64px' : '76px',
            height: isCompact ? '64px' : '76px',
            backgroundColor: 'var(--accent-coral)',
            border: '3px solid var(--ink)',
            borderRadius: '18px',
            boxShadow: '6px 6px 0 var(--accent-mustard)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '0.625rem',
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="4" fill="#FFFFFF" stroke="var(--ink)" strokeWidth="2" />
            <path
              d="M6 16C6 10.4772 10.4772 6 16 6C21.5228 6 26 10.4772 26 16"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeDasharray="2 3"
            />
            <circle cx="24" cy="8" r="2.5" fill="var(--accent-mustard)" stroke="var(--ink)" strokeWidth="1.5" />
          </svg>
        </div>

        <div
          style={{
            backgroundColor: 'var(--card-subtle)',
            border: '2px solid var(--ink)',
            borderRadius: '10px',
            padding: '0.35rem 0.85rem',
            boxShadow: '3px 3px 0 var(--ink)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 800, color: 'var(--accent-coral)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            ZERO GRAVITY
          </div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
            Orbit without the orbit.
          </div>
        </div>

        {/* Secret Philosophical Reveal Badge */}
        <AnimatePresence>
          {revealedMessage && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{
                marginTop: '0.75rem',
                backgroundColor: 'var(--accent-mustard)',
                border: '2px solid var(--ink)',
                borderRadius: '100px',
                padding: '0.3rem 0.85rem',
                boxShadow: '3px 3px 0 var(--ink)',
                fontFamily: 'var(--font-display)',
                fontSize: '0.8125rem',
                fontWeight: 800,
                color: 'var(--ink)',
                whiteSpace: 'nowrap',
              }}
            >
              “Even chaos has an orbit.”
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Interactive Life Plane Nodes */}
      {ORBIT_SYSTEM_DATA.nodes.map((node) => {
        const isSelected = activeId === node.id;
        const isHovered = hoveredId === node.id;
        const isHighlighted = isSelected || isHovered;

        return (
          <button
            key={`zg-node-${node.id}`}
            ref={nodeRefsMap[node.id]}
            onClick={() => handleNodeClick(node.id)}
            onMouseEnter={() => setHoveredId(node.id)}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId(node.id)}
            onBlur={() => setHoveredId(null)}
            aria-label={`Inspect ${node.label} in zero gravity`}
            aria-pressed={isSelected}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              transform: 'translate3d(0, 0, 0) translate(-50%, -50%)',
              background: 'none',
              border: 'none',
              padding: '10px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              zIndex: isHighlighted ? 30 : 20,
              touchAction: 'manipulation',
              willChange: 'transform',
            }}
          >
            {/* Outlined Node Core */}
            <div
              style={{
                width: isCompact ? '24px' : '28px',
                height: isCompact ? '24px' : '28px',
                borderRadius: '50%',
                backgroundColor: node.color,
                border: '3px solid var(--ink)',
                boxShadow: isHighlighted ? '5px 5px 0 var(--ink)' : '3px 3px 0 var(--ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                transform: isHighlighted ? 'scale(1.2)' : 'none',
              }}
            >
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#FFFFFF', border: '1px solid var(--ink)' }} />
            </div>

            {/* Attached Label Tag */}
            <span
              style={{
                marginTop: '6px',
                fontFamily: 'var(--font-display)',
                fontSize: isCompact ? '0.625rem' : '0.6875rem',
                fontWeight: 800,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: isHighlighted ? node.color : 'var(--ink)',
                backgroundColor: '#FFFFFF',
                border: '2px solid var(--ink)',
                borderRadius: '6px',
                padding: '0.15rem 0.45rem',
                boxShadow: '2px 2px 0 var(--ink)',
                whiteSpace: 'nowrap',
                transition: 'color 0.2s ease',
              }}
            >
              {node.label}
            </span>
          </button>
        );
      })}

      {/* Contextual Telemetry Tooltip */}
      <OrbitTooltip
        node={displayedNode}
        isCompact={isCompact}
        onClose={activeId ? () => setActiveId(null) : undefined}
      />
    </div>
  );
};

// ─── Floating Memphis Decorative Background Shapes ──────────────────────────

const FloatingMemphisShapes: React.FC = () => {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
      <div className="anim-drift" style={{ position: 'absolute', top: '10%', left: '8%' }}>
        <svg width="28" height="26" viewBox="0 0 36 34" fill="none">
          <path d="M18 3L33 30H3L18 3Z" fill="var(--accent-coral)" stroke="var(--ink)" strokeWidth="3" />
        </svg>
      </div>

      <div className="anim-spin-slow" style={{ position: 'absolute', top: '15%', right: '12%' }}>
        <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
          <path d="M11 2H21V11H30V21H21V30H11V21H2V11H11V2Z" fill="var(--accent-violet)" stroke="var(--ink)" strokeWidth="3" />
        </svg>
      </div>

      <div className="anim-sway" style={{ position: 'absolute', bottom: '16%', left: '10%' }}>
        <svg width="34" height="16" viewBox="0 0 48 18" fill="none">
          <path d="M2 9C7 2 13 2 18 9C23 16 29 16 34 9C39 2 45 2 46 9" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="anim-bob" style={{ position: 'absolute', bottom: '12%', right: '14%' }}>
        <svg width="30" height="18" viewBox="0 0 44 26" fill="none">
          <path d="M2 24C2 12.402 11.402 3 23 3C34.598 3 44 12.402 44 24H2Z" fill="var(--accent-mustard)" stroke="var(--ink)" strokeWidth="3" />
        </svg>
      </div>
    </div>
  );
};
