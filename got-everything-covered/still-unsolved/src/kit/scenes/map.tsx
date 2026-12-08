import React from "react";
import { INK, PHOTO } from "../inks";
import { TYPE } from "../fonts";
import { clamp01 } from "../anim";
import { D0, D1, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

// Equirectangular window: lon -84..16, lat 54..24, onto 800 x 620.
const P = (lon: number, lat: number) => `${((lon + 84) * 8).toFixed(1)},${((54 - lat) * (620 / 30)).toFixed(1)}`;
const poly = (pts: [number, number][]) => "M" + pts.map(([lo, la]) => P(lo, la)).join(" L") + " Z";

const AMERICA: [number, number][] = [
  [-84, 54], [-60, 54], [-57, 52], [-57, 51.5], [-64, 50], [-65, 49], [-64.5, 48], [-66, 46], [-64.5, 45.8], [-61, 45.5],
  [-60, 46.2], [-59.8, 45.9], [-63.5, 44.6], [-65.7, 43.5], [-66.2, 44.5], [-67, 44.8], [-69, 43.9], [-70.6, 42.6],
  [-70, 41.7], [-71, 41.4], [-73.7, 40.6], [-74, 40.5], [-74, 39.6], [-75, 38.9], [-75.3, 38.5], [-75.5, 35.3],
  [-76.5, 34.6], [-78, 33.8], [-79.2, 33], [-80.5, 32], [-81.4, 30.3], [-81, 29], [-80, 26.5], [-80.4, 25.2], [-81, 25],
  [-81.8, 26.5], [-82.7, 28], [-83, 29.2], [-84, 30], [-84, 24], [-84, 54],
];
const NEWFOUNDLAND: [number, number][] = [[-59.3, 47.6], [-56, 47.6], [-53, 46.6], [-52.7, 47.6], [-53.5, 49.3], [-55.5, 51.6], [-57.2, 50.6]];
const EUROPE: [number, number][] = [
  [8, 54], [8, 53.6], [5, 53.4], [4, 52], [3, 51.3], [1.6, 50.9], [0.2, 49.7], [-1.3, 49.6], [-1.8, 48.7], [-4.7, 48.4],
  [-4.2, 47.8], [-2, 47.2], [-1.2, 46.2], [-1.4, 44.5], [-1.8, 43.4], [-4, 43.5], [-8, 43.7], [-9.3, 43], [-8.9, 41.8],
  [-8.7, 40.5], [-9.5, 38.7], [-8.8, 38.4], [-8.8, 37], [-7.4, 37.2], [-6.3, 36.6], [-5.6, 36], [-4.4, 36.7], [-2, 36.8],
  [-0.5, 38.3], [0.2, 38.8], [-0.3, 39.5], [0.9, 41], [3.2, 41.9], [3.1, 43], [4.8, 43.4], [6, 43.1], [7.5, 43.8],
  [8.8, 44.4], [10.2, 43.9], [11, 42.5], [12.5, 41.5], [14, 40.8], [15.6, 40], [16, 38.5], [16, 54],
];
const AFRICA: [number, number][] = [
  [16, 24], [16, 31.5], [15, 32.3], [11.5, 33.2], [10.2, 34.3], [11, 35.5], [10.3, 36.9], [9.8, 37.3], [8, 36.9], [3, 36.8],
  [-1, 35.7], [-2.2, 35.1], [-5.3, 35.9], [-6, 35.8], [-6.9, 34], [-8.5, 33.3], [-9.6, 30.4], [-9.8, 29.5], [-11.5, 28.2],
  [-13, 27.6], [-14.5, 26.2], [-16, 24],
];
const BRITAIN: [number, number][] = [[-5.7, 50], [1.4, 51.2], [1.7, 52.7], [0.3, 53.5], [-0.3, 54], [-3.2, 54], [-3, 53.3], [-4.6, 53.3], [-4.2, 52.2], [-5.2, 51.7], [-3.2, 51.4], [-4.5, 51.2]];
const IRELAND: [number, number][] = [[-6, 54], [-6.1, 53], [-6.4, 52.2], [-8.5, 51.6], [-10.3, 51.8], [-9.5, 53], [-10, 54]];
const ISLANDS: [number, number, number][] = [
  [-31.1, 39.5, 5], [-28.6, 38.5, 7], [-28.2, 38.7, 6], [-27.2, 38.7, 7], [-25.5, 37.8, 9], [-25.1, 37, 5], // Azores
  [9, 42.1, 9], [9.1, 40, 10], [14, 37.5, 11], [2.9, 39.6, 7], [-17, 32.7, 5], // Corsica, Sardinia, Sicily, Mallorca, Madeira
];

const ROUTE = `M${P(-74, 40.5)} C${P(-58, 42.5)} ${P(-38, 38.5)} ${P(-25, 37.3)} S${P(-10, 35.6)} ${P(-5.6, 35.95)} Q${P(1, 36.2)} ${P(4.6, 38.8)} T${P(7.6, 42)} L${P(8.9, 44.3)}`;

/** A typed paper tag (map label). Font >= 32 units so it stays >= 32 px in a typical print. */
const Tag: React.FC<{ x: number; y: number; text: string; size?: number }> = ({ x, y, text, size = 44 }) => {
  const wpx = text.length * size * 0.62 + 24;
  return (
    <g>
      <rect x={x} y={y} width={wpx} height={size * 1.35} fill={PHOTO} />
      <text x={x + 12} y={y + size * 1.02} fontFamily={TYPE} fontSize={size} fill={INK} letterSpacing={1}>
        {text}
      </text>
    </g>
  );
};

/**
 * Beat 2 route card: duotone North Atlantic, New York to Genoa, dotted route.
 * progress 0..1 draws the route from New York. Prefers a landscape box (~800:620).
 */
export const AtlanticRoute: React.FC<SceneProps & { progress?: number; labels?: boolean }> = ({ w, h, progress = 1, labels = true }) => {
  const id = useIds("map");
  const p = clamp01(progress);
  const [nyx, nyy] = P(-74, 40.7).split(",").map(Number);
  const [gex, gey] = P(8.9, 44.4).split(",").map(Number);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={D5} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <mask id={id("m")} maskUnits="userSpaceOnUse" x={0} y={0} width={800} height={620}>
          <path d={ROUTE} pathLength={1} fill="none" stroke="#fff" strokeWidth={20} strokeDasharray={`${p} 2`} />
        </mask>
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.5} color={D3} opacity={0.5} />
      {/* graticule every 10 degrees */}
      <g stroke={D3} strokeWidth={1.2} opacity={0.55}>
        {[-80, -70, -60, -50, -40, -30, -20, -10, 0, 10].map((lo) => (
          <line key={lo} x1={(lo + 84) * 8} y1={0} x2={(lo + 84) * 8} y2={620} />
        ))}
        {[50, 40, 30].map((la) => (
          <line key={la} x1={0} y1={(54 - la) * (620 / 30)} x2={800} y2={(54 - la) * (620 / 30)} />
        ))}
      </g>
      {/* land */}
      <g fill={D0} stroke={D1} strokeWidth={2} strokeLinejoin="round">
        {[AMERICA, NEWFOUNDLAND, EUROPE, AFRICA, BRITAIN, IRELAND].map((pts, i) => (
          <path key={i} d={poly(pts)} />
        ))}
        {ISLANDS.map(([lo, la, r], i) => {
          const [x, y] = P(lo, la).split(",").map(Number);
          return <ellipse key={`i${i}`} cx={x} cy={y} rx={r} ry={r * 0.6} />;
        })}
      </g>
      {/* route */}
      <path d={ROUTE} fill="none" stroke={D0} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 14" mask={`url(#${id("m")})`} />
      <circle cx={nyx} cy={nyy} r={10} fill={D6} stroke={D0} strokeWidth={4} />
      {p >= 1 ? <circle cx={gex} cy={gey} r={10} fill={D6} stroke={D0} strokeWidth={4} /> : null}
      {labels ? (
        <>
          <Tag x={30} y={nyy + 24} text="NEW YORK" />
          <Tag x={560} y={gey - 96} text="GENOA" />
        </>
      ) : null}
    </svg>
  );
};
