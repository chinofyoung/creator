import React from "react";
import { DeskStage, easeOutCubic, FLOODED_SHAFT, FloodedShaft, Headframe, lerp, MarkerNote, Pin, Print, printPoint, progressAt } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { FLOOD_LABEL, FLOOD_PRINT, HEADFRAME_LABEL, HEADFRAME_PRINT } from "./parts/Prints";

// Clip 07 segments: "And again and again," 0-51, "seawater flooded in." 60-107 (beat-local frames).
// The water sits low at first, then rushes up to the sea line on the flood one-shot.
const LOW = 0.1;
const RISE = 30;
// Pin where the dashed sea line meets the shaft's sea-side wall: the water stops exactly at sea level.
const SEA_PIN = printPoint(FLOOD_PRINT, FLOODED_SHAFT.x + 0.12, FLOODED_SHAFT.seaLevel);

/**
 * Beat 7, the clue that doesn't add up. The flooded-shaft cross-section print slides in over the
 * resting headframe print (paper cue) under "And again and again,"; the shaft holds a little water.
 * On "seawater flooded in" (flood one-shot, local 60) the water rushes up the shaft to the sea line.
 * A pin goes in at the sea line (pin cue, 90) and the red marker writes "WHY?" on the folder below
 * the print (one red mark off the print, the pin on it). Caption keyword FLOODED. No bed.
 */
export const Beat07Flooded: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(7, "paper"); // 0
  const flood = sfxLocal(7, "flood", 0, 60); // 60
  const pin = sfxLocal(7, "pin", 0, 90); // 90
  const enter = progressAt(f, paper, 24);
  const water = lerp(LOW, 1, easeOutCubic(progressAt(f, flood + 1, RISE)));
  const note = progressAt(f, pin - 2, 14);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={6.4}>
      <DeskBase />
      {enter < 1 ? <Print {...HEADFRAME_PRINT} pin={{ x: 426, y: 18 }} label={HEADFRAME_LABEL} scene={<Headframe drift={1} />} /> : null}
      <Print {...FLOOD_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={FLOOD_LABEL} scene={<FloodedShaft water={water} drift={f / d} />} />
      <Pin x={SEA_PIN[0]} y={SEA_PIN[1]} size={28} progress={progressAt(f, pin - 3, 5)} />
      <MarkerNote text="WHY?" x={600} y={1118} size={100} rot={-6} progress={note} />
    </DeskStage>
  );
};
