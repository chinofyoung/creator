import React from "react";
import { ink } from "../palette";
import { fmt, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
import { dripPath, Gloss, MolassesDefs, MolassesPlate } from "./molasses";

export type MolassesTankProps = {
  /** Base centre (ground point under the middle of the tank), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 450 px wide and 490 px tall to the roof vent. */
  scale?: number;
  /** 0..1: dark drips ooze from the seams and a little puddle forms at the foot. */
  leak?: number;
  /** 0..1: a brown coat (brick + outline overprint) sweeps left to right over the wall, hiding the drips. */
  paint?: number;
  /** Draw a paint roller riding the wet edge while 0 < paint < 1. Default true. */
  roller?: boolean;
  /**
   * 0..1: rivets pop one by one up the burst seam (0..0.55), then the wall splits open along it and
   * molasses gushes from the gap (0.55..1).
   */
  burst?: number;
};

const R = 210;
const T = -438; // top of the wall
const B = -58; // bottom of the wall (top of the footing; the footing's front edge touches y = 0)
const E = 22; // front bulge of the ellipse edges
/** x of the seam that fails. */
export const TANK_BURST_SEAM_X = 34;
/** Tank-local roof apex (useful for placing a gauge or a tag). */
export const TANK_TOP: [number, number] = [0, T - 92];
export const TANK_RADIUS = R;

const COURSES = [-134, -210, -286, -362];
/** y on a front-bulged edge whose ends sit at y0. */
const curveY = (y0: number, x: number) => {
  const t = (x + R) / (2 * R);
  return y0 + 4 * E * t * (1 - t);
};
const edge = (y0: number, r = R) => `M${-r},${y0} Q0,${y0 + 2 * E} ${r},${y0}`;
const WALL = `M${-R},${T} L${-R},${B} Q0,${B + 2 * E} ${R},${B} L${R},${T} Q0,${T + 2 * E} ${-R},${T} Z`;

// Vertical seams per course (bottom course first), staggered like real plate courses.
const VSEAMS: number[][] = [
  [-140, -50, 120],
  [-100, 100, 170],
  [-150, -40, 130],
  [-90, 110, 175],
  [-130, -30, 140],
];
const COURSE_EDGES = [B, ...COURSES, T];

// Drips: [x, y on the seam, max length], in reveal order.
const DRIPS: [number, number, number][] = [
  [-50, -134, 70],
  [120, -210, 92],
  [TANK_BURST_SEAM_X, -286, 84],
  [-140, -210, 60],
  [100, -362, 110],
  [-100, -286, 74],
  [170, -134, 52],
  [-30, -362, 96],
  [140, -286, 64],
  [-160, -134, 46],
];

/** The 1919 Purity Distilling molasses tank: a riveted steel cylinder with a shallow cone roof. */
export const MolassesTank: React.FC<MolassesTankProps> = ({ x, y, scale = 1, leak = 0, paint = 0, roller = true, burst = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("tank");
  const lk = Math.max(0, Math.min(1, leak));
  const pt = Math.max(0, Math.min(1, paint));
  const bs = Math.max(0, Math.min(1, burst));

  const rivR = Math.max(4.2, 2.2 / screen);
  const rivStep = Math.max(24, 9 / screen);
  const sw = Math.max(1.4, 2 * Math.sqrt(screen)) / Math.abs(scale);

  // ---- rivets ----
  const rivets: [number, number][] = [];
  for (const cy of COURSE_EDGES.slice(1, -1)) {
    for (let rx = -R + 14; rx <= R - 14; rx += rivStep) rivets.push([rx, curveY(cy, rx) - 6], [rx, curveY(cy, rx) + 6]);
  }
  for (let rx = -R + 14; rx <= R - 14; rx += rivStep) rivets.push([rx, curveY(T, rx) + 8]);
  const vseams: string[] = [];
  VSEAMS.forEach((xs, i) => {
    const y0 = COURSE_EDGES[i];
    const y1 = COURSE_EDGES[i + 1];
    for (const sx of xs) {
      const a = curveY(y0, sx);
      const b = curveY(y1, sx);
      vseams.push(`M${sx},${fmt(a)} L${sx},${fmt(b)}`);
      for (let ry = a - 12; ry > b + 6; ry -= rivStep) rivets.push([sx - 5, ry], [sx + 5, ry]);
    }
  });
  // The burst seam runs the full height; its rivets are tracked separately so they can pop.
  const bx = TANK_BURST_SEAM_X;
  const seamTop = curveY(T, bx);
  const seamBot = curveY(B, bx);
  const seamRivets: [number, number][] = [];
  for (let ry = seamBot - 14; ry > seamTop + 10; ry -= rivStep * 0.9) seamRivets.push([bx, ry]);
  const popT = (i: number) => (bs / 0.55) * seamRivets.length - i; // > 0 once rivet i has popped
  const split = Math.max(0, (bs - 0.55) / 0.45);
  const gap = split * 140;

  // ---- drips ----
  const nDrip = Math.ceil(lk * DRIPS.length);
  const drips = DRIPS.slice(0, nDrip).map(([dx, dy, len], i) => {
    const grow = Math.max(0, Math.min(1, lk * DRIPS.length - i));
    const yy = curveY(dy, dx) + 2;
    const L = Math.max(12, len * (0.35 + 0.65 * lk) * grow);
    return { d: dripPath(dx, yy, L, 12), dx, yy, L };
  });

  // ---- paint sweep ----
  const paintX = -R - 8 + pt * (2 * R + 16);
  const ragged = (() => {
    // wet, slightly ragged leading edge
    let d = `M${-R - 12},${T - 4}`;
    const n = 12;
    for (let i = 0; i <= n; i++) {
      const yy = T - 4 + ((B + 2 * E + 8 - T) * i) / n;
      d += ` L${fmt(paintX + (i % 2 ? 7 : -5) + Math.sin(i * 1.7) * 4)},${fmt(yy)}`;
    }
    return `${d} L${-R - 12},${B + 2 * E + 8} Z`;
  })();

  // ---- burst gap (a jagged lens, widest low down) ----
  const gapPath = (() => {
    if (gap <= 0) return "";
    const n = 10;
    const left: string[] = [];
    const right: string[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const yy = seamTop + (seamBot - seamTop) * t;
      const half = (gap / 2) * Math.sin(Math.PI * Math.min(1, 0.15 + t * 0.95)) * (0.5 + 0.5 * t) + (i % 2 ? 6 : 0) * split;
      left.push(`${fmt(bx - half - (i % 3 === 1 ? 7 * split : 0))},${fmt(yy)}`);
      right.push(`${fmt(bx + half + (i % 3 === 2 ? 8 * split : 0))},${fmt(yy)}`);
    }
    return `M${left.join(" L")} L${right.reverse().join(" L")} Z`;
  })();

  const rivet = ([rx, ry]: [number, number], k: string | number) => (
    <circle key={k} cx={fmt(rx)} cy={fmt(ry)} r={rivR} fill={ink.paper} stroke={ink.outline} strokeWidth={sw} />
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <MolassesDefs id={id} screen={screen} />
      <defs>
        <clipPath id={`${id}-wall`}>
          <path d={WALL} />
        </clipPath>
        <clipPath id={`${id}-paint`}>
          <path d={ragged} />
        </clipPath>
      </defs>

      {/* concrete footing */}
      <Plate d={`M${-R - 22},${B - 6} L${R + 22},${B - 6} L${R + 22},${B + 2 * E - 2} Q0,${B + 2 * E + 14} ${-R - 22},${B + 2 * E - 2} Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
      {/* outflow pipe and valve, low on the left */}
      <Plate d={`M${-R - 70},${B - 54} L${-R + 4},${B - 54} L${-R + 4},${B - 30} L${-R - 70},${B - 30} Z`} fill={ink.navy} w={w * 0.8} off={off * 0.5} />
      <Plate d={`M${-R - 52},${B - 66} L${-R - 36},${B - 66} L${-R - 36},${B - 18} L${-R - 52},${B - 18} Z`} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />

      {/* wall */}
      <path d={WALL} fill={ink.navy2} transform={`translate(${off},${off * 0.7})`} />
      <g clipPath={`url(#${id}-wall)`}>
        {/* cylinder shading: dark right flank, a pale streak on the left */}
        <rect x={R * 0.38} y={T - 10} width={R} height={-T + 80} fill="url(#ht-navy)" opacity={0.85} />
        <rect x={R * 0.72} y={T - 10} width={R} height={-T + 80} fill={ink.navy} opacity={0.55} />
        {!lod && <rect x={-R * 0.72} y={T - 10} width={R * 0.12} height={-T + 80} fill={ink.paper} opacity={0.14} />}
        {/* plate seams */}
        <g stroke={ink.outline} strokeWidth={w * 0.55} fill="none" strokeLinecap="round">
          {COURSES.map((cy) => (
            <path key={cy} d={edge(cy)} />
          ))}
          {vseams.map((d, i) => (
            <path key={i} d={d} />
          ))}
          <path d={`M${bx},${fmt(seamBot)} L${bx},${fmt(seamTop)}`} />
        </g>
        {/* leaking drips */}
        {drips.map((dr, i) => (
          <g key={i}>
            <MolassesPlate d={dr.d} id={id} w={w * 0.55} off={off * 0.4} />
            {!lod && <path d={`M${dr.dx - 2},${fmt(dr.yy + 4)} L${dr.dx - 2},${fmt(dr.yy + dr.L * 0.6)}`} stroke={ink.mustard} strokeWidth={2.4} strokeLinecap="round" />}
          </g>
        ))}
        {/* the brown coat */}
        {pt > 0 && (
          <g clipPath={`url(#${id}-paint)`}>
            <MolassesPlate d={WALL} id={id} w={0} off={0} stroke={false} />
            <rect x={-R * 0.62} y={T - 10} width={2 * R} height={-T + 80} fill={ink.outline} opacity={0.28} />
            <rect x={R * 0.4} y={T - 10} width={R} height={-T + 80} fill={ink.outline} opacity={0.3} />
            {!lod && (
              <g stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.5}>
                {[-170, -110, -40, 30, 100, 160].map((sx) => (
                  <path key={sx} d={`M${sx},${T + 20} L${sx + 4},${B + 10}`} />
                ))}
              </g>
            )}
          </g>
        )}
        {pt > 0 && pt < 1 && <path d={ragged} fill="none" stroke={ink.outline} strokeWidth={w * 0.45} />}
      </g>
      <path d={WALL} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />

      {/* rivets */}
      {rivets.map(rivet)}
      {seamRivets.map((rv, i) => {
        const t = popT(i);
        if (t <= 0) return rivet(rv, `s${i}`);
        return <circle key={`h${i}`} cx={rv[0]} cy={fmt(rv[1])} r={rivR * 0.8} fill={ink.outline} />;
      })}

      {/* roof */}
      <Plate d={`M${-R - 8},${T + 2} L-16,${T - 80} L16,${T - 80} L${R + 8},${T + 2} Q0,${T + 2 * E + 4} ${-R - 8},${T + 2} Z`} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
      <path d={edge(T + 2, R + 8)} fill="none" stroke={ink.outline} strokeWidth={w * 0.8} />
      <Plate d={`M-16,${T - 80} L16,${T - 80} L12,${T - 94} L-12,${T - 94} Z`} fill={ink.navy2} w={w * 0.7} off={off * 0.4} />
      {/* rim railing */}
      <g stroke={ink.outline} strokeWidth={w * 0.5} strokeLinecap="round" fill="none">
        <path d={`M${-R - 4},${T - 22} Q0,${T + 2 * E - 22} ${R + 4},${T - 22}`} />
        {(lod ? [-200, -100, 0, 100, 200] : [-200, -150, -100, -50, 0, 50, 100, 150, 200]).map((px) => (
          <path key={px} d={`M${px},${fmt(curveY(T, px) - 22)} L${px},${fmt(curveY(T, px))}`} />
        ))}
      </g>
      {/* ladder up the right flank */}
      <g stroke={ink.outline} strokeWidth={w * 0.55} strokeLinecap="round">
        <path d={`M${R - 40},${B + 18} L${R - 40},${T + 10} M${R - 18},${B + 14} L${R - 18},${T + 8}`} />
        {Array.from({ length: lod ? 9 : 17 }).map((_, i) => {
          const yy = B + 4 - (i + 0.5) * ((B - T) / (lod ? 9 : 17));
          return <path key={i} d={`M${R - 40},${fmt(yy)} L${R - 18},${fmt(yy - 1)}`} />;
        })}
      </g>

      {/* burst: molasses through the split seam, a gush at the foot */}
      {gap > 0 && (
        <g>
          {/* bare steel showing along the torn lips, then the dark void of pouring molasses */}
          <path d={gapPath} fill="none" stroke={ink.outline} strokeWidth={22 + 2 * w} strokeLinejoin="round" />
          <path d={gapPath} fill="none" stroke={ink.navy2} strokeWidth={22} strokeLinejoin="round" />
          <path d={gapPath} fill={ink.outline} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
          <path d={gapPath} fill={ink.brick} opacity={0.35} />
          {/* crack running on up the seam past the opening */}
          <path
            d={`M${bx},${fmt(seamTop + 8)} l-6,18 l8,14 l-7,20 l6,16`}
            fill="none"
            stroke={ink.outline}
            strokeWidth={w * 0.9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* jagged torn steel along both lips */}
          {[0.2, 0.42, 0.64, 0.86].map((t, i) => {
            const yy = seamTop + (seamBot - seamTop) * t;
            const hw = (gap / 2) * (0.55 + 0.45 * t);
            const s = i % 2 ? 1 : -1;
            return (
              <path
                key={t}
                d={`M${fmt(bx + s * hw)},${fmt(yy - 22)} L${fmt(bx + s * (hw + 26))},${fmt(yy - 6)} L${fmt(bx + s * hw)},${fmt(yy + 14)} Z`}
                fill={ink.navy2}
                stroke={ink.outline}
                strokeWidth={w * 0.7}
                strokeLinejoin="round"
              />
            );
          })}
          {/* torn plate lips peeled outward */}
          <path d={`M${bx - gap * 0.45},${fmt(seamBot - 40)} l${-14 - split * 20},${10} M${bx + gap * 0.5},${fmt(seamBot - 70)} l${16 + split * 22},${6}`} stroke={ink.outline} strokeWidth={w * 0.8} strokeLinecap="round" />
          <Gloss d={`M${bx - gap * 0.12},${fmt(seamTop + 70)} Q${bx - gap * 0.2},${fmt((seamTop + seamBot) / 2)} ${bx - gap * 0.16},${fmt(seamBot - 20)}`} width={Math.max(5, gap * 0.09)} />
          <Gloss d={`M${bx + gap * 0.14},${fmt(seamTop + 120)} Q${bx + gap * 0.2},${fmt((seamTop + seamBot) / 2 + 30)} ${bx + gap * 0.18},${fmt(seamBot - 20)}`} width={Math.max(3, gap * 0.05)} glint={false} />
          <MolassesPlate
            d={`M${bx - gap * 0.5},${fmt(seamBot - 30)} Q${bx - gap * 2.2},${fmt(seamBot + 6)} ${bx - gap * 3.4},${B + 2 * E + 14} L${bx + gap * 3.6},${B + 2 * E + 14} Q${bx + gap * 2.4},${fmt(seamBot + 6)} ${bx + gap * 0.5},${fmt(seamBot - 30)} Z`}
            id={id}
            w={w * 0.9}
            off={off * 0.6}
          />
          <Gloss d={`M${bx - gap * 1.6},${fmt(seamBot + 10)} Q${bx},${fmt(seamBot - 8)} ${bx + gap * 1.8},${fmt(seamBot + 12)}`} width={Math.max(4, gap * 0.12)} />
        </g>
      )}

      {/* popped rivets flying off, with a spark where each one left */}
      {seamRivets.map((rv, i) => {
        const t = popT(i);
        if (t <= 0 || t > 1.6) return null;
        const s = i % 2 ? 1 : -1;
        const px = rv[0] + s * (40 + (i % 3) * 18) * t;
        const py = rv[1] - 54 * t + 40 * t * t;
        return (
          <g key={`f${i}`} opacity={Math.max(0, 1 - t / 1.6)}>
            {t < 0.6 && (
              <path
                d={`M${rv[0]},${fmt(rv[1] - 16)} L${rv[0] + 4},${fmt(rv[1] - 4)} L${rv[0] + 16},${fmt(rv[1])} L${rv[0] + 4},${fmt(rv[1] + 4)} L${rv[0]},${fmt(rv[1] + 16)} L${rv[0] - 4},${fmt(rv[1] + 4)} L${rv[0] - 16},${fmt(rv[1])} L${rv[0] - 4},${fmt(rv[1] - 4)} Z`}
                fill={ink.mustard}
                stroke={ink.outline}
                strokeWidth={w * 0.4}
                strokeLinejoin="round"
              />
            )}
            <circle cx={fmt(px)} cy={fmt(py)} r={rivR * 1.2} fill={ink.paper} stroke={ink.outline} strokeWidth={sw * 1.2} />
            <path d={`M${fmt(px - s * 10)},${fmt(py + 6)} L${fmt(px - s * 28)},${fmt(py + 14)}`} stroke={ink.outline} strokeWidth={w * 0.4} strokeLinecap="round" />
          </g>
        );
      })}

      {/* leak puddle at the foot */}
      {lk > 0.3 && gap <= 0 && (
        <g>
          <MolassesPlate
            d={`M${-90 - lk * 60},${B + 2 * E + 10} Q${-40},${B + 2 * E - 2} ${40},${B + 2 * E + 2} Q${90 + lk * 50},${B + 2 * E + 4} ${100 + lk * 60},${B + 2 * E + 12} Q0,${B + 2 * E + 22} ${-90 - lk * 60},${B + 2 * E + 10} Z`}
            id={id}
            w={w * 0.6}
            off={off * 0.4}
          />
          <Gloss d={`M${-40},${B + 2 * E + 8} Q0,${B + 2 * E + 4} ${50},${B + 2 * E + 8}`} width={3.4} glint={false} />
        </g>
      )}

      {/* paint roller on the wet edge: a vertical roller, wire frame, long wooden pole */}
      {roller && pt > 0 && pt < 1 && (
        <g transform={`translate(${fmt(paintX)},${T + 190})`}>
          <path d="M6,-62 L44,-62 L44,70 L120,240" stroke={ink.outline} strokeWidth={w * 1.1} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M44,70 L120,240" stroke={ink.outline} strokeWidth={22 + 2 * w} strokeLinecap="round" />
          <path d="M44,70 L120,240" stroke={ink.khaki} strokeWidth={22} strokeLinecap="round" />
          <MolassesPlate d="M-22,-56 Q-22,-66 -12,-66 L14,-66 Q24,-66 24,-56 L24,56 Q24,66 14,66 L-12,66 Q-22,66 -22,56 Z" id={id} w={w * 0.9} off={off * 0.5} />
          <path d="M-10,-52 L-10,52" stroke={ink.mustard} strokeWidth={5} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
