import React from "react";
import { DeskStage, easeInOutCubic, ElectraOverSea, Print, progressAt, WorldRouteMap } from "../../../kit";
import { beat, BeatProps, sfxLocal, voEndFrame } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { MAP_LABEL, MAP_PRINT } from "./parts/Prints";

// The hook's Electra print, resting in the folder from the cut so it never reads empty.
const REST = { x: 100, y: 470, w: 820, h: 580, rot: 2.2, border: 24 };

/**
 * Beat 2: the folder tab types "CASE NO. 1937-07 · EARHART" (typewriter cue) over the resting Electra
 * print. The world route map print slides in (paper cue) and the red dashed route draws east from
 * Oakland round the world to Lae (WorldRouteMap progress 0 -> 1) over the rest of the line, reaching
 * Lae as "around the world" ends. Built-in LAE / HOWLAND tags on (38 px at this 800-wide image area).
 */
export const Beat02Route: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(2, "typewriter"); // 3
  const paper = sfxLocal(2, "paper"); // 27
  const tab = progressAt(f, tw, 36);
  const enter = progressAt(f, paper - 3, 24);
  // the route starts drawing once the print has landed and reaches Lae as the VO ends (107)
  const voEnd = voEndFrame(beat(2)) - beat(2).startFrame;
  const route = easeInOutCubic(progressAt(f, paper + 16, voEnd - (paper + 16)));
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.6}>
      <DeskBase tab={tab} />
      {enter < 1 ? <Print {...REST} scene={<ElectraOverSea drift={0.5} />} /> : null}
      <Print {...MAP_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={MAP_LABEL} scene={<WorldRouteMap progress={route} drift={f / d} />} />
    </DeskStage>
  );
};
