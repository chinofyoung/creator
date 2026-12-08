import React from "react";
import { CarvedPost, DeskStage, Print, progressAt } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { POST_LABEL, POST_PRINT } from "./parts/PostPrint";

/**
 * CarvedPost carves letter i over the first 40% of its 1/8 slot, so the last letter is whole at
 * reveal 0.925 (the last ~7.5% is idle). The first cut starts on the carve cue (88, as "Croatoan" is
 * spoken). A 34-frame span lands the final N at frame 120: inside the 42-frame scrape, and while
 * the CROATOAN caption is still up (it clears at 123). The whole word then holds to the cut (138).
 */
const REVEAL_SPAN = 34;

/**
 * Beat 6: a close-up print of the weathered palisade post slides in (paper cue) while "Carved into a
 * post was a single word" is spoken; the post is bare. On "Croatoan" (carve cue) the word is cut in
 * letter by letter, whole letters landing through the knife scrape. The lamp leans in slightly as the
 * word completes. Wind bed under this beat; slightly stronger push to close in on the word.
 */
export const Beat06Croatoan: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(6, "paper"); // 0
  const carve = sfxLocal(6, "carve"); // 88
  const enter = progressAt(f, paper, 24);
  const reveal = progressAt(f, carve, REVEAL_SPAN);
  const lean = progressAt(f, carve + 28, 16);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 - 60 * lean }} seed={5.0} push={0.045}>
      <DeskBase />
      <Print {...POST_PRINT} enter={enter} from="right" pin={{ x: 480, y: 18 }} label={POST_LABEL} scene={<CarvedPost reveal={reveal} />} />
    </DeskStage>
  );
};
