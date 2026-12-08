import React from "react";
import { ink } from "../../../../kit/palette";
import { H, rng, W } from "../../../ep01/scenes/parts/Backdrop";

/** Cobbled pavement from the street line y down to the bottom of the frame. */
export const Pavement: React.FC<{ y: number; vx?: number; seed?: number; fill?: string }> = ({ y, vx = 475, seed = 9, fill = ink.khaki }) => {
  const r = rng(seed);
  const rows: React.ReactNode[] = [];
  // receding courses of flagstones: rows get taller toward the viewer
  let yy = y + 18;
  let k = 0;
  while (yy < H) {
    rows.push(<path key={`r${k}`} d={`M0,${yy.toFixed(1)} L${W},${yy.toFixed(1)}`} stroke={ink.outline} strokeWidth={2.5} opacity={0.45} />);
    yy += 22 + k * k * 4 + k * 10;
    k++;
  }
  // joints fanning out from a vanishing point above the street
  const vy = y - 420;
  const shift = r() * 40;
  for (let i = -14; i <= 14; i++) {
    const xb = vx + i * 130 + shift;
    const t0 = (y + 18 - vy) / (H - vy);
    rows.push(<path key={`j${i}`} d={`M${(vx + (xb - vx) * t0).toFixed(1)},${y + 18} L${xb.toFixed(1)},${H}`} stroke={ink.outline} strokeWidth={2.5} opacity={0.45} />);
  }
  return (
    <g>
      <rect x={0} y={y} width={W} height={H - y} fill={fill} />
      <rect x={0} y={y} width={W} height={H - y} fill="url(#ht-navy)" opacity={0.4} />
      {/* kerb */}
      <rect x={0} y={y} width={W} height={18} fill={ink.paper} />
      {rows}
      <path d={`M0,${y} L${W},${y} M0,${y + 18} L${W},${y + 18}`} stroke={ink.outline} strokeWidth={6} />
    </g>
  );
};

/** A Parisian cast-iron street lamp, foot at (x, y). About 520 px tall at scale 1. */
export const LampPost: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => {
  const w = 6 / scale;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <path d="M-34,0 L34,0 L24,-40 L-24,-40 Z" fill={ink.navy} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
      <path d="M-12,-40 L-8,-420 L8,-420 L12,-40 Z" fill={ink.navy2} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
      <path d="M-20,-150 L20,-150 M-16,-300 L16,-300" stroke={ink.outline} strokeWidth={w * 1.4} strokeLinecap="round" />
      {/* lantern */}
      <path d="M-30,-420 L30,-420 L40,-500 L-40,-500 Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
      <path d="M0,-420 L0,-500" stroke={ink.outline} strokeWidth={w * 0.6} />
      <path d="M-50,-500 L50,-500 L0,-540 Z" fill={ink.navy} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
      <circle cx={0} cy={-548} r={8} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.7} />
    </g>
  );
};
