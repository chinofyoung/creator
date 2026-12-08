import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Tenements } from "../../../kit/figures/Boston1919";
import { Bostonian, BostonianTint, BostonianVariant } from "../../../kit/figures/Bostonian";
import { BeatProps, ramp, segLocal, smooth } from "../timeline";
import { Layer, PushIn, SkyBands, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { FarSkyline } from "./parts/Boston";

const HORIZON = 1180;
const STREET = 1262;

/** Strollers: [start x, foot y, scale, variant, tint, facing, speed px/f, phase]. */
const STROLLERS: [number, number, number, BostonianVariant, BostonianTint, "left" | "right", number, number][] = [
  [60, STREET + 100, 1.06, "woman", "navy2", "right", 0.7, 0],
  [250, STREET + 110, 1.1, "man", "khaki", "right", 0.7, 0.5],
  [980, STREET + 170, 1.24, "man", "navy", "left", -0.8, 0.25],
  [740, STREET + 60, 0.9, "woman", "brick", "left", -0.5, 0.7],
];

/** [x, delay frames, height] of the smell lines rising from the cobbles. */
const WISPS: [number, number, number][] = [
  [130, 0, 230],
  [300, 34, 260],
  [470, 12, 240],
  [640, 48, 270],
  [810, 22, 230],
  [390, 66, 200],
  [730, 80, 210],
];
const CYCLE = 96;

/** One gentle smell line: a soft wavy stroke that rises from the street and fades as it goes. */
const Wisp: React.FC<{ x: number; y: number; h: number; t: number; f: number }> = ({ x, y, h, t, f }) => {
  const o = Math.min(1, Math.sin(Math.PI * t) * 1.3);
  if (o <= 0.02) return null;
  const rise = t * 150;
  const pts = Array.from({ length: 24 }).map((_, i) => {
    const k = i / 23;
    const yy = y - rise - k * h;
    const xx = x + Math.sin(k * Math.PI * 3 + f / 18) * (12 + 10 * k);
    return `${xx.toFixed(1)},${yy.toFixed(1)}`;
  });
  const d = `M${pts.join(" L")}`;
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={ink.paper} strokeWidth={20} strokeLinecap="round" opacity={0.75} />
      <path d={d} fill="none" stroke={ink.brick} strokeWidth={9} strokeLinecap="round" />
    </g>
  );
};

/**
 * Beat 11: "And for decades, locals said, on hot summer days… the North End still smelled sweet."
 * The same North End street, in summer, under a warm mustard sunset. A few Bostonians stroll
 * slowly. From "on hot summer days…" gentle wavy smell lines start rising from the cobbles.
 * Gentle and slightly wistful, not a joke: no faces pulled, no SFX.
 */
export const Beat11Sweet: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const smellIn = smooth(ramp(f, segLocal(11, 2) - 10, segLocal(11, 3) + 10));
  return (
    <Paper>
      <PushIn frame={f} duration={d} origin={[475, 1200]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          {/* warm sunset sky */}
          <rect x={0} y={0} width={1080} height={HORIZON + 4} fill={ink.mustard} />
          <rect x={0} y={0} width={1080} height={520} fill="url(#ht-brick)" opacity={0.55} />
          <SkyBands y0={520} y1={HORIZON} opacity={0.5} />
          {/* a low, pale evening sun */}
          <circle cx={600 + 8} cy={640 + 8} r={200} fill={ink.outline} opacity={0.85} />
          <circle cx={600} cy={640} r={200} fill={ink.paper} />
          <circle cx={600} cy={640} r={200} fill="url(#ht-mustard)" opacity={0.55} />
          <circle cx={600} cy={640} r={200} fill="none" stroke={ink.outline} strokeWidth={7} />
          <circle cx={600} cy={640} r={240} fill="none" stroke={ink.paper} strokeWidth={6} opacity={0.5} strokeDasharray="4 18" strokeLinecap="round" />
          <FarSkyline y={HORIZON - 40} steepleX={300} color={ink.brick} />
          <Tenements x={-170} y={STREET} scale={1.12} variant={2} />
          <Tenements x={1210} y={STREET} scale={1.12} variant={0} />
          <Tenements x={600} y={STREET} scale={0.9} variant={1} />
          <Cobbles y={STREET} seed={111} />
          {/* summer warmth over everything */}
          <rect x={0} y={0} width={1080} height={1920} fill={ink.mustard} opacity={0.22} style={{ mixBlendMode: "multiply" }} />
          {smellIn > 0.01 && (
            <g opacity={smellIn}>
              {WISPS.map(([x, delay, h], i) => {
                const t = (((f - delay) % CYCLE) + CYCLE) % CYCLE / CYCLE;
                return <Wisp key={i} x={x} y={STREET + 150 + (i % 3) * 40} h={h} t={t} f={f + i * 13} />;
              })}
            </g>
          )}
          {[...STROLLERS].sort((a, b) => a[1] - b[1]).map(([x0, y, s, variant, tint, facing, v, ph], i) => (
            <Bostonian key={i} x={x0 + v * f} y={y} scale={s} variant={variant} tint={tint} facing={facing} pose="stroll" phase={(f / 34 + ph) % 1} />
          ))}
        </Layer>
      </PushIn>
    </Paper>
  );
};
