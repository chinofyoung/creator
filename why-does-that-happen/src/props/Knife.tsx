import React from "react";
import { colors } from "../theme";

const INK = colors.ink;

/**
 * Kitchen knife as an SVG <g>. The grip centre is at (0, 0); the blade points
 * along +x with the cutting edge at the bottom. ~170 px long at scale 1.
 * `shine` 0..1 sweeps a glint along the blade and adds sparkles.
 */
export const KnifeGlyph: React.FC<{ shine?: number; sparkle?: number }> = ({ shine = 0, sparkle = 0 }) => {
  const gx = -10 + shine * 150;
  return (
    <g>
      <defs>
        <clipPath id="knife-blade-clip">
          <path d="M 20 -14 L 150 -14 Q 170 -14 172 -6 Q 150 22 110 24 L 20 24 Z" />
        </clipPath>
      </defs>
      {/* blade */}
      <path d="M 20 -14 L 150 -14 Q 170 -14 172 -6 Q 150 22 110 24 L 20 24 Z" fill={colors.skyPale} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M 26 14 L 112 14 Q 140 12 156 0" fill="none" stroke={colors.white} strokeWidth={5} strokeLinecap="round" />
      {shine > 0 && shine < 1 && (
        <g clipPath="url(#knife-blade-clip)">
          <path d={`M ${gx} 30 L ${gx + 18} -20 L ${gx + 34} -20 L ${gx + 16} 30 Z`} fill={colors.white} />
        </g>
      )}
      {/* bolster + handle */}
      <rect x={10} y={-16} width={14} height={34} rx={4} fill={colors.skyLight} stroke={INK} strokeWidth={5} />
      <rect x={-56} y={-12} width={70} height={26} rx={12} fill={colors.coral} stroke={INK} strokeWidth={6} />
      <circle cx={-36} cy={1} r={3.5} fill={colors.coralLight} />
      <circle cx={-14} cy={1} r={3.5} fill={colors.coralLight} />
      {sparkle > 0 && (
        <g opacity={sparkle} transform={`translate(150 -16) scale(${0.6 + sparkle * 0.6})`}>
          <path d="M 0 -26 L 6 -6 L 26 0 L 6 6 L 0 26 L -6 6 L -26 0 L -6 -6 Z" fill={colors.white} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
};

export const Knife: React.FC<{ x: number; y: number; scale?: number; rotate?: number; shine?: number; sparkle?: number }> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  shine,
  sparkle,
}) => (
  <svg width={260 * scale} height={120 * scale} viewBox="-80 -60 260 120"
    style={{ position: "absolute", left: x - 80 * scale, top: y - 60 * scale, overflow: "visible" }}>
    <g transform={`rotate(${rotate})`}>
      <KnifeGlyph shine={shine} sparkle={sparkle} />
    </g>
  </svg>
);
