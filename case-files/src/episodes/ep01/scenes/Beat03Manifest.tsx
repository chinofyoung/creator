import React from "react";
import { DeskStage, IndexCard, lerp, MarkerCircle, MarkerNote, progressAt } from "../../../kit";
import { BeatProps, chunkLocal, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

const TITLE = "CREW MANIFEST · MARY CELESTE";
const LINES = ["CAPT. B. BRIGGS", "MRS. S. BRIGGS", "SOPHIA, AGE 2", "+ 7 CREW", "", "TOTAL ABOARD:"];
// characters typed in the first burst (title + first two lines), as a share of the whole card
const ALL = TITLE.length + LINES.reduce((n, l) => n + l.length, 0);
const FIRST = (TITLE.length + LINES[0].length + LINES[1].length) / ALL;

/**
 * Beat 3: the crew manifest card slides in (paper cue). The first typewriter burst types the title,
 * the captain and his wife; the second types Sophia, "+ 7 CREW" and "TOTAL ABOARD:". On "seven crew"
 * a red marker "10" is written and circled. No portraits.
 */
export const Beat03Manifest: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(3, "paper"); // 3
  const tw1 = sfxLocal(3, "typewriter", 0); // 34
  const tw2 = sfxLocal(3, "typewriter", 1); // 116
  const seven = chunkLocal(3, 4); // "and seven crew."
  const enter = progressAt(f, paper - 3, 26);
  const type = f < tw2 ? lerp(0, FIRST, progressAt(f, tw1, 42)) : lerp(FIRST, 1, progressAt(f, tw2, 42));
  const ten = Math.max(seven + 4, tw2 + 44);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={2.1}>
      <DeskBase />
      <IndexCard
        x={90}
        y={500}
        w={820}
        h={640}
        rot={-2}
        title={TITLE}
        lines={LINES}
        size={54}
        titleSize={38}
        typeProgress={type}
        enter={enter}
        from="left"
        pin={{ x: 770, y: 24 }}
      >
        <MarkerNote text="10" x={505} y={392} size={150} rot={-8} progress={progressAt(f, ten, 10)} />
        <MarkerCircle x={590} y={478} rx={122} ry={96} rot={-8} progress={progressAt(f, ten + 8, 16)} />
      </IndexCard>
    </DeskStage>
  );
};
