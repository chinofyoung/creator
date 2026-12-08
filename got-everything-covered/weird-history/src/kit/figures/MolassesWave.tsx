import React from "react";
import { ink } from "../palette";
import { fmt, offFor, strokeFor, useFigureId, useScreenScale } from "./shared";
import { Gloss, MolassesDefs, MolassesPlate } from "./molasses";

export type MolassesWaveProps = {
  /** Ground point under the middle of the wave body, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 850 px long; the crest is 520 px high at height 1. */
  scale?: number;
  /** 0..1: the crest rolls from a steep peak (0) into a heavy, plunging curl (1). Flow streaks drift with it. */
  progress?: number;
  /** Height multiplier for the crest (stretches the wave vertically only). Default 1. */
  height?: number;
  /** Direction of travel. Default "right". */
  facing?: "left" | "right";
};

/** Wave-local crest height at height 1 (the crest peaks at 0.7× at progress 0, 1.12× at 1), and the front toe x at progress 0 / 1 (facing right). */
export const WAVE_CREST = 520;
export const WAVE_TOE: [number, number] = [240, 430];

type K = [number, number];
// Three keyframes of the same path structure: M a Q b c Q d e C f g h Q i j Q k l Q m n Z
// (y in units of the crest height). 0 = low, leaning hump; 0.5 = tall steep peak with a lip;
// 1 = towering crest curled far forward into an overhang, toe pushed out.
const KA: K[] = [
  [-470, 0],
  [-330, -0.16], [-210, -0.42],
  [-120, -0.66], [-30, -0.7],
  [50, -0.7], [104, -0.62], [126, -0.5],
  [128, -0.44], [116, -0.42],
  [106, -0.32], [136, -0.18],
  [166, -0.04], [240, 0],
];
const KM: K[] = [
  [-470, 0],
  [-300, -0.24], [-160, -0.62],
  [-50, -0.98], [60, -1.0],
  [160, -1.0], [226, -0.92], [246, -0.78],
  [244, -0.7], [220, -0.74],
  [190, -0.6], [204, -0.32],
  [226, -0.05], [330, 0],
];
const KB: K[] = [
  [-470, 0],
  [-300, -0.3], [-130, -0.74],
  [0, -1.1], [170, -1.12],
  [360, -1.1], [486, -0.88], [456, -0.52],
  [426, -0.38], [384, -0.52],
  [300, -0.72], [262, -0.36],
  [282, -0.05], [430, 0],
];
/** The three crest keyframes above (low, peak, curl), for wrappers such as Ep 7's BeerWave that trace the same outline. */
export const WAVE_KEYFRAMES: readonly (readonly [number, number])[][] = [KA, KM, KB];

// Globs flung ahead of the lip: [dx from tip, dy (crest units), r, phase].
const smooth = (t: number) => t * t * (3 - 2 * t);

const GLOBS: [number, number, number, number][] = [
  [40, 0.02, 15, 0.0],
  [78, 0.16, 10, 0.35],
  [22, 0.26, 12, 0.7],
  [100, 0.34, 8, 0.15],
  [60, 0.44, 11, 0.55],
];

/** A wall of molasses in poster style: glossy, dark, heavy, curling forward. */
export const MolassesWave: React.FC<MolassesWaveProps> = ({ x, y, scale = 1, progress = 0, height = 1, facing = "right" }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("wave");
  const dir = facing === "left" ? -1 : 1;
  const p = Math.max(0, Math.min(1, progress));
  const ease = p * p * (3 - 2 * p);
  const H = WAVE_CREST * height;
  const seg = p < 0.5 ? smooth(p * 2) : smooth((p - 0.5) * 2);
  const [K0, K1] = p < 0.5 ? [KA, KM] : [KM, KB];
  const k = K0.map((a, i): K => [a[0] + (K1[i][0] - a[0]) * seg, (a[1] + (K1[i][1] - a[1]) * seg) * H]);
  const P = (i: number, dx = 0, dy = 0) => `${fmt(k[i][0] + dx)},${fmt(k[i][1] + dy)}`;
  const body = `M${P(0)} Q${P(1)} ${P(2)} Q${P(3)} ${P(4)} C${P(5)} ${P(6)} ${P(7)} Q${P(8)} ${P(9)} Q${P(10)} ${P(11)} Q${P(12)} ${P(13)} Z`;
  const tip = k[7];
  const crest = k[4];

  // Highlight bands riding just inside the back of the crest.
  const g1 = `M${P(2, 6, 26)} Q${P(3, 4, 22)} ${P(4, 0, 20)} C${P(5, -10, 22)} ${P(6, -22, 20)} ${P(7, -20, 2)}`;
  const g2 = `M${P(1, 30, 30)} Q${fmt(k[2][0] - 20)},${fmt(k[2][1] + 70)} ${fmt(crest[0] - 30)},${fmt(crest[1] + 66)}`;

  // Flow streaks: arcs that slide up the back slope as the wave rolls (seamless loop on progress).
  const streaks: string[] = [];
  const nS = lod ? 4 : 7;
  for (let i = 0; i < nS; i++) {
    const f = (((i / nS + p * 1.5) % 1) + 1) % 1; // 0 at the foot, 1 at the crest
    const sx = -400 + f * (crest[0] + 340);
    const sy = -H * (0.08 + f * 0.78);
    const len = 70 + 40 * Math.sin(i * 2.1);
    streaks.push(`M${fmt(sx - len)},${fmt(sy + len * 0.55)} Q${fmt(sx - len * 0.2)},${fmt(sy - 4)} ${fmt(sx + len * 0.6)},${fmt(sy - len * 0.25)}`);
  }

  // Amber edge: the thin lip lets a little light through.
  const lipLens = `M${P(4, -20, 30)} C${P(5, -8, 26)} ${P(6, -16, 22)} ${P(7, -8, -4)} Q${P(8, -4, -6)} ${P(9, 2, -10)} Q${fmt((tip[0] + crest[0]) / 2)},${fmt(crest[1] + H * 0.26)} ${P(4, -20, 30)} Z`;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <MolassesDefs id={id} screen={screen} />
      <defs>
        <clipPath id={`${id}-body`}>
          <path d={body} />
        </clipPath>
      </defs>

      <MolassesPlate d={body} id={id} w={w * 1.1} off={off} />
      <g clipPath={`url(#${id}-body)`}>
        {/* shadowed front face under the curl */}
        <path d={`M${P(9)} Q${P(10)} ${P(11)} Q${P(12)} ${P(13)} L${fmt(k[13][0] - 120)},0 Q${fmt(k[11][0] - 90)},${fmt(k[11][1])} ${fmt(k[9][0] - 60)},${fmt(k[9][1] + 10)} Z`} fill={ink.outline} opacity={0.5} />
        {/* translucent amber lip */}
        <path d={lipLens} fill={ink.brick} opacity={0.9} />
        <path d={lipLens} fill={`url(#${id}-molLite)`} />
        {/* flow streaks */}
        <g fill="none" strokeLinecap="round">
          {streaks.map((d, i) => (
            <path key={`o${i}`} d={d} stroke={ink.outline} strokeWidth={w * 0.55} />
          ))}
          {!lod &&
            streaks.map((d, i) => (i % 2 ? <path key={`m${i}`} d={d} stroke={ink.mustard} strokeWidth={w * 0.4} transform="translate(6,-10)" opacity={0.85} /> : null))}
        </g>
        {/* glossy highlights */}
        <Gloss d={g1} width={Math.max(14, 7 / screen)} />
        <Gloss d={g2} width={Math.max(6, 3.4 / screen)} glint={false} opacity={0.9} />
        {/* foot of the wave: a darker churn line */}
        <path d={`M-470,-14 Q-200,-30 ${fmt(k[13][0] - 40)},-12`} stroke={ink.outline} strokeWidth={w * 0.6} fill="none" opacity={0.7} />
      </g>
      <path d={body} fill="none" stroke={ink.outline} strokeWidth={w * 1.1} strokeLinejoin="round" />
      {/* glint on the very lip */}
      <path d={`M${P(6, -26, 6)} Q${P(7, -10, -14)} ${P(7, -2, 10)}`} stroke={ink.paper} strokeWidth={Math.max(4, 2.4 / screen)} fill="none" strokeLinecap="round" />

      {/* viscous strands hanging off the lip */}
      {[0, 1].map((i) => {
        const sx = tip[0] - 8 - i * 26;
        const sy = tip[1] - 4 - i * 10;
        const len = H * (0.14 + 0.12 * ease) * (i ? 0.6 : 1) * (0.85 + 0.15 * Math.sin(p * Math.PI * 4 + i));
        const r = 11 - i * 3;
        const st = r * 0.45;
        const by = sy + len;
        const d = `M${fmt(sx - st * 2)},${fmt(sy)} Q${fmt(sx - st)},${fmt(sy + len * 0.5)} ${fmt(sx - st * 0.9)},${fmt(by - r * 0.9)} A${r},${r} 0 1,0 ${fmt(sx + st * 0.9)},${fmt(by - r * 0.9)} Q${fmt(sx + st)},${fmt(sy + len * 0.5)} ${fmt(sx + st * 2)},${fmt(sy)} Z`;
        return (
          <g key={`s${i}`}>
            <MolassesPlate d={d} id={id} w={w * 0.6} off={off * 0.4} />
            <path d={`M${fmt(sx - 2)},${fmt(sy + 6)} L${fmt(sx - 2)},${fmt(by - r)}`} stroke={ink.mustard} strokeWidth={3} strokeLinecap="round" />
          </g>
        );
      })}
      {/* globs flung ahead of the lip */}
      {GLOBS.map(([dx, dy, r, ph], i) => {
        const t = (((p * 2 + ph) % 1) + 1) % 1;
        const gx = tip[0] + dx + t * 50;
        const gy = tip[1] + dy * H + t * t * 90;
        const rr = r * (1 + 0.6 * ease) * (1 - t * 0.4);
        const d = `M${fmt(gx)},${fmt(gy - rr * 1.5)} Q${fmt(gx + rr)},${fmt(gy - rr * 0.2)} ${fmt(gx + rr)},${fmt(gy + rr * 0.3)} A${fmt(rr)},${fmt(rr)} 0 1,1 ${fmt(gx - rr)},${fmt(gy + rr * 0.3)} Q${fmt(gx - rr)},${fmt(gy - rr * 0.2)} ${fmt(gx)},${fmt(gy - rr * 1.5)} Z`;
        return (
          <g key={i}>
            <MolassesPlate d={d} id={id} w={w * 0.6} off={off * 0.4} />
            <circle cx={fmt(gx - rr * 0.35)} cy={fmt(gy)} r={fmt(rr * 0.28)} fill={ink.mustard} />
          </g>
        );
      })}
    </g>
  );
};

export type MolassesPoolProps = {
  /** Centre of the pool's bottom edge (street level), in the parent SVG's units. */
  x: number;
  y: number;
  /** Width of the pool, in parent units. */
  width: number;
  /** Depth: the still surface sits this many parent units above y. */
  level: number;
  /** Optional slow drift of the glints, 0..1 loop. */
  phase?: number;
};

/** A still, flooded street: a flat sheet of dark molasses with long glossy reflections. */
export const MolassesPool: React.FC<MolassesPoolProps> = ({ x, y, width, level, phase = 0 }) => {
  const screen = useScreenScale(1);
  const w = strokeFor(screen, 1);
  const off = offFor(screen, 1);
  const id = useFigureId("pool");
  const x0 = x - width / 2;
  const x1 = x + width / 2;
  const top = y - level;
  // a gently uneven top edge: thick liquid, barely moving
  const n = Math.max(4, Math.round(width / 120));
  let edgeD = `M${fmt(x0)},${fmt(top + 3)}`;
  for (let i = 1; i <= n; i++) {
    const xa = x0 + (width * (i - 0.5)) / n;
    const xb = x0 + (width * i) / n;
    edgeD += ` Q${fmt(xa)},${fmt(top + (i % 2 ? -3 : 4))} ${fmt(xb)},${fmt(top + (i % 3 ? 1 : -2))}`;
  }
  const d = `${edgeD} L${fmt(x1)},${fmt(y)} L${fmt(x0)},${fmt(y)} Z`;
  const rows = Math.max(1, Math.floor(level / 26));
  const glints: React.ReactNode[] = [];
  for (let r = 0; r < rows + 1; r++) {
    const yy = top + 10 + r * 24;
    if (yy > y - 6) break;
    const cnt = Math.max(2, Math.round(width / 260));
    for (let i = 0; i < cnt; i++) {
      const f = (((i / cnt + r * 0.37 + phase) % 1) + 1) % 1;
      const gx = x0 + 30 + f * (width - 60);
      const len = 40 + ((i * 53 + r * 31) % 70);
      glints.push(
        <path key={`${r}-${i}`} d={`M${fmt(gx - len / 2)},${fmt(yy)} L${fmt(gx + len / 2)},${fmt(yy)}`} stroke={ink.mustard} strokeWidth={r === 0 ? 5 : 3.2} strokeLinecap="round" opacity={r === 0 ? 1 : 0.75} />,
      );
    }
  }
  return (
    <g>
      <MolassesDefs id={id} screen={screen} />
      <MolassesPlate d={d} id={id} w={w * 0.8} off={off * 0.5} />
      {/* long glossy line along the surface */}
      <path d={edgeD} transform="translate(0,6)" stroke={ink.mustard} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.9} strokeDasharray={`${width * 0.18} ${width * 0.07}`} />
      {glints}
      <path d={edgeD} transform="translate(0,6)" stroke={ink.paper} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeDasharray={`14 ${width * 0.2}`} opacity={0.9} />
    </g>
  );
};
