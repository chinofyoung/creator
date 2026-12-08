import React from "react";
import { ink } from "../../kit/palette";
import { ell, fmt, Limb, ParentScale, Plate, Pt, useFigureId } from "../../kit/figures/shared";
import { clamp01, rnd, starD, useInk } from "./lfShared";
import { Reader1835 } from "./MoonHoaxPeople";

/**
 * LF02 places on (and pointed at) the Moon.
 * The invented Moon is ink-on-newsprint fantasy: navy / navy2 night, mustard light, paper-white highlights,
 * khaki "green rock", brick for the dark red flowers. No new hues.
 * - MoonLandscape (scene, width × height): cliffs, forest, a lake with breaking waves, red flowers; parallax.
 * - SapphireTemple, BeaverVillage, Moon (the disc in the sky).
 * - Telescope1835 (the invented giant with its 24-ft lens), HerschelTelescope (the real 20-ft reflector at the Cape),
 *   CapeObservatory (scene: Table Mountain under the southern stars).
 */

// ===================================================================================== Moon

export type MoonProps = {
  /** Centre and radius in px. */
  x: number;
  y: number;
  r: number;
  /** Crater rings and maria. Default true. */
  craters?: boolean;
  /** 0..1 soft mustard halo. Default 0.5. */
  glow?: number;
};

/** The full Moon: a paper disc with khaki maria and crater rings, halftone-shaded toward the lower right. */
export const Moon: React.FC<MoonProps> = ({ x, y, r, craters = true, glow = 0.5 }) => {
  const clip = useFigureId("moon");
  const sw = Math.max(3, r * 0.025);
  const cr: [number, number, number][] = [
    [-0.42, -0.28, 0.12],
    [0.3, -0.45, 0.08],
    [0.48, 0.12, 0.1],
    [-0.12, 0.5, 0.14],
    [0.08, 0.05, 0.06],
    [-0.6, 0.22, 0.07],
    [0.22, 0.62, 0.06],
  ];
  return (
    <g transform={`translate(${x},${y})`}>
      {glow > 0 && (
        <g opacity={clamp01(glow)}>
          <circle r={r * 1.45} fill={ink.mustard} opacity={0.12} />
          <circle r={r * 1.2} fill={ink.mustard} opacity={0.18} />
        </g>
      )}
      <defs>
        <clipPath id={clip}>
          <circle r={r} />
        </clipPath>
      </defs>
      <circle r={r} fill={ink.paper} />
      <g clipPath={`url(#${clip})`}>
        {craters && (
          <g>
            <path d={`M${-r * 0.7},${-r * 0.1} Q${-r * 0.4},${-r * 0.5} ${r * 0.05},${-r * 0.32} Q${r * 0.3},${-r * 0.1} ${r * 0.1},${r * 0.2} Q${-r * 0.3},${r * 0.35} ${-r * 0.7},${-r * 0.1}Z`} fill={ink.khaki} opacity={0.55} />
            <path d={`M${r * 0.25},${r * 0.2} Q${r * 0.6},${r * 0.1} ${r * 0.62},${r * 0.4} Q${r * 0.4},${r * 0.6} ${r * 0.2},${r * 0.42}Z`} fill={ink.khaki} opacity={0.45} />
            {cr.map(([cx, cy, rr], i) => (
              <g key={i}>
                <circle cx={cx * r} cy={cy * r} r={rr * r} fill={ink.khaki} opacity={0.35} />
                <circle cx={cx * r} cy={cy * r} r={rr * r} fill="none" stroke={ink.outline} strokeWidth={sw * 0.5} opacity={0.55} />
                <path d={`M${(cx - rr * 0.7) * r},${(cy + rr * 0.4) * r} A${rr * r},${rr * r} 0 0,0 ${(cx + rr * 0.7) * r},${(cy + rr * 0.4) * r}`} stroke={ink.paper} strokeWidth={sw * 0.6} fill="none" />
              </g>
            ))}
          </g>
        )}
        <circle cx={r * 0.55} cy={r * 0.55} r={r * 1.05} fill="url(#ht-khaki)" opacity={0.4} />
      </g>
      <circle r={r} fill="none" stroke={ink.outline} strokeWidth={sw} />
    </g>
  );
};

// ===================================================================================== MoonLandscape

export type MoonLayer = "cliffs" | "forest" | "lake" | "flowers";
export type MoonLandscapeProps = {
  /** Scene size in px, drawn from (0,0). Typically 1920 × 1080. */
  width: number;
  height: number;
  /** Which layers to draw (the sky is always drawn). Default all four, so 2.7 can build them up one by one. */
  layers?: MoonLayer[];
  /** Parallax pan in px: cliffs 0.2×, forest 0.45×, lake 0.6×, flowers 1×. */
  pan?: number;
  /** 0..1 loop: waves roll in and break on the beach; flowers nod; stars twinkle. Use (frame / 75) % 1. */
  waveT?: number;
  /** The Earth hanging in the sky. Default true. */
  earth?: boolean;
};

const ALL_LAYERS: MoonLayer[] = ["cliffs", "forest", "lake", "flowers"];

/** The Moon as The Sun described it on day two: green-rock cliffs, dark forests, a blue lake with breaking waves, dark red flowers. */
export const MoonLandscape: React.FC<MoonLandscapeProps> = ({ width, height, layers = ALL_LAYERS, pan = 0, waveT = 0, earth = true }) => {
  const W = width;
  const H = height;
  const k = ink.outline;
  const a = waveT * Math.PI * 2;
  const has = (l: MoonLayer) => layers.includes(l);
  const hz = H * 0.5;
  const s = H / 1080;
  return (
    <g>
      {/* night sky with stars */}
      <rect x={0} y={0} width={W} height={H} fill={ink.navy} />
      <rect x={0} y={0} width={W} height={H} fill="url(#ht-navy)" opacity={0.5} />
      {Array.from({ length: 40 }, (_, i) => {
        const sx = rnd(i, 1) * W;
        const sy = rnd(i, 2) * hz * 0.9;
        const tw = 0.6 + 0.4 * Math.sin(a * 2 + i);
        return <path key={i} d={starD((3 + rnd(i, 3) * 5) * s)} transform={`translate(${fmt(sx - pan * 0.05)},${fmt(sy)})`} fill={ink.paper} opacity={fmt(tw)} />;
      })}
      {earth && (
        <g transform={`translate(${fmt(W * 0.78 - pan * 0.08)},${fmt(H * 0.18)})`}>
          <circle r={70 * s} fill={ink.navy2} stroke={k} strokeWidth={5 * s} />
          <path d={`M${-40 * s},${-30 * s} Q${-10 * s},${-50 * s} ${10 * s},${-24 * s} Q${-6 * s},${6 * s} ${-36 * s},${0}Z M${20 * s},${10 * s} Q${50 * s},${0} ${54 * s},${30 * s} Q${30 * s},${50 * s} ${16 * s},${34 * s}Z`} fill={ink.khaki} />
          <path d={`M${-70 * s},0 A${70 * s},${70 * s} 0 0,0 ${70 * s},0 A${70 * s},${40 * s} 0 0,1 ${-70 * s},0Z`} fill={ink.navy} opacity={0.55} />
        </g>
      )}
      {/* far cliffs of green rock, mustard-lit along their tops */}
      {has("cliffs") && (
        <g transform={`translate(${fmt(-pan * 0.2)},0)`}>
          {(() => {
            const pts: Pt[] = [];
            const n = 14;
            for (let i = 0; i <= n; i++) {
              const px = -W * 0.1 + (i / n) * W * 1.3;
              const tall = rnd(i, 7) > 0.5;
              pts.push([px, hz - (tall ? 150 + rnd(i, 8) * 90 : 70 + rnd(i, 9) * 50) * s]);
              pts.push([px + (W * 1.3) / n * 0.55, hz - (tall ? 150 + rnd(i, 8) * 90 : 70 + rnd(i, 9) * 50) * s]);
            }
            const d = `M${-W * 0.1},${hz + 10} ` + pts.map((p) => `L${fmt(p[0])},${fmt(p[1])}`).join(" ") + ` L${W * 1.2},${hz + 10}Z`;
            return (
              <g>
                <path d={d} fill={ink.khaki} stroke={k} strokeWidth={6 * s} strokeLinejoin="round" />
                <path d={d} fill="url(#ht-navy)" opacity={0.55} />
                {pts.map((p, i) =>
                  i % 2 === 0 ? <path key={i} d={`M${fmt(p[0])},${fmt(p[1])} L${fmt(pts[i + 1][0])},${fmt(pts[i + 1][1])}`} stroke={ink.mustard} strokeWidth={7 * s} strokeLinecap="round" /> : null,
                )}
                {pts.map((p, i) => (i % 2 === 0 ? <path key={`v${i}`} d={`M${fmt(p[0] + 18 * s)},${fmt(p[1] + 16 * s)} L${fmt(p[0] + 22 * s)},${fmt(hz)}`} stroke={k} strokeWidth={3 * s} opacity={0.4} /> : null))}
              </g>
            );
          })()}
        </g>
      )}
      {/* ground plane */}
      <rect x={0} y={hz} width={W} height={H - hz} fill={ink.khaki} />
      <rect x={0} y={hz} width={W} height={H - hz} fill="url(#ht-navy)" opacity={0.7} />
      <path d={`M0,${hz} L${W},${hz}`} stroke={k} strokeWidth={6 * s} />
      {/* the forest on the left: rows of dark, mustard-rimmed trees */}
      {has("forest") && (
        <g transform={`translate(${fmt(-pan * 0.45)},0)`}>
          {[0, 1, 2].map((row) =>
            Array.from({ length: 9 - row }, (_, i) => {
              const tx = -W * 0.05 + i * (W * 0.055 + row * 14 * s) + rnd(i, row + 11) * 30 * s;
              const ty = hz + (14 + row * 48) * s;
              const th = (120 + row * 40 + rnd(i, row + 12) * 40) * s;
              const tw = th * 0.32;
              const d = `M${fmt(tx)},${fmt(ty - th)} L${fmt(tx + tw * 0.5)},${fmt(ty - th * 0.62)} L${fmt(tx + tw * 0.3)},${fmt(ty - th * 0.62)} L${fmt(tx + tw * 0.8)},${fmt(ty - th * 0.24)} L${fmt(tx + tw * 0.5)},${fmt(ty - th * 0.24)} L${fmt(tx + tw)},${fmt(ty)} L${fmt(tx - tw)},${fmt(ty)} L${fmt(tx - tw * 0.5)},${fmt(ty - th * 0.24)} L${fmt(tx - tw * 0.8)},${fmt(ty - th * 0.24)} L${fmt(tx - tw * 0.3)},${fmt(ty - th * 0.62)} L${fmt(tx - tw * 0.5)},${fmt(ty - th * 0.62)}Z`;
              return (
                <g key={`${row}-${i}`}>
                  <path d={d} fill={row === 2 ? ink.navy : ink.navy2} stroke={k} strokeWidth={5 * s} strokeLinejoin="round" />
                  <path d={`M${fmt(tx)},${fmt(ty - th)} L${fmt(tx + tw * 0.5)},${fmt(ty - th * 0.62)} M${fmt(tx + tw * 0.3)},${fmt(ty - th * 0.62)} L${fmt(tx + tw * 0.8)},${fmt(ty - th * 0.24)} M${fmt(tx + tw * 0.5)},${fmt(ty - th * 0.24)} L${fmt(tx + tw)},${fmt(ty)}`} stroke={ink.mustard} strokeWidth={4 * s} strokeLinecap="round" />
                </g>
              );
            }),
          )}
        </g>
      )}
      {/* the lake on the right, its waves breaking on a mustard beach along the near shore */}
      {has("lake") && (
        <g transform={`translate(${fmt(-pan * 0.6)},0)`}>
          {(() => {
            const lx = W * 0.44;
            const shore = (o: number) => `Q${fmt(W * 0.8)},${fmt(H * 0.8 + o)} ${fmt(lx + W * 0.06)},${fmt(H * 0.75 + o)} Q${fmt(lx - W * 0.04)},${fmt(H * 0.64 + o * 0.5)} ${fmt(lx)},${fmt(hz)}`;
            const beach = `M${fmt(lx)},${fmt(hz)} L${fmt(W * 1.3)},${fmt(hz)} L${fmt(W * 1.3)},${fmt(H * 0.84)} ${shore(48 * s)}Z`;
            const water = `M${fmt(lx + 12 * s)},${fmt(hz)} L${fmt(W * 1.3)},${fmt(hz)} L${fmt(W * 1.3)},${fmt(H * 0.77)} ${shore(0).replace(`${fmt(lx)},${fmt(hz)}`, `${fmt(lx + 12 * s)},${fmt(hz)}`)}Z`;
            return (
              <g>
                <path d={beach} fill={ink.mustard} stroke={k} strokeWidth={5 * s} />
                <path d={beach} fill="url(#ht-khaki)" opacity={0.5} />
                <path d={water} fill={ink.navy2} stroke={k} strokeWidth={5 * s} />
                <path d={water} fill="url(#ht-navy)" opacity={0.25} />
                {/* swells rolling in from the far shore */}
                {Array.from({ length: 10 }, (_, i) => {
                  const u = (i / 10 + waveT) % 1;
                  const yy = hz + 14 * s + u * (H * 0.24);
                  const xx = W * 0.56 + rnd(i, 31) * W * 0.36;
                  const len = (40 + u * 60) * s;
                  return <path key={i} d={`M${fmt(xx)},${fmt(yy)} q${fmt(len / 2)},${fmt(-10 * s)} ${fmt(len)},0`} stroke={ink.paper} strokeWidth={fmt((2 + u * 3) * s)} fill="none" opacity={fmt(0.6 * Math.sin(u * Math.PI))} strokeLinecap="round" />;
                })}
                {/* surf breaking along the beach */}
                {[0, 1].map((i) => {
                  const u = (waveT * 2 + i / 2) % 1;
                  const o = -u * 26 * s;
                  return <path key={`b${i}`} d={`M${fmt(W * 1.3)},${fmt(H * 0.77 + o)} ${shore(o)}`} stroke={ink.paper} strokeWidth={fmt((9 - u * 5) * s)} fill="none" opacity={fmt(Math.sin(u * Math.PI))} strokeLinecap="round" strokeDasharray={`${fmt(50 * s)} ${fmt(22 * s)}`} />;
                })}
              </g>
            );
          })()}
        </g>
      )}
      {/* foreground: dark red flowers on a khaki bank */}
      {has("flowers") && (
        <g transform={`translate(${fmt(-pan)},0)`}>
          <path d={`M${-W * 0.2},${H * 0.84} Q${W * 0.3},${H * 0.8} ${W * 0.7},${H * 0.85} Q${W},${H * 0.88} ${W * 1.4},${H * 0.83} L${W * 1.4},${H + 20} L${-W * 0.2},${H + 20}Z`} fill={ink.khaki} stroke={k} strokeWidth={6 * s} />
          <path d={`M${-W * 0.2},${H * 0.84} Q${W * 0.3},${H * 0.8} ${W * 0.7},${H * 0.85} Q${W},${H * 0.88} ${W * 1.4},${H * 0.83} L${W * 1.4},${H + 20} L${-W * 0.2},${H + 20}Z`} fill="url(#ht-navy)" opacity={0.4} />
          {Array.from({ length: 22 }, (_, i) => {
            const fx = -W * 0.08 + i * W * 0.068 + rnd(i, 41) * 40 * s;
            const fy = H * (0.9 + rnd(i, 42) * 0.07);
            const fh = (60 + rnd(i, 43) * 60) * s;
            const nod = Math.sin(a + i) * 6;
            const r = (16 + rnd(i, 44) * 10) * s;
            return (
              <g key={i} transform={`rotate(${fmt(nod)} ${fmt(fx)} ${fmt(fy)})`}>
                <path d={`M${fmt(fx)},${fmt(fy)} Q${fmt(fx - 8 * s)},${fmt(fy - fh * 0.5)} ${fmt(fx)},${fmt(fy - fh)}`} stroke={k} strokeWidth={5 * s} fill="none" />
                <path d={`M${fmt(fx - 2 * s)},${fmt(fy - fh * 0.4)} q${fmt(-18 * s)},${fmt(-4 * s)} ${fmt(-22 * s)},${fmt(-18 * s)} q${fmt(14 * s)},${fmt(0)} ${fmt(22 * s)},${fmt(14 * s)}Z`} fill={ink.khaki} stroke={k} strokeWidth={3 * s} />
                <path d={`M${fmt(fx - r)},${fmt(fy - fh)} Q${fmt(fx - r)},${fmt(fy - fh - r * 1.3)} ${fmt(fx)},${fmt(fy - fh - r * 0.9)} Q${fmt(fx + r)},${fmt(fy - fh - r * 1.3)} ${fmt(fx + r)},${fmt(fy - fh)} Q${fmt(fx)},${fmt(fy - fh + r * 0.6)} ${fmt(fx - r)},${fmt(fy - fh)}Z`} fill={ink.brick} stroke={k} strokeWidth={4 * s} strokeLinejoin="round" />
                <circle cx={fmt(fx)} cy={fmt(fy - fh - r * 0.3)} r={fmt(r * 0.28)} fill={k} />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

// ===================================================================================== SapphireTemple

export type SapphireTempleProps = {
  /** Centre of the base. ≈ 640 × 600 at scale 1 (with the orb). */
  x: number;
  y: number;
  scale?: number;
  /** 0..1 mustard glow and rays behind it. Default 0.6. */
  glow?: number;
  /** 0..1 loop: ray rotation and orb shimmer. */
  t?: number;
};

/** Day five's temple: polished sapphire (navy2, paper-polished) columns and walls under a roof of shining gold-coloured metal. */
export const SapphireTemple: React.FC<SapphireTempleProps> = ({ x, y, scale = 1, glow = 0.6, t = 0 }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const g = clamp01(glow);
  const rays = Array.from({ length: 18 }, (_, i) => (i / 18) * Math.PI * 2 + t * 0.4);
  const cols = [-220, -132, -44, 44, 132, 220];
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {g > 0 && (
        <g opacity={g}>
          {rays.map((ra, i) => (
            <path key={i} d={`M0,-300 L${fmt(Math.cos(ra - 0.06) * 480)},${fmt(-300 + Math.sin(ra - 0.06) * 480)} L${fmt(Math.cos(ra + 0.06) * 480)},${fmt(-300 + Math.sin(ra + 0.06) * 480)}Z`} fill={ink.mustard} opacity={0.28} />
          ))}
          <circle cy={-300} r={250} fill={ink.mustard} opacity={0.22} />
        </g>
      )}
      {/* stepped base */}
      <Plate d="M-320,0 L320,0 L320,-26 L-320,-26Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
      <Plate d="M-290,-26 L290,-26 L290,-50 L-290,-50Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.25} />
      {/* back wall (darker sapphire) */}
      <Plate d="M-250,-50 L250,-50 L250,-330 L-250,-330Z" fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
      {/* columns of polished sapphire */}
      {cols.map((cx) => (
        <g key={cx}>
          <Plate d={`M${cx - 24},-50 L${cx + 24},-50 L${cx + 20},-330 L${cx - 20},-330Z`} fill={ink.navy2} w={w} off={off * 0.6} />
          {!lod && <path d={`M${cx - 10},-60 L${cx - 8},-320`} stroke={ink.paper} strokeWidth={w * 0.9} opacity={0.7} strokeLinecap="round" />}
          {!lod && <path d={`M${cx + 8},-60 L${cx + 7},-320`} stroke={ink.paper} strokeWidth={w * 0.35} opacity={0.4} />}
          <Plate d={`M${cx - 32},-330 L${cx + 32},-330 L${cx + 28},-346 L${cx - 28},-346Z`} fill={ink.mustard} w={w * 0.7} off={0} />
          <Plate d={`M${cx - 30},-50 L${cx + 30},-50 L${cx + 28},-62 L${cx - 28},-62Z`} fill={ink.mustard} w={w * 0.6} off={0} />
        </g>
      ))}
      {/* entablature */}
      <Plate d="M-280,-346 L280,-346 L280,-380 L-280,-380Z" fill={ink.mustard} w={w} off={off} ht="ht-khaki" htOpacity={0.35} />
      {/* the gold roof: a swelling, shining canopy */}
      <Plate d="M-300,-380 Q-280,-470 0,-520 Q280,-470 300,-380Z" fill={ink.mustard} w={w} off={off} ht="ht-brick" htOpacity={0.2} />
      {!lod && (
        <g>
          <path d="M-220,-400 Q-120,-470 -10,-496" stroke={ink.paper} strokeWidth={w * 1.4} fill="none" opacity={0.8} strokeLinecap="round" />
          {[-200, -100, 0, 100, 200].map((rx) => (
            <path key={rx} d={`M${rx},-382 Q${rx * 0.6},-450 0,-516`} stroke={k} strokeWidth={w * 0.35} fill="none" opacity={0.4} />
          ))}
        </g>
      )}
      {/* the orb on top, ringed by gilded flames */}
      <g transform="translate(0,-548)">
        {Array.from({ length: 8 }, (_, i) => {
          const fa = (i / 8) * Math.PI * 2 + Math.sin(t * Math.PI * 2) * 0.1;
          return <path key={i} d={`M${fmt(Math.cos(fa - 0.25) * 26)},${fmt(Math.sin(fa - 0.25) * 26)} Q${fmt(Math.cos(fa) * 54)},${fmt(Math.sin(fa) * 54)} ${fmt(Math.cos(fa + 0.25) * 26)},${fmt(Math.sin(fa + 0.25) * 26)}Z`} fill={ink.mustard} stroke={k} strokeWidth={w * 0.5} />;
        })}
        <Plate d={ell(0, 0, 28, 28)} fill={ink.mustard} w={w} off={off * 0.5} ht="ht-brick" htOpacity={0.25} />
        <circle cx={-9} cy={-9} r={7} fill={ink.paper} opacity={0.8} />
      </g>
      {/* doorway glow */}
      <Plate d="M-50,-50 L50,-50 L50,-210 Q0,-260 -50,-210Z" fill={ink.mustard} w={w} off={off * 0.5} ht="ht-brick" htOpacity={0.25} />
    </g>
  );
};

// ===================================================================================== BeaverVillage

export type BeaverVillageProps = {
  /** Ground centre. Each hut ≈ 200 wide; `chimneys` huts in a gentle arc (≈ 220 × chimneys wide at scale 1). */
  x: number;
  y: number;
  scale?: number;
  /** Number of huts, each with a smoking chimney (1–6). Default 4. */
  chimneys?: number;
  /** 0..1 loop: smoke puffs rise and curl. Use (frame / 90) % 1. */
  smokeT?: number;
};

/** Day three: the beavers' huts, each with a smoking chimney ("which meant they had fire"). */
export const BeaverVillage: React.FC<BeaverVillageProps> = ({ x, y, scale = 1, chimneys = 4, smokeT = 0 }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const n = Math.max(1, Math.min(6, Math.round(chimneys)));
  const span = (n - 1) * 220;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {Array.from({ length: n }, (_, i) => {
        const hx = -span / 2 + i * 220;
        const hy = -Math.abs(i - (n - 1) / 2) * 14 - (i % 2) * 6;
        const sc = 0.86 + ((i * 7) % 3) * 0.07;
        return (
          <g key={i} transform={`translate(${hx},${hy}) scale(${sc})`}>
            {/* smoke, behind the hut */}
            {Array.from({ length: 5 }, (_, j) => {
              const u = (smokeT + j / 5) % 1;
              const px = 46 + Math.sin(u * Math.PI * 2 + i) * 14 + u * 30;
              const py = -200 - u * 220;
              const r = 12 + u * 26;
              return <circle key={j} cx={fmt(px)} cy={fmt(py)} r={fmt(r)} fill={ink.paper} stroke={k} strokeWidth={w * 0.5} opacity={fmt(0.85 * (1 - u))} />;
            })}
            {/* chimney */}
            <Plate d="M30,-120 L62,-120 L60,-196 L34,-196Z" fill={ink.brick} w={w} off={off * 0.5} ht="ht-brick" htOpacity={0.3} />
            {!lod && <path d="M32,-150 L60,-150 M33,-174 L60,-174" stroke={k} strokeWidth={w * 0.35} opacity={0.6} />}
            {/* domed hut of laid sticks */}
            <Plate d="M-100,0 Q-104,-150 0,-160 Q104,-150 100,0Z" fill={ink.khaki} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
            {!lod &&
              [-120, -90, -60, -30].map((ly) => (
                <path key={ly} d={`M${fmt(-Math.sqrt(Math.max(0, 1 - (ly / 160) ** 2)) * 100)},${ly} Q0,${ly - 16} ${fmt(Math.sqrt(Math.max(0, 1 - (ly / 160) ** 2)) * 100)},${ly}`} stroke={k} strokeWidth={w * 0.4} fill="none" opacity={0.55} />
              ))}
            {/* door with firelight */}
            <Plate d="M-30,0 L-30,-54 Q0,-82 30,-54 L30,0Z" fill={ink.mustard} w={w} off={off * 0.4} ht="ht-brick" htOpacity={0.35} />
            <path d="M-30,0 L-30,-54 Q0,-82 30,-54 L30,0" fill="none" stroke={k} strokeWidth={w} />
          </g>
        );
      })}
    </g>
  );
};

// ===================================================================================== Telescope1835

export type Telescope1835Props = {
  /** Ground centre under the lens frame. ≈ 900 × 560 at scale 1 with the default lens. */
  x: number;
  y: number;
  scale?: number;
  /** The great object lens' diameter in local px. Default 300 (≈ 24 ft against the little men at 0.22 scale). */
  lensDiameter?: number;
  /** 0..1: the Sun's rays focus through the lens (0.2+), a flame catches (0.4+), smoke rolls over it (0.7+). */
  burning?: number;
  /** Little men for scale. Default true. */
  men?: boolean;
};

/** The great lens on a timber trestle: the invented 24-ft object glass, a long tube running back to an observatory hut. */
export const Telescope1835: React.FC<Telescope1835Props> = ({ x, y, scale = 1, lensDiameter = 300, burning = 0, men = true }) => {
  const { screen, w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const R = lensDiameter / 2;
  const cy = -R - 120;
  const b = clamp01(burning);
  const beam = clamp01((b - 0.1) / 0.3);
  const flame = clamp01((b - 0.35) / 0.3);
  const smoke = clamp01((b - 0.6) / 0.4);
  const focus: Pt = [-R * 1.6, cy + R * 0.5];
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* the observatory hut at the back, where the tube ends */}
      <Plate d={`M${-R * 2.4},0 L${-R * 1.2},0 L${-R * 1.2},${-R * 0.9} L${-R * 1.8},${-R * 1.3} L${-R * 2.4},${-R * 0.9}Z`} fill={ink.khaki} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
      {!lod && <path d={`M${-R * 2.2},${-R * 0.3} L${-R * 1.4},${-R * 0.3}`} stroke={k} strokeWidth={w * 0.4} opacity={0.5} />}
      {/* the long tube from lens to hut */}
      <Plate d={`M${-R * 0.2},${cy - R * 0.5} L${-R * 1.5},${-R * 0.95} L${-R * 1.5},${-R * 0.55} L${-R * 0.2},${cy + R * 0.5}Z`} fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
      {!lod &&
        [0.3, 0.6].map((u) => {
          const tx = -R * (0.2 + 1.3 * u);
          const ty0 = cy - R * 0.5 + (-R * 0.95 - (cy - R * 0.5)) * u;
          const ty1 = cy + R * 0.5 + (-R * 0.55 - (cy + R * 0.5)) * u;
          return <path key={u} d={`M${fmt(tx)},${fmt(ty0)} L${fmt(tx)},${fmt(ty1)}`} stroke={ink.mustard} strokeWidth={w * 0.9} />;
        })}
      {/* the timber trestle */}
      <Limb d={`M${-R * 0.9},0 L${-R * 0.1},${cy} L${R * 0.9},0`} width={20} color={ink.khaki} w={w} off={off * 0.4} ht="ht-khaki" htOpacity={0.4} />
      <Limb d={`M${-R * 0.6},${cy * 0.3} L${R * 0.6},${cy * 0.3}`} width={12} color={ink.khaki} w={w * 0.8} off={0} />
      {/* the great lens in its brass ring */}
      <g transform={`translate(0,${cy})`}>
        <circle r={R + 22} fill={ink.mustard} stroke={k} strokeWidth={w * 1.2} />
        <circle r={R + 22} fill="url(#ht-brick)" opacity={0.2} />
        <circle r={R} fill={ink.paper} stroke={k} strokeWidth={w} />
        <circle r={R} fill="url(#ht-navy)" opacity={0.35} />
        {!lod && <path d={`M${-R * 0.6},${-R * 0.45} Q${-R * 0.2},${-R * 0.8} ${R * 0.3},${-R * 0.7}`} stroke={ink.paper} strokeWidth={w * 2.2} fill="none" strokeLinecap="round" />}
        {!lod &&
          Array.from({ length: 12 }, (_, i) => {
            const ba = (i / 12) * Math.PI * 2;
            return <circle key={i} cx={fmt(Math.cos(ba) * (R + 11))} cy={fmt(Math.sin(ba) * (R + 11))} r={3.4} fill={k} />;
          })}
      </g>
      {/* the Sun's rays focused through the lens onto the hut */}
      {beam > 0 && (
        <g opacity={beam}>
          <path d={`M${R * 2.2},${cy - R * 1.4} L${R * 0.2},${cy - R * 0.9} L${focus[0]},${focus[1]} L${R * 0.2},${cy + R * 0.9} L${R * 2.2},${cy + R * 0.4}Z`} fill={ink.mustard} opacity={0.45} />
          <circle cx={focus[0]} cy={focus[1]} r={10 + beam * 10} fill={ink.paper} stroke={ink.mustard} strokeWidth={6} />
        </g>
      )}
      {flame > 0 && (
        <g transform={`translate(${-R * 1.8},${-R * 0.9}) scale(${fmt(0.3 + flame * 0.9)})`}>
          <path d="M-90,40 Q-110,-60 -40,-120 Q-46,-60 0,-80 Q-10,-150 50,-200 Q50,-120 90,-90 Q120,-30 90,40Z" fill={ink.brick} stroke={k} strokeWidth={w * 1.2} strokeLinejoin="round" />
          <path d="M-50,40 Q-60,-20 -16,-60 Q-10,-20 20,-40 Q20,-90 50,-120 Q56,-60 70,-30 Q80,10 60,40Z" fill={ink.mustard} />
        </g>
      )}
      {smoke > 0 && (
        <g opacity={fmt(0.3 + smoke * 0.7)}>
          {Array.from({ length: 14 }, (_, i) => {
            const sx = -R * 2.2 + rnd(i, 51) * R * 3.6 * smoke + R * 0.4 * rnd(i, 53);
            const sy = -R * 1.2 - rnd(i, 52) * R * 2.2 * smoke;
            const sr = (40 + rnd(i, 54) * 70) * (0.4 + smoke);
            return <circle key={i} cx={fmt(sx)} cy={fmt(sy)} r={fmt(sr)} fill={i % 3 ? ink.paper : ink.khaki} stroke={k} strokeWidth={w * 0.6} />;
          })}
        </g>
      )}
      {men && (
        <ParentScale.Provider value={screen}>
          <Reader1835 x={R * 0.6} y={0} scale={0.22} variant="gent" pose="point" facing="left" />
          <Reader1835 x={R * 1.0} y={0} scale={0.22} variant="man" pose="gasp" facing="left" />
        </ParentScale.Provider>
      )}
    </g>
  );
};

// ===================================================================================== HerschelTelescope

export type HerschelTelescopeProps = {
  /** Ground centre under the frame. ≈ 560 × 470 at scale 1. */
  x: number;
  y: number;
  scale?: number;
  facing?: "left" | "right";
};

/** Where the eyepiece sits (local, facing right): Herschel at scale 1 placed with his HERSCHEL_EYE here. */
export const HERSCHEL_EYEPIECE: Pt = [118, -330];

/**
 * The real instrument at Feldhausen: Herschel's 20-ft reflector, a plain wooden tube slung in a tall frame of poles
 * with a ladder and a small viewing stage near the mouth. Modest next to the invented one.
 */
export const HerschelTelescope: React.FC<HerschelTelescopeProps> = ({ x, y, scale = 1, facing = "right" }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const d = facing === "left" ? -1 : 1;
  return (
    <g transform={`translate(${x},${y}) scale(${scale * d},${scale})`}>
      {/* the pole frame (two masts and a cross-head) */}
      <Limb d="M-200,0 L-40,-440 L120,0" width={12} color={ink.khaki} w={w} off={off * 0.4} ht="ht-khaki" htOpacity={0.4} />
      <Limb d="M-120,0 L-40,-440" width={8} color={ink.khaki} w={w * 0.8} off={0} />
      <Limb d="M-46,-430 L-34,-460" width={10} color={k} w={w * 0.5} off={0} />
      {/* ropes */}
      {!lod && <path d="M-40,-440 L60,-310 M-40,-440 L-200,-120" stroke={k} strokeWidth={w * 0.3} opacity={0.6} />}
      {/* the tube: mouth up at the right, mirror end resting low at the left */}
      <Plate d="M-230,-40 L120,-330 L150,-292 L-206,-6Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
      {!lod && [-120, 0].map((u) => <path key={u} d={`M${u},${fmt(-130 - (u + 120) * 0.82)} l${fmt(26)},${fmt(32)}`} stroke={ink.mustard} strokeWidth={w * 1.1} />)}
      <Plate d="M112,-338 L132,-354 L168,-306 L148,-290Z" fill={ink.mustard} w={w * 0.8} off={0} />
      {/* small eyepiece at the side of the mouth */}
      <Limb d={`M${HERSCHEL_EYEPIECE[0] + 8},${HERSCHEL_EYEPIECE[1] + 18} L${HERSCHEL_EYEPIECE[0]},${HERSCHEL_EYEPIECE[1]}`} width={8} color={ink.mustard} w={w * 0.6} off={0} />
      {/* a ladder and the little observing stage */}
      <Limb d="M40,0 L130,-250 M80,0 L170,-250" width={6} color={ink.khaki} w={w * 0.6} off={0} />
      {!lod && Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${fmt(40 + i * 11)},${fmt(-i * 31)} l40,0`} stroke={k} strokeWidth={w * 0.6} />)}
      <Plate d="M90,-250 L190,-250 L190,-238 L90,-238Z" fill={ink.khaki} w={w * 0.8} off={0} />
    </g>
  );
};

// ===================================================================================== CapeObservatory

export type CapeObservatoryProps = {
  /** Scene size in px, drawn from (0,0). */
  width: number;
  height: number;
  /** 0..1 loop: star twinkle. */
  t?: number;
  /** Parallax pan in px (mountain 0.3×, house and telescope 1×). */
  pan?: number;
  /** Draw the house and the HerschelTelescope. Default true. */
  telescope?: boolean;
};

/** The Cape of Good Hope, 1834: Table Mountain's flat top against the southern stars, the Herschels' house and the telescope. */
export const CapeObservatory: React.FC<CapeObservatoryProps> = ({ width, height, t = 0, pan = 0, telescope = true }) => {
  const W = width;
  const H = height;
  const k = ink.outline;
  const s = H / 1080;
  const a = t * Math.PI * 2;
  const hz = H * 0.72;
  // the Southern Cross (Crux), with the two Pointers
  const crux: [number, number, number][] = [
    [0.22, 0.12, 13],
    [0.25, 0.3, 14],
    [0.17, 0.22, 11],
    [0.29, 0.2, 10],
    [0.25, 0.25, 6],
    [0.4, 0.33, 13],
    [0.45, 0.36, 11],
  ];
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill={ink.navy} />
      <rect x={0} y={0} width={W} height={H} fill="url(#ht-navy)" opacity={0.5} />
      {Array.from({ length: 70 }, (_, i) => (
        <circle key={i} cx={fmt(rnd(i, 61) * W - pan * 0.05)} cy={fmt(rnd(i, 62) * hz * 0.85)} r={fmt((1.5 + rnd(i, 63) * 2.5) * s)} fill={ink.paper} opacity={fmt(0.5 + 0.5 * Math.sin(a * 2 + i))} />
      ))}
      {/* the Magellanic clouds as faint smudges */}
      <ellipse cx={W * 0.72 - pan * 0.05} cy={H * 0.2} rx={70 * s} ry={34 * s} fill={ink.paper} opacity={0.18} />
      <ellipse cx={W * 0.82 - pan * 0.05} cy={H * 0.32} rx={40 * s} ry={20 * s} fill={ink.paper} opacity={0.15} />
      {crux.map(([cx, cyy, r], i) => (
        <path key={i} d={starD(r * s)} transform={`translate(${fmt(cx * W - pan * 0.05)},${fmt(cyy * H)})`} fill={ink.mustard} stroke={k} strokeWidth={2 * s} />
      ))}
      {/* Table Mountain: the long flat top, Devil's Peak to the left, Lion's Head to the right */}
      <g transform={`translate(${fmt(-pan * 0.3)},0)`}>
        <path
          d={`M${-W * 0.1},${hz} L${W * 0.06},${H * 0.5} L${W * 0.14},${H * 0.44} L${W * 0.2},${H * 0.42} L${W * 0.26},${H * 0.36} L${W * 0.74},${H * 0.355} L${W * 0.78},${H * 0.42} L${W * 0.86},${H * 0.5} L${W * 0.9},${H * 0.46} L${W * 0.95},${H * 0.5} L${W * 1.2},${hz}Z`}
          fill={ink.navy2}
          stroke={k}
          strokeWidth={6 * s}
          strokeLinejoin="round"
        />
        <path d={`M${W * 0.26},${H * 0.36} L${W * 0.74},${H * 0.355}`} stroke={ink.paper} strokeWidth={4 * s} opacity={0.5} />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${fmt(W * (0.3 + i * 0.05))},${fmt(H * 0.37)} l${fmt(-10 * s)},${fmt(H * 0.12)}`} stroke={k} strokeWidth={3 * s} opacity={0.35} />
        ))}
      </g>
      {/* ground */}
      <rect x={0} y={hz} width={W} height={H - hz} fill={ink.khaki} />
      <rect x={0} y={hz} width={W} height={H - hz} fill="url(#ht-navy)" opacity={0.6} />
      <path d={`M0,${hz} L${W},${hz}`} stroke={k} strokeWidth={6 * s} />
      {telescope && (
        <g transform={`translate(${fmt(-pan)},0)`}>
          {/* the house at Feldhausen: whitewashed, a curved Cape gable */}
          <g transform={`translate(${fmt(W * 0.22)},${fmt(hz + 30 * s)}) scale(${fmt(s)})`}>
            <path d="M-170,0 L170,0 L170,-120 L-170,-120Z" fill={ink.paper} stroke={k} strokeWidth={6} />
            <path d="M-170,0 L170,0 L170,-120 L-170,-120Z" fill="url(#ht-navy)" opacity={0.35} />
            <path d="M-190,-120 L190,-120 L160,-170 L-160,-170Z" fill={ink.outline} stroke={k} strokeWidth={6} strokeLinejoin="round" />
            <path d="M-50,-120 L-50,-190 Q-30,-200 -30,-220 Q0,-240 30,-220 Q30,-200 50,-190 L50,-120Z" fill={ink.paper} stroke={k} strokeWidth={6} strokeLinejoin="round" />
            <path d="M-50,-120 L-50,-190 Q-30,-200 -30,-220 Q0,-240 30,-220 Q30,-200 50,-190 L50,-120Z" fill="url(#ht-navy)" opacity={0.35} />
            {[-120, -70, 70, 120].map((wx) => (
              <rect key={wx} x={wx - 16} y={-96} width={32} height={46} fill={ink.mustard} stroke={k} strokeWidth={5} />
            ))}
            <path d="M-20,0 L-20,-70 L20,-70 L20,0Z" fill={ink.navy2} stroke={k} strokeWidth={5} />
          </g>
          <ParentScale.Provider value={1}>
            <HerschelTelescope x={W * 0.7} y={hz + 50 * s} scale={0.95 * s} />
          </ParentScale.Provider>
        </g>
      )}
    </g>
  );
};
