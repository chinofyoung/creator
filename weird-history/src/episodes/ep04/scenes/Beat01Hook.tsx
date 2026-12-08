import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { TitleCard } from "../../../kit/TitleCard";
import { ink } from "../../../kit/palette";
import { Tenements } from "../../../kit/figures/Boston1919";
import { MolassesWave } from "../../../kit/figures/MolassesWave";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { FloodSheet } from "./parts/Boston";

const STREET = 1300;
const SUN = [475, 1020] as const;

/**
 * Beat 1, the hook: "BOSTON, 1919: A WAVE OF... / MOLASSES" slams in over a brick sunburst.
 * Below, a row of brick tenements, and a glossy dark wave rolling in from the left and curling
 * over them in poster style. No people anywhere in the frame.
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const slam = sfxLocal(1, "slam", 2);
  const shake = jolt(f, slam + 9, 16, 12);
  const pRise = enter(f, 0, 14, 110);
  const riseY = interpolate(pRise, [0, 1], [300, 0]);
  const molasses = segLocal(1, 2); // "A wave of molasses."
  // The wave slides in from the left and keeps rolling; it rears up on "A wave of molasses."
  const travel = smooth(ramp(f, 4, durationInFrames));
  const waveX = interpolate(travel, [0, 1], [40, 360]);
  const rear = smooth(ramp(f, molasses - 10, molasses + 30));
  const waveS = 1.0 + 0.14 * travel;
  const progress = 0.35 + 0.65 * smooth(ramp(f, 0, durationInFrames - 20));
  const height = 0.8 + 0.14 * rear;
  const tail = waveX + (-470 + 60) * waveS;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={SUN[0]} cy={SUN[1]} rays={28} color={ink.brick} altColor={ink.paper} rotateDeg={raysDeg(f)} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-paper)" opacity={0.18} />
          <g transform={`translate(0,${riseY})`}>
            <Tenements x={520} y={STREET} scale={0.62} variant={0} />
            <Tenements x={930} y={STREET} scale={0.56} variant={2} />
            <Tenements x={120} y={STREET} scale={0.5} variant={1} />
            <Cobbles y={STREET} seed={11} />
            <FloodSheet x0={-20} x1={tail} y={STREET + 30} level={40} phase={f / 120} />
            <MolassesWave x={waveX} y={STREET + 30} scale={waveS} progress={progress} height={height} />
          </g>
        </Layer>
      </PushIn>
      <TitleCard ribbon="BOSTON, 1919: A WAVE OF..." big="MOLASSES" enterFrame={slam} y={300} />
    </Paper>
  );
};
