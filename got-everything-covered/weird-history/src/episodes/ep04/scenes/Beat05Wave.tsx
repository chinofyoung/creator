import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Tenements, Wagon } from "../../../kit/figures/Boston1919";
import { Bostonian, BostonianTint } from "../../../kit/figures/Bostonian";
import { MolassesWave, WAVE_CREST } from "../../../kit/figures/MolassesWave";
import { BeatProps, ramp, segEndLocal, segLocal, smooth } from "../timeline";
import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { FloodSheet, SpeedStreaks, WinterSky } from "./parts/Boston";

const HORIZON = 1180;
const STREET = 1262;
const GROUND = STREET + 28; // the wave and the wagon ride a little in front of the kerb
const WAGON_X = 470;
const WAGON_S = 0.78;
const MARKER_X = 160;
/**
 * Runner speed, px/frame. With the wave's path below, every runner stays at least ~410 px ahead of
 * the toe for as long as it is on screen (checked numerically), and all are gone by ~f108.
 */
const RUN_SPEED = 5;

/** Far-off runners, well ahead of the wave: [start x, scale, variant, tint, phase offset]. */
const RUNNERS: [number, number, "man" | "woman", BostonianTint, number][] = [
  [600, 0.44, "man", "navy", 0],
  [690, 0.42, "woman", "navy2", 0.4],
  [780, 0.45, "man", "khaki", 0.7],
  [860, 0.42, "woman", "khaki", 0.2],
];

/**
 * Beat 5: the wave roars left to right down an empty cobbled street, rolling and rearing as it
 * comes, the street drowned behind it. Tiny figures far ahead run off the right edge long before
 * it gets near them. A "~25 FT" dimension line rides the crest on "maybe twenty-five feet high".
 * At the end it rolls over a parked wagon (no horse). No one is ever touched by the wave.
 */
export const Beat05Wave: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const d = durationInFrames;
  const t = ramp(f, 0, d);
  const waveX = interpolate(t, [0, 1], [-380, 330]);
  const waveS = interpolate(t, [0, 1], [1.5, 1.66]);
  const height = 0.88;
  const progress = 0.3 + 0.7 * t;
  const toe = waveX + (240 + 190 * smooth(progress)) * waveS; // the front toe, screen x
  const tail = waveX + (-470 + 70) * waveS;
  const crestTop = GROUND - WAVE_CREST * (0.7 + 0.42 * smooth(progress)) * height * waveS;
  // a heavy, low rumble in the camera
  const rumble: [number, number] = [Math.sin(f * 1.9) * 3, Math.cos(f * 2.6) * 2.4];
  // ~25 FT marker, on "maybe twenty-five feet high,"
  const mIn = smooth(ramp(f, segLocal(5, 1) - 2, segLocal(5, 1) + 8));
  const mOut = 1 - ramp(f, segEndLocal(5, 1) + 30, segEndLocal(5, 1) + 40);
  const mOp = Math.min(mIn, mOut);
  const mx = MARKER_X; // a fixed measuring rod at the left; its top tracks the crest
  // the wagon: the wave's body (not its thin leading foot) reaches the wagon's back, then it rolls
  // onto its side and is shoved along. bodyFront tracks the wave path's near-ground front point
  // (k[12] in MolassesWave: x 166 → 226 → 282 over progress 0 → 0.5 → 1), which is where the wave
  // is already as tall as the wagon bed; the toe itself is a sliver a few px high.
  const half = progress < 0.5 ? smooth(progress * 2) : smooth((progress - 0.5) * 2);
  const bodyFrontLocal = progress < 0.5 ? 166 + 60 * half : 226 + 56 * half;
  const bodyFront = waveX + bodyFrontLocal * waveS;
  const hit = Math.max(0, bodyFront - (WAGON_X - 150 * WAGON_S));
  const tip = smooth(Math.min(1, hit / 120));
  const wagonX = WAGON_X + Math.max(0, hit - 40) * 0.6;
  return (
    <Paper>
      <PushIn frame={f} duration={d} origin={[475, 1000]} shake={rumble}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <WinterSky horizon={HORIZON} />
          <Tenements x={-180} y={STREET} scale={1.3} variant={2} />
          <Tenements x={500} y={STREET} scale={1.36} variant={0} />
          <Tenements x={1180} y={STREET} scale={1.28} variant={1} />
          <Cobbles y={STREET} seed={41} />
          <defs>
            {/* a thin paper halo so the small runners separate from the brick facades */}
            <filter id="ep04-b5-halo" x="-30%" y="-30%" width="160%" height="160%">
              <feMorphology in="SourceAlpha" operator="dilate" radius={3.5} result="d" />
              <feFlood floodColor={ink.paper} result="p" />
              <feComposite in="p" in2="d" operator="in" result="h" />
              <feMerge>
                <feMergeNode in="h" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* runners: far ahead and getting away; drawn only while they are on screen */}
          <g filter="url(#ep04-b5-halo)">
          {RUNNERS.map(([x0, s, variant, tint, ph], i) => {
            const x = x0 + f * RUN_SPEED;
            if (x > 1140) return null;
            return <Bostonian key={i} x={x} y={STREET + 14} scale={s} variant={variant} tint={tint} pose="run" phase={(f / 13 + ph) % 1} />;
          })}
          </g>
          <Wagon x={wagonX} y={GROUND} scale={WAGON_S} tip={tip} />
          <SpeedStreaks x0={toe - 60} x1={toe + 280} y0={crestTop + 40} y1={GROUND - 30} t={f} n={8} seed={5} opacity={0.85} />
          <FloodSheet x0={-30} x1={tail} y={GROUND} level={46} phase={f / 90} />
          <MolassesWave x={waveX} y={GROUND} scale={waveS} progress={progress} height={height} />
          {mOp > 0.01 && (
            <g opacity={mOp}>
              <g stroke={ink.outline} strokeWidth={13} strokeLinecap="round">
                <path d={`M${mx},${GROUND - 6} L${mx},${crestTop}`} />
                <path d={`M${mx - 26},${crestTop} L${mx + 26},${crestTop} M${mx - 26},${GROUND - 6} L${mx + 26},${GROUND - 6}`} />
              </g>
              <g stroke={ink.paper} strokeWidth={5} strokeLinecap="round">
                <path d={`M${mx},${GROUND - 6} L${mx},${crestTop}`} strokeDasharray="18 12" />
                <path d={`M${mx - 24},${crestTop} L${mx + 24},${crestTop} M${mx - 24},${GROUND - 6} L${mx + 24},${GROUND - 6}`} />
              </g>
              <g transform={`translate(${mx},${crestTop - 64})`}>
                <rect x={-104} y={-38} width={208} height={76} rx={10} fill={ink.outline} transform="translate(7,8)" />
                <rect x={-104} y={-38} width={208} height={76} rx={10} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
                <text x={0} y={20} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={54} letterSpacing={3} fill={ink.brick}>
                  ~25 FT
                </text>
              </g>
            </g>
          )}
        </Layer>
      </PushIn>
    </Paper>
  );
};
