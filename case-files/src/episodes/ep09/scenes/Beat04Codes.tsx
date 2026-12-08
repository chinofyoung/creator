import React from "react";
import { CipherDesk, DeskStage, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { LetterBands } from "./parts/LetterBands";
import { DESK_LABEL, DESK_PRINT, LETTERS_LABEL, LETTERS_PRINT } from "./parts/Prints";

const TAG = { x: 112, y: 1150, w: 780, h: 100, rot: -1.4 };
const ALL = [1, 1, 1, 1];

/**
 * Beat 4: the cipher desk print (two cipher wheels, pencils and graph paper under a lamp; no people)
 * slides in over the resting, fully bracketed letter print (paper cue 0). A tag slip slides in and
 * types "CODES DESIGNED WITH CIA HELP" (typewriter cue 60) under "a veteran CIA code expert". The
 * expert is never named. Caption keyword CIA. No bed.
 */
export const Beat04Codes: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(4, "paper"); // 0
  const tw = sfxLocal(4, "typewriter", 0, 60); // 60
  const enter = progressAt(f, paper, 24);
  const tagIn = progressAt(f, tw - 8, 10);
  const tagType = progressAt(f, tw + 2, 38);
  const t = slideIn(tagIn, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 560, cy: 860 }} seed={3.7}>
      <DeskBase />
      {enter < 1 ? <Print {...LETTERS_PRINT} label={LETTERS_LABEL} scene={<LetterBands brackets={ALL} drift={1} />} /> : null}
      <Print {...DESK_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={DESK_LABEL} scene={<CipherDesk drift={(0.6 * f) / d} />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="CODES DESIGNED WITH CIA HELP" x={34} y={24} size={42} progress={tagType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
