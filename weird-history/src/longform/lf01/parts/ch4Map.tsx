import React from "react";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";

/**
 * Poster map of the Americas from the US Gulf coast to Cape Horn (for 4.9a): equirectangular, lon -118..-32,
 * lat 34..-56, world AM_W × AM_H at K px per degree, drawn from (0,0). amGeo(lon, lat) places things on it.
 * Coarse, stylised coastlines in the style of AtlanticMap (navy sea, khaki land, inked coast).
 */
const K = 11.5;
const LON0 = -118;
const LAT0 = 34;
export const AM_W = 86 * K;
export const AM_H = 90 * K;
export const amGeo = (lon: number, lat: number): [number, number] => [(lon - LON0) * K, (LAT0 - lat) * K];
const poly = (pts: number[][]) => pts.map(([lo, la], i) => `${i ? "L" : "M"}${amGeo(lo, la).map((v) => v.toFixed(0)).join(",")}`).join(" ") + "Z";

const LAND = [
  [-119, 36], [-118.4, 34], [-117.1, 32.5], [-116, 30.5], [-114.2, 28], [-112.3, 26], [-110.2, 23.2], [-109.6, 23.3], [-111, 25.6],
  [-112.6, 28.6], [-114.6, 31.2], [-112.2, 29], [-110.5, 27.2], [-109, 25.6], [-106, 23], [-105.3, 20.5], [-104, 19], [-101, 17.5],
  [-98.5, 16.3], [-96.5, 15.7], [-94.5, 16.2], [-93, 15.6], [-91.5, 14], [-88.5, 13.3], [-87.5, 13], [-85.9, 11], [-85.7, 10],
  [-83, 8.3], [-81, 8], [-80, 7.4], [-78.2, 8.3], [-77.3, 7], [-77.5, 4], [-78.8, 1.5], [-80, 1], [-80.3, -2.5], [-81.2, -5],
  [-79.5, -7.5], [-77, -12], [-76, -14], [-71, -17.5], [-70.3, -18.5], [-70.2, -23], [-70.5, -27], [-71.5, -30], [-71.6, -33],
  [-73.5, -37], [-73.5, -41], [-74, -44], [-75.5, -47], [-75.3, -50], [-74.5, -52.5], [-71, -54], [-68.5, -55], [-66.5, -55],
  [-68.3, -53], [-68.5, -52.3], [-69.5, -51], [-69, -50], [-67.5, -48], [-65.8, -47.5], [-67.5, -46], [-66, -45], [-65, -43],
  [-64, -42.5], [-65, -41], [-62.3, -40.6], [-62, -39], [-57.5, -38], [-56.7, -36.5], [-57.3, -35.4], [-58.5, -34.5], [-56, -34.8],
  [-54, -34.5], [-53, -33.5], [-50.5, -30.5], [-48.6, -28], [-48.5, -26], [-46.5, -24], [-44, -23], [-41, -22], [-40, -19.5],
  [-39, -17], [-39, -14], [-38.5, -13], [-37, -11], [-35, -9], [-34.8, -7], [-35.5, -5.3], [-38.5, -3.8], [-41, -3], [-44, -2.5],
  [-47, -0.8], [-49, -0.5], [-50, 1.8], [-51, 4], [-52, 5], [-55, 6], [-58, 7], [-60, 8.5], [-61, 10], [-62, 10.7], [-64, 10.6],
  [-66, 10.6], [-68.3, 10.6], [-69.5, 11.5], [-70.2, 11.6], [-71.8, 12.4], [-73, 11.3], [-74.5, 11], [-75.5, 10.5], [-76, 9.5],
  [-76.8, 8.4], [-77.5, 8.6], [-79, 9.6], [-80, 9.3], [-81.5, 9], [-83, 10], [-83.7, 11], [-83.5, 13], [-83.2, 15], [-84.5, 15.9],
  [-86.5, 15.8], [-88.2, 16], [-88.3, 18.2], [-87.5, 19.5], [-87, 21.5], [-88, 21.5], [-90.5, 21], [-91, 19], [-92, 18.6],
  [-94.5, 18.2], [-96, 19], [-97.2, 20.5], [-97.7, 22], [-97.5, 25], [-97.3, 27.5], [-95, 29.3], [-93, 29.7], [-90.5, 29.1],
  [-89.2, 29.2], [-89, 30.2], [-87, 30.4], [-85.5, 29.7], [-84, 30], [-82.8, 29.2], [-82.7, 28], [-81.8, 26.5], [-81.2, 25.2],
  [-80.4, 25.2], [-80, 26.7], [-80.5, 28.5], [-81.4, 30.4], [-81, 31.5], [-79.5, 33], [-78, 34], [-76, 36], [-119, 36],
];
const ISLANDS = [
  [[-84.9, 21.9], [-83, 23], [-81, 23.2], [-79, 22.5], [-77.5, 21.6], [-75.5, 20.8], [-74.2, 20.2], [-75.5, 19.9], [-77.7, 19.9], [-78.5, 21.5], [-82, 22.1]],
  [[-74.4, 18.4], [-72.8, 19.9], [-70, 19.8], [-68.4, 18.6], [-71, 17.7], [-74.4, 18.2]],
  [[-78.3, 18.4], [-76.2, 18], [-77.2, 17.7]],
  [[-67.2, 18.5], [-65.6, 18.4], [-65.7, 18], [-67.2, 17.95]],
  [[-61.9, 10.7], [-61, 10.8], [-61, 10.1], [-61.9, 10.1]],
];

/** The Americas poster map. `empire` 0..1 tints the land brick (the old Spanish and Portuguese empires). */
export const AmericasMap: React.FC<{ t: number; empire: number }> = ({ t, empire }) => (
  <g>
    <rect x={-1400} y={-600} width={AM_W + 2400} height={AM_H + 1200} fill={ink.navy} />
    <rect x={-1400} y={-600} width={AM_W + 2400} height={AM_H + 1200} fill="url(#ht-navy)" opacity={0.45} />
    {[-105, -90, -75, -60, -45].map((lo) => {
      const [x] = amGeo(lo, 0);
      return <path key={`lo${lo}`} d={`M${x},-200 L${x},${AM_H + 200}`} stroke={ink.navy2} strokeWidth={3} />;
    })}
    {[30, 15, 0, -15, -30, -45].map((la) => {
      const [, y] = amGeo(0, la);
      return <path key={`la${la}`} d={`M-1400,${y} L${AM_W + 1000},${y}`} stroke={ink.navy2} strokeWidth={la === 0 ? 6 : 3} />;
    })}
    {Array.from({ length: 18 }, (_, i) => {
      const x = ((i * 397) % (AM_W + 200)) - 100 + Math.sin(t / 30 + i) * 8;
      const y = ((i * 263) % AM_H) + 40;
      return <path key={`w${i}`} d={`M${x},${y} q12,-9 24,0 t24,0`} stroke={ink.paper} strokeWidth={3} fill="none" opacity={0.25} />;
    })}
    {[LAND, ...ISLANDS].map((p, i) => (
      <g key={i}>
        <path d={poly(p)} fill={ink.outline} transform="translate(5,5)" opacity={0.6} />
        <path d={poly(p)} fill={ink.khaki} />
        <path d={poly(p)} fill="url(#ht-khaki)" opacity={0.6} />
        {empire > 0 && <path d={poly(p)} fill={ink.brick} opacity={0.55 * empire} />}
        <path d={poly(p)} fill="none" stroke={ink.outline} strokeWidth={4} strokeLinejoin="round" />
      </g>
    ))}
    {/* the USA, faded, to the north */}
    <text x={amGeo(-100, 31)[0]} y={amGeo(-100, 31)[1]} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={4} fill={ink.outline} opacity={0.45}>
      UNITED STATES
    </text>
    <text x={amGeo(-100, -20)[0]} y={amGeo(-100, -20)[1]} textAnchor="middle" fontFamily={titleFont} fontSize={40} letterSpacing={10} fill={ink.paper} opacity={0.6}>
      PACIFIC
    </text>
    <text x={amGeo(-38, 10)[0]} y={amGeo(-38, 10)[1]} textAnchor="middle" fontFamily={titleFont} fontSize={40} letterSpacing={10} fill={ink.paper} opacity={0.6}>
      ATLANTIC
    </text>
  </g>
);
