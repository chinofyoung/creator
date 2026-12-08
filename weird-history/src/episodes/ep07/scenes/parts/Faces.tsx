import React from "react";
import { ink } from "../../../../kit/palette";
import { strokeFor, offFor } from "../../../../kit/figures/shared";

/**
 * Scene-side face and prop overrides for the sober beats, so the kit stays untouched:
 * - The kit's neutral mouths (Londoner `MedFace`, the Ep04 `Judge`) curve up very slightly. These
 *   overlays paint skin over that curve and draw a flat, level line in its place. Pass the same
 *   x / y / scale / facing as the figure, and draw the overlay straight after it.
 * - `PlainSeal` covers the `JudgeBench` star seal with a plain roundel and a small shield, so the
 *   bench doesn't read as a US court.
 */

const Flat: React.FC<{ cx: number; cy: number; hw: number; patchRx: number; patchRy: number; lw: number }> = ({ cx, cy, hw, patchRx, patchRy, lw }) => (
  <g>
    <ellipse cx={cx} cy={cy + 1} rx={patchRx} ry={patchRy} fill={ink.skin} />
    <path d={`M${cx - hw},${cy} L${cx + hw},${cy}`} stroke={ink.outline} strokeWidth={lw} strokeLinecap="round" />
  </g>
);

/**
 * Flat mouth for a `Londoner` in the "stand" pose (head at -270, face drawn at 0.85; the kit's
 * mouth is "M-6,21 Q0,24 6,21" face-local). Faces only render at screen scale >= 0.45.
 */
export const LondonerFlatMouth: React.FC<{ x: number; y: number; scale: number; facing?: 1 | -1 }> = ({ x, y, scale, facing = 1 }) => {
  if (scale < 0.45) return null;
  const w = strokeFor(scale, scale);
  return (
    <g transform={`translate(${x},${y}) scale(${scale * facing},${scale})`}>
      <Flat cx={0} cy={-270 + 0.85 * 22} hw={5.4} patchRx={7.2} patchRy={3.6} lw={w * 0.7} />
    </g>
  );
};

/** Flat mouth for the Ep04 `Judge` (drawn at 1.3× his scale; mouth "M-7,22 Q0,24 7,22" head-local at y -186). */
export const JudgeFlatMouth: React.FC<{ x: number; y: number; scale: number; facing?: 1 | -1 }> = ({ x, y, scale, facing = 1 }) => {
  const k = scale * 1.3;
  const w = strokeFor(k, k);
  return (
    <g transform={`translate(${x},${y}) scale(${k * facing},${k})`}>
      <Flat cx={0} cy={-186 + 22.6} hw={7} patchRx={9} patchRy={3.4} lw={w * 0.32} />
    </g>
  );
};

/** A plain mustard roundel with a small brick shield, over the `JudgeBench` seal (bench-local 0,-140, r 44). */
export const PlainSeal: React.FC<{ x: number; y: number; scale: number }> = ({ x, y, scale }) => {
  const w = strokeFor(scale, scale);
  const off = offFor(scale, scale);
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <circle cx={off} cy={-140 + off} r={46} fill={ink.outline} />
      <circle cx={0} cy={-140} r={46} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.8} />
      <circle cx={0} cy={-140} r={33} fill="none" stroke={ink.outline} strokeWidth={w * 0.35} />
      <path d="M-15,-160 L15,-160 L15,-142 Q15,-126 0,-118 Q-15,-126 -15,-142 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinejoin="round" />
      <path d="M0,-156 L0,-124 M-11,-146 L11,-146" stroke={ink.paper} strokeWidth={w * 0.3} strokeLinecap="round" />
    </g>
  );
};
