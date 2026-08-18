import React, { useState, useEffect, useRef } from 'react';
import { AnimatedReveal } from '../ui/AnimatedReveal';
import { useIntersection } from '../../hooks/useIntersection';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type RevealStage = 'scattered' | 'synthesized' | 'focused';

const STAGES: { id: RevealStage; label: string; step: string; caption: string; color: string }[] = [
  {
    id: 'scattered',
    step: '01',
    label: 'Scattered Inputs',
    caption: 'Your commitments live in a dozen disconnected apps. No single tool understands your true cognitive bandwidth.',
    color: 'var(--accent-coral)',
  },
  {
    id: 'synthesized',
    step: '02',
    label: 'Connected Orbit',
    caption: 'Orbit draws your calendar, tasks, habits, and goals into one living gravitational equilibrium.',
    color: 'var(--accent-mustard)',
  },
  {
    id: 'focused',
    step: '03',
    label: 'Focal Horizon',
    caption: 'One coherent picture for the immediate horizon. Zero mental context switching.',
    color: 'var(--accent-teal)',
  },
];

export const ProductReveal: React.FC = () => {
  const [stage, setStage] = useState<RevealStage>('scattered');
  const [sectionRef, inView] = useIntersection<HTMLElement>({ threshold: 0.3 });
  const reduced = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!inView || hasStarted.current || reduced) return;
    hasStarted.current = true;

    const advance = (idx: number) => {
      if (idx >= STAGES.length) return;
      timerRef.current = setTimeout(() => {
        setStage(STAGES[idx].id);
        advance(idx + 1);
      }, idx === 0 ? 800 : 2200);
    };

    advance(1);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [inView, reduced]);

  const activeMeta = STAGES.find((s) => s.id === stage)!;

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      aria-labelledby="reveal-heading"
      className="section-gap"
      style={{
        position: 'relative',
        backgroundColor: 'var(--bg)',
        borderTop: '3px solid var(--ink)',
      }}
    >
      <div className="container-orbit" style={{ textAlign: 'center' }}>
        <AnimatedReveal>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.3rem 0.75rem',
              backgroundColor: 'var(--accent-teal)',
              border: '2px solid var(--ink)',
              borderRadius: '6px',
              boxShadow: '3px 3px 0 var(--ink)',
              fontFamily: 'var(--font-display)',
              fontSize: '0.75rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#FFFFFF',
            }}
          >
            How Orbit Works
          </div>
        </AnimatedReveal>

        <AnimatedReveal delay={80}>
          <h2
            id="reveal-heading"
            className="text-section-heading"
            style={{ marginTop: '1.25rem', maxWidth: '640px', marginInline: 'auto' }}
          >
            Too many tabs.{' '}
            <span
              className="marker-highlight"
              style={{
                // @ts-expect-error CSS variable assignment
                '--highlight-color': 'var(--accent-mustard)',
                '--highlight-rot': '-1.5deg',
              }}
            >
              One clear picture.
            </span>
          </h2>
        </AnimatedReveal>
      </div>

      {/* Interactive Stage Tabs */}
      <div className="container-orbit" style={{ marginTop: '3.5rem' }}>

        <div
          role="tablist"
          aria-label="Orbit system convergence stages"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.75rem',
            marginBottom: '2rem',
            maxWidth: '580px',
            marginInline: 'auto',
            width: '100%',
          }}
        >
          {STAGES.map((s) => {
            const isSelected = stage === s.id;
            return (
              <button
                key={s.id}
                role="tab"
                aria-selected={isSelected}
                aria-controls={`stage-panel-${s.id}`}
                onClick={() => setStage(s.id)}
                style={{
                  padding: '0.625rem 0.5rem',
                  border: '3px solid var(--ink)',
                  borderRadius: '12px',
                  backgroundColor: isSelected ? s.color : '#FFFFFF',
                  color: isSelected && (s.id === 'scattered' || s.id === 'focused') ? '#FFFFFF' : 'var(--ink)',
                  boxShadow: isSelected ? '2px 2px 0 var(--ink)' : '5px 5px 0 var(--ink)',
                  transform: isSelected ? 'translate(2px, 2px)' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.15rem',
                }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 800 }}>
                  STAGE {s.step}
                </span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', fontWeight: 700 }}>
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Visual Stage Panel (White Memphis Card) */}
        <div
          id={`stage-panel-${stage}`}
          role="tabpanel"
          aria-label={`${activeMeta.label} visualization`}
          style={{
            backgroundColor: '#FFFFFF',
            border: '3px solid var(--ink)',
            borderRadius: '20px',
            boxShadow: '8px 8px 0 var(--ink)',
            overflow: 'hidden',
            minHeight: '340px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            maxWidth: '860px',
            marginInline: 'auto',
          }}
        >
          {stage === 'scattered' && <ScatteredInputsVisual />}
          {stage === 'synthesized' && <SynthesizedOrbitVisual />}
          {stage === 'focused' && <FocusedExecutionVisual />}
        </div>

        {/* Caption Narrative */}
        <AnimatedReveal>
          <div style={{ textAlign: 'center', marginTop: '2rem', maxWidth: '560px', marginInline: 'auto' }}>
            <p className="text-body-lg" style={{ fontWeight: 600 }}>
              {activeMeta.caption}
            </p>
          </div>
        </AnimatedReveal>

      </div>
    </section>
  );
};

// ─── Stage 1 Visual (With Tactile Hover Effects) ────────────────────────────

const SCATTERED_STREAMS = [
  { source: 'Calendar', item: '4 Overlapping Invites', color: 'var(--accent-sky)', x: '7%', y: '12%', defaultRot: -2.5 },
  { source: 'Linear', item: '38 Backlog Tasks', color: 'var(--accent-teal)', x: '63%', y: '10%', defaultRot: 2 },
  { source: 'Strava', item: 'Missed Recovery Run', color: 'var(--accent-coral)', x: '7%', y: '62%', defaultRot: 2 },
  { source: 'Habits', item: '5 Broken Streaks', color: 'var(--accent-mustard)', x: '64%', y: '64%', defaultRot: -2 },
  { source: 'Projects', item: '3 Active Builds', color: 'var(--accent-violet)', x: '35%', y: '7%', defaultRot: -1 },
  { source: 'Notes', item: '12 Unfiled Snippets', color: 'var(--accent-violet)', x: '35%', y: '70%', defaultRot: 1.5 },
];

const ScatteredInputsVisual: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '340px',
        padding: '1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {SCATTERED_STREAMS.map((s, i) => {
        const isHovered = hoveredIdx === i;

        return (
          <div
            key={s.source}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            tabIndex={0}
            role="button"
            aria-label={`${s.source}: ${s.item}`}
            style={{
              position: 'absolute',
              left: s.x,
              top: s.y,
              padding: '0.5rem 0.875rem',
              backgroundColor: isHovered ? '#FFFFFF' : '#FFFFFF',
              border: '2.5px solid var(--ink)',
              borderRadius: '10px',
              boxShadow: isHovered ? '7px 7px 0 var(--ink)' : '4px 4px 0 var(--ink)',
              transform: isHovered
                ? 'translate(-3px, -3px) scale(1.08) rotate(0deg)'
                : `rotate(${s.defaultRot}deg)`,
              maxWidth: '190px',
              cursor: 'pointer',
              zIndex: isHovered ? 10 : 1,
              transition: 'transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.18s ease, border-color 0.15s ease',
              outline: 'none',
            }}
          >
            {/* Header / Source Tag */}
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.625rem',
                fontWeight: 800,
                color: isHovered ? '#FFFFFF' : s.color,
                backgroundColor: isHovered ? s.color : 'transparent',
                borderRadius: '4px',
                padding: isHovered ? '0.1rem 0.35rem' : '0',
                display: 'inline-block',
                letterSpacing: '0.05em',
                transition: 'background-color 0.15s ease, color 0.15s ease',
              }}
            >
              {s.source.toUpperCase()} // UNLINKED
            </div>

            {/* Task summary */}
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                fontWeight: 700,
                color: 'var(--ink)',
                marginTop: '0.2rem',
                lineHeight: 1.25,
              }}
            >
              {s.item}
            </div>
          </div>
        );
      })}

      {/* Central Disconnected Badge (Static) */}
      <div
        style={{
          padding: '0.65rem 1.35rem',
          backgroundColor: 'var(--accent-mustard)',
          color: 'var(--ink)',
          border: '2.5px solid var(--ink)',
          borderRadius: '10px',
          boxShadow: '3px 3px 0 var(--ink)',
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: '0.875rem',
          zIndex: 5,
          userSelect: 'none',
        }}
      >
        Disconnected Tools · High Mental Friction
      </div>
    </div>
  );
};

// ─── Stage 2 Visual (With Hover Effects) ────────────────────────────────────

const SynthesizedOrbitVisual: React.FC = () => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const cx = 50;
  const cy = 50;
  const r = 35;

  const NODES = [
    { label: 'Work', color: 'var(--accent-sky)', angle: 45 },
    { label: 'Study', color: 'var(--accent-teal)', angle: 315 },
    { label: 'Health', color: 'var(--accent-coral)', angle: 215 },
    { label: 'Personal', color: 'var(--accent-mustard)', angle: 135 },
    { label: 'Projects', color: 'var(--accent-violet)', angle: 80 },
    { label: 'Goals', color: 'var(--accent-teal)', angle: 190 },
  ];

  const toPos = (angle: number) => {
    const rad = ((angle - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  return (
    <div
      style={{
        width: '100%',
        height: '340px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      <svg width="260" height="260" viewBox="0 0 100 100" aria-hidden="true" style={{ overflow: 'visible' }}>
        {/* Orbital vectors */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx={cx} cy={cy} r={r * 0.6} fill="none" stroke="var(--ink)" strokeWidth="0.8" />

        {NODES.map((n) => {
          const pos = toPos(n.angle);
          const isNodeHovered = hoveredNode === n.label;
          return (
            <g
              key={n.label}
              onMouseEnter={() => setHoveredNode(n.label)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{ cursor: 'pointer' }}
            >
              <line
                x1={cx} y1={cy}
                x2={pos.x} y2={pos.y}
                stroke={isNodeHovered ? n.color : 'var(--ink)'}
                strokeWidth={isNodeHovered ? 2 : 1}
                style={{ transition: 'all 0.2s ease' }}
              />
              <circle
                cx={pos.x}
                cy={pos.y}
                r={isNodeHovered ? 5.5 : 4}
                fill={n.color}
                stroke="var(--ink)"
                strokeWidth="1.5"
                style={{ transition: 'all 0.2s ease' }}
              />
            </g>
          );
        })}

        {/* Center gravity well */}
        <rect
          x={cx - 5}
          y={cy - 5}
          width="10"
          height="10"
          rx="3"
          fill="var(--accent-mustard)"
          stroke="var(--ink)"
          strokeWidth="1.5"
        />
      </svg>

      <div style={{
        position: 'absolute',
        bottom: '1rem',
        fontFamily: 'var(--font-display)',
        fontSize: '0.8125rem',
        fontWeight: 800,
        color: 'var(--ink)',
        backgroundColor: 'var(--card-subtle)',
        border: '2px solid var(--ink)',
        borderRadius: '8px',
        padding: '0.3rem 0.75rem',
        boxShadow: '3px 3px 0 var(--ink)',
      }}>
        {hoveredNode ? `${hoveredNode.toUpperCase()} — Linked to Center` : '6 Life Planes Connected in Orbit'}
      </div>
    </div>
  );
};

// ─── Stage 3 Visual (With Hover Effects) ────────────────────────────────────

const FocusedExecutionVisual: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const ITEMS = [
    { label: 'HORIZON', val: 'This Week', sub: '5 Focal Blocks', color: 'var(--accent-teal)' },
    { label: 'EQUILIBRIUM', val: '87 / 100', sub: 'Balanced Load', color: 'var(--accent-mustard)' },
    { label: 'COHERENCE', val: 'Aligned', sub: '0 High-Risk Drifts', color: 'var(--accent-coral)' },
  ];

  return (
    <div
      style={{
        width: '100%',
        height: '340px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        gap: '1.25rem',
      }}
    >
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1rem',
        width: '100%',
        maxWidth: '560px',
      }}>
        {ITEMS.map((item, i) => {
          const isHovered = hoveredCard === i;
          return (
            <div
              key={item.label}
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                backgroundColor: isHovered ? 'var(--card-subtle)' : '#FFFFFF',
                border: '3px solid var(--ink)',
                borderRadius: '14px',
                padding: '1rem 0.75rem',
                textAlign: 'center',
                boxShadow: isHovered ? '7px 7px 0 var(--ink)' : '4px 4px 0 var(--ink)',
                transform: isHovered ? 'translate(-3px, -3px)' : 'none',
                cursor: 'pointer',
                transition: 'all 0.18s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 800, color: 'var(--ink-muted)', letterSpacing: '0.08em' }}>
                {item.label}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.375rem', fontWeight: 800, color: 'var(--ink)', margin: '0.35rem 0' }}>
                {item.val}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                {item.sub}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{
        padding: '0.45rem 1.15rem',
        backgroundColor: 'var(--accent-teal)',
        border: '2px solid var(--ink)',
        borderRadius: '100px',
        fontFamily: 'var(--font-display)',
        fontSize: '0.8125rem',
        fontWeight: 800,
        color: '#FFFFFF',
        boxShadow: '3px 3px 0 var(--ink)',
      }}>
        ● System State: Clear Priorities
      </div>
    </div>
  );
};
