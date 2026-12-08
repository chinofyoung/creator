import React from "react";
import { DeskStage, easeInOutCubic, Print, progressAt, WowPrintout } from "../../../kit";
import { BeatProps, chunkLocal, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

/**
 * Close-up printout slot, bigger than BIG_PRINT so the signature visual fills the folder. Image area
 * 948 x 742 (1.278, vs the scene's 1.290: `slice` crops ~5 px a side). Rightmost printout character
 * (col 11, 40 px in the viewBox) ends near x 902 at rest, inside the x 950 safe line.
 */
const PR = { x: 40, y: 410, w: 1000, h: 840, rot: -0.8, border: 26, bottom: 72 };

/**
 * Beat 4, the signature visual: the close-up printout card slides in (paper cue) with "6EQUJ5" running
 * down one column, readable from the start. On "he circled it" the red loop draws round the column over
 * the radio tone; on the spoken "Wow!" the red "Wow!" is written beside it (pin cue = pen tap).
 * Both marks are WowPrintout's own built-in red pen (no kit MarkerCircle stacked on it). Caption keyword WOW!.
 */
export const Beat04Wow: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(4, "paper"); // 0
  const tone = sfxLocal(4, "tone"); // 66
  const pen = sfxLocal(4, "pin"); // 142, on "Wow!"
  const circledAt = chunkLocal(4, 1); // "he circled it" pill, 69
  const enter = progressAt(f, paper, 24);
  // the loop starts with the "he circled it" pill (just after the tone swells) and closes in ~1.2 s
  const circle = easeInOutCubic(progressAt(f, Math.max(tone, circledAt) + 2, 36));
  // "Wow!" is written in the pause before the word and finishes on it (pen tap)
  const note = easeInOutCubic(progressAt(f, pen - 14, 16));
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 560, cy: 820 }} seed={3.7}>
      <DeskBase />
      <Print {...PR} enter={enter} from="right" pin={{ x: 500, y: 18 }} label="EXHIBIT C · PRINTOUT, 15 AUG 1977" scene={<WowPrintout circle={circle} note={note} />} />
    </DeskStage>
  );
};
