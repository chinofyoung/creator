import React from "react";
import { spring } from "remotion";
import { bodyFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";
import { rng, W } from "../../../ep01/scenes/parts/Backdrop";

/** A row of round inked trees along the horizon (poster blobs, navy2 with a navy halftone). */
export const Treeline: React.FC<{ y: number; seed?: number; x0?: number; x1?: number; size?: number; fill?: string }> = ({
  y,
  seed = 3,
  x0 = -60,
  x1 = W + 60,
  size = 60,
  fill = ink.navy2,
}) => {
  const r = rng(seed);
  const trees: React.ReactNode[] = [];
  for (let x = x0, i = 0; x < x1; i++) {
    const s = size * (0.7 + r() * 0.6);
    const tall = r() < 0.35;
    const cy = y - s * (tall ? 1.3 : 0.85);
    trees.push(
      <g key={i}>
        <path d={`M${x},${y} L${x},${cy}`} stroke={ink.outline} strokeWidth={6} />
        {tall ? (
          <ellipse cx={x} cy={cy} rx={s * 0.55} ry={s * 1.05} fill={fill} stroke={ink.outline} strokeWidth={5} />
        ) : (
          <circle cx={x} cy={cy} r={s * 0.8} fill={fill} stroke={ink.outline} strokeWidth={5} />
        )}
        <circle cx={x - s * 0.15} cy={cy - s * 0.1} r={s * 0.55} fill="url(#ht-navy)" opacity={0.6} />
      </g>,
    );
    x += s * (0.9 + r() * 0.7);
  }
  return <g>{trees}</g>;
};

/** Grass tufts scattered over a ground band [y0, y1], bigger toward the viewer. */
export const Tufts: React.FC<{ y0: number; y1: number; n?: number; seed?: number; color?: string; sway?: number }> = ({
  y0,
  y1,
  n = 30,
  seed = 5,
  color = ink.outline,
  sway = 0,
}) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const t = Math.pow(r(), 0.8);
        const y = y0 + t * (y1 - y0);
        const x = r() * W;
        const h = 10 + t * 30;
        const sw = sway * (0.5 + r());
        return (
          <path
            key={i}
            d={`M${x - h * 0.5},${y} Q${x - h * 0.4 + sw},${y - h * 0.6} ${x - h * 0.6 + sw},${y - h} M${x},${y} Q${x + sw},${y - h * 0.8} ${x + sw * 1.3},${y - h * 1.3} M${x + h * 0.5},${y} Q${x + h * 0.4 + sw},${y - h * 0.6} ${x + h * 0.7 + sw},${y - h * 0.9}`}
            fill="none"
            stroke={color}
            strokeWidth={2 + t * 3}
            strokeLinecap="round"
            opacity={0.55}
          />
        );
      })}
    </g>
  );
};

/** A campaign table with a brick cloth, seen from the front. Top centre at (x, y). */
export const CampTable: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 360, h = 190 }) => (
  <g>
    <path d={`M${x - w / 2 + 30},${y} L${x - w / 2 + 40},${y + h} M${x + w / 2 - 30},${y} L${x + w / 2 - 40},${y + h}`} stroke={ink.outline} strokeWidth={14} strokeLinecap="round" />
    <rect x={x - w / 2 + 6} y={y - 24} width={w} height={34} rx={4} fill={ink.outline} />
    <path d={`M${x - w / 2},${y - 30} L${x + w / 2},${y - 30} L${x + w / 2 + 6},${y + 70} L${x - w / 2 - 6},${y + 70}Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M${x - w / 2},${y - 30} L${x + w / 2},${y - 30} L${x + w / 2 + 6},${y + 70} L${x - w / 2 - 6},${y + 70}Z`} fill="url(#ht-navy)" opacity={0.25} />
    <path d={`M${x - w / 2 - 4},${y + 52} L${x + w / 2 + 4},${y + 52}`} stroke={ink.mustard} strokeWidth={6} />
    {/* fringe */}
    {Array.from({ length: Math.floor(w / 22) }, (_, i) => {
      const fx = x - w / 2 + 8 + i * 22;
      return <path key={i} d={`M${fx},${y + 70} L${fx},${y + 82}`} stroke={ink.mustard} strokeWidth={5} strokeLinecap="round" />;
    })}
  </g>
);

/** A small Oswald name label on an inked paper plate that pops in at `at` (beat-local). */
export const NameTag: React.FC<{ f: number; at: number; x: number; y: number; title: string; sub?: string; rotateDeg?: number }> = ({
  f,
  at,
  x,
  y,
  title,
  sub,
  rotateDeg = -3,
}) => {
  const t = f - at;
  if (t < 0) return null;
  const p = spring({ frame: t, fps: 30, config: { damping: 11, stiffness: 200, mass: 0.6 } });
  const w = Math.max(title.length * 34, (sub?.length ?? 0) * 19) + 60;
  const h = sub ? 118 : 80;
  return (
    <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${p})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={ink.outline} transform="translate(7,8)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
      <text x={0} y={sub ? -4 : 20} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={56} letterSpacing={3} fill={ink.navy}>
        {title}
      </text>
      {sub && (
        <text x={0} y={40} textAnchor="middle" fontFamily={bodyFont} fontWeight={500} fontSize={30} letterSpacing={4} fill={ink.brick}>
          {sub}
        </text>
      )}
    </g>
  );
};

/** Little inked music notes rising and drifting from (x, y) from `at` on (the hunting-horn fanfare). */
export const Notes: React.FC<{ f: number; at: number; x: number; y: number; n?: number; dir?: 1 | -1 }> = ({ f, at, x, y, n = 4, dir = 1 }) => {
  const t = f - at;
  if (t < 0) return null;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const tt = t - i * 7;
        if (tt < 0 || tt > 50) return null;
        const k = tt / 50;
        const nx = x + dir * (30 + tt * 2.6) + Math.sin(tt / 5 + i) * 10;
        const ny = y - tt * 3.2 - i * 6;
        const op = k < 0.8 ? 1 : (1 - k) / 0.2;
        const s = 1 + (i % 2) * 0.2;
        return (
          <g key={i} opacity={op} transform={`translate(${nx},${ny}) scale(${s}) rotate(${-10 + i * 8})`}>
            <ellipse cx={0} cy={0} rx={11} ry={8} fill={ink.outline} transform="rotate(-20)" />
            <path d="M9,-2 L9,-44 Q20,-38 24,-26" fill="none" stroke={ink.outline} strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};
