import React from "react";
import { colors } from "../theme";

const INK = colors.ink;

/**
 * Swim goggles as an SVG <g>, centred between the eyes at (0, 0).
 * `eyeDx` = half the distance between eye centres; `headRx` = half head width
 * (the strap spans it). Used by the human rig (`goggles` prop) and standalone.
 * Lenses are tinted but see-through, so the wearer's eyes stay readable.
 */
export const SwimGogglesGlyph: React.FC<{ eyeDx?: number; headRx?: number; lens?: number; strap?: boolean }> = ({
  eyeDx = 33,
  headRx = 92,
  lens = 1,
  strap = true,
}) => {
  const lw = 30 * lens;
  const lh = 27 * lens;
  const strapD = `M ${-headRx - 6} 4 Q 0 -10 ${headRx + 6} 4`;
  return (
    <g>
      {strap && <path d={strapD} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" />}
      {strap && <path d={strapD} fill="none" stroke={colors.sky} strokeWidth={13} strokeLinecap="round" />}
      {strap && <path d={strapD} fill="none" stroke={colors.skyLight} strokeWidth={3} strokeLinecap="round" />}
      {[-1, 1].map((s) => {
        const x = s * eyeDx - lw;
        return (
          <g key={s}>
            {/* tinted lens */}
            <rect x={x} y={-lh} width={lw * 2} height={lh * 2} rx={lh * 0.85} fill="rgba(91, 184, 245, 0.32)" />
            {/* rubber gasket: ink outline + yellow ring */}
            <rect x={x} y={-lh} width={lw * 2} height={lh * 2} rx={lh * 0.85} fill="none" stroke={INK} strokeWidth={17} />
            <rect x={x} y={-lh} width={lw * 2} height={lh * 2} rx={lh * 0.85} fill="none" stroke={colors.sun} strokeWidth={9} />
            {/* glare */}
            <path d={`M ${x + 12} ${-lh + 20} Q ${x + 14} ${-lh + 11} ${x + 24} ${-lh + 10}`} fill="none" stroke={colors.white} strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      })}
      {/* nose bridge */}
      <path d={`M ${-eyeDx + lw} 0 Q 0 -9 ${eyeDx - lw} 0`} fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />
      <path d={`M ${-eyeDx + lw} 0 Q 0 -9 ${eyeDx - lw} 0`} fill="none" stroke={colors.sunDeep} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

/** Standalone goggles positioned in composition px. */
export const SwimGoggles: React.FC<{ x: number; y: number; scale?: number; rotate?: number }> = ({ x, y, scale = 1, rotate = 0 }) => (
  <svg width={260 * scale} height={120 * scale} viewBox="-130 -60 260 120"
    style={{ position: "absolute", left: x - 130 * scale, top: y - 60 * scale, overflow: "visible" }}>
    <g transform={`rotate(${rotate})`}>
      <SwimGogglesGlyph />
    </g>
  </svg>
);
