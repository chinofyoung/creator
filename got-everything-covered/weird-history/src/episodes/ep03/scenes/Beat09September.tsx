import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Dancer } from "../../../kit/figures/Dancer";
import { BeatProps, segLocal, sfxLocal } from "../timeline";
import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles, DaySky, SilDefs, Skyline } from "./parts/Town";
import { Calendar, Puff } from "./parts/Props";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const STREET = 1120;
const DANCER = { x: 420, y: 1330, scale: 1.4 };

/**
 * Beat 9: "By September, the dancing finally stopped." A wall calendar flips JULY → AUGUST →
 * SEPTEMBER, landing on the bell. In the emptied street the last dancer winds down, stands a
 * moment, then sits on a doorstep and lets out a long breath. The street is quiet.
 */
export const Beat09September: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const sepAt = sfxLocal(9, "bell", 8) + 4; // SEPTEMBER lands just after the toll begins
  const flips = [sepAt - 9, sepAt - 4];
  const stopAt = segLocal(9, 1) + 18; // "the dancing finally..."
  const sitAt = stopAt + 12;
  // the loop slows from 22 to 44 frames a step; the phase stays continuous
  const period = (k: number) => interpolate(k, [0, stopAt], [22, 44], clamp);
  let phase = 0;
  for (let k = 0; k < Math.min(f, stopAt); k++) phase += 1 / period(k);
  const pose = f < stopAt ? "dance" : f < sitAt ? "stand" : "sit";
  const settle = f >= sitAt ? 1 - Math.sin(Math.min(1, (f - sitAt) / 8) * Math.PI) * 0.06 : 1; // a little drop onto the step
  const shake = jolt(f, sepAt, 8, 8);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <SilDefs />
          <DaySky horizon={STREET} />
          <Skyline
            y={STREET}
            cathedral={{ x: 820, scale: 0.46 }}
            houses={[
              { x: 60, scale: 0.46, variant: 1 },
              { x: 300, scale: 0.4, variant: 2, flip: true },
              { x: 560, scale: 0.42, variant: 0 },
              { x: 1060, scale: 0.44, variant: 1, flip: true },
            ]}
          />
          <Cobbles y={STREET} seed={9} />
          <g transform={`translate(${DANCER.x},${DANCER.y}) scale(1,${settle}) translate(${-DANCER.x},${-DANCER.y})`}>
            <Dancer
              x={DANCER.x}
              y={DANCER.y}
              scale={DANCER.scale}
              variant="woman"
              tint="brick"
              facing="right"
              pose={pose}
              phase={phase % 1}
              expression={pose === "sit" ? "relieved" : "weary"}
            />
          </g>
          <Puff x={DANCER.x + 22 * DANCER.scale} y={DANCER.y - 200 * DANCER.scale} f={f - sitAt - 6} />
          <Calendar x={475} y={240} f={f} pages={["JULY", "AUGUST", "SEPTEMBER"]} flips={flips} />
        </Layer>
      </PushIn>
    </Paper>
  );
};
