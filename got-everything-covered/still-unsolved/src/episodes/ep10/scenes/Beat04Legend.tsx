import React from "react";
import { DeskStage, OakHollow, Print, progressAt } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { ShaftPrint, StonePrint } from "./parts/LegendPile";
import { HOLLOW_LABEL, HOLLOW_PRINT } from "./parts/Prints";

// Clip 04 word timing (per-frame RMS): "every" ~49, "ten" ~63, "feet" ~72-90; "and a stone" from 108.
const EVERY = 49;
const FEET_END = 90;

/**
 * Beat 4, the legend. The cross-section print of the legendary shaft slides in over the resting hollow
 * print (paper cue) with no platforms showing. On "every ten feet" the log platforms build top-down,
 * 10 ft to 80 ft (layers 0 -> 8/9; the built-in 30 FT / 60 FT depth tags fade in with their layers).
 * On "and a stone carved with strange symbols" (second paper cue) the 90 ft slab lands and the carved
 * stone print (abstract, unreadable marks) slides in lower right. Both prints are labelled LEGEND.
 * Caption keyword LEGEND.
 */
export const Beat04Legend: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(4, "paper", 0); // 0
  const paper2 = sfxLocal(4, "paper", 1, 108); // 108, "and a stone"
  const enter = progressAt(f, paper, 24);
  const logs = (8 / 9) * progressAt(f, EVERY, FEET_END - EVERY);
  const slab = progressAt(f, paper2 + 2, 10) / 9;
  const stone = progressAt(f, paper2, 22);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={3.7}>
      <DeskBase />
      {enter < 1 ? <Print {...HOLLOW_PRINT} label={HOLLOW_LABEL} scene={<OakHollow drift={1} />} /> : null}
      <ShaftPrint layers={logs + slab} enter={enter} />
      <StonePrint enter={stone} />
    </DeskStage>
  );
};
