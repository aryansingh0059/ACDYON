import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { ORBIT_SYSTEM_DATA, type OrbitAreaId } from './orbitData';
import { OrbitRing } from './OrbitRing';
import { OrbitConnection } from './OrbitConnection';
import { OrbitCenter } from './OrbitCenter';
import { OrbitNode } from './OrbitNode';
import { OrbitTooltip } from './OrbitTooltip';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface OrbitVisualizationProps {
  size?: number;
  responsive?: boolean;
}

/**
 * OrbitVisualization — Memphis-styled Interactive Planetary Orbital System
 *
 * Implements real continuous 60fps mathematical rotation:
 * - Center (THIS WEEK / Focus 87) & concentric rings remain fixed.
 * - Nodes continuously rotate along their orbital paths.
 * - Dynamic radial connection lines follow moving nodes.
 * - Labels move attached to nodes with intelligent quadrant orientation.
 * - Saturated flat colors, 3px solid black outlines, hard offset shadows.
 * - 60fps performance via direct-DOM updates (zero React re-render overhead).
 */
export const OrbitVisualization: React.FC<OrbitVisualizationProps> = ({
  size: initialSize = 520,
  responsive = true,
}) => {
  const [hoveredId, setHoveredId] = useState<OrbitAreaId | null>(null);
  const [activeId, setActiveId] = useState<OrbitAreaId | null>(null);
  const [canvasSize, setCanvasSize] = useState(initialSize);
  const reducedMotion = useReducedMotion();

  // Responsive dimension tracking without CSS scale transforms
  useEffect(() => {
    if (!responsive) return;

    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 380) {
        setCanvasSize(305);
      } else if (w < 480) {
        setCanvasSize(340);
      } else if (w < 768) {
        setCanvasSize(390);
      } else if (w < 1024) {
        setCanvasSize(440);
      } else if (w < 1280) {
        setCanvasSize(480);
      } else {
        setCanvasSize(initialSize);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [initialSize, responsive]);

  const size = canvasSize;
  const cx = size / 2;
  const cy = size / 2;
  const isCompact = size < 400;

  // Concentric Layer Radiuses
  const ringRadiuses = useMemo(() => ({
    inner: size * 0.23,
    middle: size * 0.35,
    outer: size * 0.44,
  }), [size]);

  // Selected & Hovered nodes lookup
  const activeNode = useMemo(() => (
    activeId ? ORBIT_SYSTEM_DATA.nodes.find((n) => n.id === activeId) || null : null
  ), [activeId]);

  const hoveredNode = useMemo(() => (
    hoveredId ? ORBIT_SYSTEM_DATA.nodes.find((n) => n.id === hoveredId) || null : null
  ), [hoveredId]);

  const displayedNode = hoveredNode || activeNode;

  // Real-time animation coordinates & refs
  const currentAngles = useRef<Record<OrbitAreaId, number>>({
    work: 45,
    study: 315,
    health: 215,
    personal: 135,
    projects: 80,
    goals: 190,
  });

  // Persistent element ref maps
  const nodeRefsMap = useMemo(() => ({
    work: React.createRef<HTMLButtonElement>(),
    study: React.createRef<HTMLButtonElement>(),
    health: React.createRef<HTMLButtonElement>(),
    personal: React.createRef<HTMLButtonElement>(),
    projects: React.createRef<HTMLButtonElement>(),
    goals: React.createRef<HTMLButtonElement>(),
  }), []);

  const labelRefsMap = useMemo(() => ({
    work: React.createRef<HTMLSpanElement>(),
    study: React.createRef<HTMLSpanElement>(),
    health: React.createRef<HTMLSpanElement>(),
    personal: React.createRef<HTMLSpanElement>(),
    projects: React.createRef<HTMLSpanElement>(),
    goals: React.createRef<HTMLSpanElement>(),
  }), []);

  const lineRefsMap = useMemo(() => ({
    work: React.createRef<SVGLineElement>(),
    study: React.createRef<SVGLineElement>(),
    health: React.createRef<SVGLineElement>(),
    personal: React.createRef<SVGLineElement>(),
    projects: React.createRef<SVGLineElement>(),
    goals: React.createRef<SVGLineElement>(),
  }), []);

  const particleRefsMap = useMemo(() => ({
    work: React.createRef<SVGCircleElement>(),
    study: React.createRef<SVGCircleElement>(),
    health: React.createRef<SVGCircleElement>(),
    personal: React.createRef<SVGCircleElement>(),
    projects: React.createRef<SVGCircleElement>(),
    goals: React.createRef<SVGCircleElement>(),
  }), []);

  // Hover tracker ref for RAF loop
  const hoveredIdRef = useRef<OrbitAreaId | null>(null);
  useEffect(() => {
    hoveredIdRef.current = hoveredId;
  }, [hoveredId]);

  // Continuous Orbital Animation Engine (requestAnimationFrame)
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const updateOrbitPhysics = (now: number) => {
      const deltaSec = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!reducedMotion) {
        ORBIT_SYSTEM_DATA.nodes.forEach((node) => {
          const isHovered = hoveredIdRef.current === node.id;
          const speedFactor = isHovered ? 0.2 : 1.0;

          const currentDeg = currentAngles.current[node.id];
          const newDeg = (currentDeg + node.velocity * node.direction * speedFactor * deltaSec) % 360;
          currentAngles.current[node.id] = newDeg;

          const rad = ((newDeg - 90) * Math.PI) / 180;
          const nodeRadius = ringRadiuses[node.layer];
          const x = cx + nodeRadius * Math.cos(rad);
          const y = cy + nodeRadius * Math.sin(rad);

          // 1. Update Node Button transform
          const nodeEl = nodeRefsMap[node.id]?.current;
          if (nodeEl) {
            nodeEl.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%)`;
          }

          // 2. Update Radial Connection Line endpoint
          const lineEl = lineRefsMap[node.id]?.current;
          if (lineEl) {
            lineEl.setAttribute('x2', x.toFixed(2));
            lineEl.setAttribute('y2', y.toFixed(2));
          }

          // 3. Update Connection Energy Particle
          const particleEl = particleRefsMap[node.id]?.current;
          if (particleEl) {
            particleEl.setAttribute('cx', ((cx + x) / 2).toFixed(2));
            particleEl.setAttribute('cy', ((cy + y) / 2).toFixed(2));
          }

          // 4. Update Node Label orientation relative to quadrant
          const labelEl = labelRefsMap[node.id]?.current;
          if (labelEl) {
            const isNearTop = y < cy - nodeRadius * 0.45;
            const isNearBottom = y > cy + nodeRadius * 0.45;

            if (isNearTop) {
              labelEl.style.top = 'auto';
              labelEl.style.bottom = '100%';
              labelEl.style.left = '50%';
              labelEl.style.right = 'auto';
              labelEl.style.transform = 'translateX(-50%)';
              labelEl.style.marginBottom = '5px';
              labelEl.style.marginTop = '0';
              labelEl.style.marginLeft = '0';
              labelEl.style.marginRight = '0';
            } else if (isNearBottom) {
              labelEl.style.top = '100%';
              labelEl.style.bottom = 'auto';
              labelEl.style.left = '50%';
              labelEl.style.right = 'auto';
              labelEl.style.transform = 'translateX(-50%)';
              labelEl.style.marginTop = '5px';
              labelEl.style.marginBottom = '0';
              labelEl.style.marginLeft = '0';
              labelEl.style.marginRight = '0';
            } else if (x < cx) {
              labelEl.style.top = '50%';
              labelEl.style.bottom = 'auto';
              labelEl.style.left = 'auto';
              labelEl.style.right = '100%';
              labelEl.style.transform = 'translateY(-50%)';
              labelEl.style.marginRight = '8px';
              labelEl.style.marginLeft = '0';
              labelEl.style.marginTop = '0';
              labelEl.style.marginBottom = '0';
            } else {
              labelEl.style.top = '50%';
              labelEl.style.bottom = 'auto';
              labelEl.style.left = '100%';
              labelEl.style.right = 'auto';
              labelEl.style.transform = 'translateY(-50%)';
              labelEl.style.marginLeft = '8px';
              labelEl.style.marginRight = '0';
              labelEl.style.marginTop = '0';
              labelEl.style.marginBottom = '0';
            }
          }
        });
      }

      animId = requestAnimationFrame(updateOrbitPhysics);
    };

    animId = requestAnimationFrame(updateOrbitPhysics);
    return () => cancelAnimationFrame(animId);
  }, [cx, cy, ringRadiuses, reducedMotion, nodeRefsMap, labelRefsMap, lineRefsMap, particleRefsMap]);

  // Interactive callbacks
  const handleNodeClick = useCallback((id: OrbitAreaId) => {
    setActiveId((prev) => (prev === id ? null : id));
  }, []);

  const handleNodeHover = useCallback((id: OrbitAreaId) => {
    setHoveredId(id);
  }, []);

  const handleNodeLeave = useCallback(() => {
    setHoveredId(null);
  }, []);

  const handleReset = useCallback(() => {
    setActiveId(null);
    setHoveredId(null);
  }, []);

  return (
    <div
      className="orbit-system-wrapper"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        maxWidth: `${size}px`,
        margin: '0 auto',
        position: 'relative',
      }}
    >
      {/* Visual Canvas Container */}
      <div
        style={{
          position: 'relative',
          width: `${size}px`,
          height: `${size}px`,
          maxWidth: '100%',
          overflow: 'visible',
        }}
        aria-label="Interactive Orbital System — Living planetary system rotating around This Week"
      >
        {/* SVG Visualization Layer (Rings + Dynamic Connection Vectors) */}
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
          aria-hidden="true"
        >
          {/* Subtle decorative outer boundary hint */}
          <circle
            cx={cx}
            cy={cy}
            r={size * 0.48}
            fill="#FFFFFF"
            stroke="var(--ink)"
            strokeWidth="3"
            strokeDasharray="8 8"
            opacity={0.35}
          />

          {/* Concentric Orbital Rings (3 Concentric Layers) */}
          <OrbitRing
            cx={cx}
            cy={cy}
            radius={ringRadiuses.inner}
            layer="inner"
            isLayerActive={displayedNode?.layer === 'inner'}
            reducedMotion={reducedMotion}
          />
          <OrbitRing
            cx={cx}
            cy={cy}
            radius={ringRadiuses.middle}
            layer="middle"
            isLayerActive={displayedNode?.layer === 'middle'}
            reducedMotion={reducedMotion}
          />
          <OrbitRing
            cx={cx}
            cy={cy}
            radius={ringRadiuses.outer}
            layer="outer"
            isLayerActive={displayedNode?.layer === 'outer'}
            reducedMotion={reducedMotion}
          />

          {/* Dynamic Radial Connection Vectors */}
          {ORBIT_SYSTEM_DATA.nodes.map((node) => {
            const nodeRadius = ringRadiuses[node.layer];
            const rad = ((node.angle - 90) * Math.PI) / 180;
            const initialX = cx + nodeRadius * Math.cos(rad);
            const initialY = cy + nodeRadius * Math.sin(rad);

            const isNodeActive = activeId === node.id;
            const isNodeHovered = hoveredId === node.id;
            const isNodeDimmed = (activeId !== null && !isNodeActive) || (hoveredId !== null && !isNodeHovered);

            return (
              <OrbitConnection
                key={`vec-${node.id}`}
                cx={cx}
                cy={cy}
                initialX={initialX}
                initialY={initialY}
                node={node}
                isActive={isNodeActive}
                isHovered={isNodeHovered}
                isDimmed={isNodeDimmed}
                lineRef={lineRefsMap[node.id]}
                particleRef={particleRefsMap[node.id]}
              />
            );
          })}
        </svg>

        {/* Central Fixed Core (THIS WEEK / Focus 87) */}
        <OrbitCenter
          cx={cx}
          cy={cy}
          activeNode={activeNode}
          systemData={ORBIT_SYSTEM_DATA}
          isCompact={isCompact}
          reducedMotion={reducedMotion}
          onReset={handleReset}
        />

        {/* Continuously Orbiting Nodes (DOM buttons tracking mathematical coordinates) */}
        {ORBIT_SYSTEM_DATA.nodes.map((node) => {
          const nodeRadius = ringRadiuses[node.layer];
          const rad = ((node.angle - 90) * Math.PI) / 180;
          const initialX = cx + nodeRadius * Math.cos(rad);
          const initialY = cy + nodeRadius * Math.sin(rad);

          const isNodeActive = activeId === node.id;
          const isNodeHovered = hoveredId === node.id;
          const isNodeDimmed = (activeId !== null && !isNodeActive) || (hoveredId !== null && !isNodeHovered);

          return (
            <OrbitNode
              key={`node-${node.id}`}
              node={node}
              initialX={initialX}
              initialY={initialY}
              isCompact={isCompact}
              isActive={isNodeActive}
              isHovered={isNodeHovered}
              isDimmed={isNodeDimmed}
              nodeRef={nodeRefsMap[node.id]}
              labelRef={labelRefsMap[node.id]}
              onHover={() => handleNodeHover(node.id)}
              onLeave={handleNodeLeave}
              onClick={() => handleNodeClick(node.id)}
            />
          );
        })}

        {/* Contextual Telemetry Tooltip (Desktop/Tablet) */}
        {!isCompact && (
          <OrbitTooltip
            node={displayedNode}
            isCompact={isCompact}
            onClose={activeId ? handleReset : undefined}
          />
        )}
      </div>

      {/* Mobile Interactive Touch Bar */}
      <div
        className="show-mobile-orbit-bar"
        style={{
          display: 'none',
          flexWrap: 'wrap',
          gap: '0.4rem',
          justifyContent: 'center',
          marginTop: '1rem',
          maxWidth: '350px',
          width: '100%',
        }}
        role="group"
        aria-label="Life Plane Quick Selector"
      >
        {ORBIT_SYSTEM_DATA.nodes.map((node) => {
          const isSelected = activeId === node.id;
          return (
            <button
              key={`mobile-chip-${node.id}`}
              onClick={() => handleNodeClick(node.id)}
              aria-pressed={isSelected}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.4rem 0.75rem',
                borderRadius: '100px',
                fontFamily: 'var(--font-display)',
                fontSize: '0.75rem',
                fontWeight: 800,
                border: '2.5px solid var(--ink)',
                backgroundColor: isSelected ? node.color : '#FFFFFF',
                color: isSelected ? '#FFFFFF' : 'var(--ink)',
                boxShadow: isSelected ? '1px 1px 0 var(--ink)' : '3px 3px 0 var(--ink)',
                transform: isSelected ? 'translate(2px, 2px)' : 'none',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                touchAction: 'manipulation',
              }}
            >
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  backgroundColor: isSelected ? '#FFFFFF' : node.color,
                  border: '1px solid var(--ink)',
                }}
              />
              {node.label}
            </button>
          );
        })}
      </div>

      {/* Mobile Focused Plane Summary */}
      {isCompact && displayedNode && (
        <div style={{ width: '100%', marginTop: '0.75rem', maxWidth: '330px' }}>
          <OrbitTooltip
            node={displayedNode}
            isCompact={true}
            onClose={activeId ? handleReset : undefined}
          />
        </div>
      )}

      <style>{`
        @media (max-width: 600px) {
          .show-mobile-orbit-bar {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
};
