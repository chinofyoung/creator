import React from "react";
import { spring } from "remotion";
import { bodyFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";

/**
 * Beat 9's flashback pieces: an inked vintage card with a clipped scene inside, a thought bubble,
 * a carrot and a coin. SVG, screen coordinates.
 */

/** A paper card (brick double rule, off-register shadow) whose children are clipped to its inside. */
export const FlashCard: React.FC<{ id: string; x: number; y: number; w: number; h: number; rotateDeg?: number; children: React.ReactNode }> = ({
  id,
  x,
  y,
  w,
  h,
  rotateDeg = 0,
  children,
}) => (
  <g transform={`rotate(${rotateDeg} ${x + w / 2} ${y + h / 2})`}>
    <defs>
      <clipPath id={id}>
        <rect x={x + 22} y={y + 22} width={w - 44} height={h - 44} />
      </clipPath>
    </defs>
    <rect x={x + 14} y={y + 16} width={w} height={h} rx={10} fill={ink.outline} />
    <rect x={x} y={y} width={w} height={h} rx={10} fill={ink.paper} stroke={ink.outline} strokeWidth={8} />
    <g clipPath={`url(#${id})`}>
      <rect x={x} y={y} width={w} height={h} fill={ink.paper} />
      {children}
      {/* a sepia wash over the memory */}
      <rect x={x} y={y} width={w} height={h} fill="url(#ht-mustard)" opacity={0.22} />
    </g>
    <rect x={x + 22} y={y + 22} width={w - 44} height={h - 44} fill="none" stroke={ink.outline} strokeWidth={6} />
    <rect x={x + 12} y={y + 12} width={w - 24} height={h - 24} rx={6} fill="none" stroke={ink.brick} strokeWidth={4} />
  </g>
);

/** A brick tab with an Oswald label, sitting on a card's top edge. Left x, baseline-ish centre y. */
export const CardTab: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => {
  const w = text.length * 26 + 50;
  return (
    <g>
      <path d={`M${x + 6},${y + 34} L${x + 18},${y - 30} L${x + w - 18},${y - 30} L${x + w - 6},${y + 34}Z`} fill={ink.outline} transform="translate(6,6)" />
      <path d={`M${x + 6},${y + 34} L${x + 18},${y - 30} L${x + w - 18},${y - 30} L${x + w - 6},${y + 34}Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
      <text x={x + w / 2} y={y + 14} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={40} letterSpacing={5} fill={ink.paper}>
        {text}
      </text>
    </g>
  );
};

/** A carrot lying at an angle: mustard root with brick bands, khaki leaves. Centre (x, y), ~1 = 150 px long. */
export const Carrot: React.FC<{ x: number; y: number; scale?: number; rotateDeg?: number }> = ({ x, y, scale = 1, rotateDeg = -35 }) => (
  <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${scale})`}>
    <path d="M-50,-8 Q-62,-30 -70,-46 M-50,0 Q-74,-8 -92,-6 M-50,6 Q-70,22 -84,36" stroke={ink.outline} strokeWidth={16} strokeLinecap="round" fill="none" />
    <path d="M-50,-8 Q-62,-30 -70,-46 M-50,0 Q-74,-8 -92,-6 M-50,6 Q-70,22 -84,36" stroke={ink.khaki} strokeWidth={8} strokeLinecap="round" fill="none" />
    <path d="M-52,-22 Q-40,-28 -20,-24 L80,-2 Q90,0 80,4 L-20,26 Q-40,30 -52,22 Q-60,0 -52,-22Z" fill={ink.outline} transform="translate(5,6)" />
    <path d="M-52,-22 Q-40,-28 -20,-24 L80,-2 Q90,0 80,4 L-20,26 Q-40,30 -52,22 Q-60,0 -52,-22Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-52,-22 Q-40,-28 -20,-24 L80,-2 Q90,0 80,4 L-20,26 Q-40,30 -52,22 Q-60,0 -52,-22Z" fill="url(#ht-brick)" opacity={0.45} />
    <path d="M-24,-18 L-20,-6 M0,-14 L4,-2 M26,-8 L28,0 M-14,22 L-10,12 M14,14 L16,6" stroke={ink.outline} strokeWidth={4} strokeLinecap="round" />
  </g>
);

/**
 * A thought bubble that pops in at `at`: a puffy cloud centred (x, y) of radius r, with a trail of
 * three shrinking puffs down to (tx, ty) (the thinker's head). Children are drawn inside, centred.
 */
export const ThoughtBubble: React.FC<{ f: number; at: number; x: number; y: number; r: number; tx: number; ty: number; children?: React.ReactNode }> = ({
  f,
  at,
  x,
  y,
  r,
  tx,
  ty,
  children,
}) => {
  const t = f - at;
  if (t < 0) return null;
  const pop = (d: number) => spring({ frame: t - d, fps: 30, config: { damping: 10, stiffness: 220, mass: 0.6 } });
  const lobes = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2;
    return [x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.62, r * 0.42] as const;
  });
  const cloud = (fill: string, sw: number, dx = 0, dy = 0) => (
    <g transform={`translate(${dx},${dy})`}>
      {lobes.map(([cx, cy, rr], i) => (
        <circle key={i} cx={cx} cy={cy} r={rr} fill={fill} stroke={ink.outline} strokeWidth={sw} />
      ))}
      <ellipse cx={x} cy={y} rx={r * 0.85} ry={r * 0.68} fill={fill} />
    </g>
  );
  const trail = [0.3, 0.55, 0.78].map((k, i) => {
    const s = pop(i * 2);
    const cx = tx + (x - tx) * k;
    const cy = ty + (y - ty) * k + r * 0.3 * k;
    const rr = (10 + i * 7) * (r / 120) * s;
    return <circle key={i} cx={cx} cy={cy} r={rr} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />;
  });
  const s = pop(6);
  return (
    <g>
      {trail}
      <g transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>
        {cloud(ink.outline, 0, 8, 9)}
        {cloud(ink.paper, 12)}
        {cloud(ink.paper, 0)}
        {children}
      </g>
    </g>
  );
};

/** A small mustard coin, face-on (squash with `spin` 0..1 for a flip). */
export const Coin: React.FC<{ x: number; y: number; r?: number; spin?: number }> = ({ x, y, r = 16, spin = 0 }) => {
  const sx = Math.max(0.15, Math.abs(Math.cos(spin * Math.PI * 2)));
  return (
    <g transform={`translate(${x},${y}) scale(${sx},1)`}>
      <circle r={r} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
      <circle r={r * 0.6} fill="none" stroke={ink.outline} strokeWidth={2.5} opacity={0.6} />
    </g>
  );
};
