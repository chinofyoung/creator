import React from "react";
import { INK, PHOTO, RED, rng } from "../../kit/inks";
import { TYPE } from "../../kit/fonts";
import { clamp01 } from "../../kit/anim";
import { Pine } from "../../kit/scenes/cooper-shapes";
import { Blur, CloudBank, D0, D1, D2, D3, D4, D5, D6, FH, FigSvg, FigureScene, FW, HalftoneBands, NightSky, RainW, Silhouette, Skeleton, useIds } from "./common";
import { CashBundleGlyph } from "./objects";
import { KneelingChild } from "./people";

// Places: the forest at night, the Columbia at Tena Bar, the map of southwest Washington.

/** A band of conifers across the 1100 box standing on y. */
const Treeline: React.FC<{ seed: number; y: number; hMin: number; hMax: number; gap: number; fill: string; dx?: number }> = ({ seed, y, hMin, hMax, gap, fill, dx = 0 }) => {
  const r = rng(seed);
  const trees: { x: number; h: number; dy: number }[] = [];
  for (let x = -160; x < FW + 160; x += gap * (0.55 + r() * 0.8)) trees.push({ x, h: hMin + r() * (hMax - hMin), dy: r() * 14 });
  return (
    <g>
      {trees.map((t, i) => (
        <g key={i} transform={`translate(${(t.x + dx).toFixed(1)},${(y + t.dy).toFixed(1)})`}>
          <Pine h={t.h} fill={fill} seed={seed * 13 + i} />
        </g>
      ))}
      <rect x={-200} y={y + 6} width={FW + 400} height={FH} fill={fill} />
    </g>
  );
};

/**
 * Night forest of southwest Washington: steep ridges of conifer in layers, cloud and rain. parallax
 * 0..1 slides the layers at different rates (near ones faster); descend 0..1 comes down through the
 * cloud deck toward the canopy (cloud thins, trees rise and grow); dark 0..1 blackens it (5.11).
 * width / height = box size in px (alias of w / h).
 */
export const ForestNight: React.FC<FigureScene & { width?: number; height?: number; rain?: boolean; parallax?: number; descend?: number; dark?: number }> = ({
  w,
  h,
  width,
  height,
  drift = 0,
  rain = true,
  parallax = 0,
  descend = 1,
  dark = 0,
}) => {
  const id = useIds("lfforest");
  const p = parallax * 160;
  const d = clamp01(descend);
  const lift = (1 - d) * 160;
  const grow = 1 + d * 0.12;
  return (
    <FigSvg w={w ?? width} h={h ?? height}>
      <defs>
        <Blur id={id("b")} sd={16} />
        <Blur id={id("b6")} sd={6} />
      </defs>
      <NightSky id={id} top={D0} mid={D2} bottom={D3} />
      <g transform={`translate(0,${lift}) translate(550,620) scale(${grow}) translate(-550,-620)`}>
        <Treeline seed={801} y={300} hMin={50} hMax={110} gap={22} fill={D3} dx={-p * 0.2} />
        <ellipse cx={550} cy={330} rx={800} ry={50} fill={D4} opacity={0.55} filter={`url(#${id("b")})`} />
        <Treeline seed={802} y={380} hMin={90} hMax={170} gap={30} fill={D2} dx={-p * 0.45} />
        <ellipse cx={550 - p * 0.3} cy={420} rx={700} ry={40} fill={D3} opacity={0.5} filter={`url(#${id("b")})`} />
        <Treeline seed={803} y={480} hMin={150} hMax={260} gap={42} fill={D1} dx={-p * 0.75} />
        <Treeline seed={804} y={600} hMin={260} hMax={420} gap={70} fill={D0} dx={-p * 1.2} />
      </g>
      {/* the cloud deck, thinning as we come down through it */}
      <g opacity={0.95 * (1 - d) + 0.18}>
        <CloudBank id={id("b")} seed={805} y={120} dx={drift * 120} fill={D3} opacity={0.8} ry={70} n={10} />
        <CloudBank id={id("b")} seed={806} y={300} dx={-drift * 160} fill={D2} opacity={0.6 * (1 - d) + 0.1} ry={90} n={10} />
      </g>
      {rain ? <RainW seed={807} n={170} opacity={0.32} slant={0.3} drift={drift} len={1.2} /> : null}
      {dark > 0 ? <rect width={FW} height={FH} fill={D0} opacity={0.6 * clamp01(dark)} /> : null}
      <HalftoneBands id={id("ht")} x={0} y={0} w={FW} h={FH} bands={5} maxR={2.2} minR={0.4} color={D0} opacity={0.25} />
    </FigSvg>
  );
};

// ---- Tena Bar ---------------------------------------------------------------------------------

const digger: Skeleton = {
  view: "side",
  facing: 1,
  head: [56, -286],
  neck: [40, -262],
  hip: [-10, -160],
  armFar: [[52, -196], [86, -150]],
  armNear: [[40, -200], [74, -120]],
  legFar: [[30, -86], [16, 0]],
  legNear: [[-36, -84], [-44, 0]],
};

/**
 * February 1980, Tena Bar on the Columbia: a grey winter sky, the wide river, the low wooded Oregon
 * shore, a sandy beach in front. sand (default true) shows the beach; dig 0..1 scrapes a hollow and
 * uncovers the three rotted bundles (dig >= 0.5); child = a small figure kneeling, seen from behind,
 * no face; dredge = a dredge barge spraying sand onto the bar (theory); digger = a lone silhouette
 * with a shovel at dusk (theory; the sky darkens). drift moves the water.
 */
export const ColumbiaRiverbank: React.FC<FigureScene & { sand?: boolean; dig?: number; child?: boolean; dredge?: boolean; digger?: boolean }> = ({
  w,
  h,
  drift = 0,
  sand = true,
  dig = 0,
  child = false,
  dredge = false,
  digger: showDigger = false,
}) => {
  const id = useIds("lftena");
  const hz = sand ? 230 : 300;
  const dusk = showDigger;
  const dg = clamp01(dig);
  const r = rng(821);
  const pebbles = Array.from({ length: 90 }).map(() => ({ x: r() * FW, y: hz + 170 + r() * 300, rx: 2 + r() * 6 }));
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={10} />
        <Blur id={id("b3")} sd={3} />
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dusk ? D1 : D3} />
          <stop offset="1" stopColor={dusk ? D4 : D5} />
        </linearGradient>
        <linearGradient id={id("water")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dusk ? D2 : D4} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
        <linearGradient id={id("sand")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dusk ? D3 : D5} />
          <stop offset="1" stopColor={dusk ? D1 : D3} />
        </linearGradient>
      </defs>
      <rect width={FW} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={FW} h={hz} bands={5} maxR={2.4} minR={0.5} color={D0} opacity={0.35} />
      <CloudBank id={id("b")} seed={822} y={60} dx={drift * 60} fill={dusk ? D1 : D4} opacity={0.6} ry={34} />
      {/* far Oregon shore: low wooded hills */}
      <path d={`M0,${hz - 30} Q200,${hz - 70} 420,${hz - 40} Q640,${hz - 80} 860,${hz - 44} Q1000,${hz - 60} 1100,${hz - 40} L1100,${hz + 4} L0,${hz + 4} Z`} fill={D2} />
      <g>
        {Array.from({ length: 70 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 16 - 6},${hz + 2})`}>
            <Pine h={14 + ((i * 37) % 17)} fill={D1} seed={830 + i} />
          </g>
        ))}
      </g>
      {/* the river, wide and flat */}
      <rect y={hz + 4} width={FW} height={sand ? 150 : FH - hz} fill={`url(#${id("water")})`} />
      <g fill={D6} opacity={0.4}>
        {Array.from({ length: 34 }).map((_, i) => (
          <rect key={i} x={((i * 131) % 1180) - 40 + drift * ((i % 3) + 1) * 14} y={hz + 14 + ((i * 41) % (sand ? 130 : 300))} width={30 + ((i * 13) % 60)} height={2.5} rx={1} />
        ))}
      </g>
      {dredge ? (
        <g>
          {/* dredge barge mid-river with its pipeline running to the bar, spraying sand */}
          <g transform={`translate(780,${hz + 70})`} fill={D0}>
            <path d="M-110,0 L110,0 L96,22 L-96,22 Z" />
            <rect x={-60} y={-40} width={70} height={40} />
            <path d="M20,-6 L60,-90 L66,-88 L30,-4 Z" />
            <rect x={-30} y={-62} width={8} height={24} />
          </g>
          <path d={`M700,${hz + 88} Q560,${hz + 110} 420,${hz + 136}`} stroke={D0} strokeWidth={7} fill="none" />
          <g fill={D5} opacity={0.8}>
            {Array.from({ length: 60 }).map((_, i) => {
              const t = i / 60;
              const sx = 420 - t * 160 + Math.sin(i * 7) * 8;
              const sy = hz + 136 - Math.sin(t * Math.PI) * 90 + Math.cos(i * 3) * 6 + drift * 6;
              return <circle key={i} cx={sx} cy={sy} r={2 + (i % 3)} />;
            })}
          </g>
        </g>
      ) : null}
      {sand ? (
        <>
          <path d={`M0,${hz + 150} Q260,${hz + 132} 560,${hz + 146} Q820,${hz + 160} 1100,${hz + 140} L1100,620 L0,620 Z`} fill={`url(#${id("sand")})`} />
          <path d={`M0,${hz + 150} Q260,${hz + 132} 560,${hz + 146} Q820,${hz + 160} 1100,${hz + 140}`} stroke={D6} strokeWidth={4} fill="none" opacity={0.6} />
          <HalftoneBands id={id("sht")} x={0} y={hz + 140} w={FW} h={FH - hz - 140} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.42} dir="up" />
          <g fill={D1} opacity={0.45}>
            {pebbles.map((pp, i) => (
              <ellipse key={i} cx={pp.x} cy={pp.y} rx={pp.rx} ry={pp.rx * 0.6} />
            ))}
          </g>
          {/* driftwood */}
          <path d="M80,560 L300,530 L306,540 L90,574 Z M250,528 L290,500 L296,506 L262,534 Z" fill={D1} />
          {dg > 0 ? (
            <g>
              <ellipse cx={600} cy={500} rx={170 * dg + 20} ry={46 * dg + 8} fill={D2} opacity={0.9} filter={`url(#${id("b3")})`} />
              <ellipse cx={600} cy={492} rx={150 * dg + 10} ry={34 * dg + 4} fill={D1} opacity={0.6} filter={`url(#${id("b3")})`} />
              {dg >= 0.5 ? (
                <g opacity={clamp01((dg - 0.5) * 3)}>
                  <g transform="translate(540,490) rotate(-12) scale(0.42)"><CashBundleGlyph seed={1} /></g>
                  <g transform="translate(640,478) rotate(9) scale(0.4)"><CashBundleGlyph seed={2} /></g>
                  <g transform="translate(600,512) rotate(-3) scale(0.44)"><CashBundleGlyph seed={3} /></g>
                </g>
              ) : null}
              {/* scraped sand heaped on the lip */}
              <path d={`M${600 - 190 * dg},${510} Q600,${520 + 20 * dg} ${600 + 190 * dg},${510} L${600 + 200 * dg},${528} L${600 - 200 * dg},${528} Z`} fill={D4} opacity={0.8} filter={`url(#${id("b3")})`} />
            </g>
          ) : null}
          {child ? (
            <g transform="translate(790,530) scale(0.85)">
              <KneelingChild />
            </g>
          ) : null}
          {showDigger ? (
            <g transform="translate(360,520) scale(0.75)">
              <Silhouette s={digger} fill={D0} rim={D2} dress={{ plain: true, hat: "fedora" }} />
              {/* shovel: handle through both hands, blade in the sand */}
              <path d="M110,-190 L60,30" stroke={D0} strokeWidth={8} />
              <path d="M44,20 L80,28 L70,62 L40,52 Z" fill={D0} />
              <ellipse cx={90} cy={44} rx={60} ry={10} fill={D2} opacity={0.8} />
            </g>
          ) : null}
        </>
      ) : null}
      {dusk ? <rect width={FW} height={FH} fill={D0} opacity={0.25} /> : null}
    </FigSvg>
  );
};

// ---- the map ------------------------------------------------------------------------------------

export type MapFocus = "region" | "search";

/** Lon/lat windows for the two map framings. region: Seattle to Portland; search: Lake Merwin to Tena Bar. */
const WINDOWS: Record<MapFocus, { lon0: number; lon1: number; lat0: number; lat1: number }> = {
  region: { lon0: -126.2, lon1: -118.88, lat0: 47.95, lat1: 45.1 },
  search: { lon0: -123.35, lon1: -121.65, lat0: 46.13, lat1: 45.47 },
};

/** Project lon/lat into the 1100 x 620 box for a focus. */
export const mapXY = (lon: number, lat: number, focus: MapFocus = "region"): [number, number] => {
  const wdw = WINDOWS[focus];
  return [((lon - wdw.lon0) / (wdw.lon1 - wdw.lon0)) * FW, ((wdw.lat0 - lat) / (wdw.lat0 - wdw.lat1)) * FH];
};

/** Named places (lon, lat). */
export const MAP_PLACES = {
  seattle: [-122.33, 47.61],
  seatac: [-122.31, 47.45],
  portland: [-122.68, 45.52],
  vancouver: [-122.67, 45.63],
  ariel: [-122.56, 45.955],
  lakeMerwin: [-122.45, 45.965],
  tenaBar: [-122.76, 45.715],
  lewisMouth: [-122.78, 45.86],
} as const;

/** A place as fractions of the map box (for MarkerCircle / RedString targets on a print). */
export const mapPoint = (place: keyof typeof MAP_PLACES, focus: MapFocus = "region") => {
  const [x, y] = mapXY(MAP_PLACES[place][0], MAP_PLACES[place][1], focus);
  return { x: x / FW, y: y / FH };
};

type LL = [number, number];
const COAST: LL[] = [
  [-124.68, 48.0], [-124.6, 47.85], [-124.42, 47.6], [-124.3, 47.35], [-124.2, 47.1], [-124.12, 46.98], [-123.95, 46.98], [-124.1, 46.9],
  [-124.07, 46.72], [-123.95, 46.6], [-124.05, 46.45], [-124.05, 46.28], [-123.95, 46.2], [-123.95, 45.95], [-123.97, 45.7], [-123.97, 45.45],
  [-124.0, 45.2], [-124.02, 44.9],
];
const PUGET: LL[] = [
  [-122.7, 48.0], [-122.42, 47.75], [-122.38, 47.62], [-122.4, 47.48], [-122.45, 47.32], [-122.58, 47.2], [-122.8, 47.1], [-122.95, 47.08],
  [-122.9, 47.16], [-122.7, 47.26], [-122.6, 47.4], [-122.55, 47.58], [-122.62, 47.75], [-122.82, 47.95],
];
const COLUMBIA: LL[] = [
  [-124.05, 46.25], [-123.85, 46.24], [-123.6, 46.25], [-123.4, 46.2], [-123.2, 46.17], [-122.95, 46.1], [-122.88, 46.03], [-122.85, 45.94],
  [-122.8, 45.84], [-122.77, 45.73], [-122.76, 45.66], [-122.68, 45.61], [-122.55, 45.6], [-122.35, 45.57], [-122.1, 45.58], [-121.88, 45.66],
  [-121.5, 45.71], [-121.2, 45.65], [-120.9, 45.66], [-120.4, 45.7], [-119.9, 45.85], [-119.4, 45.92], [-118.9, 46.0],
];
const WILLAMETTE: LL[] = [[-122.77, 45.65], [-122.74, 45.6], [-122.68, 45.52], [-122.66, 45.45], [-122.62, 45.35], [-122.75, 45.25], [-122.95, 45.1]];
const LEWIS: LL[] = [
  [-121.6, 46.12], [-121.92, 46.08], [-122.1, 46.03], [-122.28, 45.99], [-122.4, 45.97], [-122.52, 45.95], [-122.64, 45.9], [-122.78, 45.86],
];
const COWLITZ: LL[] = [[-122.3, 46.55], [-122.6, 46.5], [-122.85, 46.35], [-122.9, 46.14], [-122.93, 46.1]];
const MERWIN: LL[] = [[-122.56, 45.955], [-122.48, 45.968], [-122.4, 45.985], [-122.33, 45.99], [-122.38, 45.976], [-122.47, 45.958]];
const PEAKS: LL[] = [[-121.76, 46.85], [-122.19, 46.2], [-121.49, 46.2], [-121.7, 45.37]];
/** Flight 305 southbound out of Seattle (approximate), and its circling loop before landing. */
const ROUTE: LL[] = [[-122.31, 47.45], [-122.48, 47.05], [-122.58, 46.55], [-122.6, 46.05], [-122.62, 45.62], [-122.7, 45.2], [-122.8, 44.8]];
const LOOP_C: LL = [-122.5, 47.55];

const path = (pts: LL[], focus: MapFocus, close = false) =>
  "M" + pts.map(([lo, la]) => mapXY(lo, la, focus).map((v) => v.toFixed(1)).join(",")).join(" L") + (close ? " Z" : "");

const MapTag: React.FC<{ x: number; y: number; text: string; size: number; anchor?: "start" | "end" | "middle" }> = ({ x, y, text, size, anchor = "start" }) => {
  const wpx = text.length * size * 0.62 + size * 0.7;
  const x0 = anchor === "start" ? x : anchor === "end" ? x - wpx : x - wpx / 2;
  return (
    <g>
      <rect x={x0 + 2} y={y + 3} width={wpx} height={size * 1.36} fill={D0} opacity={0.45} />
      <rect x={x0} y={y} width={wpx} height={size * 1.36} fill={PHOTO} />
      <text x={x0 + size * 0.35} y={y + size * 1.02} fontFamily={TYPE} fontSize={size} fill={INK} letterSpacing={0.6}>
        {text}
      </text>
    </g>
  );
};

/** Marker stroke (red, mark layer) drawn on with progress p via pathLength. */
const Mark: React.FC<{ d: string; p: number; width?: number; dash?: string }> = ({ d, p, width = 6, dash }) =>
  p <= 0 ? null : dash ? (
    <g opacity={clamp01(p * 4)}>
      <path d={d} stroke={RED} strokeWidth={width} fill="none" strokeLinecap="round" strokeDasharray={dash} opacity={0.92} />
    </g>
  ) : (
    <path d={d} pathLength={1} stroke={RED} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${clamp01(p)} 2`} opacity={0.92} />
  );

/**
 * Typed-label map of southwest Washington and northwest Oregon (duotone print, rivers pale, land
 * slate, the Pacific darker). focus "region" frames Seattle to Portland; focus "search" frames the
 * Lewis River, Lake Merwin, Ariel and Tena Bar. Red marker layers, each 0..1 progress:
 * flightPath (Seattle south toward Reno, with "RENO" arrow), loop (circling over Puget Sound),
 * search (the search zone ring), lewisArrow (down the Lewis to where it meets the Columbia, below Tena Bar).
 * marks 0..1 reveals the point markers (Ariel, Lake Merwin, Tena Bar); labels toggles typed labels.
 */
export const MapSWWashington: React.FC<
  FigureScene & { focus?: MapFocus; flightPath?: number; loop?: number; search?: number; lewisArrow?: number; marks?: number; labels?: boolean; tenaBar?: boolean }
> = ({ w, h, focus = "region", flightPath = 0, loop = 0, search = 0, lewisArrow = 0, marks = 0, labels = true, tenaBar = true }) => {
  const id = useIds("lfmap");
  const f = focus;
  const xy = (p: readonly [number, number]) => mapXY(p[0], p[1], f);
  const region = f === "region";
  const tag = region ? 21 : 25;
  const sea = [...COAST, [-127, 44.9] as LL, [-127, 48.1] as LL];
  const [mx, my] = xy(MAP_PLACES.lakeMerwin);
  const [ax, ay] = xy(MAP_PLACES.ariel);
  const [tx, ty] = xy(MAP_PLACES.tenaBar);
  const [sx, sy] = xy(MAP_PLACES.seattle);
  const [stx, sty] = xy(MAP_PLACES.seatac);
  const [px, py] = xy(MAP_PLACES.portland);
  const [vx, vy] = xy(MAP_PLACES.vancouver);
  const searchC = mapXY(-122.5, 45.95, f);
  const searchR = region ? [46, 26] : [230, 120];
  const loopC = mapXY(LOOP_C[0], LOOP_C[1], f);
  const loopD = `M${loopC[0] + 40},${loopC[1] - 10} C${loopC[0] + 70},${loopC[1] + 50} ${loopC[0] - 60},${loopC[1] + 70} ${loopC[0] - 60},${loopC[1] + 10} C${loopC[0] - 60},${loopC[1] - 50} ${loopC[0] + 50},${loopC[1] - 60} ${loopC[0] + 50},${loopC[1] - 4} C${loopC[0] + 50},${loopC[1] + 30} ${loopC[0] - 20},${loopC[1] + 40} ${loopC[0] - 30},${loopC[1] + 10}`;
  const routeEnd = mapXY(-122.72, 45.15, f);
  const lewis = LEWIS.slice(3);
  const mk = clamp01(marks);
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <linearGradient id={id("land")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
        <Blur id={id("b")} sd={3} />
      </defs>
      <rect width={FW} height={FH} fill={`url(#${id("land")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={FW} h={FH} bands={6} maxR={2.6} minR={0.8} color={D0} opacity={0.5} />
      {/* graticule */}
      <g stroke={D4} strokeWidth={1} opacity={0.35}>
        {(region ? [-126, -125, -124, -123, -122, -121, -120, -119] : [-123.25, -123, -122.75, -122.5, -122.25, -122, -121.75]).map((lo) => {
          const [gx] = mapXY(lo, 46, f);
          return <line key={lo} x1={gx} y1={0} x2={gx} y2={FH} />;
        })}
        {(region ? [47.5, 47, 46.5, 46, 45.5] : [46, 45.75, 45.5]).map((la) => {
          const [, gy] = mapXY(-122, la, f);
          return <line key={la} x1={0} y1={gy} x2={FW} y2={gy} />;
        })}
      </g>
      {/* the Pacific and Puget Sound */}
      {region ? (
        <>
          <path d={path(sea, f, true)} fill={D1} />
          <path d={path(COAST, f)} stroke={D5} strokeWidth={2.5} fill="none" opacity={0.7} />
          <path d={path(PUGET, f, true)} fill={D1} stroke={D5} strokeWidth={2} opacity={0.95} />
          {PEAKS.map((pk, i) => {
            const [kx, ky] = xy(pk);
            return <path key={i} d={`M${kx - 12},${ky + 8} L${kx},${ky - 12} L${kx + 12},${ky + 8} Z`} fill={D5} opacity={0.8} />;
          })}
        </>
      ) : null}
      {/* rivers */}
      <g fill="none" stroke={D6} strokeLinecap="round" strokeLinejoin="round">
        <path d={path(COLUMBIA, f)} strokeWidth={region ? 7 : 16} />
        <path d={path(WILLAMETTE, f)} strokeWidth={region ? 3.5 : 8} />
        <path d={path(LEWIS, f)} strokeWidth={region ? 2.5 : 6} />
        <path d={path(COWLITZ, f)} strokeWidth={region ? 2.5 : 6} />
      </g>
      <path d={path(MERWIN, f, true)} fill={D6} />
      {/* cities */}
      <g fill={D0} stroke={D6} strokeWidth={2}>
        {region ? <rect x={sx - 8} y={sy - 8} width={16} height={16} /> : null}
        <rect x={px - 8} y={py - 8} width={16} height={16} />
        {!region ? <rect x={vx - 6} y={vy - 6} width={12} height={12} /> : null}
      </g>
      {region ? (
        // Sea-Tac: a small runway glyph
        <g stroke={D0} strokeWidth={4}>
          <line x1={stx} y1={sty - 10} x2={stx} y2={sty + 10} />
          <line x1={stx - 5} y1={sty - 10} x2={stx - 5} y2={sty + 10} />
        </g>
      ) : null}
      {/* red marker layers */}
      <Mark d={path(ROUTE.slice(0, 6), f)} p={flightPath} width={region ? 6 : 9} />
      {flightPath >= 1 ? (
        <path d={`M${routeEnd[0] - 12},${routeEnd[1] - 22} L${routeEnd[0]},${routeEnd[1]} L${routeEnd[0] + 14},${routeEnd[1] - 20}`} stroke={RED} strokeWidth={region ? 6 : 9} fill="none" strokeLinecap="round" opacity={0.92} />
      ) : null}
      {region ? <Mark d={loopD} p={loop} width={5} /> : null}
      <Mark
        d={`M${searchC[0] + searchR[0]},${searchC[1]} A${searchR[0]},${searchR[1]} 0 1,1 ${searchC[0] + searchR[0] - 0.1},${searchC[1] - 6}`}
        p={search}
        width={region ? 5 : 9}
      />
      {lewisArrow > 0 ? (
        <g>
          <Mark d={path(lewis, f)} p={lewisArrow} width={region ? 5 : 10} />
          {lewisArrow >= 1 ? (() => {
            const [ex, ey] = xy(MAP_PLACES.lewisMouth);
            return <path d={`M${ex + 20},${ey - 22} L${ex},${ey} L${ex + 28},${ey + 6}`} stroke={RED} strokeWidth={region ? 5 : 10} fill="none" strokeLinecap="round" />;
          })() : null}
        </g>
      ) : null}
      {/* point markers */}
      {mk > 0 ? (
        <g opacity={mk}>
          {[[ax, ay], [mx, my]].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={region ? 5 : 9} fill={D0} stroke={D6} strokeWidth={2} />
            </g>
          ))}
        </g>
      ) : null}
      {tenaBar && (mk > 0 || !region) ? (
        <g opacity={region ? mk : 1}>
          <circle cx={tx} cy={ty} r={region ? 7 : 14} fill="none" stroke={D0} strokeWidth={region ? 3 : 5} />
          <circle cx={tx} cy={ty} r={region ? 2.5 : 5} fill={D0} />
        </g>
      ) : null}
      {labels ? (
        region ? (
          <>
            <MapTag x={sx + 18} y={sy - 18} text="SEATTLE" size={tag} />
            <MapTag x={px + 18} y={py - 8} text="PORTLAND" size={tag} />
            <MapTag x={mapXY(-124.05, 46.1, f)[0] - 150} y={mapXY(-124.05, 46.1, f)[1] - 30} text="COLUMBIA RIVER" size={tag} anchor="start" />
            <MapTag x={routeEnd[0] + 26} y={routeEnd[1] - 34} text="TO RENO ↓" size={tag} />
            {mk > 0 ? (
              <g opacity={mk}>
                <MapTag x={mx + 14} y={my - 34} text="LAKE MERWIN" size={tag * 0.85} />
                <MapTag x={ax - 14} y={ay - 8} text="ARIEL" size={tag * 0.85} anchor="end" />
                {tenaBar ? <MapTag x={tx - 14} y={ty + 4} text="TENA BAR" size={tag * 0.85} anchor="end" /> : null}
              </g>
            ) : null}
          </>
        ) : (
          <>
            <MapTag x={px + 18} y={py - 26} text="PORTLAND" size={tag} />
            <MapTag x={vx + 16} y={vy - 52} text="VANCOUVER" size={tag * 0.8} />
            <MapTag x={mx + 30} y={my - 66} text="LAKE MERWIN" size={tag} />
            <MapTag x={ax - 18} y={ay + 16} text="ARIEL" size={tag} anchor="end" />
            {tenaBar ? <MapTag x={tx - 24} y={ty - 20} text="TENA BAR" size={tag} anchor="end" /> : null}
            {/* upstream (east) of the LAKE MERWIN tag, which ends near x 800, so the two never overlap */}
            <MapTag x={mapXY(-121.98, 46.06, f)[0]} y={mapXY(-121.98, 46.06, f)[1] - 46} text="LEWIS RIVER" size={tag * 0.8} />
            <MapTag x={mapXY(-123.3, 46.16, f)[0]} y={mapXY(-123.3, 46.16, f)[1] + 30} text="COLUMBIA RIVER" size={tag * 0.85} />
          </>
        )
      ) : null}
    </FigSvg>
  );
};
