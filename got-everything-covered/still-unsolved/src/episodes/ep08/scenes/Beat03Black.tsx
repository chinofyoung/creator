import React from "react";
import { ChicagoTowers, DeskStage, NewsDeskTv, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { NEWS_LABEL, NEWS_PRINT, SKYLINE_LABEL, SKYLINE_PRINT } from "./parts/Prints";

// "9:14 PM · SPORTS" slip under the news print (16 chars ~ 412 px at 46 px).
const TAG = { x: 120, y: 1170, w: 500, h: 100, rot: -1.6 };

/**
 * Beat 3: the news-desk TV print (an empty studio desk on the tube) slides in over the resting skyline
 * print (paper cue). The tag slip types "9:14 PM · SPORTS" (typewriter cue) under "At nine fourteen
 * p.m., during the sports report". On "went black" (crtoff cue, 116) the picture cuts to black in
 * ~4 frames (a faint dying line on the way) and the room glow dies with it; it stays black to the cut.
 * Caption keyword BLACK. TV static bed under this beat.
 */
export const Beat03Black: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(3, "paper"); // 0
  const tw = sfxLocal(3, "typewriter"); // 12
  const crt = sfxLocal(3, "crtoff", 0, 116); // 116, on "went black"
  const enter = progressAt(f, paper, 24);
  const tagIn = progressAt(f, tw - 6, 12);
  const tagType = progressAt(f, tw, 34);
  const black = progressAt(f, crt - 1, 4);
  const t = slideIn(tagIn, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 560, cy: 860 }} seed={2.9}>
      <DeskBase />
      {enter < 1 ? <Print {...SKYLINE_PRINT} label={SKYLINE_LABEL} scene={<ChicagoTowers drift={1} />} /> : null}
      <Print {...NEWS_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={NEWS_LABEL} scene={<NewsDeskTv drift={f / d} black={black} />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="9:14 PM · SPORTS" x={40} y={22} size={46} progress={tagType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
