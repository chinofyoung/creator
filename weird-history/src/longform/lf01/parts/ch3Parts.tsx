import React from "react";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { JungleLayer } from "../../../kit/figures/JungleProps";

/** Chapter 3 set pieces: the beach camp, leaf shelters, rain, rowing boats, a grey sea, newspapers. World units. */

const W = 7;
const OFF = 3.5;

/** Deterministic 0..1 noise. */
export const nz = (i: number, salt = 0) => {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/**
 * The Poyais beach, looking along the coast: sky, sea to the horizon (right), a jungle wall (left), sand in front
 * with tufts, driftwood and pools so the sand never reads as a flat khaki slab. World x0..x1, 0..1080+.
 * `grey` 0..1 washes it toward the rainy season (paper over navy).
 */
export const Beach: React.FC<{ x0: number; x1: number; horizon?: number; shore?: number; t: number; grey?: number; jungleFrom?: number; jungleTo?: number }> = ({
  x0,
  x1,
  horizon = 420,
  shore = 640,
  t,
  grey = 0,
  jungleFrom,
  jungleTo = 900,
}) => {
  const jf = jungleFrom ?? x0;
  const wd = x1 - x0;
  return (
    <g>
      <rect x={x0} y={-300} width={wd} height={horizon + 300} fill={ink.paper} />
      <rect x={x0} y={-300} width={wd} height={horizon + 300} fill="url(#ht-khaki)" opacity={0.3 + grey * 0.4} />
      <rect x={x0} y={horizon} width={wd} height={shore - horizon + 40} fill={ink.navy} />
      <rect x={x0} y={horizon} width={wd} height={shore - horizon + 40} fill="url(#ht-navy)" opacity={0.6} />
      {Array.from({ length: 6 }, (_, i) => {
        const yy = horizon + 24 + i * ((shore - horizon) / 6);
        const ph = (t * (0.5 + (i % 3) * 0.2) + i * 71) % 260;
        return <path key={i} d={`M${x0 - 260 + ph},${yy} ` + Array.from({ length: Math.ceil(wd / 260) + 2 }, () => `l80,0 m180,0`).join(" ")} stroke={ink.paper} strokeWidth={4} opacity={0.3} />;
      })}
      <path d={`M${x0},${horizon} L${x1},${horizon}`} stroke={ink.outline} strokeWidth={6} />
      {/* far headland */}
      <JungleLayer x={x1 - 260} y={horizon + 18} width={700} depth={1} sway={t / 90} scale={0.45} seed={4} />
      {/* jungle wall behind the beach */}
      <JungleLayer x={(jf + jungleTo) / 2} y={shore + 20} width={jungleTo - jf} depth={0.5} sway={t / 90} scale={0.9} seed={11} />
      {/* surf line and sand */}
      <path d={`M${x0},${shore + 10} Q${x0 + wd * 0.3},${shore - 14} ${x0 + wd * 0.55},${shore + 4} T${x1},${shore}`} stroke={ink.paper} strokeWidth={10} fill="none" opacity={0.7} />
      <Plate d={`M${x0},${shore + 20} Q${x0 + wd * 0.3},${shore - 4} ${x0 + wd * 0.55},${shore + 14} T${x1},${shore + 10} L${x1},1400 L${x0},1400Z`} fill={ink.khaki} w={W} off={0} ht="ht-mustard" htOpacity={0.35} />
      {/* sand texture: ripples, pools, driftwood, tufts */}
      {Array.from({ length: Math.ceil(wd / 140) }, (_, i) => {
        const x = x0 + i * 140 + nz(i, 1) * 80;
        const y = shore + 70 + nz(i, 2) * 330;
        return <path key={`r${i}`} d={`M${x},${y} q30,-10 60,0 t60,0`} stroke={ink.outline} strokeWidth={4} fill="none" opacity={0.3} />;
      })}
      {Array.from({ length: Math.ceil(wd / 420) }, (_, i) => {
        const x = x0 + 120 + i * 420 + nz(i, 3) * 160;
        const y = shore + 170 + nz(i, 4) * 260;
        return i % 2 ? (
          <path key={`d${i}`} d={`M${x - 90},${y} Q${x},${y - 20} ${x + 90},${y - 6} M${x + 20},${y - 14} l30,-34`} stroke={ink.outline} strokeWidth={14} strokeLinecap="round" fill="none" />
        ) : (
          <g key={`g${i}`}>
            {[-24, 0, 22].map((dx, j) => (
              <path key={j} d={`M${x + dx - 10},${y} L${x + dx},${y - 40 - j * 8} L${x + dx + 10},${y}Z`} fill={ink.navy2} stroke={ink.outline} strokeWidth={4} strokeLinejoin="round" />
            ))}
          </g>
        );
      })}
      {grey > 0 && <rect x={x0} y={-300} width={wd} height={1800} fill={ink.navy} opacity={grey * 0.35} />}
    </g>
  );
};

/** Canvas A-frame tent, base centre. ≈ 300 × 200 at s 1. */
export const Tent: React.FC<{ x: number; y: number; s?: number; flap?: number }> = ({ x, y, s = 1, flap = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Plate d="M-150,0 L0,-190 L150,0Z" fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.6} />
    <path d={`M0,-190 L0,0 M0,-190 L${-40 - flap * 20},0`} stroke={ink.outline} strokeWidth={5} />
    <path d="M-40,0 L0,-120 L40,0Z" fill={ink.outline} opacity={0.75} />
    <path d="M0,-190 L0,-230 M-150,0 l-30,10 M150,0 l30,10" stroke={ink.outline} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/**
 * A rough A-frame hut of branches thatched with palm leaves, base centre. `poles` 0..1 raises the frame; `leaves`
 * 0..1 lays the thatch on, row by row from the ground up. ≈ 360 × 260 at s 1.
 */
export const Shelter: React.FC<{ x: number; y: number; s?: number; poles?: number; leaves?: number; flip?: boolean; t?: number }> = ({
  x,
  y,
  s = 1,
  poles = 1,
  leaves = 1,
  flip,
  t = 0,
}) => {
  const ROWS = 6;
  const H = 230;
  const HW = 175;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      {poles > 0 && (
        <g transform={`translate(0,${(1 - poles) * 40}) scale(1,${poles})`} opacity={Math.min(1, poles * 2)}>
          <path d={`M${-HW},0 L22,${-H - 40} M${HW},0 L-22,${-H - 40} M${-HW * 0.55},${-H * 0.45} L${HW * 0.55},${-H * 0.45}`} stroke={ink.outline} strokeWidth={16} strokeLinecap="round" />
          <path d={`M${-HW},0 L22,${-H - 40} M${HW},0 L-22,${-H - 40} M${-HW * 0.55},${-H * 0.45} L${HW * 0.55},${-H * 0.45}`} stroke={ink.khaki} strokeWidth={7} strokeLinecap="round" />
        </g>
      )}
      {Array.from({ length: ROWS }, (_, r) => {
        const p = Math.max(0, Math.min(1, leaves * ROWS - r));
        if (p <= 0) return null;
        const y0 = -r * (H / ROWS) - 6;
        const hw = HW * (1 - (r * (H / ROWS)) / H) + 8;
        const n = Math.max(2, Math.round(hw / 26));
        const sw = Math.sin(t / 25 + r) * 1.5;
        return (
          <g key={r} opacity={Math.min(1, p * 1.5)} transform={`translate(0,${(1 - p) * -24}) rotate(${sw} 0 ${y0})`}>
            {Array.from({ length: n }, (_, i) => {
              const lx = -hw + (i + 0.5) * ((2 * hw) / n);
              const top = y0 - H / ROWS - 14;
              return (
                <path
                  key={i}
                  d={`M${lx - 20},${top} Q${lx - 30},${y0 - 10} ${lx},${y0 + 6} Q${lx + 30},${y0 - 10} ${lx + 20},${top} Q${lx},${top + 10} ${lx - 20},${top}Z`}
                  fill={(i + r) % 3 === 0 ? ink.khaki : (i + r) % 3 === 1 ? ink.navy2 : ink.navy}
                  stroke={ink.outline}
                  strokeWidth={4}
                  strokeLinejoin="round"
                />
              );
            })}
          </g>
        );
      })}
      {leaves > 0.5 && <path d="M-36,0 L0,-84 L36,0Z" fill={ink.outline} opacity={Math.min(1, (leaves - 0.5) * 4) * 0.85} />}
    </g>
  );
};

/** Slanted rain streaks over a box, falling with t (frame). density ≈ streaks per 100 px of width. */
export const Rain: React.FC<{ x0: number; y0: number; w: number; h: number; t: number; density?: number; opacity?: number; len?: number }> = ({
  x0,
  y0,
  w,
  h,
  t,
  density = 4,
  opacity = 0.5,
  len = 90,
}) => {
  const n = Math.round((w / 100) * density);
  return (
    <g opacity={opacity}>
      {Array.from({ length: n }, (_, i) => {
        const speed = 34 + nz(i, 5) * 14;
        const x = x0 + nz(i, 6) * w;
        const y = y0 + ((nz(i, 7) * h + t * speed) % h);
        return <path key={i} d={`M${x},${y} l-${len * 0.25},${len}`} stroke={ink.paper} strokeWidth={4} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** A ship's rowing boat with oarsmen and passengers (tiny figures, seen from afar), waterline centre. */
export const RowBoat: React.FC<{ x: number; y: number; s?: number; row: number; people?: number; facing?: 1 | -1 }> = ({ x, y, s = 1, row, people = 4, facing = 1 }) => {
  const a = Math.sin(row * Math.PI * 2);
  return (
    <g transform={`translate(${x},${y}) scale(${s * facing},${s})`}>
      {Array.from({ length: people }, (_, i) => {
        const px = -70 + i * (140 / Math.max(1, people - 1));
        return (
          <g key={i}>
            <rect x={px - 9} y={-50} width={18} height={30} rx={6} fill={i % 2 ? ink.navy2 : ink.khaki} stroke={ink.outline} strokeWidth={4} />
            <circle cx={px} cy={-60} r={10} fill={ink.skin} stroke={ink.outline} strokeWidth={4} />
            {i % 2 === 0 && <path d={`M${px - 14},${-66} L${px + 14},${-66} L${px + 8},${-76} L${px - 8},${-76}Z`} fill={ink.outline} />}
          </g>
        );
      })}
      {[-30, 30].map((ox) => (
        <path key={ox} d={`M${ox},-28 L${ox - 40 - a * 26},${10 + Math.abs(a) * 6}`} stroke={ink.outline} strokeWidth={6} strokeLinecap="round" />
      ))}
      <Plate d="M-120,-30 L120,-30 Q110,6 80,12 L-90,12 Q-118,0 -120,-30Z" fill={ink.brick} w={W * 0.8} off={0} />
      <path d="M-160,14 q20,-8 40,0 M120,14 q20,-8 40,0" stroke={ink.paper} strokeWidth={4} fill="none" opacity={0.6} />
    </g>
  );
};

/** A grey sea and sky (paper washed over navy): horizon, low sun disc, slow swell. World 0..w. */
export const GreySea: React.FC<{ w: number; h: number; horizon: number; t: number; sun?: boolean; sunX?: number }> = ({ w, h, horizon, t, sun = true, sunX = 0.7 }) => (
  <g>
    <rect x={-400} y={-400} width={w + 800} height={horizon + 400} fill={ink.paper} />
    <rect x={-400} y={-400} width={w + 800} height={horizon + 400} fill="url(#ht-navy)" opacity={0.28} />
    {sun && <circle cx={w * sunX} cy={horizon - 70} r={70} fill={ink.paper} stroke={ink.outline} strokeWidth={5} opacity={0.8} />}
    {[0.25, 0.55].map((u, i) => (
      <path key={i} d={`M${-400 + ((t * 0.2 * (i + 1)) % 400)},${horizon * u} q300,-30 600,0 t600,0 t600,0 t600,0`} stroke={ink.navy} strokeWidth={22} fill="none" opacity={0.12} strokeLinecap="round" />
    ))}
    <rect x={-400} y={horizon} width={w + 800} height={h - horizon + 400} fill={ink.navy} />
    <rect x={-400} y={horizon} width={w + 800} height={h - horizon + 400} fill={ink.paper} opacity={0.22} />
    <rect x={-400} y={horizon} width={w + 800} height={h - horizon + 400} fill="url(#ht-navy)" opacity={0.5} />
    {Array.from({ length: 12 }, (_, i) => {
      const yy = horizon + 20 + i * i * 6.5;
      const ph = (t * (0.4 + (i % 3) * 0.15) + i * 61) % 300;
      return <path key={i} d={`M${-400 + ph},${yy} ` + Array.from({ length: Math.ceil((w + 800) / 300) + 2 }, () => `l${60 + i * 6},0 m${240 - i * 6},0`).join(" ")} stroke={ink.paper} strokeWidth={3 + i * 0.3} opacity={0.3} />;
    })}
    <path d={`M-400,${horizon} L${w + 400},${horizon}`} stroke={ink.outline} strokeWidth={5} />
  </g>
);

/** A folded broadsheet front page, centre (x,y). ≈ 560 × 760 at s 1. */
export const Newspaper: React.FC<{ x: number; y: number; s?: number; rot?: number; masthead: string; headline: string[]; date?: string; tint?: string }> = ({
  x,
  y,
  s = 1,
  rot = 0,
  masthead,
  headline,
  date = "LONDON · 1823",
  tint = ink.outline,
}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-268} y={-366} width={560} height={760} fill={ink.outline} opacity={0.45} />
    <Plate d="M-280,-380 L280,-380 L280,380 L-280,380Z" fill={ink.paper} w={W} off={0} ht="ht-khaki" htOpacity={0.25} />
    <text x={0} y={-300} textAnchor="middle" fontFamily={titleFont} fontSize={52} letterSpacing={3} fill={ink.outline}>
      {masthead}
    </text>
    <path d="M-250,-280 L250,-280 M-250,-240 L250,-240" stroke={ink.outline} strokeWidth={4} />
    <text x={0} y={-252} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={20} letterSpacing={6} fill={ink.outline}>
      {date}
    </text>
    {headline.map((l, i) => (
      <text key={i} x={0} y={-170 + i * 74} textAnchor="middle" fontFamily={titleFont} fontSize={64} letterSpacing={2} fill={tint}>
        {l}
      </text>
    ))}
    {Array.from({ length: 3 }, (_, c) =>
      Array.from({ length: 11 }, (_, r) => {
        const top = -170 + headline.length * 74 + 10;
        const yy = top + r * 26;
        return yy < 350 ? <path key={`${c}-${r}`} d={`M${-245 + c * 170},${yy} l${140 - (r % 4 === 3 ? 50 : 0)},0`} stroke={ink.outline} strokeWidth={6} opacity={0.4} /> : null;
      }),
    )}
    <path d="M-80,-120 L-80,350 M90,-120 L90,350" stroke={ink.outline} strokeWidth={2} opacity={0.4} transform={`translate(0,${headline.length * 74 - 60})`} />
  </g>
);

/** A wooden ship's rail (bulwark) across the frame bottom, top edge at y. */
export const Bulwark: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <g>
    <Plate d={`M${x0},${y} L${x1},${y} L${x1},${y + 400} L${x0},${y + 400}Z`} fill={ink.outline} w={W} off={0} />
    <Plate d={`M${x0},${y - 20} L${x1},${y - 20} L${x1},${y + 22} L${x0},${y + 22}Z`} fill={ink.khaki} w={W} off={0} ht="ht-khaki" htOpacity={0.5} />
    <path d={`M${x0},${y + 70} L${x1},${y + 70}`} stroke={ink.mustard} strokeWidth={14} />
    {Array.from({ length: Math.ceil((x1 - x0) / 260) }, (_, i) => (
      <circle key={i} cx={x0 + 130 + i * 260} cy={y + 150} r={18} fill={ink.navy2} stroke={ink.paper} strokeWidth={4} opacity={0.6} />
    ))}
  </g>
);

/** Covers a ship's hull below the waterline (x,y) with sea, so a sea-less SailingShip sits in the water. */
export const SeaPatch: React.FC<{ x: number; y: number; w: number; h?: number; grey?: boolean }> = ({ x, y, w, h = 40, grey = true }) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={h} fill={ink.navy} />
    {grey && <rect x={x - w / 2} y={y} width={w} height={h} fill={ink.paper} opacity={0.22} />}
    <rect x={x - w / 2} y={y} width={w} height={h} fill="url(#ht-navy)" opacity={grey ? 0.5 : 0.6} />
    <path d={`M${x - w * 0.4},${y + 8} l${w * 0.25},0 m${w * 0.15},0 l${w * 0.3},0`} stroke={ink.paper} strokeWidth={3} opacity={0.4} />
  </g>
);
