import React from "react";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { rnd } from "../../figures/lfShared";

/** Chapter 1 landscape pieces (world units). Glens, hills, beaches, palms, smoke, a night fort. */

const W = 7;
const OFF = 3.5;

/** One rolling hill band from x0..x1 whose crest wobbles around y (seeded); filled to the bottom. */
export const HillBand: React.FC<{ x0: number; x1: number; y: number; amp: number; fill: string; ht?: string; htOpacity?: number; seed?: number; bottom?: number }> = ({
  x0,
  x1,
  y,
  amp,
  fill,
  ht,
  htOpacity = 0.5,
  seed = 0,
  bottom = 1200,
}) => {
  const n = 7;
  const step = (x1 - x0) / n;
  let d = `M${x0},${bottom} L${x0},${y + (rnd(0, seed) - 0.5) * amp}`;
  for (let i = 0; i < n; i++) {
    const xa = x0 + step * (i + 0.5);
    const xb = x0 + step * (i + 1);
    const ya = y - amp * (0.4 + rnd(i + 1, seed) * 0.6);
    const yb = y + (rnd(i + 2, seed + 1) - 0.5) * amp * 0.6;
    d += ` Q${xa.toFixed(0)},${ya.toFixed(0)} ${xb.toFixed(0)},${yb.toFixed(0)}`;
  }
  d += ` L${x1},${bottom}Z`;
  return <Plate d={d} fill={fill} w={W} off={OFF} ht={ht} htOpacity={htOpacity} />;
};

/** A flat poster sun/moon disc with a halftone rim. */
export const Disc: React.FC<{ x: number; y: number; r: number; fill?: string }> = ({ x, y, r, fill = ink.paper }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={fill} stroke={ink.outline} strokeWidth={W} />
    <circle cx={x} cy={y} r={r * 0.82} fill="url(#ht-mustard)" opacity={0.35} />
  </g>
);

/** A palm tree: curved trunk from (x,y) up `h`, fronds sway with phase. */
export const Palm: React.FC<{ x: number; y: number; h?: number; lean?: number; sway?: number; s?: number }> = ({ x, y, h = 420, lean = 60, sway = 0, s = 1 }) => {
  const tx = lean;
  const ty = -h;
  const fronds = [-150, -110, -60, -20, 25, 70];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M0,0 Q${tx * 0.2},${ty * 0.5} ${tx},${ty}`} stroke={ink.outline} strokeWidth={36 + 2 * W} fill="none" strokeLinecap="round" />
      <path d={`M0,0 Q${tx * 0.2},${ty * 0.5} ${tx},${ty}`} stroke={ink.khaki} strokeWidth={36} fill="none" strokeLinecap="round" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M${tx * ((i + 0.5) / 8) ** 1.6 - 18},${(ty * (i + 0.5)) / 8} l36,-6`} stroke={ink.outline} strokeWidth={4} />
      ))}
      {fronds.map((a, i) => {
        const ang = a + Math.sin(sway * Math.PI * 2 + i) * 4;
        return (
          <g key={i} transform={`translate(${tx},${ty}) rotate(${ang})`}>
            <Plate d="M0,0 Q90,-46 200,-6 Q150,-4 120,10 Q70,8 0,0Z" fill={i % 2 ? ink.navy2 : ink.navy} w={W * 0.8} off={OFF} ht="ht-navy" htOpacity={0.4} />
          </g>
        );
      })}
    </g>
  );
};

/** A soft poster smoke puff (paper with khaki halftone), growing with p 0..1 and fading at the end. */
export const Puff: React.FC<{ x: number; y: number; p: number; r?: number }> = ({ x, y, p, r = 70 }) => {
  if (p <= 0 || p >= 1) return null;
  const rr = r * (0.4 + p * 0.9);
  return (
    <g opacity={Math.min(1, (1 - p) * 2.2)} transform={`translate(${x},${y - p * 60})`}>
      <path
        d={`M${-rr},0 a${rr * 0.55},${rr * 0.55} 0 0 1 ${rr * 0.5},${-rr * 0.6} a${rr * 0.6},${rr * 0.6} 0 0 1 ${rr},${-rr * 0.15} a${rr * 0.5},${rr * 0.5} 0 0 1 ${rr * 0.5},${rr * 0.75}Z`}
        fill={ink.paper}
        stroke={ink.outline}
        strokeWidth={5}
      />
      <path d={`M${-rr * 0.6},-8 a${rr * 0.5},${rr * 0.4} 0 0 1 ${rr * 0.9},-20`} stroke={ink.khaki} strokeWidth={8} fill="none" opacity={0.6} />
    </g>
  );
};

/** A loch / sea band with moving dashes. */
export const Water: React.FC<{ x0: number; x1: number; y0: number; y1: number; t: number; fill?: string }> = ({ x0, x1, y0, y1, t, fill = ink.navy }) => (
  <g>
    <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={fill} />
    <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="url(#ht-navy)" opacity={0.5} />
    {Array.from({ length: Math.max(2, Math.round((y1 - y0) / 34)) }, (_, i) => {
      const yy = y0 + 18 + i * 34;
      const ph = (t * (0.8 + (i % 3) * 0.4) + i * 53) % 200;
      return <path key={i} d={`M${x0 - 200 + ph},${yy} ` + Array.from({ length: Math.ceil((x1 - x0) / 200) + 2 }, () => `l70,0 m130,0`).join(" ")} stroke={ink.paper} strokeWidth={4} opacity={0.3} />;
    })}
  </g>
);

/** A Highland cottage: paper walls, khaki thatch. Base centre (x,y). */
export const Cottage: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Plate d="M-130,0 L-130,-110 L130,-110 L130,0Z" fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.3} />
    <Plate d="M-150,-100 Q-60,-210 0,-215 Q60,-210 150,-100Z" fill={ink.khaki} w={W} off={OFF} ht="ht-khaki" htOpacity={0.7} />
    <Plate d="M70,-150 L70,-215 L100,-215 L100,-130Z" fill={ink.paper} w={W * 0.8} off={OFF} />
    <Plate d="M-30,0 L-30,-70 L20,-70 L20,0Z" fill={ink.brick} w={W * 0.8} off={OFF} />
    <Plate d="M50,-80 L100,-80 L100,-40 L50,-40Z" fill={ink.mustard} w={W * 0.8} off={OFF} />
  </g>
);

/** Night fort wall (Porto Bello): stone bastion with crenels, one lit window at FORT_WIN (relative to x,y). */
export const FORT_WIN: [number, number] = [-60, -330];
export const Fort: React.FC<{ x: number; y: number; lit?: number }> = ({ x, y, lit = 1 }) => (
  <g transform={`translate(${x},${y})`}>
    <Plate d="M-420,0 L-380,-420 L260,-420 L320,0Z" fill={ink.navy2} w={W} off={OFF} ht="ht-navy" htOpacity={0.7} />
    {Array.from({ length: 9 }, (_, i) => (
      <Plate key={i} d={`M${-380 + i * 72},-420 l0,-44 l44,0 l0,44Z`} fill={ink.navy2} w={W * 0.8} off={OFF} />
    ))}
    {Array.from({ length: 6 }, (_, r) => (
      <path key={r} d={`M${-400 + r * 6},${-60 - r * 60} L${290 - r * 5},${-60 - r * 60}`} stroke={ink.outline} strokeWidth={3} opacity={0.4} />
    ))}
    <rect x={-210} y={-260} width={40} height={60} fill={ink.outline} />
    <rect x={110} y={-260} width={40} height={60} fill={ink.outline} />
    <g transform={`translate(${FORT_WIN[0]},${FORT_WIN[1]})`}>
      <rect x={-40} y={-50} width={80} height={100} fill={ink.mustard} opacity={lit} />
      <rect x={-40} y={-50} width={80} height={100} fill="none" stroke={ink.outline} strokeWidth={W} />
      <path d="M0,-50 L0,50 M-40,0 L40,0" stroke={ink.outline} strokeWidth={5} />
    </g>
  </g>
);
