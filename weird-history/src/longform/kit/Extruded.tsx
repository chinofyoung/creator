import React from "react";
import { titleFont } from "../../kit/fonts";
import { ink } from "../../kit/palette";

/** Approximate Anton advance per uppercase glyph, in em (used to size textLength). */
export const ANTON_EM = 0.44;

/** Natural Anton width of `text` at `size`, capped at `max`. */
export const antonLen = (text: string, size: number, max: number) => Math.min(max, text.length * size * ANTON_EM);

/**
 * The kit's extruded poster word: mustard Anton over an off-black outline step and a brick drop,
 * as in kit/TitleCard and kit/EndCard. Anchored by centre x and baseline y.
 */
export const ExtrudedText: React.FC<{
  text: string;
  x: number;
  y: number;
  size: number;
  len: number;
  fill?: string;
  depth?: number;
}> = ({ text, x, y, size, len, fill = ink.mustard, depth = 1 }) => {
  const layer = (f: string, dx: number, dy: number, stroke: string, sw: number) => (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontFamily={titleFont}
      fontSize={size}
      textLength={len}
      lengthAdjust="spacingAndGlyphs"
      fill={f}
      stroke={stroke}
      strokeWidth={sw}
      strokeLinejoin="round"
      paintOrder="stroke"
      transform={`translate(${dx},${dy})`}
    >
      {text}
    </text>
  );
  return (
    <g>
      {layer(ink.brick, 15 * depth, 16 * depth, ink.brick, 11 * depth)}
      {layer(ink.outline, 7.5 * depth, 8.5 * depth, ink.outline, 22 * depth)}
      {layer(fill, 0, 0, ink.outline, 8 * depth)}
    </g>
  );
};

/** Brick ribbon banner with paper rules and Anton lettering, centred on (cx, cy). */
export const Ribbon: React.FC<{ text: string; cx: number; cy: number; w: number; h?: number; size?: number }> = ({
  text,
  cx,
  cy,
  w,
  h = 132,
  size = 78,
}) => {
  const l = cx - w / 2;
  const r = cx + w / 2;
  const t = cy - h / 2;
  const b = cy + h / 2;
  const notch = 30;
  const d = `M${l},${t + 6} L${r},${t - 6} L${r - notch},${cy} L${r},${b + 6} L${l},${b - 6} L${l + notch},${cy}Z`;
  const tl = Math.min(w - 160, text.length * size * ANTON_EM * 1.15);
  return (
    <g>
      <path d={d} fill={ink.outline} transform="translate(8,9)" />
      <path d={d} fill={ink.brick} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M${l + 56},${t + 16} L${r - 56},${t + 6} M${l + 56},${b - 6} L${r - 56},${b + 4}`} stroke={ink.paper} strokeWidth={3} opacity={0.8} />
      <text
        x={cx}
        y={cy + size * 0.36}
        textAnchor="middle"
        fontFamily={titleFont}
        fontSize={size}
        fill={ink.paper}
        textLength={tl}
        lengthAdjust="spacingAndGlyphs"
        letterSpacing={4}
      >
        {text}
      </text>
    </g>
  );
};

/** Split a title into balanced lines (explicit "\n" wins). */
export const wrapTitle = (title: string, maxChars: number): string[] => {
  if (title.includes("\n")) return title.split("\n").map((s) => s.trim());
  const words = title.trim().split(/\s+/);
  const total = title.length;
  const n = Math.max(1, Math.ceil(total / maxChars));
  const target = total / n;
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && next.length > target + 2 && lines.length < n - 1) {
      lines.push(cur);
      cur = w;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
};
