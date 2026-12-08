import React from "react";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";

/**
 * Poster map of the Atlantic world, c. 1820: Britain/Iberia/West Africa to the Caribbean and the north of
 * South America. Equirectangular, lon -100..5, lat 58..-8; world MAP_W x MAP_H. Use geo(lon, lat) to place
 * things (routes, ships, markers) on it. Navy sea, khaki land, inked coasts. Reusable in later chapters
 * (2.1 Mosquito Coast zoom, 3.9a coast routes).
 */
const K = 28;
const LON0 = -100;
const LAT0 = 58;
export const MAP_W = 105 * K;
export const MAP_H = 66 * K;
export const geo = (lon: number, lat: number): [number, number] => [(lon - LON0) * K, (LAT0 - lat) * K];
const poly = (pts: number[][]) => pts.map(([lo, la], i) => `${i ? "L" : "M"}${geo(lo, la).map((v) => v.toFixed(0)).join(",")}`).join(" ") + "Z";

const AMERICAS = [
  [-101, 60], [-64, 60], [-61, 56], [-57, 52], [-60, 50], [-66, 50], [-71, 47], [-65, 48.8], [-64, 46], [-61, 45.5], [-60, 46],
  [-63.5, 44.5], [-66, 43.8], [-66, 45], [-70, 43.5], [-70.5, 41.7], [-72, 41.2], [-74, 40.6], [-74, 39.5], [-75, 38.8], [-76, 37],
  [-75.7, 35.5], [-76.5, 34.7], [-78, 33.8], [-79.5, 32.8], [-81, 31.5], [-81.4, 30.4], [-80.5, 28.5], [-80, 26.7], [-80.4, 25.2],
  [-81.2, 25.2], [-81.8, 26.5], [-82.7, 28], [-82.8, 29.2], [-84, 30], [-85.5, 29.7], [-87, 30.4], [-89, 30.2], [-89.2, 29.2],
  [-90.5, 29.1], [-93, 29.7], [-95, 29.3], [-97.3, 27.5], [-97.5, 25], [-97.7, 22], [-97.2, 20.5], [-96, 19], [-94.5, 18.2],
  [-92, 18.6], [-91, 19], [-90.5, 21], [-88, 21.5], [-87, 21.5], [-87.5, 19.5], [-88.3, 18.2], [-88.2, 16], [-86.5, 15.8],
  [-84.5, 15.9], [-83.2, 15], [-83.5, 13], [-83.7, 11], [-83, 10], [-81.5, 9], [-80, 9.3], [-79, 9.6], [-77.5, 8.6], [-76.8, 8.4],
  [-76, 9.5], [-75.5, 10.5], [-74.5, 11], [-73, 11.3], [-71.8, 12.4], [-70.2, 11.6], [-69.5, 11.5], [-68.3, 10.6], [-66, 10.6],
  [-64, 10.6], [-62, 10.7], [-61, 10], [-60, 8.5], [-58, 7], [-55, 6], [-52, 5], [-51, 4], [-50, 1.8], [-49, -0.5], [-47, -0.8],
  [-44, -2.5], [-41, -3], [-38.5, -3.8], [-36, -5.2], [-35, -7], [-34.9, -8], [-34, -10], [-79, -10], [-79, -8], [-80, -2],
  [-80, 1], [-78.8, 1.5], [-77.5, 4], [-77.3, 7], [-78.2, 8.3], [-80, 7.4], [-81, 8], [-83, 8.3], [-85.7, 10], [-85.9, 11],
  [-87.5, 13], [-88.5, 13.3], [-91.5, 14], [-93, 15.6], [-94.5, 16.2], [-96.5, 15.7], [-98.5, 16.3], [-101, 17],
];
const ISLANDS = [
  // Cuba
  [[-84.9, 21.9], [-83, 23], [-81, 23.2], [-79, 22.5], [-77.5, 21.6], [-75.5, 20.8], [-74.2, 20.2], [-75.5, 19.9], [-77.7, 19.9],
    [-77.2, 20.6], [-78.5, 21.5], [-80.5, 21.9], [-82, 22.1], [-83.5, 22.1]],
  // Hispaniola
  [[-74.4, 18.4], [-72.8, 19.9], [-70, 19.8], [-68.4, 18.6], [-68.8, 18.2], [-71, 17.7], [-72.5, 18.2], [-74.4, 18.2]],
  // Jamaica
  [[-78.3, 18.4], [-76.9, 18.5], [-76.2, 18], [-77.2, 17.7], [-78.2, 18.1]],
  // Puerto Rico
  [[-67.2, 18.5], [-65.6, 18.4], [-65.7, 18], [-67.2, 17.95]],
  // Trinidad
  [[-61.9, 10.7], [-61, 10.8], [-61, 10.1], [-61.9, 10.1]],
  // Newfoundland
  [[-59.3, 47.6], [-56, 49.6], [-55.5, 51.6], [-53.5, 49], [-52.6, 47.5], [-53.6, 46.7], [-55.9, 47]],
  // Ireland
  [[-10, 51.6], [-10.3, 54], [-8, 55.2], [-6, 55.2], [-6, 52.2], [-7.5, 52]],
  // Great Britain
  [[-5.7, 50], [-3, 50.6], [1.4, 51.2], [1.7, 52.7], [0.2, 53.5], [-0.2, 54.5], [-1.6, 55.6], [-2.2, 56.7], [-1.8, 57.6],
    [-3.4, 58.6], [-5, 58.6], [-5.6, 57.5], [-6.3, 56.5], [-5.7, 55.4], [-4.9, 54.8], [-3.2, 54.3], [-3, 53.3], [-4.6, 53.3],
    [-4.2, 52.3], [-5.2, 51.8], [-3, 51.3]],
  // Bahamas (two marks)
  [[-78, 26.8], [-77, 26.6], [-77.2, 25.9], [-78.1, 26.1]],
  [[-77.9, 24.8], [-77.2, 24.6], [-77.5, 23.9], [-78.1, 24.2]],
];
const EUROPE = [
  [9, 60], [8, 57.5], [8.5, 55], [8, 53.6], [6, 53.4], [4.5, 52.5], [3.5, 51.4], [1.6, 50.9], [1.5, 50.1], [0, 49.6], [-1.3, 49.7],
  [-1.6, 48.7], [-4.7, 48.4], [-2.5, 47.3], [-1.2, 46], [-1.3, 44.5], [-1.8, 43.4], [-4, 43.4], [-8, 43.7], [-9.3, 43], [-8.8, 41.8],
  [-8.9, 40.2], [-9.5, 38.7], [-8.8, 37.9], [-9, 37], [-7.5, 37.2], [-6.3, 36.8], [-5.6, 36], [-4.5, 36.7], [-2, 36.7], [-0.5, 38],
  [0.2, 38.8], [-0.3, 39.5], [0.9, 41], [3.2, 42], [3, 43.3], [5, 43.3], [9, 44], [9, 60],
];
const AFRICA = [
  [-5.9, 35.8], [-2, 35.1], [1, 36.5], [9, 37], [9, -10], [8, -10], [8, 4.5], [6, 4.3], [4, 6.3], [1, 6], [-2, 4.7], [-5, 5],
  [-8, 4.5], [-11, 6.8], [-12.5, 7.5], [-13.3, 9.5], [-15, 11], [-16.7, 13], [-17.5, 14.7], [-16.5, 16], [-16.3, 19.5], [-17, 21],
  [-16, 24], [-14.5, 26.1], [-13, 27.5], [-11.5, 28], [-9.8, 29.5], [-9.6, 30.4], [-6.8, 34],
];

export type MapLabel = { text: string; lon: number; lat: number; size?: number; color?: string; big?: boolean; spacing?: number };

export const DEFAULT_LABELS: MapLabel[] = [
  { text: "ATLANTIC OCEAN", lon: -45, lat: 30, size: 64, color: ink.paper, big: true, spacing: 18 },
  { text: "BRITAIN", lon: -2, lat: 55.2, size: 30 },
  { text: "SPAIN", lon: -4.2, lat: 40, size: 30 },
  { text: "PORTUGAL", lon: -7.6, lat: 39.2, size: 18 },
  { text: "AFRICA", lon: -6, lat: 22, size: 40 },
  { text: "SOUTH AMERICA", lon: -62, lat: 2, size: 44 },
  { text: "CARIBBEAN SEA", lon: -75, lat: 14.5, size: 34, color: ink.paper, spacing: 8 },
  { text: "FLORIDA", lon: -82, lat: 28.3, size: 22 },
];

export const AtlanticMap: React.FC<{ labels?: MapLabel[]; t?: number }> = ({ labels = DEFAULT_LABELS, t = 0 }) => (
  <g>
    <rect x={-700} y={-700} width={MAP_W + 1400} height={MAP_H + 1400} fill={ink.navy} />
    <rect x={-700} y={-700} width={MAP_W + 1400} height={MAP_H + 1400} fill="url(#ht-navy)" opacity={0.45} />
    {/* graticule */}
    {[-90, -75, -60, -45, -30, -15, 0].map((lo) => {
      const [x] = geo(lo, 0);
      return <path key={`lo${lo}`} d={`M${x},-200 L${x},${MAP_H + 200}`} stroke={ink.navy2} strokeWidth={4} />;
    })}
    {[45, 30, 15, 0].map((la) => {
      const [, y] = geo(0, la);
      return <path key={`la${la}`} d={`M-200,${y} L${MAP_W + 200},${y}`} stroke={ink.navy2} strokeWidth={la === 0 ? 7 : 4} />;
    })}
    {/* sea ripples */}
    {Array.from({ length: 26 }, (_, i) => {
      const x = ((i * 397) % (MAP_W - 200)) + 100 + Math.sin(t / 30 + i) * 10;
      const y = ((i * 263) % (MAP_H - 200)) + 100;
      return <path key={`w${i}`} d={`M${x},${y} q16,-12 32,0 t32,0`} stroke={ink.paper} strokeWidth={4} fill="none" opacity={0.28} />;
    })}
    {[AMERICAS, EUROPE, AFRICA, ...ISLANDS].map((p, i) => (
      <g key={i}>
        <path d={poly(p)} fill={ink.outline} transform="translate(6,6)" opacity={0.6} />
        <path d={poly(p)} fill={ink.khaki} />
        <path d={poly(p)} fill="url(#ht-khaki)" opacity={0.6} />
        <path d={poly(p)} fill="none" stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
      </g>
    ))}
    {labels.map((l) => {
      const [x, y] = geo(l.lon, l.lat);
      return (
        <text
          key={l.text}
          x={x}
          y={y}
          textAnchor="middle"
          fontFamily={l.big ? titleFont : bodyFont}
          fontWeight={700}
          fontSize={l.size ?? 28}
          letterSpacing={l.spacing ?? 4}
          fill={l.color ?? ink.outline}
          opacity={l.color === ink.paper ? 0.8 : 1}
        >
          {l.text}
        </text>
      );
    })}
  </g>
);

/** A dotted route along points (world coords), drawn up to `progress` 0..1 of its length (by segment count). */
export const DottedRoute: React.FC<{ pts: [number, number][]; progress: number; color?: string; width?: number }> = ({
  pts,
  progress,
  color = ink.mustard,
  width = 10,
}) => {
  const n = 120;
  const segLen = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = segLen.reduce((a, b) => a + b, 0);
  const dots: [number, number][] = [];
  for (let k = 0; k <= n * progress; k++) {
    let d = (k / n) * total;
    let i = 0;
    while (i < segLen.length - 1 && d > segLen[i]) d -= segLen[i++];
    const u = Math.min(1, d / segLen[i]);
    dots.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]);
  }
  return (
    <g>
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={width / 2} fill={color} stroke={ink.outline} strokeWidth={2.5} />
      ))}
    </g>
  );
};

/** Smooth point along a polyline at progress p (0..1), plus heading in degrees. */
export const alongRoute = (pts: [number, number][], p: number): { x: number; y: number; deg: number } => {
  const segLen = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const total = segLen.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, p)) * total;
  let i = 0;
  while (i < segLen.length - 1 && d > segLen[i]) d -= segLen[i++];
  const u = Math.min(1, d / segLen[i]);
  const [ax, ay] = pts[i];
  const [bx, by] = pts[i + 1];
  return { x: ax + (bx - ax) * u, y: ay + (by - ay) * u, deg: (Math.atan2(by - ay, bx - ax) * 180) / Math.PI };
};

/** Pulsing location marker (brick dot + ring) with an Oswald label. */
export const MapPin: React.FC<{ x: number; y: number; label?: string; t: number; dx?: number; dy?: number; size?: number }> = ({
  x,
  y,
  label,
  t,
  dx = 0,
  dy = -34,
  size = 26,
}) => {
  const ring = (t % 40) / 40;
  return (
    <g>
      <circle cx={x} cy={y} r={14 + ring * 40} fill="none" stroke={ink.brick} strokeWidth={5} opacity={1 - ring} />
      <circle cx={x} cy={y} r={14} fill={ink.brick} stroke={ink.outline} strokeWidth={5} />
      {label && (
        <text x={x + dx} y={y + dy} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={3} fill={ink.paper} stroke={ink.outline} strokeWidth={8} paintOrder="stroke">
          {label}
        </text>
      )}
    </g>
  );
};
