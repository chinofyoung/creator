import React from "react";
import { interpolate } from "remotion";
import { bodyFont, titleFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";

/** Props for Ep 8 beat 9: the year calendar and the holiday bunting. Screen units; need HalftoneDefs. */

const K = ink.outline;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const GRID = Array.from({ length: 21 }, (_, i) => i);

/** One wall-calendar page with a brick header and a big Anton year, its top edge at y = 0 (centre x = 0). */
const YearPage: React.FC<{ year: number }> = ({ year }) => (
  <g>
    <path d="M-220,0 L220,0 L220,400 L-220,400Z" fill={K} transform="translate(12,14)" />
    <path d="M-220,0 L220,0 L220,400 L-220,400Z" fill={ink.paper} stroke={K} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-220,0 L220,0 L220,80 L-220,80Z" fill={ink.brick} stroke={K} strokeWidth={9} strokeLinejoin="round" />
    <text x={0} y={56} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={40} fill={ink.paper} letterSpacing={8}>
      SAN JUAN
    </text>
    <text x={0} y={238} textAnchor="middle" fontFamily={titleFont} fontSize={150} fill={ink.navy} letterSpacing={4}>
      {year}
    </text>
    {GRID.map((i) => (
      <rect key={i} x={-182 + (i % 7) * 52} y={272 + Math.floor(i / 7) * 38} width={40} height={28} fill="none" stroke={K} strokeWidth={3} opacity={0.5} />
    ))}
  </g>
);

/**
 * A wall calendar hung from a nail, its top edge at (x, y), showing `from`…`to`. Year `from + i` flips up and
 * away at `flips[i]` (beat-local) over 4 frames; the last year stays.
 */
export const YearCalendar: React.FC<{ x: number; y: number; f: number; from: number; to: number; flips: number[]; scale?: number }> = ({
  x,
  y,
  f,
  from,
  to,
  flips,
  scale = 1,
}) => {
  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <path d="M-120,10 L0,-58 L120,10" stroke={K} strokeWidth={6} fill="none" />
      <circle cx={0} cy={-60} r={11} fill={K} />
      {years
        .map((yr, i) => ({ yr, i }))
        .reverse()
        .map(({ yr, i }) => {
          const at = flips[i];
          if (at === undefined || i === years.length - 1) return <YearPage key={yr} year={yr} />;
          const s = interpolate(f, [at, at + 4], [1, 0], clamp);
          if (s <= 0.02) return null;
          return (
            <g key={yr} transform={`scale(1,${s})`}>
              <YearPage year={yr} />
            </g>
          );
        })}
      {[-150, -50, 50, 150].map((rx) => (
        <rect key={rx} x={rx - 8} y={-14} width={16} height={34} rx={8} fill={ink.navy} stroke={K} strokeWidth={5} />
      ))}
    </g>
  );
};

/**
 * Holiday bunting strung from (x0, y0) to (x1, y1) with a sag, little pennants alternating navy, brick and
 * mustard. `grow` 0..1 unrolls it from the left.
 */
export const Bunting: React.FC<{ x0: number; y0: number; x1: number; y1: number; sag?: number; grow?: number; n?: number; f?: number }> = ({
  x0,
  y0,
  x1,
  y1,
  sag = 70,
  grow = 1,
  n = 11,
  f = 0,
}) => {
  if (grow <= 0) return null;
  const at = (t: number): [number, number] => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)];
  const steps = 24;
  const last = Math.max(1, Math.round(steps * grow));
  const rope = Array.from({ length: last + 1 }, (_, i) => at((i / steps) * 1)).map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)},${b.toFixed(1)}`).join(" ");
  const colors = [ink.navy, ink.brick, ink.mustard];
  return (
    <g>
      <path d={rope} stroke={K} strokeWidth={5} fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n;
        if (t > grow) return null;
        const [px, py] = at(t);
        const sway = Math.sin(f / 9 + i) * 4;
        return (
          <path
            key={i}
            d={`M${px - 20},${py} L${px + 20},${py} L${px + sway},${py + 44}Z`}
            fill={colors[i % 3]}
            stroke={K}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        );
      })}
    </g>
  );
};
