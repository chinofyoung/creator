import React from "react";
import { BlankFigureTv, DeskStage, easeInOutCubic, PHOTO, Print, progressAt, Sheet, slideIn, SwitchRack, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { FIGURE_LABEL, FIGURE_PRINT, RACK_LABEL, RACK_PRINT } from "./parts/Prints";

// "SIGNAL CUT · UNDER 30 SEC" slip (25 chars ~ 616 px at 44 px). Right edge 890.
const TAG = { x: 190, y: 1168, w: 700, h: 100, rot: -1.4 };

/**
 * Beat 5: the control-room rack print (monitor full of snow, meters, the big frequency switch) slides
 * in over the resting blank-figure print (paper cue). On "only a buzz" (buzz cue, 46) the monitor's
 * static chatters (re-rolled every frame for the 2 s buzz) and the meters jump. On "cut it off" the
 * big switch flips over (frames 100-114) and the monitor's snow clears. The tag slip types
 * "SIGNAL CUT · UNDER 30 SEC" (typewriter cue, 96). Caption keyword BUZZ.
 */
export const Beat05SignalCut: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(5, "paper"); // 0
  const buzz = sfxLocal(5, "buzz", 0, 46); // 46, on "only a buzz"
  const tw = sfxLocal(5, "typewriter"); // 96
  const enter = progressAt(f, paper, 22);
  // drift drives the rack's static seed (floor(drift*24)) and meters: race it while the buzz plays
  const chatter = f >= buzz && f < buzz + 60 ? (f - buzz) / 24 : f >= buzz + 60 ? 60 / 24 : 0;
  const flip = easeInOutCubic(progressAt(f, 100, 14));
  const tagIn = progressAt(f, tw - 8, 10);
  const tagType = progressAt(f, tw, 40);
  const t = slideIn(tagIn, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={4.6}>
      <DeskBase />
      {enter < 1 ? <Print {...FIGURE_PRINT} label={FIGURE_LABEL} scene={<BlankFigureTv drift={1} />} /> : null}
      <Print {...RACK_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={RACK_LABEL} scene={<SwitchRack drift={f / d + chatter} flip={flip} />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="SIGNAL CUT · UNDER 30 SEC" x={36} y={24} size={44} progress={tagType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
