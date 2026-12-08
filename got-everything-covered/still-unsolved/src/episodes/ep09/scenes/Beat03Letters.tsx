import React from "react";
import { CourtyardScreen, DeskStage, easeInOutCubic, Print, progressAt } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { LetterBands } from "./parts/LetterBands";
import { COURTYARD_LABEL, COURTYARD_PRINT, LETTERS_LABEL, LETTERS_PRINT } from "./parts/Prints";

/** Beat-local start of each red bracket, from the two pen-tap cues (91, 118): pairs 13 frames apart. */
const bracketStarts = (pins: number[]) => {
  const a = pins[0] ?? 91;
  const b = pins[1] ?? 118;
  return [a - 3, a + 10, b - 3, b + 10]; // 88, 101, 115, 128
};
const BRACKET_DRAW = 11;

/**
 * Beat 3: the close-up letter print (abstract seeded letter texture, never the real ciphertext) slides
 * in over the courtyard print (paper cue 0) and is fully visible by ~24, under "Its copper screen is cut
 * with hundreds of letters". Then, on "hiding four secret messages" (voiced from 91), four red marker
 * brackets draw down the left edge one by one (88/101/115/128, 11 f each, on the pen taps 91 and 118);
 * each band's red "K1".."K4" tag pops in only once its bracket is complete. Last tag is up by 144,
 * before the beat ends (156). Caption keyword FOUR. Courtyard bed continues (one bed, beats 1-3).
 */
export const Beat03Letters: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const pins = sfxLocalAll(3, "pin");
  const enter = progressAt(f, 0, 24);
  const starts = bracketStarts(pins);
  const brackets = starts.map((s) => easeInOutCubic(progressAt(f, s, BRACKET_DRAW)));
  const tags = starts.map((s) => progressAt(f, s + BRACKET_DRAW, 5));
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={2.3}>
      <DeskBase />
      {enter < 1 ? <Print {...COURTYARD_PRINT} label={COURTYARD_LABEL} scene={<CourtyardScreen drift={1} />} /> : null}
      <Print
        {...LETTERS_PRINT}
        enter={enter}
        from="right"
        pin={{ x: 426, y: 18 }}
        label={LETTERS_LABEL}
        scene={<LetterBands brackets={brackets} tags={tags} drift={f / d} />}
      />
    </DeskStage>
  );
};
