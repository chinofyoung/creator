import React from "react";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { rnd, starD } from "../../figures/lfShared";

/** Chapter 2 land pieces (world units): mangrove foreground, golden corn, the river of gold, a broken wall. */

const W = 7;
const OFF = 3.5;

/** Dark foreground mangrove: arching roots and big leaves rising from the bottom edge, x0..x1, base y. sway = frame. */
export const MangroveFront: React.FC<{ x0: number; x1: number; y: number; sway: number; seed?: number }> = ({ x0, x1, y, sway, seed = 0 }) => {
  const n = Math.ceil((x1 - x0) / 120);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const rx = x0 + i * 120 + rnd(i, seed) * 40;
        const h = 120 + rnd(i, seed + 2) * 140;
        return <path key={`r${i}`} d={`M${rx - 60},${y + 20} Q${rx - 50},${y - h} ${rx},${y - h * 1.1} Q${rx + 50},${y - h} ${rx + 60},${y + 20}`} stroke={ink.outline} strokeWidth={22} fill="none" />;
      })}
      {Array.from({ length: n }, (_, i) => {
        const rx = x0 + i * 120 + rnd(i, seed) * 40;
        const h = 120 + rnd(i, seed + 2) * 140;
        return <path key={`r2${i}`} d={`M${rx - 60},${y + 20} Q${rx - 50},${y - h} ${rx},${y - h * 1.1} Q${rx + 50},${y - h} ${rx + 60},${y + 20}`} stroke={ink.navy2} strokeWidth={9} fill="none" />;
      })}
      {Array.from({ length: Math.ceil(n * 0.8) }, (_, i) => {
        const lx = x0 + i * 150 + rnd(i, seed + 7) * 60;
        const ang = -160 + rnd(i, seed + 4) * 140 + Math.sin(sway / 40 + i) * 3;
        const len = 160 + rnd(i, seed + 5) * 120;
        return (
          <g key={`l${i}`} transform={`translate(${lx},${y - 10}) rotate(${ang})`}>
            <Plate d={`M0,0 Q${len * 0.3},${-len * 0.28} ${len},-6 Q${len * 0.4},${len * 0.2} 0,0Z`} fill={i % 2 ? ink.navy : ink.navy2} w={W} off={OFF} ht="ht-navy" htOpacity={0.5} />
            <path d={`M10,-2 L${len * 0.85},-6`} stroke={ink.outline} strokeWidth={4} opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
};

/** One row of corn stalks from x0..x1 on baseline y; grow 0..1 raises them, ripe 0..1 turns the cobs mustard. */
export const CornRow: React.FC<{ x0: number; x1: number; y: number; grow: number; ripe?: number; h?: number; sway?: number; seed?: number }> = ({
  x0,
  x1,
  y,
  grow,
  ripe = 1,
  h = 260,
  sway = 0,
  seed = 0,
}) => {
  if (grow <= 0.01) return null;
  const n = Math.ceil((x1 - x0) / 70);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const sx = x0 + i * 70 + rnd(i, seed) * 20;
        const sh = h * (0.8 + rnd(i, seed + 1) * 0.3) * grow;
        const lean = Math.sin(sway / 30 + i * 0.7) * 8 * grow;
        return (
          <g key={i} transform={`translate(${sx},${y})`}>
            <path d={`M0,0 Q${lean * 0.3},${-sh * 0.5} ${lean},${-sh}`} stroke={ink.outline} strokeWidth={16} fill="none" strokeLinecap="round" />
            <path d={`M0,0 Q${lean * 0.3},${-sh * 0.5} ${lean},${-sh}`} stroke={ink.khaki} strokeWidth={8} fill="none" strokeLinecap="round" />
            {[0.35, 0.6].map((u, j) => (
              <Plate key={j} d={`M${lean * u},${-sh * u} Q${(j ? -1 : 1) * 60},${-sh * u - 50} ${(j ? -1 : 1) * 90},${-sh * u + 10} Q${(j ? -1 : 1) * 40},${-sh * u - 10} ${lean * u},${-sh * u}Z`} fill={ink.khaki} w={W * 0.6} off={0} />
            ))}
            {grow > 0.5 && (
              <g transform={`translate(${lean * 0.7 + 10},${-sh * 0.72}) rotate(18)`}>
                <Plate d="M-12,0 Q-14,-60 0,-70 Q14,-60 12,0Z" fill={ripe > 0.5 ? ink.mustard : ink.khaki} w={W * 0.6} off={OFF * 0.4} ht="ht-khaki" htOpacity={0.35} />
              </g>
            )}
            <path d={`M${lean},${-sh} l-10,-26 M${lean},${-sh} l10,-26 M${lean},${-sh} l0,-30`} stroke={ink.mustard} strokeWidth={6} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

/** A gold nugget (x,y), r. */
export const Nugget: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 30, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <Plate d={`M${-r},${r * 0.2} Q${-r * 1.1},${-r * 0.6} ${-r * 0.2},${-r * 0.8} Q${r * 0.7},${-r} ${r},${-r * 0.1} Q${r * 1.1},${r * 0.7} ${r * 0.1},${r * 0.7} Q${-r * 0.8},${r * 0.9} ${-r},${r * 0.2}Z`} fill={ink.mustard} w={W * 0.8} off={OFF * 0.5} ht="ht-khaki" htOpacity={0.35} />
    <path d={`M${-r * 0.4},${-r * 0.4} q${r * 0.3},${-r * 0.2} ${r * 0.6},0`} stroke={ink.paper} strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

/** The river of gold: a navy river band between y0 and y1 with ripples and nuggets on the bed; glints with t. */
export const GoldRiver: React.FC<{ x0: number; x1: number; y0: number; y1: number; t: number; nuggets: number }> = ({ x0, x1, y0, y1, t, nuggets }) => (
  <g>
    <Plate d={`M${x0},${y0} Q${(x0 + x1) / 2},${y0 - 40} ${x1},${y0 + 10} L${x1},${y1} Q${(x0 + x1) / 2},${y1 + 30} ${x0},${y1}Z`} fill={ink.navy} w={W} off={OFF} ht="ht-navy" htOpacity={0.5} />
    {Array.from({ length: Math.round(nuggets) }, (_, i) => {
      const nx = x0 + 80 + rnd(i, 61) * (x1 - x0 - 160);
      const ny = y0 + 50 + rnd(i, 62) * (y1 - y0 - 90);
      const r = 14 + rnd(i, 63) * 18;
      const g = ((t + i * 11) % 50) / 50;
      return (
        <g key={i}>
          <Nugget x={nx} y={ny} r={r} rot={rnd(i, 64) * 90} />
          {g < 0.3 && <path d={starD(r * 1.4 * Math.sin((g / 0.3) * Math.PI), 0.22, 4)} transform={`translate(${nx + r * 0.4},${ny - r * 0.5})`} fill={ink.paper} stroke={ink.outline} strokeWidth={2} />}
        </g>
      );
    })}
    {Array.from({ length: 10 }, (_, i) => {
      const ry = y0 + 30 + ((i * 37) % (y1 - y0 - 40));
      const ph = (t * 1.5 + i * 90) % 400;
      return <path key={`w${i}`} d={`M${x0 + ph + (i % 3) * 300},${ry} l80,0 m200,0 l60,0`} stroke={ink.paper} strokeWidth={4} opacity={0.35} strokeLinecap="round" />;
    })}
  </g>
);

/** The broken stone wall and fallen lintel of an abandoned settlement, ground centre (x,y). */
export const RuinWall: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Plate d="M-160,0 L-160,-150 L-130,-170 L-110,-130 L-80,-190 L-50,-160 L-50,0Z" fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.7} />
    <Plate d="M30,0 L30,-110 L60,-90 L80,-120 L120,-70 L120,0Z" fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.7} />
    {[-140, -100, -70].map((bx, i) => (
      <path key={bx} d={`M${bx},${-30 - i * 40} l30,0`} stroke={ink.outline} strokeWidth={4} opacity={0.5} />
    ))}
    <Plate d="M-40,0 L80,-14 L84,6 L-36,20Z" fill={ink.khaki} w={W} off={OFF} ht="ht-khaki" htOpacity={0.5} />
    {[-150, -60, 50, 110].map((vx, i) => (
      <path key={vx} d={`M${vx},${-40 - i * 10} q-20,40 6,60 q-16,20 4,40`} stroke={ink.navy2} strokeWidth={8} fill="none" strokeLinecap="round" />
    ))}
  </g>
);
