import React from "react";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";

/**
 * Poster globe (orthographic) for 1.6 / 1.8: rough continents in lon/lat, projected around a centre (lon0, lat0)
 * that can be animated to "spin" the globe. Back-face points are pushed to the limb and the whole thing is clipped
 * to the disc, which is plenty at poster resolution. `project` also places pins, routes and ships.
 */

type LL = [number, number];

const AMERICAS: LL[] = [
  [-168, 66], [-140, 70], [-110, 72], [-85, 70], [-80, 63], [-94, 59], [-90, 57], [-80, 55], [-78, 60], [-72, 62], [-64, 60],
  [-61, 56], [-57, 52], [-60, 50], [-66, 50], [-71, 47], [-65, 48.8], [-64, 46], [-61, 45.5], [-63.5, 44.5], [-66, 43.8],
  [-70, 43.5], [-70.5, 41.7], [-74, 40.6], [-75, 38.8], [-76, 37], [-75.7, 35.5], [-78, 33.8], [-81, 31.5], [-80.5, 28.5],
  [-80.4, 25.2], [-81.8, 26.5], [-82.8, 29.2], [-84, 30], [-87, 30.4], [-90.5, 29.1], [-95, 29.3], [-97.5, 25], [-97.2, 20.5],
  [-94.5, 18.2], [-91, 19], [-90.5, 21], [-87, 21.5], [-88.3, 18.2], [-88.2, 16], [-83.2, 15], [-83.7, 11], [-81.5, 9],
  [-79, 9.6], [-77.5, 8.6], [-76, 9.5], [-74.5, 11], [-71.8, 12.4], [-68.3, 10.6], [-64, 10.6], [-61, 10], [-58, 7], [-52, 5],
  [-50, 1.8], [-47, -0.8], [-41, -3], [-36, -5.2], [-35, -9], [-37, -12.5], [-39, -17], [-40, -20], [-42, -23], [-46, -24],
  [-48.5, -28], [-51, -31], [-53, -34], [-57, -35], [-58, -38.5], [-62, -39], [-65, -42], [-65, -45], [-68, -50], [-69, -52],
  [-68, -55], [-71, -54], [-74, -50], [-75, -46], [-73.5, -42], [-73, -37], [-71.5, -32], [-71, -25], [-70, -18], [-75, -15],
  [-77, -12], [-79, -8], [-81, -5], [-80, -2], [-80, 1], [-78.8, 1.5], [-77.5, 4], [-77.3, 7], [-78.2, 8.3], [-80, 7.4],
  [-83, 8.3], [-85.7, 10], [-87.5, 13], [-91.5, 14], [-94.5, 16.2], [-98.5, 16.3], [-105, 20], [-106, 23], [-110, 24],
  [-112, 29], [-114.5, 31], [-117, 32.5], [-120.5, 34.5], [-122.5, 37.5], [-124, 40.5], [-124, 46], [-123, 49], [-128, 51],
  [-133, 56], [-140, 59.5], [-150, 60], [-158, 57], [-165, 60],
];
const AFRICA: LL[] = [
  [-5.9, 35.8], [-2, 35.1], [1, 36.5], [10, 37.2], [11, 33.5], [15, 32], [20, 31], [25, 31.5], [32, 31.3], [34, 28], [37, 22],
  [39, 16], [43, 12.5], [51, 11.8], [48, 5], [41, -2], [39, -6], [40, -11], [40.5, -15], [35, -20], [35.5, -24], [32.5, -28.5],
  [30, -31], [27, -33.5], [22, -34], [20, -34.8], [18.4, -34.2], [18, -32], [16.5, -28.6], [15, -26.5], [14.5, -23], [13, -20],
  [11.8, -17], [12.3, -13], [13.5, -11], [12, -6], [9, -1], [9.5, 3.5], [8, 4.5], [6, 4.3], [4, 6.3], [1, 6], [-2, 4.7], [-5, 5],
  [-8, 4.5], [-11, 6.8], [-13.3, 9.5], [-15, 11], [-16.7, 13], [-17.5, 14.7], [-16.3, 19.5], [-17, 21], [-16, 24], [-13, 27.5],
  [-9.8, 29.5], [-9.6, 30.4], [-6.8, 34],
];
const EURASIA: LL[] = [
  [-9.5, 43], [-9, 37], [-6.3, 36.8], [-5.6, 36], [-2, 36.7], [0.2, 38.8], [0.9, 41], [3.2, 42], [5, 43.3], [9, 44], [12, 44],
  [16, 41], [18.5, 40], [16, 38], [15.5, 40.5], [12, 42], [13.5, 45.7], [19, 42], [21, 38], [23, 36.5], [24, 38], [26, 40],
  [36, 36.5], [35.5, 33], [34.5, 29], [39, 21], [43, 13], [45, 13], [52, 16], [57, 19], [59, 22.5], [56, 26], [50, 30],
  [48, 29.5], [52, 36], [60, 40], [70, 45], [80, 60], [60, 70], [30, 70], [25, 71], [16, 69], [10, 64], [5, 62], [5, 58], [8, 57.5],
  [8.5, 55], [8, 53.6], [6, 53.4], [4.5, 52.5], [3.5, 51.4], [1.6, 50.9], [0, 49.6], [-1.6, 48.7], [-4.7, 48.4], [-2.5, 47.3],
  [-1.2, 46], [-1.8, 43.4], [-8, 43.7],
];
const ISLANDS: LL[][] = [
  [[-5.7, 50], [-3, 50.6], [1.4, 51.2], [1.7, 52.7], [0.2, 53.5], [-1.6, 55.6], [-1.8, 57.6], [-3.4, 58.6], [-5, 58.6], [-6.3, 56.5], [-4.9, 54.8], [-3, 53.3], [-4.6, 53.3], [-5.2, 51.8]],
  [[-10, 51.6], [-10.3, 54], [-8, 55.2], [-6, 55.2], [-6, 52.2], [-7.5, 52]],
  [[-73, 78], [-20, 82], [-20, 70], [-43, 60], [-53, 66], [-58, 76]],
  [[-24, 65.5], [-14, 66], [-14, 64.5], [-22, 63.5]],
  [[44, -25], [47, -25], [50, -15], [49.5, -12], [44, -17], [43.5, -22]],
  [[-84.9, 21.9], [-81, 23.2], [-77.5, 21.6], [-74.2, 20.2], [-77.7, 19.9], [-80.5, 21.9]],
  [[-59.3, 47.6], [-56, 49.6], [-55.5, 51.6], [-52.6, 47.5], [-55.9, 47]],
];

const D = Math.PI / 180;

/** Orthographic projection around (lon0, lat0) onto a disc of radius r centred at (0,0). Returns [x, y, visibility]. */
export const project = (lon: number, lat: number, lon0: number, lat0: number, r: number): [number, number, number] => {
  const l = (lon - lon0) * D;
  const p = lat * D;
  const p0 = lat0 * D;
  const x = r * Math.cos(p) * Math.sin(l);
  const y = -r * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l));
  const c = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
  if (c >= 0) return [x, y, c];
  const m = Math.hypot(x, y) || 1;
  return [(x / m) * r, (y / m) * r, c];
};

const polyD = (pts: LL[], lon0: number, lat0: number, r: number) =>
  pts.map(([lo, la], i) => {
    const [x, y] = project(lo, la, lon0, lat0, r);
    return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ") + "Z";

export const Globe: React.FC<{ x: number; y: number; r: number; lon0: number; lat0: number; id?: string }> = ({ x, y, r, lon0, lat0, id = "lf02-globe" }) => {
  const lands = [AMERICAS, AFRICA, EURASIA, ...ISLANDS];
  return (
    <g transform={`translate(${x},${y})`}>
      <defs>
        <clipPath id={`${id}-clip`}>
          <circle r={r} />
        </clipPath>
      </defs>
      <circle r={r + 30} fill={ink.mustard} opacity={0.12} />
      <circle cx={14} cy={18} r={r} fill={ink.outline} opacity={0.7} />
      <circle r={r} fill={ink.navy2} />
      <g clipPath={`url(#${id}-clip)`}>
        <circle r={r} fill="url(#ht-navy)" opacity={0.6} />
        {/* graticule */}
        {[-60, -30, 0, 30, 60].map((la) => (
          <path key={`la${la}`} d={Array.from({ length: 73 }, (_, i) => {
            const [px, py, c] = project(-180 + i * 5, la, lon0, lat0, r);
            return `${i && c >= 0 ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`;
          }).join(" ")} stroke={ink.navy} strokeWidth={la === 0 ? 5 : 3} fill="none" opacity={0.8} />
        ))}
        {Array.from({ length: 12 }, (_, k) => k * 30 - 180).map((lo) => (
          <path key={`lo${lo}`} d={Array.from({ length: 37 }, (_, i) => {
            const [px, py, c] = project(lo, -90 + i * 5, lon0, lat0, r);
            return `${i && c >= 0 ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`;
          }).join(" ")} stroke={ink.navy} strokeWidth={3} fill="none" opacity={0.8} />
        ))}
        {lands.map((p, i) => (
          <g key={i}>
            <path d={polyD(p, lon0, lat0, r)} fill={ink.khaki} />
            <path d={polyD(p, lon0, lat0, r)} fill="url(#ht-khaki)" opacity={0.55} />
            <path d={polyD(p, lon0, lat0, r)} fill="none" stroke={ink.outline} strokeWidth={4} strokeLinejoin="round" />
          </g>
        ))}
        {/* terminator shading toward the lower right */}
        <circle cx={r * 0.35} cy={r * 0.35} r={r * 1.05} fill="none" stroke={ink.outline} strokeWidth={r * 0.5} opacity={0.18} />
      </g>
      <circle r={r} fill="none" stroke={ink.outline} strokeWidth={8} />
      <path d={`M${-r * 0.62},${-r * 0.5} A${r * 0.8},${r * 0.8} 0 0,1 ${-r * 0.2},${-r * 0.78}`} stroke={ink.paper} strokeWidth={14} fill="none" opacity={0.35} strokeLinecap="round" />
    </g>
  );
};

/** A pin at a projected point, label in Oswald with an ink halo; fades out as the point turns away. */
export const GlobePin: React.FC<{ x: number; y: number; vis: number; label: string; f: number; dx?: number; dy?: number; anchor?: "start" | "middle" | "end" }> = ({
  x,
  y,
  vis,
  label,
  f,
  dx = 0,
  dy = -36,
  anchor = "middle",
}) => {
  const o = Math.max(0, Math.min(1, (vis - 0.15) / 0.2));
  if (o <= 0) return null;
  const ring = (f % 40) / 40;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={14 + ring * 36} fill="none" stroke={ink.brick} strokeWidth={5} opacity={1 - ring} />
      <circle cx={x} cy={y} r={13} fill={ink.brick} stroke={ink.outline} strokeWidth={5} />
      <text x={x + dx} y={y + dy} textAnchor={anchor} fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={3} fill={ink.paper} stroke={ink.outline} strokeWidth={9} paintOrder="stroke">
        {label}
      </text>
    </g>
  );
};
