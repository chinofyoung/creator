import React from "react";
import { ChicagoTowers, CrtStatic, DeskStage, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { SKYLINE_LABEL, SKYLINE_PRINT } from "./parts/Prints";

// The hook's CRT print, resting in the folder from the cut so it never reads empty.
const REST = { x: 100, y: 470, w: 820, h: 580, rot: 2.2, border: 24 };
// "WGN-TV · CHICAGO" slip under the skyline print (16 chars x ~0.56 em at 46 px ~ 412 px + margins).
const TAG = { x: 340, y: 1168, w: 500, h: 100, rot: 1.6 };

/**
 * Beat 2: the folder tab types "CASE NO. 1987-11 · CHICAGO" (typewriter cue) over the resting CRT
 * print. The Chicago skyline print (night, broadcast antennas on the two tallest towers, built-in
 * "TV ANTENNAS" tag at its designed 42 px) slides in (paper cue). On "W G N T V" the typed tag slip
 * "WGN-TV · CHICAGO" slides up and types (second typewriter cue). Haze drifts across the skyline.
 */
export const Beat02Chicago: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(2, "typewriter", 0); // 3
  const paper = sfxLocal(2, "paper"); // 27
  const tw2 = sfxLocal(2, "typewriter", 1, 114); // 114, on "W G N T V"
  const tab = progressAt(f, tw, 36);
  const enter = progressAt(f, paper - 3, 24);
  const tagIn = progressAt(f, tw2 - 8, 10);
  const tagType = progressAt(f, tw2, 30);
  const t = slideIn(tagIn, "bottom", 360);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.7}>
      <DeskBase tab={tab} />
      {enter < 1 ? <Print {...REST} scene={<CrtStatic drift={1 + f / d} />} /> : null}
      <Print {...SKYLINE_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={SKYLINE_LABEL} scene={<ChicagoTowers drift={f / d} />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="WGN-TV · CHICAGO" x={40} y={22} size={46} progress={tagType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
