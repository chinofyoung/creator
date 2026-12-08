import React from "react";
import { ink } from "../palette";
import { fmt, offFor, strokeFor, useFigureId, useScreenScale } from "./shared";
import { MolassesPool, MolassesWave, WAVE_CREST, WAVE_KEYFRAMES } from "./MolassesWave";
import { Bubble, Droplet, Foam, foamAlong, PorterDefs, rnd, sampleC, sampleQ } from "./porter";

/**
 * Ep 7's flood of porter. The dark body is Ep 4's MolassesWave / MolassesPool (brick under a dense
 * outline overprint, mustard gloss), unchanged; on top of it go the things that make it beer: a thick
 * paper foam crest along the lip, a foam curtain falling off the curl, white lacing across the face,
 * churning foam at the toe, and thin splash droplets instead of viscous globs.
 */

export type BeerWaveProps = {
  /** Ground point under the middle of the wave body, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 850 px long; the crest is 520 px high at height 1 (same frame as MolassesWave). */
  scale?: number;
  /** 0..1: the crest rolls from a low hump (0) to a towering, curling breaker (1). Foam drifts with it. */
  progress?: number;
  /** Height multiplier for the crest. Default 1. */
  height?: number;
  /** Direction of travel. Default "right". */
  facing?: "left" | "right";
};

const smooth = (t: number) => t * t * (3 - 2 * t);
type K = [number, number];

/** A wall of dark porter with a foaming paper crest. */
export const BeerWave: React.FC<BeerWaveProps> = ({ x, y, scale = 1, progress = 0, height = 1, facing = "right" }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("beer");
  const dir = facing === "left" ? -1 : 1;
  const p = Math.max(0, Math.min(1, progress));
  const H = WAVE_CREST * height;
  // same interpolation as MolassesWave, so the foam sits exactly on its outline
  const [KA, KM, KB] = WAVE_KEYFRAMES;
  const seg = p < 0.5 ? smooth(p * 2) : smooth((p - 0.5) * 2);
  const [K0, K1] = p < 0.5 ? [KA, KM] : [KM, KB];
  const k = K0.map((a, i): K => [a[0] + (K1[i][0] - a[0]) * seg, (a[1] + (K1[i][1] - a[1]) * seg) * H]);
  const P = (i: number, dx = 0, dy = 0) => `${fmt(k[i][0] + dx)},${fmt(k[i][1] + dy)}`;
  const body = `M${P(0)} Q${P(1)} ${P(2)} Q${P(3)} ${P(4)} C${P(5)} ${P(6)} ${P(7)} Q${P(8)} ${P(9)} Q${P(10)} ${P(11)} Q${P(12)} ${P(13)} Z`;
  const tip = k[7];
  const crest = k[4];
  const curl = Math.max(0, (tip[0] - crest[0]) / 300); // 0 for a hump, ~1 for a full curl

  // ---- the foam crest: back slope near the top, over the crest, round the lip and under the curl
  const upper = [...sampleQ(k[1], k[2], k[3], 6).slice(3), ...sampleQ(k[3], k[3], k[4], 4).slice(1)];
  const over = sampleC(k[4], k[5], k[6], k[7], 12);
  const under = sampleQ(k[7], k[8], k[9], 6);
  const crestLine: K[] = [...upper, ...over.slice(1), ...under.slice(1)];
  const nU = upper.length;
  const nAll = crestLine.length;
  const sizeAt = (t: number) => {
    const i = t * (nAll - 1);
    if (i < nU) return 0.45 + 0.55 * (i / nU);
    return 1 - 0.25 * Math.max(0, (i - nU - 12) / 6);
  };
  const crestFoam = foamAlong(crestLine, 26, 32, 3, sizeAt, -12);
  // a second, smaller row just inside, so the crest reads thick and frothy
  const innerFoam = foamAlong(crestLine.slice(2, nU + 10), 30, 20, 9, () => 1, -40);

  // ---- foam curtain falling off the lip (in place of molasses strands)
  const fallLen = H * (0.18 + 0.22 * curl);
  const fall: Bubble[] = [];
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    const drift = (((p * 3 + i * 0.37) % 1) + 1) % 1;
    fall.push([tip[0] - 6 - t * 30 + 10 * rnd(i, 4), tip[1] + 14 + t * fallLen + drift * 10, (16 - t * 7) * (0.8 + 0.4 * rnd(i, 5))]);
  }

  // ---- churn at the toe and along the front foot
  const toe = k[13];
  const churn: Bubble[] = [];
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const cx = k[11][0] - 40 + (toe[0] + 50 - (k[11][0] - 40)) * t;
    const hump = Math.sin(Math.PI * Math.min(1, t * 1.2));
    churn.push([cx, -10 - hump * (26 + 14 * rnd(i, 6)), (14 + 12 * rnd(i, 7)) * (0.7 + 0.5 * hump)]);
  }

  // ---- lacing across the dark face: thin paper streaks that slide up the back slope
  const lacing: string[] = [];
  const nL = lod ? 3 : 6;
  for (let i = 0; i < nL; i++) {
    const f = (((i / nL + p * 1.2 + 0.1) % 1) + 1) % 1;
    const sx = -380 + f * (crest[0] + 300);
    const sy = -H * (0.1 + f * 0.62);
    const len = 80 + 40 * Math.sin(i * 1.7);
    lacing.push(`M${fmt(sx - len)},${fmt(sy + len * 0.5)} Q${fmt(sx - len * 0.1)},${fmt(sy - 8)} ${fmt(sx + len * 0.7)},${fmt(sy - len * 0.2)}`);
  }

  // ---- spray thrown ahead of the lip
  const spray = Array.from({ length: lod ? 4 : 7 }, (_, i) => {
    const t = (((p * 2 + i * 0.29) % 1) + 1) % 1;
    const gx = tip[0] + 30 + 90 * rnd(i, 8) + t * 60;
    const gy = tip[1] - 30 + 100 * rnd(i, 9) * 0.6 + t * t * 120;
    return { gx, gy, r: (5 + 7 * rnd(i, 10)) * (1 - t * 0.3), foam: i % 2 === 0 };
  });

  return (
    <g>
      <MolassesWave x={x} y={y} scale={scale} progress={progress} height={height} facing={facing} />
      <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
        <PorterDefs id={id} screen={screen} />
        <defs>
          <clipPath id={`${id}-body`}>
            <path d={body} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id}-body)`} fill="none" strokeLinecap="round">
          {lacing.map((d, i) => (
            <path key={i} d={d} stroke={ink.paper} strokeWidth={Math.max(3, w * 0.45)} strokeDasharray={`${fmt(18 + 14 * (i % 3))} ${fmt(10 + 6 * (i % 2))}`} opacity={0.85} />
          ))}
        </g>
        <Foam bubbles={innerFoam} w={w * 0.6} off={off} rings={false} />
        <Foam bubbles={[...crestFoam, ...fall]} w={w * 0.8} off={off} rings={!lod} />
        <Foam bubbles={churn} w={w * 0.7} off={off} rings={!lod} />
        {spray.map((s, i) =>
          s.foam ? (
            <Foam key={i} bubbles={[[s.gx, s.gy, s.r]]} w={w * 0.5} rings={false} />
          ) : (
            <Droplet key={i} x={s.gx} y={s.gy} r={s.r} dx={1} dy={0.6} id={id} w={w * 0.5} />
          ),
        )}
      </g>
    </g>
  );
};

export type BeerPoolProps = {
  /** Centre of the pool's bottom edge (street level), in the parent SVG's units. */
  x: number;
  y: number;
  /** Width of the pool, in parent units. */
  width: number;
  /** Depth: the surface sits this many parent units above y. */
  level: number;
  /** Optional slow drift of the glints and foam, 0..1 loop. */
  phase?: number;
};

/** A street flooded with porter: Ep 4's dark still pool, with a broken scum of foam along the surface. */
export const BeerPool: React.FC<BeerPoolProps> = ({ x, y, width, level, phase = 0 }) => {
  const screen = useScreenScale(1);
  const w = strokeFor(screen, 1);
  const x0 = x - width / 2;
  const top = y - level;
  const n = Math.max(6, Math.round(width / 26));
  const scum: Bubble[] = [];
  for (let i = 0; i < n; i++) {
    if (rnd(i, 71) < 0.3) continue; // gaps: a broken line of foam, not a solid band
    const f = (((i + 0.5) / n + phase * 0.05) % 1 + 1) % 1;
    scum.push([x0 + 10 + f * (width - 20), top + 1 + 2 * rnd(i, 72), 3 + 4 * rnd(i, 73)]);
  }
  const islands: Bubble[] = [];
  const nI = Math.max(1, Math.round(width / 240));
  for (let i = 0; i < nI; i++) {
    const f = ((((i + 0.3) / nI + phase * 0.08) % 1) + 1) % 1;
    const cx = x0 + 40 + f * (width - 80);
    const cy = top + Math.min(level * 0.5, 14);
    for (let j = 0; j < 3; j++) islands.push([cx + (j - 1) * 7, cy + (j % 2) * 2, 3 + 2 * rnd(i * 3 + j, 74)]);
  }
  return (
    <g>
      <MolassesPool x={x} y={y} width={width} level={level} phase={phase} />
      <Foam bubbles={scum} w={w * 0.4} rings={false} />
      {level > 16 && <Foam bubbles={islands} w={w * 0.35} rings={false} opacity={0.9} />}
    </g>
  );
};
