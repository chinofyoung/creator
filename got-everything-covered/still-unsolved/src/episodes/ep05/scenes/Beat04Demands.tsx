import React from "react";
import { DeskStage, MoneyParachutes, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";

const PR = { ...BIG_PRINT, rot: -1.2 };
const TAG = { x: 330, y: 1160, w: 580, h: 140, rot: 2 };

/**
 * Beat 4: the print of a money sack and four parachute packs slides in (paper cue). After
 * "two hundred thousand dollars" a tag slip slides in and types "$200,000 / 4 PARACHUTES"
 * (typewriter cue). Caption keyword $200,000.
 */
export const Beat04Demands: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(4, "paper"); // 0
  const tw = sfxLocal(4, "typewriter"); // 45
  const enter = progressAt(f, paper, 24);
  const tagIn = progressAt(f, tw - 12, 12);
  const tagType = progressAt(f, tw, 36);
  const t = slideIn(tagIn, "right");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={3.7}>
      <DeskBase />
      <Print {...PR} enter={enter} from="right" pin={{ x: 466, y: 18 }} label="EXHIBIT C · DEMANDS" scene={<MoneyParachutes />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed lines={["$200,000", "4 PARACHUTES"]} x={34} y={14} size={44} lh={1.25} progress={tagType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
