import React from 'react';
import { type OrbitalLayer } from './orbitData';

interface OrbitRingProps {
  cx: number;
  cy: number;
  radius: number;
  layer: OrbitalLayer;
  isLayerActive: boolean;
  reducedMotion: boolean;
}

export const OrbitRing: React.FC<OrbitRingProps> = ({
  cx,
  cy,
  radius,
  layer,
  isLayerActive,
  reducedMotion,
}) => {
  // Layer-specific stroke styling in Memphis visual language
  let strokeColor = 'rgba(23, 20, 13, 0.18)';
  let strokeDasharray = 'none';
  let strokeWidth = 2;

  if (layer === 'inner') {
    strokeColor = isLayerActive ? 'var(--ink)' : 'rgba(23, 20, 13, 0.25)';
    strokeWidth = isLayerActive ? 2.5 : 2;
  } else if (layer === 'middle') {
    strokeColor = isLayerActive ? 'var(--ink)' : 'rgba(23, 20, 13, 0.2)';
    strokeDasharray = '6 6';
    strokeWidth = isLayerActive ? 2.5 : 2;
  } else if (layer === 'outer') {
    strokeColor = isLayerActive ? 'var(--ink)' : 'rgba(23, 20, 13, 0.18)';
    strokeDasharray = '4 8';
    strokeWidth = isLayerActive ? 2 : 1.5;
  }

  return (
    <g aria-hidden="true" className="orbit-ring-group">
      {/* Concentric circular path */}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeDasharray={strokeDasharray}
        style={{
          transition: 'stroke 0.3s ease, stroke-width 0.3s ease',
        }}
      />

      {/* Outer ambient dashed rotation accent */}
      {layer === 'outer' && !reducedMotion && (
        <g
          style={{
            transformOrigin: `${cx}px ${cy}px`,
            animation: 'memphis-spin 70s linear infinite',
          }}
        >
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="var(--ink)"
            strokeWidth={1.5}
            strokeDasharray="2 24"
            opacity={0.3}
          />
        </g>
      )}
    </g>
  );
};
