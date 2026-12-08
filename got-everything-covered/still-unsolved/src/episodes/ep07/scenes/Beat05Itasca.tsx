import React from "react";
import { DeskStage, HowlandSpeck, ItascaCutter, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { HOWLAND_LABEL, HOWLAND_PRINT, ITASCA_LABEL, ITASCA_PRINT } from "./parts/Prints";

const TAG = { x: 330, y: 1172, w: 520, h: 100, rot: 1.8 };

/**
 * Beat 5: the cutter Itasca print (offshore at dawn, radio masts and aerials) slides in over the
 * resting Howland print (paper cue). A tag slip types "USCGC ITASCA" (typewriter cue) under
 * "A Coast Guard ship waited there". Caption keyword COAST GUARD. Ocean bed under this beat.
 */
export const Beat05Itasca: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(5, "paper"); // 0
  const tw = sfxLocal(5, "typewriter"); // 4
  const enter = progressAt(f, paper, 22);
  const tagIn = progressAt(f, tw - 4, 12);
  const tagType = progressAt(f, tw + 4, 26);
  const t = slideIn(tagIn, "right");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={4.4}>
      <DeskBase />
      {enter < 1 ? <Print {...HOWLAND_PRINT} label={HOWLAND_LABEL} scene={<HowlandSpeck drift={1} />} /> : null}
      <Print {...ITASCA_PRINT} enter={enter} from="left" pin={{ x: 426, y: 18 }} label={ITASCA_LABEL} scene={<ItascaCutter drift={f / d} />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="USCGC ITASCA" x={40} y={22} size={46} progress={tagType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
