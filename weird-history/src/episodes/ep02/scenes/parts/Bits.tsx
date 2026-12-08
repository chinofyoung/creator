import React from "react";
import { interpolate } from "remotion";
import { ink } from "../../../../kit/palette";
import { titleFont } from "../../../../kit/fonts";
import { enter } from "../../../ep01/scenes/parts/Backdrop";

/** A small cream envelope with a brick wax seal, centred at (x, y); about 150 x 96 at scale 1. */
export const Envelope: React.FC<{ x: number; y: number; scale?: number; rotateDeg?: number }> = ({ x, y, scale = 1, rotateDeg = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${scale})`}>
    <rect x={-75 + 7} y={-48 + 8} width={150} height={96} rx={6} fill={ink.outline} />
    <rect x={-75} y={-48} width={150} height={96} rx={6} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
    <rect x={-75} y={-48} width={150} height={96} rx={6} fill="url(#ht-khaki)" opacity={0.3} />
    <path d="M-72,-44 L0,8 L72,-44" fill="none" stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-72,44 L-22,-6 M72,44 L22,-6" stroke={ink.outline} strokeWidth={3} opacity={0.5} />
    <circle cx={0} cy={8} r={15} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
  </g>
);

/**
 * An inked speech bubble with `text` (Anton), centred at (x, y), its tail pointing to (tx, ty).
 * Pops in at `at` (beat-local).
 */
export const SpeechBubble: React.FC<{
  f: number;
  at: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  text: string;
  w?: number;
  h?: number;
  size?: number;
  color?: string;
  rotateDeg?: number;
}> = ({ f, at, x, y, tx, ty, text, w = 360, h = 150, size = 76, color = ink.brick, rotateDeg = -4 }) => {
  if (f < at) return null;
  const p = enter(f, at, 9, 220);
  const s = interpolate(p, [0, 1], [0.3, 1]);
  const rx = w / 2;
  const ry = h / 2;
  // tail base on the bubble rim, toward the target
  const a = Math.atan2(ty - y, tx - x);
  const b0 = [Math.cos(a - 0.28) * rx * 0.9, Math.sin(a - 0.28) * ry * 0.9];
  const b1 = [Math.cos(a + 0.28) * rx * 0.9, Math.sin(a + 0.28) * ry * 0.9];
  const tail = `M${b0[0]},${b0[1]} L${tx - x},${ty - y} L${b1[0]},${b1[1]} Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${s})`}>
      <g transform="translate(8,9)" fill={ink.outline}>
        <ellipse rx={rx} ry={ry} />
        <path d={tail} />
      </g>
      <path d={tail} fill={ink.paper} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
      <ellipse rx={rx} ry={ry} fill={ink.paper} stroke={ink.outline} strokeWidth={8} />
      <path d={tail} fill={ink.paper} transform="scale(0.94)" />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={titleFont} fontSize={size} letterSpacing={2} fill={color}>
        {text}
      </text>
    </g>
  );
};

/** A four-point twinkle star (mustard by default, inked, with an offset shadow), centred at (x, y), radius r. */
export const Twinkle: React.FC<{ x: number; y: number; r: number; rotateDeg?: number; fill?: string }> = ({ x, y, r, rotateDeg = 0, fill = ink.mustard }) => {
  const k = r * 0.26;
  const d = `M0,${-r} Q${k},${-k} ${r},0 Q${k},${k} 0,${r} Q${-k},${k} ${-r},0 Q${-k},${-k} 0,${-r} Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${rotateDeg})`}>
      <path d={d} fill={ink.outline} transform="translate(5,6)" />
      <path d={d} fill={fill} stroke={ink.outline} strokeWidth={Math.max(3, r * 0.12)} strokeLinejoin="round" />
    </g>
  );
};

/**
 * A plate sign hung on two strings from (x, y) (strings meet the plate `drop` px below).
 * `text` in Anton brick on cream with a brick inner rule. Pops in at `at` and swings to rest.
 */
export const HangingSign: React.FC<{ f: number; at: number; x: number; y: number; text: string; drop?: number; size?: number; spread?: number }> = ({
  f,
  at,
  x,
  y,
  text,
  drop = 70,
  size = 48,
  spread = 60,
}) => {
  if (f < at) return null;
  const t = f - at;
  const p = enter(f, at, 10, 200);
  const swing = Math.sin(t * 0.3) * 14 * Math.exp(-t / 18);
  const s = interpolate(p, [0, 1], [0.3, 1]);
  const w = text.length * size * 0.5 + 56;
  const h = size + 34;
  return (
    <g transform={`translate(${x},${y}) rotate(${swing}) scale(${s})`}>
      <path d={`M${-spread / 2},0 L${-w / 2 + 24},${drop} M${spread / 2},0 L${w / 2 - 24},${drop}`} stroke={ink.outline} strokeWidth={5} />
      <circle r={9} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
      <g transform={`translate(0,${drop})`}>
        <rect x={-w / 2 + 8} y={9} width={w} height={h} rx={6} fill={ink.outline} />
        <rect x={-w / 2} y={0} width={w} height={h} rx={6} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
        <rect x={-w / 2 + 10} y={10} width={w - 20} height={h - 20} rx={3} fill="none" stroke={ink.brick} strokeWidth={4} />
        <text x={0} y={h / 2 + size * 0.36} textAnchor="middle" fontFamily={titleFont} fontSize={size} letterSpacing={2} fill={ink.brick}>
          {text}
        </text>
      </g>
    </g>
  );
};
