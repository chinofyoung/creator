import React from "react";
import { CodebreakerDesk, DeskStage, IndexCard, Print, progressAt, Stamp } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

// Image area 868 x 542 (~1.6:1, a slice crop of the 800:620 desk); label margin 72, clear of the card.
const PR = { x: 60, y: 340, w: 920, h: 640, rot: -1.5, border: 26, bottom: 72 };
// Card sits under the print label; the FAILED stamp goes below the typed lines, above the caption pill.
const CARD = { x: 88, y: 1000, w: 830, h: 350, rot: 1.8 };
const TITLE = "W. FRIEDMAN · CODEBREAKER";
const LINES = ["LED THE TEAM THAT BROKE", "JAPAN'S PURPLE CIPHER"];

/**
 * Beat 7: a print of a 1940s codebreaker's desk slides in (paper cue): lamp, stacked papers, an empty
 * chair, no person. On "including those who cracked secret codes" the index card is typed
 * (typewriter cue): W. FRIEDMAN · CODEBREAKER, who led the team that broke PURPLE. On "failed"
 * FAILED thuds onto the card (stamp cue). The card has no red string: this beat is a dead end.
 */
export const Beat07Codebreakers: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(7, "paper"); // 0
  const tw = sfxLocal(7, "typewriter"); // 42
  const stamp = sfxLocal(7, "stamp"); // 183, on the stressed vowel of "failed"
  const enter = progressAt(f, paper, 24);
  const card = progressAt(f, tw - 18, 18);
  const type = progressAt(f, tw, 50);
  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 840 }} seed={7.3}>
      <DeskBase />
      <Print {...PR} enter={enter} from="right" pin={{ x: PR.w / 2, y: 18 }} label="EXHIBIT · CODEBREAKER'S DESK, 1940s" scene={<CodebreakerDesk />} />
      <IndexCard {...CARD} title={TITLE} lines={LINES} size={44} titleSize={42} typeProgress={type} enter={card} from="left" pin={{ x: CARD.w - 56, y: 24 }}>
        <Stamp x={600} y={282} text="FAILED" size={96} rot={-9} dropScale={1.3} progress={stampP} />
      </IndexCard>
    </DeskStage>
  );
};
