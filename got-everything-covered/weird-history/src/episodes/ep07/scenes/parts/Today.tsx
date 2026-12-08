import React from "react";
import { ink } from "../../../../kit/palette";
import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";

/**
 * Ep07 present day (beat 11): an evening sky, plain modern street blocks with lit windows, a
 * paved pavement, a street lamp, and tiny faceless passers-by in modern coats.
 */

/** Evening: navy overhead, a navy2 band, and a low mustard glow at the horizon; a few stars. */
export const EveningSky: React.FC<{ horizon: number }> = ({ horizon }) => {
  const r = rng(41);
  return (
    <g>
      <rect x={0} y={0} width={W} height={horizon + 4} fill={ink.navy} />
      <rect x={0} y={horizon - 640} width={W} height={640} fill={ink.navy2} opacity={0.9} />
      <rect x={0} y={horizon - 640} width={W} height={180} fill="url(#ht-navy)" opacity={0.6} />
      <rect x={0} y={horizon - 300} width={W} height={300} fill={ink.mustard} opacity={0.35} />
      <rect x={0} y={horizon - 300} width={W} height={300} fill="url(#ht-mustard)" opacity={0.6} />
      {Array.from({ length: 14 }).map((_, i) => (
        <circle key={i} cx={40 + r() * 1000} cy={180 + r() * 420} r={2 + r() * 2.5} fill={ink.paper} opacity={0.75} />
      ))}
    </g>
  );
};

/**
 * A plain modern block from x0 to x1, top `top`, standing on `y`: flat brick or navy2 face with a
 * grid of windows, some lit mustard (deterministic from `seed`).
 */
export const ModernBlock: React.FC<{ x0: number; x1: number; top: number; y: number; fill?: string; seed?: number }> = ({ x0, x1, top, y, fill = ink.brick, seed = 3 }) => {
  const r = rng(seed);
  const w = x1 - x0;
  const cols = Math.max(1, Math.floor((w - 30) / 70));
  const rows = Math.max(1, Math.floor((y - top - 200) / 90));
  const gap = (w - cols * 40) / (cols + 1);
  const wins: React.ReactNode[] = [];
  for (let rr = 0; rr < rows; rr++)
    for (let c = 0; c < cols; c++) {
      const lit = r() < 0.45;
      wins.push(
        <rect key={`${rr}-${c}`} x={x0 + gap + c * (40 + gap)} y={top + 50 + rr * 90} width={40} height={56} fill={lit ? ink.mustard : ink.navy} stroke={ink.outline} strokeWidth={4} />,
      );
    }
  return (
    <g>
      <rect x={x0 + 10} y={top + 10} width={w} height={y - top} fill={ink.outline} opacity={0.85} />
      <rect x={x0} y={top} width={w} height={y - top} fill={fill} stroke={ink.outline} strokeWidth={7} />
      <rect x={x0} y={top} width={w} height={y - top} fill="url(#ht-navy)" opacity={0.45} />
      {wins}
      {/* shop band at street level */}
      <rect x={x0} y={y - 150} width={w} height={150} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
      <rect x={x0 + 20} y={y - 120} width={w - 40} height={120} fill={ink.mustard} opacity={0.55} stroke={ink.outline} strokeWidth={4} />
    </g>
  );
};

/** Paved pavement from `y` down: khaki flags with ink joints, a paper kerb line near the bottom. */
export const Pavement: React.FC<{ y: number }> = ({ y }) => {
  const d: string[] = [];
  for (let k = 0, yy = y + 40; yy < H; k++, yy += 40 + k * 14) d.push(`M0,${yy} L${W},${yy}`);
  for (let i = -6; i <= 12; i++) d.push(`M${475 + i * 90},${y} L${475 + i * 260},${H}`);
  return (
    <g>
      <rect x={0} y={y} width={W} height={H - y} fill={ink.khaki} />
      <rect x={0} y={y} width={W} height={H - y} fill="url(#ht-navy)" opacity={0.35} />
      <path d={d.join(" ")} stroke={ink.outline} strokeWidth={3} opacity={0.45} />
      <path d={`M0,${y} L${W},${y}`} stroke={ink.outline} strokeWidth={6} />
    </g>
  );
};

/** A plain modern street lamp: post from y up to y - h, a glowing head. */
export const StreetLamp: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <g>
    <circle cx={x - 40} cy={y - h + 18} r={70} fill={ink.mustard} opacity={0.25} />
    <path d={`M${x},${y} L${x},${y - h} Q${x},${y - h - 30} ${x - 40},${y - h - 30}`} fill="none" stroke={ink.outline} strokeWidth={16} strokeLinecap="round" />
    <path d={`M${x},${y} L${x},${y - h} Q${x},${y - h - 30} ${x - 40},${y - h - 30}`} fill="none" stroke={ink.navy2} strokeWidth={7} strokeLinecap="round" />
    <path d={`M${x - 70},${y - h - 30} L${x - 10},${y - h - 30} L${x - 20},${y - h - 8} L${x - 60},${y - h - 8} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

/**
 * A tiny passer-by in a modern coat, seen side-on and faceless (a flat silhouette with one ink
 * colour for the coat). Foot point (x, y); `h` = height in px; `phase` 0..1 = walk cycle.
 */
export const Passerby: React.FC<{ x: number; y: number; h: number; phase: number; dir: 1 | -1; coat: string; bag?: boolean; long?: boolean }> = ({
  x,
  y,
  h,
  phase,
  dir,
  coat,
  bag = false,
  long = false,
}) => {
  const s = h / 100;
  const a = phase * Math.PI * 2;
  const step = Math.sin(a) * 12;
  const bob = -Math.abs(Math.cos(a)) * 1.5;
  return (
    <g transform={`translate(${x},${y + bob * s}) scale(${s * dir},${s})`} strokeLinecap="round" strokeLinejoin="round">
      <path d={`M0,-46 L${step},0 M0,-46 L${-step},0`} stroke={ink.outline} strokeWidth={9} />
      <path d={`M0,-46 L${step},0 M0,-46 L${-step},0`} stroke={ink.navy} strokeWidth={4.5} />
      <path d={`M-10,-82 Q-12,-60 ${long ? -12 : -9},${long ? -30 : -42} L${long ? 12 : 9},${long ? -30 : -42} Q12,-60 10,-82 Z`} fill={coat} stroke={ink.outline} strokeWidth={4} />
      <path d={`M2,-78 L${4 - step * 0.6},-50`} stroke={ink.outline} strokeWidth={8} />
      <path d={`M2,-78 L${4 - step * 0.6},-50`} stroke={coat} strokeWidth={4} />
      {bag && <rect x={2 - step * 0.6} y={-50} width={12} height={14} rx={2} fill={ink.brick} stroke={ink.outline} strokeWidth={3} />}
      <circle cx={0} cy={-92} r={9} fill={ink.skin} stroke={ink.outline} strokeWidth={4} />
      <path d="M-9,-95 Q-6,-104 2,-103 Q9,-102 9,-94 Z" fill={ink.outline} />
    </g>
  );
};
