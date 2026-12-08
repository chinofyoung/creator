import React from "react";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { rnd, starD } from "../../figures/lfShared";
import { TinySoldier } from "./ch1Props";

/**
 * Chapter 4 Caracas pieces (world units): the Ávila range behind the city, whitewashed colonial houses with tile
 * roofs and wooden balconies, the colonial cathedral with its bell tower, festive bunting (generic, not a flag), a
 * candle, a mourning ribbon, and the funeral party carrying a draped coffin (generic drape, not a real flag).
 */

const W = 7;
const OFF = 3.5;

/** The Ávila: a long green-grey mountain wall behind Caracas, base y, from x0 to x1. */
export const Avila: React.FC<{ x0: number; x1: number; y: number; h?: number; fill?: string }> = ({ x0, x1, y, h = 420, fill = ink.khaki }) => {
  const n = 9;
  const step = (x1 - x0) / n;
  let d = `M${x0},${y} L${x0},${y - h * 0.45}`;
  for (let i = 0; i < n; i++) {
    const xa = x0 + (i + 0.5) * step;
    const xb = x0 + (i + 1) * step;
    const peak = y - h * (0.62 + rnd(i, 21) * 0.38);
    d += ` Q${xa},${peak} ${xb},${y - h * (0.45 + rnd(i, 22) * 0.2)}`;
  }
  d += ` L${x1},${y}Z`;
  return (
    <g>
      <path d={d} fill={fill} stroke={ink.outline} strokeWidth={W} strokeLinejoin="round" />
      <path d={d} fill="url(#ht-navy)" opacity={0.45} />
    </g>
  );
};

/** A whitewashed colonial house: tile roof, deep window grilles, a wooden balcony. Base centre (x,y). */
const House: React.FC<{ x: number; y: number; s: number; seed: number }> = ({ x, y, s, seed }) => {
  const w = 300 + rnd(seed, 1) * 120;
  const h = 240 + (rnd(seed, 2) > 0.5 ? 150 : 0);
  const wall = [ink.paper, ink.mustard, ink.paper, ink.khaki][seed % 4];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <Plate d={`M${-w / 2},0 L${-w / 2},${-h} L${w / 2},${-h} L${w / 2},0Z`} fill={wall} w={W} off={OFF} ht="ht-mustard" htOpacity={0.35} />
      <Plate d={`M${-w / 2 - 24},${-h + 6} L${w / 2 + 24},${-h + 6} L${w / 2 + 4},${-h - 50} L${-w / 2 - 4},${-h - 50}Z`} fill={ink.brick} w={W} off={OFF} ht="ht-brick" htOpacity={0.5} />
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M${-w / 2 + (i + 0.5) * (w / 7)},${-h + 4} L${-w / 2 + (i + 0.5) * (w / 7)},${-h - 46}`} stroke={ink.outline} strokeWidth={3} opacity={0.4} />
      ))}
      {/* door */}
      <Plate d={`M-40,0 L40,0 L40,-150 Q0,-186 -40,-150Z`} fill={ink.navy} w={W} off={OFF} />
      {/* grilled windows */}
      {[-w / 3, w / 3].map((dx) => (
        <g key={dx}>
          <rect x={dx - 34} y={-170} width={68} height={100} fill={ink.navy2} stroke={ink.outline} strokeWidth={5} />
          {[-17, 0, 17].map((gx) => (
            <path key={gx} d={`M${dx + gx},-170 L${dx + gx},-70`} stroke={ink.outline} strokeWidth={4} />
          ))}
        </g>
      ))}
      {h > 300 && (
        <g>
          <rect x={-w / 2 + 40} y={-h + 50} width={w - 80} height={14} fill={ink.navy} stroke={ink.outline} strokeWidth={4} />
          {Array.from({ length: Math.floor((w - 80) / 26) }, (_, i) => (
            <path key={i} d={`M${-w / 2 + 52 + i * 26},${-h + 64} L${-w / 2 + 52 + i * 26},${-h + 110}`} stroke={ink.navy} strokeWidth={6} />
          ))}
          <rect x={-w / 2 + 40} y={-h + 110} width={w - 80} height={12} fill={ink.navy} stroke={ink.outline} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/** A row of colonial houses from x0..x1 on base y. */
export const ColonialRow: React.FC<{ x0: number; x1: number; y: number; s?: number; seed?: number }> = ({ x0, x1, y, s = 1, seed = 0 }) => {
  const out: React.ReactNode[] = [];
  let x = x0;
  let i = 0;
  while (x < x1) {
    const w = (300 + rnd(i + seed, 1) * 120) * s;
    out.push(<House key={i} x={x + w / 2} y={y} s={s} seed={i + seed} />);
    x += w + 6;
    i++;
  }
  return <g>{out}</g>;
};

/** The colonial cathedral: a low whitewashed front with a portal and scrolled gable, and a tall bell tower to its right. */
export const CaracasCathedral: React.FC<{ x: number; y: number; s?: number; bell?: number }> = ({ x, y, s = 1, bell = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* bell tower */}
    <Plate d="M300,0 L520,0 L520,-560 L300,-560Z" fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.3} />
    <Plate d="M320,-560 L500,-560 L500,-760 L320,-760Z" fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.3} />
    <path d="M360,-590 L360,-720 Q410,-770 460,-720 L460,-590Z" fill={ink.outline} />
    <g transform={`rotate(${bell * 18} 410 -700)`}>
      <path d="M385,-690 Q385,-650 372,-628 L448,-628 Q435,-650 435,-690 Q410,-712 385,-690Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
    </g>
    <Plate d="M340,-760 L480,-760 L470,-830 L350,-830Z" fill={ink.paper} w={W} off={OFF} />
    <Plate d="M360,-830 L460,-830 L410,-930Z" fill={ink.brick} w={W} off={OFF} ht="ht-brick" htOpacity={0.4} />
    <path d="M410,-930 L410,-990 M392,-968 L428,-968" stroke={ink.outline} strokeWidth={9} strokeLinecap="round" />
    {[-180, -330, -460].map((ly) => (
      <path key={ly} d={`M300,${ly} L520,${ly}`} stroke={ink.outline} strokeWidth={5} />
    ))}
    <rect x={380} y={-300} width={60} height={90} rx={30} fill={ink.outline} />
    {/* front */}
    <Plate d="M-420,0 L300,0 L300,-380 L-420,-380Z" fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.3} />
    <Plate d="M-300,-380 L180,-380 L180,-460 Q120,-470 100,-520 L-220,-520 Q-240,-470 -300,-460Z" fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.3} />
    <circle cx={-60} cy={-450} r={34} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
    {[-380, -230, 110, 260].map((px) => (
      <rect key={px} x={px} y={-370} width={26} height={370} fill={ink.khaki} stroke={ink.outline} strokeWidth={4} opacity={0.8} />
    ))}
    <Plate d="M-150,0 L30,0 L30,-220 Q-60,-300 -150,-220Z" fill={ink.navy} w={W} off={OFF} ht="ht-navy" htOpacity={0.5} />
    {[-320, 190].map((wx) => (
      <rect key={wx} x={wx} y={-280} width={70} height={110} rx={35} fill={ink.navy2} stroke={ink.outline} strokeWidth={5} />
    ))}
    <Plate d="M-460,0 L560,0 L560,24 L-460,24Z" fill={ink.khaki} w={W * 0.8} off={0} />
  </g>
);

/** Festive bunting: a sagging line of alternating mustard / navy / brick pennants from (x0,y) to (x1,y). */
export const Bunting: React.FC<{ x0: number; x1: number; y: number; sag?: number; t: number }> = ({ x0, x1, y, sag = 80, t }) => {
  const n = Math.floor((x1 - x0) / 70);
  const at = (u: number) => [x0 + (x1 - x0) * u, y + Math.sin(Math.PI * u) * sag + Math.sin(t / 20) * 4] as const;
  const cols = [ink.mustard, ink.navy, ink.brick];
  return (
    <g>
      <path d={`M${x0},${y} Q${(x0 + x1) / 2},${y + sag * 2} ${x1},${y}`} stroke={ink.outline} strokeWidth={4} fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const [px, py] = at((i + 0.5) / n);
        const sw = Math.sin(t / 9 + i) * 6;
        return <path key={i} d={`M${px - 22},${py} L${px + 22},${py} L${px + sw},${py + 50}Z`} fill={cols[i % 3]} stroke={ink.outline} strokeWidth={4} strokeLinejoin="round" />;
      })}
    </g>
  );
};

/** A church candle on a brass stick with a flickering flame, base (x,y). */
export const Candle: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const fl = 1 + Math.sin(t / 3) * 0.08 + Math.sin(t / 1.7) * 0.05;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={0} cy={-250} r={110 * fl} fill={ink.mustard} opacity={0.16} />
      <path d="M-60,0 L60,0 L30,-30 L-30,-30Z M-10,-30 L-10,-60 L10,-60 L10,-30Z M-40,-60 L40,-60 L30,-74 L-30,-74Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-20} y={-220} width={40} height={146} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
      <path d="M0,-220 L0,-232" stroke={ink.outline} strokeWidth={4} />
      <path d={`M0,-232 Q${-14 * fl},-252 0,${-232 - 46 * fl} Q${14 * fl},-252 0,-232Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
    </g>
  );
};

/** A black mourning ribbon: a bow at (x,y) with two tails, `p` 0..1 fades/draws it in. */
export const MourningBow: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={p}>
      <path d={`M-10,10 L-60,${10 + 170 * p} L-36,${10 + 150 * p} L-20,${14 + 176 * p}Z M10,10 L60,${10 + 170 * p} L36,${10 + 150 * p} L20,${14 + 176 * p}Z`} fill={ink.outline} stroke={ink.outline} strokeWidth={4} strokeLinejoin="round" />
      <path d="M0,0 Q-70,-60 -96,-10 Q-80,40 0,0Z M0,0 Q70,-60 96,-10 Q80,40 0,0Z" fill={ink.outline} stroke={ink.paper} strokeWidth={2} opacity={0.95} />
      <circle r={16} fill={ink.outline} stroke={ink.paper} strokeWidth={2} />
    </g>
  );

/** The funeral party: six bearers (tiny soldiers) under a draped coffin, walking; base (x,y), step = frame. */
export const CoffinParty: React.FC<{ x: number; y: number; s?: number; step: number }> = ({ x, y, s = 1, step }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-150, -50, 50].map((bx, i) => (
      <TinySoldier key={`b${i}`} x={bx + 30} y={Math.abs(Math.sin(step / 9 + i)) * -4 - 14} s={0.92} coat={ink.navy2} facing={-1} />
    ))}
    <g transform={`translate(0,${Math.sin(step / 9) * 2})`}>
      <Plate d="M-210,-212 L190,-212 L190,-150 L-210,-150Z" fill={ink.outline} w={W} off={OFF} />
      <Plate d="M-220,-226 L200,-226 L214,-140 L-234,-140Z" fill={ink.navy} w={W} off={OFF} ht="ht-navy" htOpacity={0.5} />
      <path d="M-234,-150 L214,-150" stroke={ink.mustard} strokeWidth={10} />
      <path d={starD(30)} transform="translate(-10,-186)" fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
    </g>
    {[-130, -30, 70].map((bx, i) => (
      <TinySoldier key={`f${i}`} x={bx + 30} y={Math.abs(Math.sin(step / 9 + i + 1.5)) * -4} s={0.96} coat={ink.navy} facing={-1} />
    ))}
  </g>
);
