import React from "react";
import { spring } from "remotion";
import { bodyFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";

/** The jagged split-screen seam: a thick ink zig-zag with a paper core, matching the beat 2 clip paths. */
export const Divider: React.FC<{ mid: number }> = ({ mid }) => {
  const d = `M${mid + 30},-20 L${mid - 20},640 L${mid + 30},1180 L${mid - 30},1940`;
  return (
    <g fill="none" strokeLinejoin="miter">
      <path d={d} stroke={ink.outline} strokeWidth={30} transform="translate(6,0)" opacity={0.6} />
      <path d={d} stroke={ink.outline} strokeWidth={26} />
      <path d={d} stroke={ink.paper} strokeWidth={10} />
    </g>
  );
};

/** A lightning-bolt glare from (x0,y) toward (x1,y): t 0..1 grows it from both ends to the middle. */
export const GlareBeams: React.FC<{ x0: number; x1: number; y: number; t: number; f: number }> = ({ x0, x1, y, t, f }) => {
  if (t <= 0) return null;
  const mid = (x0 + x1) / 2;
  const bolt = (from: number, to: number, color: string, phase: number) => {
    const n = 5;
    const pts: string[] = [];
    for (let i = 0; i <= n; i++) {
      const u = (i / n) * t;
      const x = from + (to - from) * u;
      const jag = i === 0 ? 0 : (i % 2 ? -1 : 1) * (12 + 6 * Math.sin(f * 1.3 + phase + i));
      pts.push(`${x.toFixed(1)},${(y + jag).toFixed(1)}`);
    }
    const d = `M${pts.join(" L")}`;
    return (
      <g>
        <path d={d} stroke={ink.outline} strokeWidth={20} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d={d} stroke={color} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      </g>
    );
  };
  const spark = t >= 1;
  const r = 34 + 8 * Math.sin(f * 1.7);
  return (
    <g>
      {bolt(x0, mid, ink.mustard, 0)}
      {bolt(x1, mid, ink.brick, 2)}
      {spark && (
        <g transform={`translate(${mid},${y}) rotate(${(f * 9) % 360})`}>
          <path
            d={Array.from({ length: 16 })
              .map((_, i) => {
                const a = (i / 16) * Math.PI * 2;
                const rr = i % 2 ? r * 0.45 : r;
                return `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`;
              })
              .join(" ") + "Z"}
            fill={ink.paper}
            stroke={ink.outline}
            strokeWidth={6}
            strokeLinejoin="round"
          />
        </g>
      )}
    </g>
  );
};

/**
 * A rubber stamp that thumps on like the kit Stamp (1.6 → 1 with a shake), but inked: the coloured
 * letters and frame carry an outline, so a mustard stamp still reads on paper. SVG, centre (x, y).
 */
export const InkedStamp: React.FC<{ f: number; at: number; text: string; x: number; y: number; color?: string; size?: number; rotateDeg?: number; plate?: boolean }> = ({
  f,
  at,
  text,
  x,
  y,
  color = ink.mustard,
  size = 160,
  rotateDeg = -12,
  plate = false,
}) => {
  const t = f - at;
  if (t < 0) return null;
  const p = spring({ frame: t, fps: 30, config: { damping: 12, stiffness: 260, mass: 0.6 } });
  const sc = 1.6 - 0.6 * p;
  const shake = t < 8 ? Math.sin(t * 3.1) * (8 - t) * 0.5 : 0;
  const w = text.length * size * 0.62 + 70;
  const h = size + 50;
  const op = Math.min(1, t / 3);
  return (
    <g opacity={op} transform={`translate(${x + shake},${y - shake * 0.6}) rotate(${rotateDeg}) scale(${sc})`}>
      {plate && <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={12} fill={ink.outline} transform="translate(9,10)" />}
      {plate && <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={12} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="none" stroke={ink.outline} strokeWidth={22} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="none" stroke={color} strokeWidth={12} />
      <rect x={-w / 2 + 20} y={-h / 2 + 20} width={w - 40} height={h - 40} rx={6} fill="none" stroke={color} strokeWidth={4} />
      <text
        x={0}
        y={size * 0.36}
        textAnchor="middle"
        fontFamily={bodyFont}
        fontWeight={700}
        fontSize={size}
        letterSpacing={6}
        fill={color}
        stroke={ink.outline}
        strokeWidth={9}
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        {text}
      </text>
    </g>
  );
};
