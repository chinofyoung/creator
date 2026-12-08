import React from "react";
import { AirstairForest, DeskStage, jetStairFoot, MarkerArrow, Print, printPoint, progressAt } from "../../../kit";
import { BeatProps, sfxLocal, voLocal } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
import { Bright } from "./parts/Bright";

const PR = { ...BIG_PRINT, rot: -1 };

/** Foot of the fully lowered airstair as a fraction of the 800 x 620 scene (AirstairForest: translate 780,170 scale 2.4). */
const FOOT = (() => {
  const [fx, fy] = jetStairFoot(1);
  return { x: (780 + 2.4 * fx) / 800, y: (170 + 2.4 * fy) / 620 };
})();

/**
 * Beat 6, the reveal: the print of the 727's tail above a dark, rain-soaked forest slides in with the
 * rear airstair shut (paper cue). On "lowered the rear stairs" the stair swings down and its opening
 * lights (windrush cue). On "jumped" (soft paper swish) a bold dotted red marker arrow drops from the stair foot into the dark
 * forest. No figure: the hijacker is never shown here. A slightly firmer push toward the stair.
 * Cabin and rain beds under this beat. Caption keyword JUMPED.
 */
export const Beat06Jump: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(6, "paper"); // 0
  const wind = sfxLocal(6, "windrush"); // 93
  const enter = progressAt(f, paper, 24);
  const stairs = progressAt(f, wind - 6, 22);
  // "jumped" is the last word, ending at the end of the voice clip (~4.9 s = beat-local 148). The arrow
  // starts 2 frames before the soft paper swish on "jumped" (second paper cue, local 132 = abs 949).
  const jumped = sfxLocal(6, "paper", 1, voLocal(6) + 132) - 2;
  const arrow = progressAt(f, jumped, 16);
  const from = printPoint(PR, FOOT.x + 0.03, FOOT.y + 0.05);
  const to = printPoint(PR, FOOT.x + 0.27, 0.93);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.2} push={0.045} origin={[300, 760]}>
      <DeskBase />
      <Print
        {...PR}
        enter={enter}
        from="right"
        pin={{ x: 466, y: 18 }}
        label="EXHIBIT E · REAR AIRSTAIR"
        scene={<AirstairForest drift={f / d} stairs={stairs} figure={false} />}
      />
      {/* isolated: plain RED (normal blend) so the arrow reads on the dark forest at Short size */}
      <Bright>
        <MarkerArrow from={from} to={to} bend={-0.12} dashed strokeWidth={18} progress={arrow} />
      </Bright>
    </DeskStage>
  );
};
