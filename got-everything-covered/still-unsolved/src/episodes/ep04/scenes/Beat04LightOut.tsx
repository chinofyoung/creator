import React from "react";
import { DeskStage, PHOTO, Print, progressAt, Sheet, slideIn, SteamerDarkLight, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";

const PR = { ...BIG_PRINT, rot: 1.2 };
const TAG = { x: 330, y: 1168, w: 600, h: 130, rot: 2.2 };

/**
 * Beat 4: the night print of a steamer passing the dark lighthouse slides in (paper cue). As
 * "December fifteenth" ends, a tag slip slides in and types "15 DEC 1900 · LIGHT NOT LIT"
 * (typewriter cue). Caption keyword LIGHT WAS OUT.
 */
export const Beat04LightOut: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(4, "paper"); // 0
  const tw = sfxLocal(4, "typewriter"); // 42
  const enter = progressAt(f, paper, 24);
  const tagIn = progressAt(f, tw - 12, 12);
  const tagType = progressAt(f, tw, 36);
  const t = slideIn(tagIn, "right");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={3.7}>
      <DeskBase />
      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT B · NIGHT, 15 DEC" scene={<SteamerDarkLight drift={f / d} />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed lines={["15 DEC 1900", "LIGHT NOT LIT"]} x={34} y={14} size={40} lh={1.25} progress={tagType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
