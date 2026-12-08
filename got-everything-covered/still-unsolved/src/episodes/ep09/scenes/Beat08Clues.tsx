import React from "react";
import { DeskStage, Print, progressAt } from "../../../kit";
import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { ClueBoard } from "./parts/ClueBoard";
import { K4Band } from "./parts/K4Band";
import { K4_LABEL, K4_PRINT } from "./parts/Prints";

const DONE = { focus: 1, tag: 1, ring: 1, num: 1 };

/** Beat 7's finished K4 print, at rest (beats 8-9 lay the clue board over it). */
export const K4Rest: React.FC = () => <Print {...K4_PRINT} pin={{ x: 426, y: 18 }} label={K4_LABEL} scene={<K4Band {...DONE} drift={1} />} />;

/**
 * Beat 8, the "doesn't add up" beat: the Berlin world-clock print slides in over the resting K4 print
 * (paper cue 0) on "Over the years, Sanborn released clues". Then the four clue slips are pinned one by
 * one as each word is said: BERLIN, CLOCK, NORTHEAST, EAST (pin cues 94/128/157/195; each slip is in
 * place one frame before its pin). As each new slip is pinned, red string runs to it from the last
 * one. After "East." the red marker note "WHAT DO THEY MEAN?" is written under them. Keyword CLUES.
 */
export const Beat08Clues: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(8, "paper"); // 0
  const cues = sfxLocalAll(8, "pin");
  const pins = [0, 1, 2, 3].map((i) => cues[i] ?? [94, 128, 157, 195][i]);
  const segs = [1, 2, 3].map((i) => progressAt(f, pins[i], 8)); // string to slip i as it is pinned
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.2}>
      <DeskBase />
      <K4Rest />
      <ClueBoard
        clock={progressAt(f, paper, 24)}
        slips={pins.map((p) => progressAt(f, p - 9, 8))}
        pins={pins.map((p) => progressAt(f, p - 3, 4))}
        string={(segs[0] + segs[1] + segs[2]) / 3}
        note={progressAt(f, pins[3] + 4, 14)}
        drift={f / d}
      />
    </DeskStage>
  );
};
