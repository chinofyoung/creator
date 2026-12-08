import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Onoda } from "../../../kit/figures/Onoda";
import { Suzuki } from "../../../kit/figures/Suzuki";
import { BeatProps, ramp, segLocal, smooth } from "../timeline";
import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Canopy, Fronds, JungleBackdrop } from "./parts/Jungle";
import { Tag } from "./parts/Props";
import { Calm } from "./parts/Calm";

const GROUND = 1300;
const S = 1.85;
const SUZUKI_END = 300;
const ONODA_END = 760;

/**
 * Beat 8: "In 1974, a young Japanese traveller went looking for him. And found him." Norio Suzuki (sunhat,
 * backpack) pushes through the fronds from the left and stops in the clearing, looking about. On "And found
 * him." the older Onoda (age 1: faded, patched, grey) steps out of the jungle on the right, rifle
 * upright at his side, stern. The two stand facing each other.
 */
export const Beat08Found: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const found = segLocal(8, 2); // "And found him."
  const walkEnd = 118;
  const walking = f < walkEnd;
  const sx = interpolate(smooth(ramp(f, 4, walkEnd)), [0, 1], [-170, SUZUKI_END]);
  // Onoda walks out of the jungle on the right (off-frame until then): an unhurried 45-frame entrance that starts
  // just before "And found him." and eases to a stop, with two small, soft steps (no walk pose in the kit)
  const ENTER = 45;
  const t = ramp(f, found - 30, found - 30 + ENTER);
  const ox = interpolate(1 - Math.pow(1 - smooth(t), 1.6), [0, 1], [1230, ONODA_END]);
  const bob = t > 0 && t < 1 ? -Math.abs(Math.sin(t * Math.PI * 2)) * 6 : 0;
  const tagPop = enter(f, 6, 12, 180);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[530, 1150]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <JungleBackdrop f={f} ground={GROUND} />
          <Calm mode="wary">
            <Onoda x={ox} y={GROUND + bob} scale={S} facing="left" age={1} pose="shake" phase={0} />
          </Calm>
          <Suzuki x={sx} y={GROUND} scale={S} facing="right" pose={walking ? "walk" : "stand"} phase={(f / 30) % 1} />
          <Fronds f={f} />
          <Canopy f={f} />
        </Layer>
      </PushIn>
      <Layer>
        <Tag x={475} y={250} text="1974" color={ink.navy} pop={tagPop} size={50} />
      </Layer>
    </Paper>
  );
};
