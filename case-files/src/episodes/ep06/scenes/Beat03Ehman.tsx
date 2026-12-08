import React from "react";
import { DeskStage, PHOTO, PrintoutStack, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";

const PR = { ...BIG_PRINT, rot: 1.2 };
const TAG = { x: 200, y: 1168, w: 700, h: 130, rot: 2 };

/**
 * Beat 3: the print of the fanfold printout stack under the desk lamp slides in (paper cue) with the
 * dot-matrix printer burst under it. As "volunteer astronomer Jerry Ehman" is spoken, a tag slip types
 * "J. EHMAN / VOLUNTEER ASTRONOMER" (typewriter cue). Name only: no portrait, no figure.
 */
export const Beat03Ehman: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(3, "paper"); // 0
  const tw = sfxLocal(3, "typewriter"); // 34
  const enter = progressAt(f, paper, 24);
  const tagIn = progressAt(f, tw - 12, 12);
  const tagType = progressAt(f, tw, 40);
  const t = slideIn(tagIn, "right");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={2.3}>
      <DeskBase />
      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT B · PRINTOUTS, AUG 1977" scene={<PrintoutStack drift={f / d} />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed lines={["J. EHMAN", "VOLUNTEER ASTRONOMER"]} x={34} y={14} size={40} lh={1.25} progress={tagType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
