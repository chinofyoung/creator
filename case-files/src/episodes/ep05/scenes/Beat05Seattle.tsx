import React from "react";
import { DeskStage, PHOTO, Print, progressAt, Sheet, slideIn, TarmacFuelTruck, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";

const PR = { ...BIG_PRINT, rot: 1.4 };
const TAG = { x: 300, y: 1165, w: 610, h: 132, rot: -1.6 };

/**
 * Beat 5: the print of the 727 on a night tarmac with a fuel truck slides in (paper cue). On
 * "took the money" a tag slip types "SEATTLE / 36 PASSENGERS RELEASED" (typewriter cue). The busiest
 * print, so a gentler camera push. Caption keyword PASSENGERS.
 */
export const Beat05Seattle: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(5, "paper"); // 0
  const tw = sfxLocal(5, "typewriter"); // 60
  const enter = progressAt(f, paper, 24);
  const tagIn = progressAt(f, tw - 12, 12);
  const tagType = progressAt(f, tw, 40);
  const t = slideIn(tagIn, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={4.4} push={0.025}>
      <DeskBase />
      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT D · SEATTLE, NIGHT" scene={<TarmacFuelTruck drift={f / d} />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed lines={["SEATTLE", "36 PASSENGERS RELEASED"]} x={30} y={14} size={40} lh={1.3} progress={tagType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
