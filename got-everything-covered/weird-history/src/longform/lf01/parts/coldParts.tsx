import React from "react";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { bodyFont } from "../../../kit/fonts";

/** Cold-open set pieces: close-up hands, coin stacks, a counter, a dock. Plain world units (1 = 1 px at camera 1). */

const W = 7;
const OFF = 3.5;

/**
 * A big close-up hand coming in from off-frame. (x,y) = palm centre; `from` = where the sleeve starts.
 * cuff = sleeve colour. `open` 0 = flat palm pushing, 1 = fingers spread holding.
 */
export const BigHand: React.FC<{ x: number; y: number; from: [number, number]; cuff: string; flip?: boolean; grip?: boolean }> = ({
  x,
  y,
  from,
  cuff,
  flip,
  grip,
}) => {
  const dx = x - from[0];
  const dy = y - from[1];
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const len = Math.hypot(dx, dy);
  const s = flip ? -1 : 1;
  return (
    <g transform={`translate(${from[0]},${from[1]}) rotate(${ang})`}>
      {/* sleeve */}
      <Plate d={`M-40,-70 L${len - 120},-62 L${len - 120},62 L-40,70Z`} fill={cuff} w={W} off={OFF} ht="ht-navy" htOpacity={0.25} />
      <Plate d={`M${len - 150},-66 L${len - 100},-64 L${len - 100},64 L${len - 150},66Z`} fill={ink.paper} w={W} off={OFF} />
      {/* palm + fingers */}
      <g transform={`translate(${len},0) scale(1,${s})`}>
        <Plate d="M-110,-52 Q-40,-70 20,-50 Q60,-36 62,0 Q60,40 20,54 Q-40,70 -110,52Z" fill={ink.skin} w={W} off={OFF} />
        {(grip ? [-34, -12, 10, 32] : [-36, -12, 12, 36]).map((fy, i) => (
          <Plate
            key={i}
            d={grip ? `M40,${fy - 10} Q96,${fy - 14} 96,${fy + 2} Q92,${fy + 14} 40,${fy + 10}Z` : `M40,${fy - 11} Q128,${fy - 12} 130,${fy} Q128,${fy + 12} 40,${fy + 11}Z`}
            fill={ink.skin}
            w={W * 0.8}
            off={OFF}
          />
        ))}
        <Plate d="M-40,-50 Q10,-110 60,-104 Q74,-92 54,-80 Q20,-70 0,-40Z" fill={ink.skin} w={W * 0.8} off={OFF} />
      </g>
    </g>
  );
};

/** A stack of coins (mustard discs), base centre (x,y). */
export const CoinStack: React.FC<{ x: number; y: number; n: number; r?: number }> = ({ x, y, n, r = 64 }) => (
  <g transform={`translate(${x},${y})`}>
    {Array.from({ length: n }, (_, i) => {
      const cy = -i * 16;
      return (
        <g key={i}>
          <Plate d={`M${-r},${cy} L${-r},${cy - 14} A${r},${r * 0.32} 0 0 1 ${r},${cy - 14} L${r},${cy} A${r},${r * 0.32} 0 0 1 ${-r},${cy}Z`} fill={ink.mustard} w={W * 0.7} off={OFF * 0.6} ht="ht-khaki" htOpacity={0.4} />
        </g>
      );
    })}
    <ellipse cx={0} cy={-(n - 1) * 16 - 14} rx={r} ry={r * 0.32} fill={ink.mustard} stroke={ink.outline} strokeWidth={W * 0.7} />
    <ellipse cx={0} cy={-(n - 1) * 16 - 14} rx={r * 0.6} ry={r * 0.18} fill="none" stroke={ink.outline} strokeWidth={2.5} opacity={0.6} />
  </g>
);

/** Counter-top close-up: khaki wood with a front lip, filling the frame below y. */
export const Counter: React.FC<{ y: number; x0?: number; x1?: number }> = ({ y, x0 = -40, x1 = 1960 }) => (
  <g>
    <Plate d={`M${x0},${y} L${x1},${y} L${x1},1120 L${x0},1120Z`} fill={ink.khaki} w={W} off={OFF} ht="ht-khaki" htOpacity={0.6} />
    {[60, 150, 250].map((d, i) => (
      <path key={i} d={`M${x0},${y + d} C${x0 + 600},${y + d - 14} ${x1 - 700},${y + d + 16} ${x1},${y + d - 6}`} stroke={ink.outline} strokeWidth={3} opacity={0.3} fill="none" />
    ))}
  </g>
);

/** Back wall of an office: paper with navy wainscot and a window of light. */
export const OfficeWall: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={-40} y={-40} width={2000} height={y + 40} fill={ink.paper} />
    <rect x={-40} y={y - 260} width={2000} height={260} fill={ink.navy2} />
    <rect x={-40} y={y - 260} width={2000} height={260} fill="url(#ht-navy)" opacity={0.5} />
    <path d={`M-40,${y - 260} L1960,${y - 260}`} stroke={ink.outline} strokeWidth={W} />
    {[200, 700, 1200, 1700].map((x) => (
      <rect key={x} x={x - 150} y={y - 230} width={300} height={190} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.4} />
    ))}
  </g>
);

/** Dock: sea to the horizon, a plank quay in front (top edge at y), bollards. World x0..x1. */
export const Dock: React.FC<{ x0: number; x1: number; y: number; horizon: number; t: number }> = ({ x0, x1, y, horizon, t }) => (
  <g>
    <rect x={x0} y={-40} width={x1 - x0} height={horizon + 40} fill={ink.paper} />
    <rect x={x0} y={horizon} width={x1 - x0} height={y - horizon} fill={ink.navy} />
    <rect x={x0} y={horizon} width={x1 - x0} height={y - horizon} fill="url(#ht-navy)" opacity={0.6} />
    {Array.from({ length: 14 }, (_, i) => {
      const yy = horizon + 30 + i * ((y - horizon - 40) / 14);
      const ph = (t * (1 + (i % 3) * 0.3) + i * 37) % 160;
      return (
        <path key={i} d={`M${x0 + ph + (i % 4) * 90},${yy} ` + Array.from({ length: 12 }, (_, j) => `l60,0 m120,0`).join(" ")} stroke={ink.paper} strokeWidth={4} opacity={0.35} />
      );
    })}
    <Plate d={`M${x0},${y} L${x1},${y} L${x1},1120 L${x0},1120Z`} fill={ink.khaki} w={W} off={OFF} ht="ht-khaki" htOpacity={0.5} />
    {Array.from({ length: Math.ceil((x1 - x0) / 240) }, (_, i) => (
      <path key={i} d={`M${x0 + i * 240},${y} L${x0 + i * 240 - 30},1120`} stroke={ink.outline} strokeWidth={3} opacity={0.4} />
    ))}
    {[x0 + 140, x1 - 160].map((bx) => (
      <Plate key={bx} d={`M${bx - 26},${y + 10} L${bx - 26},${y - 50} Q${bx},${y - 72} ${bx + 26},${y - 50} L${bx + 26},${y + 10}Z`} fill={ink.outline} w={W} off={OFF} />
    ))}
  </g>
);

/** Burlap seed sack, base centre. */
export const Sack: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Plate d="M-60,0 Q-78,-60 -46,-104 L-30,-118 L30,-118 L46,-104 Q78,-60 60,0Z" fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.7} />
    <path d="M-34,-112 Q0,-100 34,-112" stroke={ink.brick} strokeWidth={8} fill="none" />
    {label && (
      <text x={0} y={-42} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} fill={ink.outline}>
        {label}
      </text>
    )}
  </g>
);

/** Comic-panel gutter: a paper strip with inked edges, at world x (a whip-pan passes over it). */
export const Gutter: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x - 22} y={-40} width={44} height={1200} fill={ink.paper} />
    <path d={`M${x - 22},-40 L${x - 22},1160 M${x + 22},-40 L${x + 22},1160`} stroke={ink.outline} strokeWidth={6} />
  </g>
);

/** Flat poster clouds drifting slowly left to right from x0 (t = frame). */
export const Clouds: React.FC<{ x0: number; t: number }> = ({ x0, t }) => (
  <g>
    {[
      [260, 150, 1],
      [900, 90, 0.8],
      [1450, 190, 1.1],
    ].map(([cx, cy, s], i) => (
      <g key={i} transform={`translate(${x0 + cx + t * 0.4 * (1 + i * 0.3)},${cy}) scale(${s})`}>
        <Plate d="M-150,30 Q-150,-10 -100,-8 Q-90,-60 -30,-52 Q10,-90 60,-50 Q120,-60 130,-6 Q170,0 160,30Z" fill={ink.paper} w={5} off={2.5} ht="ht-khaki" htOpacity={0.35} />
      </g>
    ))}
  </g>
);

/** A few gulls (inked ticks), flapping with t = frame. */
export const Gulls: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const flap = Math.sin(t / 5 + i * 1.7) * 10;
      const gx = x + i * 130 + t * 1.2 + (i % 2) * 40;
      const gy = y + (i % 3) * 50 + Math.sin(t / 20 + i) * 8;
      return <path key={i} d={`M${gx - 26},${gy - flap} Q${gx - 12},${gy - 12} ${gx},${gy} Q${gx + 12},${gy - 12} ${gx + 26},${gy - flap}`} stroke={ink.outline} strokeWidth={5} fill="none" strokeLinecap="round" />;
    })}
  </g>
);
