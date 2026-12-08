import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ElevatedRailway, Tenements, WoodenBuilding } from "../../../kit/figures/Boston1919";
import { MolassesWave } from "../../../kit/figures/MolassesWave";
import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { FarSkyline, FloodSheet, SpeedStreaks, WinterSky } from "./parts/Boston";

const HORIZON = 1180;
const STREET = 1262;
const GROUND = STREET + 28;
const HOUSE_X = 540;
const HOUSE_S = 1.75;
const EL_X = 1560;
const EL_S = 1.45;
const EL_SPAN = 700;
/** Final camera offset (world → screen): the trestle's buckling column ends up mid-frame. */
const CAM_END = -1085;

/**
 * Beat 6: "It crushed buildings and bent the steel of the elevated railway." One wide street,
 * panned. The wave slams a wooden building flat (on the crash sfx), then the camera follows it
 * right to the elevated railway, where the middle column buckles and the girder kinks under a
 * stopped train car. Empty street; no people.
 */
export const Beat06Crush: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const crash = sfxLocal(6, "crash", 12);
  const t = ramp(f, 0, durationInFrames);
  const waveX = interpolate(f, [0, crash, 70, durationInFrames], [-420, -150, 1000, 1200], { extrapolateRight: "clamp" });
  const waveS = 1.55;
  const progress = 0.55 + 0.45 * t;
  const bendAt = 64;
  const bend = smooth(ramp(f, bendAt, bendAt + 26));
  // the wave spends itself on the trestle: lower and flatter once it reaches the columns
  const height = interpolate(f, [0, 60, 100], [0.9, 0.86, 0.6], { extrapolateRight: "clamp" });
  const collapse = smooth(ramp(f, crash, crash + 26));
  const cam = interpolate(smooth(ramp(f, 34, 72)), [0, 1], [0, CAM_END]);
  const shake = [jolt(f, crash, 18, 14), jolt(f, bendAt + 4, 16, 14)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]]);
  const toe = waveX + (240 + 190 * smooth(progress)) * waveS;
  const tail = waveX + (-470 + 70) * waveS;
  return (
    <Paper>
      <Layer>
        <HalftoneDefs />
        <SkyDefs />
        <g transform={`translate(${shake[0]},${shake[1]})`}>
          <WinterSky horizon={HORIZON} />
          <g transform={`translate(${cam},0)`}>
            <FarSkyline y={HORIZON - 40} steepleX={980} />
            <Tenements x={-120} y={STREET} scale={1.2} variant={1} />
            <Tenements x={1180} y={STREET} scale={1.15} variant={2} />
            <Tenements x={1900} y={STREET} scale={1.2} variant={0} />
            {[-1, 0, 1, 2].map((k) => (
              <g key={k} transform={`translate(${k * 1080},0)`}>
                <Cobbles y={STREET} seed={51} />
              </g>
            ))}
            <FloodSheet x0={-260} x1={tail} y={GROUND} level={46} phase={f / 90} />
            <SpeedStreaks x0={toe - 40} x1={toe + 240} y0={GROUND - 380} y1={GROUND - 30} t={f} n={7} seed={7} opacity={0.8 * (1 - bend)} />
            <MolassesWave x={waveX} y={GROUND} scale={waveS} progress={progress} height={height} />
            {/* the building is drawn over the wave, so it is seen being shoved over and flattened */}
            <WoodenBuilding x={HOUSE_X} y={GROUND} scale={HOUSE_S} collapse={collapse} />
            {collapse > 0.6 && <FloodSheet x0={HOUSE_X - 330} x1={HOUSE_X + 330} y={GROUND + 6} level={22} phase={f / 80} />}
            <ElevatedRailway x={EL_X} y={GROUND + 6} scale={EL_S} span={EL_SPAN} bend={bend} train trainX={-120} />
            {toe > EL_X - EL_SPAN / 2 * EL_S && <FloodSheet x0={EL_X - (EL_SPAN / 2) * EL_S - 60} x1={Math.min(toe - 30, EL_X + (EL_SPAN / 2) * EL_S + 80)} y={GROUND + 10} level={26} phase={f / 70} />}
          </g>
        </g>
      </Layer>
    </Paper>
  );
};
