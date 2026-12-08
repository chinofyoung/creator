import React from "react";
import { DeskStage, EmptySeaCliffs, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";

const PR = { ...BIG_PRINT, rot: -1 };
const SLIP = { x: 110, y: 1160, w: 700, h: 120, rot: -1.5 };

/**
 * Beat 9: a print of empty sea between the cliffs slides in (paper cue); a slip types
 * "BODIES: NEVER FOUND" (typewriter cue). Nothing in the water. Storm bed continues from beat 8.
 */
export const Beat09NoBodies: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(9, "paper"); // 0
  const tw = sfxLocal(9, "typewriter", 0, 6); // 6
  const enter = progressAt(f, paper, 20);
  const slipIn = progressAt(f, tw - 4, 8);
  const s = slideIn(slipIn, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={9.3}>
      <DeskBase />
      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT G · BELOW THE CLIFFS" scene={<EmptySeaCliffs drift={f / d} />} />
      {slipIn > 0 ? (
        <Sheet {...SLIP} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
          <Typed text="BODIES: NEVER FOUND" x={36} y={26} size={52} progress={progressAt(f, tw, 28)} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
