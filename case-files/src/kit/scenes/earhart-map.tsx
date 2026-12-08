import React from "react";
import { INK, PHOTO, RED } from "../inks";
import { TYPE } from "../fonts";
import { clamp01 } from "../anim";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

// Equirectangular window: lon -122.2 (Oakland) at x=48, 2.3 px/deg; lat 0 at y=322.
// Longitudes east of 180 are written as lon+360 (Howland = 183.4).
type LL = [number, number];
const X = (lon: number) => 48 + (lon + 122.2) * 2.3;
const Y = (lat: number) => 322 - lat * 2.3;
const pt = ([lo, la]: LL): [number, number] => [X(lo), Y(la)];
const poly = (pts: LL[]) => "M" + pts.map((p) => pt(p).map((v) => v.toFixed(1)).join(",")).join(" L") + " Z";

// Very simplified coastlines.
const LAND: LL[][] = [
  // North America (with Central America)
  [[-168, 66], [-140, 70], [-120, 70], [-95, 72], [-80, 68], [-62, 58], [-55, 50], [-66, 44], [-70, 41], [-76, 35], [-81, 31], [-80, 25], [-82, 28], [-85, 30], [-90, 29], [-97, 27], [-97, 22], [-92, 18], [-87, 21], [-88, 15], [-83, 10], [-79, 9], [-78, 7], [-82, 8], [-86, 11], [-92, 14], [-105, 20], [-110, 24], [-114, 31], [-117, 32], [-124, 40], [-124, 48], [-130, 55], [-140, 60], [-152, 58], [-165, 62]],
  // Greenland
  [[-55, 60], [-43, 60], [-22, 70], [-18, 78], [-60, 78], [-70, 76]],
  // South America
  [[-78, 8], [-72, 12], [-62, 10], [-52, 5], [-50, 0], [-35, -5], [-39, -13], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-65, -42], [-68, -50], [-72, -52], [-74, -42], [-71, -30], [-70, -18], [-76, -14], [-81, -6], [-80, 0]],
  // Africa
  [[-17, 15], [-17, 21], [-13, 28], [-6, 35], [10, 37], [20, 32], [32, 31], [34, 27], [43, 12], [51, 11], [48, 3], [40, -5], [40, -15], [35, -24], [32, -29], [27, -34], [19, -35], [15, -28], [12, -17], [13, -8], [9, -1], [9, 4], [4, 6], [-5, 5], [-8, 4], [-13, 8]],
  // Eurasia
  [[-9, 37], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54], [10, 57], [5, 58], [5, 62], [14, 68], [25, 71], [40, 68], [60, 70], [80, 73], [100, 76], [130, 72], [160, 70], [180, 68], [200, 66], [200, 64], [180, 62], [163, 60], [156, 52], [142, 59], [135, 54], [141, 48], [132, 43], [129, 35], [126, 37], [121, 40], [122, 31], [120, 23], [110, 20], [109, 12], [105, 9], [100, 13], [101, 7], [103, 1], [100, 4], [98, 9], [98, 16], [94, 17], [92, 22], [88, 22], [80, 15], [77, 8], [73, 17], [70, 22], [66, 25], [57, 26], [59, 22], [52, 16], [43, 13], [39, 21], [35, 28], [34, 31], [36, 36], [27, 37], [26, 40], [23, 38], [19, 42], [13, 45], [16, 41], [18, 40], [16, 38], [12, 42], [9, 44], [3, 43], [-1, 37], [-6, 36]],
  // Britain, Japan, Madagascar
  [[-5, 50], [1, 51], [0, 53], [-3, 56], [-5, 58], [-6, 56], [-4, 53]],
  [[130, 31], [135, 34], [140, 35], [142, 39], [141, 43], [145, 44], [141, 45], [139, 40], [136, 36], [131, 34]],
  [[44, -25], [49, -14], [50, -16], [47, -25]],
  // Sumatra, Borneo, Java, Philippines, New Guinea
  [[95, 5], [98, 4], [106, -6], [104, -6], [100, -1]],
  [[109, 2], [115, 5], [119, 5], [118, 1], [116, -4], [111, -3]],
  [[105, -6], [114, -7], [114, -8.5], [106, -7.5]],
  [[120, 18], [122, 18], [126, 7], [122, 7]],
  [[131, -1], [138, -2], [145, -5], [150, -10], [143, -9], [138, -8], [132, -4]],
  // Australia, New Zealand
  [[114, -22], [122, -18], [130, -12], [136, -12], [137, -16], [142, -11], [146, -19], [153, -25], [151, -34], [146, -39], [138, -35], [131, -31], [115, -34], [113, -26]],
  [[172, -34], [178, -38], [174, -41], [167, -46], [173, -41]],
];

// The 1937 eastbound route (main stops), Oakland to Lae; then the unflown legs.
const FLOWN: LL[] = [
  [-122.2, 37.8], [-111, 32.2], [-90, 30], [-80.2, 25.8], [-66, 18.4], [-63, 10.2], [-55.2, 5.8], [-38.5, -3.7], [-35.2, -5.8],
  [-16.5, 16], [-17.4, 14.7], [0, 16.3], [15, 12.1], [25.3, 13.6], [32.5, 15.6], [39.4, 15.6], [42.7, 13], [67, 24.9],
  [88.4, 22.6], [92.9, 20.1], [96.2, 16.8], [100.5, 13.8], [103.8, 1.3], [107.6, -6.9], [112.7, -7.3], [123.6, -10.2],
  [130.8, -12.5], [147, -6.7],
];
const LAE: LL = [147, -6.7];
const HOWLAND: LL = [183.4, 0.8];
const PLANNED: LL[] = [LAE, HOWLAND, [212, 14]];

const lengths = (pts: [number, number][]) => pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
const partial = (pts: [number, number][], t: number) => {
  const ls = lengths(pts);
  let left = clamp01(t) * ls.reduce((a, b) => a + b, 0);
  const out: [number, number][] = [pts[0]];
  for (let i = 0; i < ls.length; i++) {
    if (left >= ls[i]) {
      out.push(pts[i + 1]);
      left -= ls[i];
    } else {
      const k = ls[i] ? left / ls[i] : 0;
      out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]);
      break;
    }
  }
  return out;
};
const path = (pts: [number, number][]) => "M" + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L");

/** Route anchors in WorldRouteMap as fractions of the 800 x 620 box (for pins, tags, MarkerCircle). */
export const WORLD_ROUTE_POINTS = {
  oakland: { x: X(-122.2) / 800, y: Y(37.8) / 620 },
  lae: { x: X(LAE[0]) / 800, y: Y(LAE[1]) / 620 },
  howland: { x: X(HOWLAND[0]) / 800, y: Y(HOWLAND[1]) / 620 },
};

const tagW = (text: string, size = 38) => text.length * size * 0.62 + 20;
const Tag: React.FC<{ x: number; y: number; text: string; size?: number }> = ({ x, y, text, size = 38 }) => {
  const wpx = tagW(text, size);
  return (
    <g>
      <rect x={x} y={y} width={wpx} height={size * 1.35} fill={PHOTO} />
      <text x={x + 10} y={y + size * 1.02} fontFamily={TYPE} fontSize={size} fill={INK} letterSpacing={1}>
        {text}
      </text>
    </g>
  );
};

/**
 * Beats 2-3: a world map print, Americas to the mid-Pacific, the equator dashed. progress 0..1 draws
 * the flown route (red dashes) from Oakland east to Lae, New Guinea; planned shows the unflown legs
 * Lae - Howland - home as faint slate dashes. labels shows the LAE and HOWLAND tags (38 px in the box);
 * laeLabel / howlandLabel override each tag on its own (both default to labels). HOWLAND hangs on a leader under its dot;
 * ring draws the small slate ring round Howland (turn it off under a red MarkerCircle).
 */
export const WorldRouteMap: React.FC<
  SceneProps & { progress?: number; planned?: boolean; labels?: boolean; laeLabel?: boolean; howlandLabel?: boolean; ring?: boolean }
> = ({ w, h, progress = 1, planned = true, labels = true, laeLabel = labels, howlandLabel = labels, ring = true }) => {
  const id = useIds("eaworld");
  const flown = FLOWN.map(pt);
  const drawn = partial(flown, progress);
  const head = drawn[drawn.length - 1];
  const [lx, ly] = pt(LAE);
  const [hx, hy] = pt(HOWLAND);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="0.5" stopColor={D2} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.8} color={D0} opacity={0.5} />
      {/* graticule every 30 degrees */}
      <g stroke={D3} strokeWidth={1.2} opacity={0.45}>
        {[-90, -60, -30, 0, 30, 60, 90, 120, 150, 180].map((lo) => (
          <line key={lo} x1={X(lo)} y1={0} x2={X(lo)} y2={620} />
        ))}
        {[60, 30, -30].map((la) => (
          <line key={la} x1={0} y1={Y(la)} x2={800} y2={Y(la)} />
        ))}
      </g>
      <line x1={0} y1={Y(0)} x2={800} y2={Y(0)} stroke={D4} strokeWidth={2} strokeDasharray="14 8" opacity={0.7} />
      <g fill={D4} stroke={D5} strokeWidth={1.5} strokeLinejoin="round">
        {LAND.map((p, i) => (
          <path key={i} d={poly(p)} />
        ))}
      </g>
      {/* unflown legs */}
      {planned ? <path d={path(PLANNED.map(pt))} fill="none" stroke={D0} strokeWidth={4} strokeDasharray="10 9" opacity={0.85} /> : null}
      {/* Howland: a tiny dot ringed in dark slate */}
      <circle cx={hx} cy={hy} r={4} fill={D6} />
      {ring ? <circle cx={hx} cy={hy} r={9} fill="none" stroke={D0} strokeWidth={3} /> : null}
      {/* the flown route */}
      {progress > 0 ? (
        <>
          <path d={path(drawn)} fill="none" stroke={D6} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" opacity={0.35} />
          <path d={path(drawn)} fill="none" stroke={RED} strokeWidth={5} strokeDasharray="14 8" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={head[0]} cy={head[1]} r={7} fill={RED} />
        </>
      ) : null}
      <circle cx={lx} cy={ly} r={5} fill={D0} opacity={progress >= 1 ? 0 : 0.8} />
      {/* LAE sits up-left of its dot; HOWLAND hangs below its dot in open ocean on a short leader */}
      {laeLabel ? <Tag x={lx - 102} y={ly - 64} text="LAE" /> : null}
      {howlandLabel ? (
        <>
          <line x1={hx} y1={hy + 10} x2={hx} y2={hy + 40} stroke={D6} strokeWidth={3} />
          <Tag x={hx + 35 - tagW("HOWLAND")} y={hy + 40} text="HOWLAND" />
        </>
      ) : null}
    </svg>
  );
};

/** Nikumaroro anchors in NikumaroroAtoll (fractions of the 800 x 620 box): the atoll centre and size. */
export const NIKUMARORO_POINT = { x: 400 / 800, y: 310 / 620, rx: 250 / 800, ry: 130 / 620 };

/**
 * Beat 9 theory card: Nikumaroro (Gardner Island) from above, a narrow ring of land round a pale lagoon,
 * surf on the reef edge, deep water all round. Built to read at small print sizes. drift 0..1 slides the swell.
 */
export const NikumaroroAtoll: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("eaniku");
  const cx = NIKUMARORO_POINT.x * 800;
  const cy = NIKUMARORO_POINT.y * 620;
  const rim = "M-240,10 Q-250,-60 -170,-96 Q-40,-140 120,-118 Q236,-100 250,-30 Q258,40 170,84 Q40,130 -110,108 Q-226,84 -240,10 Z";
  const lagoon = "M-196,8 Q-200,-44 -140,-70 Q-30,-104 110,-86 Q200,-72 208,-24 Q212,30 140,60 Q30,94 -96,78 Q-186,60 -196,8 Z";
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("sea")} cx="0.5" cy="0.5" r="0.7">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D0} />
        </radialGradient>
        <Blur id={id("b")} sd={10} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={1} color={D0} opacity={0.45} />
      <g transform={`translate(${cx + drift * 6},${cy}) rotate(-14)`}>
        {/* shallow reef halo and the surf line */}
        <path d={rim} fill={D4} opacity={0.7} transform="scale(1.16)" filter={`url(#${id("b")})`} />
        <path d={rim} fill="none" stroke={D6} strokeWidth={10} transform="scale(1.06)" opacity={0.85} />
        {/* the land ring, dark with scrub */}
        <path d={rim} fill={D0} />
        <path d={lagoon} fill={D5} />
        <path d={lagoon} fill="none" stroke={D2} strokeWidth={6} transform="scale(0.9)" opacity={0.5} />
        {/* channels through the rim */}
        <rect x={-40} y={86} width={22} height={34} fill={D5} transform="rotate(8)" />
        <rect x={150} y={60} width={18} height={30} fill={D5} transform="rotate(-24 159 75)" />
      </g>
    </svg>
  );
};
