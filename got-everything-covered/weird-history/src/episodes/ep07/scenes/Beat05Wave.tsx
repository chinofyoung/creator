import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { GeorgianHouse } from "../../../kit/figures/Georgian";
import { BeerWave } from "../../../kit/figures/BeerWave";
import { WAVE_CREST } from "../../../kit/figures/MolassesWave";
import { ParentScale } from "../../../kit/figures/shared";
import { BeatProps, ramp, segEndLocal, segLocal, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { SpeedStreaks } from "../../ep04/scenes/parts/Boston";
import { FarRooftops, FlyingBricks, LondonSky, MeasureRod, PorterSheet, Smoke, YardWall } from "./parts/London";

const HORIZON = 1060;
const STREET = 1290;
const GROUND = STREET + 28;
/** The street is drawn in "lane units", magnified Z× about (0, GROUND) so the lane fills the frame. */
const Z = 1.45;
const WALL = { x0: -20, x1: 420, top: 1020, breakX: 180 };
const ROD_X = 330;
/** The lane's far side: [x, scale, variant]. */
const HOUSES: [number, number, 0 | 1 | 2][] = [
  [510, 1.15, 0],
  [700, 1.12, 2],
  [890, 1.15, 1],
];

/**
 * Beat 5: an empty cobbled lane in St Giles beside the brewery's tall yard wall. "A wave of beer":
 * a foaming crest of porter rears up behind the wall; "maybe fifteen feet high": a measuring rod
 * reads "15 FT?"; then on "swept into the streets" the wall bursts and the wave surges left to
 * right down the lane, porter drowning the cobbles behind it. No one is in the lane.
 */
export const Beat05Wave: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const d = durationInFrames;
  const rush = sfxLocal(5, "rush", 98);
  const feet = segLocal(5, 1); // "maybe fifteen feet high,"
  const out = f >= rush;
  // behind the wall the wave builds; then it bursts through and runs down the lane
  const pre = smooth(ramp(f, 0, rush - 30));
  const run = ramp(f, rush, d);
  const waveX = out ? interpolate(run, [0, 1], [30, 500]) : 30;
  const waveS = out ? interpolate(run, [0, 1], [1.0, 1.08]) : 1.0;
  const progress = out ? 0.55 + 0.45 * run : 0.1 + 0.45 * pre;
  const height = out ? 0.95 : 0.6 + 0.4 * pre;
  const crestTop = GROUND - WAVE_CREST * (0.7 + 0.42 * smooth(progress)) * height * waveS;
  const toe = waveX + (240 + 190 * smooth(progress)) * waveS;
  const tail = waveX + (-470 + 70) * waveS;
  const crack = ramp(f, rush - 40, rush - 2);
  const rumble: [number, number] = [Math.sin(f * 1.9) * 3 * (0.3 + 0.7 * pre), Math.cos(f * 2.6) * 2.4 * (0.3 + 0.7 * pre)];
  const shake = jolt(f, rush, 20, 14);
  const rodOp = Math.min(smooth(ramp(f, feet - 2, feet + 8)), 1 - ramp(f, segEndLocal(5, 1) + 10, rush - 4));
  return (
    <Paper>
      <PushIn frame={f} duration={d} origin={[475, 1100]} shake={[rumble[0] + shake[0], rumble[1] + shake[1]]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <LondonSky horizon={HORIZON} />
          <FarRooftops y={HORIZON} spireX={860} seed={63} />
          <Smoke x={930} y={HORIZON - 260} t={f} />
          <ParentScale.Provider value={Z}>
            <g transform={`translate(0,${GROUND}) scale(${Z}) translate(0,${-GROUND})`}>
              {HOUSES.map(([x, s, v]) => (
                <GeorgianHouse key={x} x={x} y={STREET} scale={s} variant={v} />
              ))}
              <Cobbles y={STREET} seed={29} />
              {out && <SpeedStreaks x0={toe - 60} x1={toe + 260} y0={crestTop + 60} y1={GROUND - 30} t={f} n={8} seed={5} opacity={0.8} />}
              {out && <PorterSheet x0={-30} x1={tail} y={GROUND} level={46} phase={f / 90} />}
              <BeerWave x={waveX} y={GROUND} scale={waveS} progress={progress} height={height} />
              <YardWall x0={WALL.x0} x1={WALL.x1} top={WALL.top} bottom={GROUND} breakX={WALL.breakX} crack={crack} open={out ? Math.min(1, run * 6) : 0} />
              <FlyingBricks x={WALL.breakX + 120} y={(WALL.top + GROUND) / 2} t={f - rush} n={16} floor={GROUND + 40} />
            </g>
          </ParentScale.Provider>
          <MeasureRod x={ROD_X * Z} top={GROUND - Z * (GROUND - crestTop)} bottom={GROUND - 4} label="15 FT?" opacity={rodOp} />
        </Layer>
      </PushIn>
    </Paper>
  );
};
