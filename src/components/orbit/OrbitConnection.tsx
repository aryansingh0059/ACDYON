import React from 'react';
import { type OrbitNodeData } from './orbitData';

interface OrbitConnectionProps {
  cx: number;
  cy: number;
  initialX: number;
  initialY: number;
  node: OrbitNodeData;
  isActive: boolean;
  isHovered: boolean;
  isDimmed: boolean;
  lineRef: React.RefObject<SVGLineElement | null>;
  particleRef: React.RefObject<SVGCircleElement | null>;
}

export const OrbitConnection: React.FC<OrbitConnectionProps> = ({
  cx,
  cy,
  initialX,
  initialY,
  node,
  isActive,
  isHovered,
  isDimmed,
  lineRef,
  particleRef,
}) => {
  const isHighlighted = isActive || isHovered;

  // Memphis vector styling
  const strokeColor = isHighlighted ? node.color : 'var(--ink)';
  const strokeWidth = isHighlighted ? 2.5 : 1.5;
  const strokeDasharray = isHighlighted ? 'none' : '3 6';
  const opacity = isDimmed ? 0.15 : isHighlighted ? 1 : 0.4;

  return (
    <g aria-hidden="true" className="orbit-connection-vector">
      {/* Radial Vector Line continuously following the moving node */}
      <line
        ref={lineRef}
        x1={cx}
        y1={cy}
        x2={initialX}
        y2={initialY}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeDasharray={strokeDasharray}
        opacity={opacity}
        style={{
          transition: 'stroke 0.25s ease, stroke-width 0.25s ease, opacity 0.25s ease',
        }}
      />

      {/* Dynamic connection focal particle */}
      <circle
        ref={particleRef}
        cx={(cx + initialX) / 2}
        cy={(cy + initialY) / 2}
        r={isHighlighted ? 3.5 : 2}
        fill={node.color}
        stroke="var(--ink)"
        strokeWidth={1.5}
        opacity={isHighlighted ? 1 : 0.6}
        style={{
          transition: 'opacity 0.25s ease, r 0.25s ease',
        }}
      />
    </g>
  );
};
