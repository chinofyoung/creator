import React from "react";
import { interpolate } from "remotion";
import { ink } from "../../../../kit/palette";
import { bodyFont, titleFont } from "../../../../kit/fonts";
import { enter } from "../../../ep01/scenes/parts/Backdrop";

/**
 * A price tag hung on a string from (x, y): the string runs (dx, dy) to the tag's hole and
 * the tag hangs off to `side`. Pops in at `at` (beat-local) and swings to rest about the
 * attach point. The tag is about 220 x 80 px at scale 1.
 */
export const SwingTag: React.FC<{
  f: number;
  at: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  side: "left" | "right";
  text: string;
  scale?: number;
  fill?: string;
  color?: string;
  tilt?: number;
}> = ({ f, at, x, y, dx, dy, side, text, scale = 1, fill = ink.mustard, color = ink.brick, tilt = 0 }) => {
  if (f < at) return null;
  const t = f - at;
  const p = enter(f, at, 10, 200);
  const swing = Math.sin(t * 0.32) * 18 * Math.exp(-t / 16);
  const s = interpolate(p, [0, 1], [0.3, 1]) * scale;
  const k = side === "left" ? 1 : -1;
  // hole at the origin; the pointed end sits by the hole, the body runs off to `side`
  const d = `M${32 * k},0 L${-12 * k},-40 L${-188 * k},-40 L${-188 * k},40 L${-12 * k},40 Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${swing}) scale(${s})`}>
      <path d={`M0,0 L${dx},${dy}`} stroke={ink.outline} strokeWidth={4} />
      <g transform={`translate(${dx},${dy}) rotate(${tilt})`}>
        <path d={d} fill={ink.outline} transform="translate(7,8)" />
        <path d={d} fill={fill} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
        <circle cx={0} cy={0} r={9} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
        <text x={-100 * k} y={22} textAnchor="middle" fontFamily={titleFont} fontSize={62} fill={color}>
          {text}
        </text>
      </g>
    </g>
  );
};

/** A small Oswald name plate (cream on navy, inked), centred at (x, y). Pops in at `at`. */
export const NamePlate: React.FC<{ f: number; at: number; x: number; y: number; text: string; size?: number; rotateDeg?: number; fill?: string }> = ({
  f,
  at,
  x,
  y,
  text,
  size = 40,
  rotateDeg = -3,
  fill = ink.brick,
}) => {
  if (f < at) return null;
  const p = enter(f, at, 11, 220);
  const s = interpolate(p, [0, 1], [0.4, 1]);
  const w = text.length * size * 0.56 + 48;
  const h = size + 30;
  return (
    <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${s})`}>
      <rect x={-w / 2 + 8} y={-h / 2 + 9} width={w} height={h} rx={10} fill={ink.outline} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={fill} stroke={ink.outline} strokeWidth={6} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={2} fill={ink.paper}>
        {text}
      </text>
    </g>
  );
};

/** A gold coin with an "F" (franc), centred at (x, y), radius r. */
export const Coin: React.FC<{ x: number; y: number; r?: number; rotateDeg?: number }> = ({ x, y, r = 30, rotateDeg = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rotateDeg})`}>
    <circle cx={4} cy={5} r={r} fill={ink.outline} />
    <circle r={r} fill={ink.mustard} stroke={ink.outline} strokeWidth={Math.max(3, r * 0.16)} />
    <circle r={r * 0.68} fill="none" stroke={ink.outline} strokeWidth={Math.max(2, r * 0.08)} />
    <text x={0} y={r * 0.36} textAnchor="middle" fontFamily={titleFont} fontSize={r * 1.0} fill={ink.brick}>
      F
    </text>
  </g>
);
