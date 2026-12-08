import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { TitleCard } from "../../../kit/TitleCard";
import { ink } from "../../../kit/palette";
import { EmuSilhouette } from "./parts/EmuSilhouette";
import { BeatProps, sfxLocal } from "../timeline";
import { Dust, enter, Field, jolt, Layer, PushIn, raysDeg, Ridge, SkyBands, SkyDefs, Sun } from "./parts/Backdrop";

const HORIZON = 1190;
const SUN: [number, number, number] = [475, 1130, 300];

/**
 * Beat 1, the hook: "THE ARMY LOST A WAR... / TO BIRDS" slams in over a rotating
 * navy sunburst; one emu silhouette runs across the setting sun.
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const slam = sfxLocal(1, "slam", 2);
  // The giant word lands about 8 frames after the ribbon starts: jolt the camera then.
  const shake = jolt(f, slam + 9, 16, 12);
  const sunRise = enter(f, 0, 14, 90);
  const sunY = interpolate(sunRise, [0, 1], [SUN[1] + 160, SUN[1]]);
  // The emu enters from the left and crosses the sun around mid-beat.
  const emuX = interpolate(f, [14, durationInFrames], [-180, 1180]);
  const cycle = (f / 10) % 1;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={SUN[0]} cy={SUN[1]} rays={26} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f)} />
          <SkyBands y0={760} y1={HORIZON} opacity={0.9} />
          <Sun cx={SUN[0]} cy={sunY} r={SUN[2]} />
          <Ridge y={HORIZON} seed={5} amp={40} />
          <Field horizon={HORIZON + 14} stalks={260} />
          {/* the lone emu, inked solid against the sun */}
          <EmuSilhouette x={emuX} y={HORIZON + 4} scale={0.82} cycle={cycle} />
          {[0, 1, 2].map((i) => {
            const age = ((f + i * 7) % 21) / 21;
            return <Dust key={i} x={emuX - 70 - age * 120} y={HORIZON + 10 - age * 10} r={14 + age * 12} opacity={1 - age} />;
          })}
        </Layer>
      </PushIn>
      <TitleCard ribbon="THE ARMY LOST A WAR..." big="TO BIRDS" enterFrame={slam} y={390} />
    </Paper>
  );
};
