import React from "react";
import { ink } from "../../../../kit/palette";
import { W } from "../../../ep01/scenes/parts/Backdrop";

/** A few fixed stars (x, y, r) in the upper dusk sky. */
const STARS: [number, number, number][] = [
  [120, 230, 4],
  [300, 330, 3],
  [520, 210, 3.5],
  [700, 300, 3],
  [860, 200, 4],
  [210, 470, 2.5],
  [620, 430, 2.5],
  [900, 420, 3],
];

/**
 * Dusk over the sea, horizon at `horizon` (needs HalftoneDefs + SkyDefs): navy high up, navy2 lower, a brick
 * band and a thin mustard glow on the horizon, joined by halftone dot bands; a low brick sun half sunk behind
 * the island; a few still paper stars. Below the horizon, still navy water with a few paper glints.
 */
export const DuskSky: React.FC<{ horizon: number }> = ({ horizon: h }) => (
  <g>
    <rect x={-100} y={-100} width={W + 200} height={h + 100} fill={ink.navy} />
    <rect x={-100} y={h - 520} width={W + 200} height={520} fill={ink.navy2} />
    <rect x={-100} y={h - 600} width={W + 200} height={120} fill="url(#ht-navy)" />
    <rect x={-100} y={h - 200} width={W + 200} height={200} fill={ink.brick} />
    <rect x={-100} y={h - 270} width={W + 200} height={110} fill="url(#ht-brick)" />
    <rect x={-100} y={h - 60} width={W + 200} height={60} fill={ink.mustard} />
    <rect x={-100} y={h - 100} width={W + 200} height={60} fill="url(#ht-mustard)" />
    {STARS.map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill={ink.paper} opacity={0.85} />
    ))}
    {/* the low sun, half below the horizon */}
    <circle cx={800} cy={h + 10} r={120} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
    <circle cx={800} cy={h + 10} r={120} fill="url(#ht-brick)" opacity={0.5} />
    {/* the water */}
    <rect x={-100} y={h} width={W + 200} height={1920 - h} fill={ink.navy} />
    <rect x={-100} y={h} width={W + 200} height={1920 - h} fill="url(#ht-navy)" opacity={0.6} />
    <path d={`M-100,${h} L${W + 100},${h}`} stroke={ink.outline} strokeWidth={6} />
    {/* sun glints and a few still swell lines */}
    {[
      [800, h + 34, 150],
      [790, h + 70, 110],
      [810, h + 104, 70],
      [230, h + 60, 90],
      [470, h + 120, 120],
      [140, h + 150, 70],
    ].map(([x, y, len], i) => (
      <path key={i} d={`M${x - len / 2},${y} L${x + len / 2},${y}`} stroke={i < 3 ? ink.mustard : ink.paper} strokeWidth={6} strokeLinecap="round" opacity={i < 3 ? 0.8 : 0.35} />
    ))}
  </g>
);

/** One palm silhouette: base (x, y), height h, leaning `lean` px at the top. */
const Palm: React.FC<{ x: number; y: number; h: number; lean: number }> = ({ x, y, h, lean }) => {
  const tx = x + lean;
  const ty = y - h;
  const frond = (dx: number, dy: number) =>
    `M${tx},${ty} Q${tx + dx * 0.5},${ty + dy * 0.2 - 26} ${tx + dx},${ty + dy} Q${tx + dx * 0.45},${ty + dy * 0.2 - 6} ${tx},${ty}Z`;
  return (
    <g fill={ink.outline} stroke={ink.outline} strokeLinejoin="round">
      <path d={`M${x - 7},${y} Q${x + lean * 0.2},${y - h * 0.6} ${tx - 3},${ty} L${tx + 3},${ty} Q${x + lean * 0.2 + 10},${y - h * 0.6} ${x + 7},${y}Z`} strokeWidth={2} />
      {[
        [-92, 30],
        [-70, -26],
        [-14, -44],
        [52, -34],
        [92, 26],
        [30, 52],
        [-40, 56],
      ].map(([dx, dy], i) => (
        <path key={i} d={frond(dx, dy)} strokeWidth={3} />
      ))}
    </g>
  );
};

/** Height of the island above the horizon at x: two rounded hills and a low spit on the right. */
const crest = (x: number) =>
  Math.max(
    240 * Math.exp(-(((x - 400) / 190) ** 2)),
    150 * Math.exp(-(((x - 640) / 110) ** 2)),
    50 * Math.exp(-(((x - 790) / 60) ** 2)),
  );

/**
 * Lubang as a dark ink silhouette sitting on the horizon: two rounded hills with a fine bumpy tree line and a
 * few palms rooted on the crest. Stops short of the right safe-area edge so the low sun shows beside it.
 */
export const IslandSilhouette: React.FC<{ horizon: number }> = ({ horizon: h }) => {
  const xs = Array.from({ length: 89 }, (_, i) => 20 + i * 10);
  const hill = `M${xs.map((x) => `${x},${(h - crest(x)).toFixed(1)}`).join(" L")} L880,${h} L20,${h}Z`;
  return (
    <g>
      <path d={hill} fill={ink.outline} />
      {Array.from({ length: 27 }, (_, i) => {
        const x = 110 + i * 26;
        const r = 14 + ((i * 7) % 5) * 2.5;
        return crest(x) > 24 ? <circle key={i} cx={x} cy={h - crest(x) + r * 0.55} r={r} fill={ink.outline} /> : null;
      })}
      {[
        [330, 110, -18],
        [460, 130, 14],
        [650, 96, 20],
        [790, 80, 16],
      ].map(([x, ph, lean]) => (
        <Palm key={x} x={x} y={h - crest(x) + 8} h={ph} lean={lean} />
      ))}
    </g>
  );
};

/** The near shore, top edge at `y`: dusky khaki sand under a navy halftone, an inked edge and a paper foam line. */
export const Shore: React.FC<{ y: number }> = ({ y }) => {
  const edge = `M-100,${y + 10} C160,${y - 14} 360,${y + 8} 560,${y - 6} C760,${y - 18} 920,${y + 4} ${W + 100},${y - 4}`;
  return (
    <g>
      <path d={`${edge} L${W + 100},2000 L-100,2000Z`} fill={ink.khaki} />
      <path d={`${edge} L${W + 100},2000 L-100,2000Z`} fill="url(#ht-navy)" opacity={0.6} />
      <path d={edge} transform="translate(0,-10)" stroke={ink.paper} strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />
      <path d={edge} stroke={ink.outline} strokeWidth={6} fill="none" />
    </g>
  );
};
