import React from "react";
import { DeskStage, IndexCard, Print, progressAt, SinkholeSection, Stamp } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
const CARD1: Box = { x: 74, y: 384, w: 842, h: 320, rot: -1.4 };
const CARD2: Box = { x: 84, y: 736, w: 832, h: 600, rot: 1.1 };
// Small sinkhole cross-section on theory 2 (card-local). Image area 364 x 282 (800:620), label-free.
const CAVITY = { x: 396, y: 196, w: 400, h: 318, rot: 2.5, border: 18 };

/**
 * Beat 9, the theories, presented as theories (as Ep07): neither is favoured, both get the same stamp.
 * THEORY 1 · SOMETHING BURIED slides in with the line (paper cue 0, typewriter 3) and is stamped
 * UNPROVEN just after "was buried below." (stamp cue 64). THEORY 2 · A NATURAL SINKHOLE slides in on
 * "Others suspect" (paper cue 78) with a small print of a tide-fed cavity in the bedrock; UNPROVEN lands
 * just after "fed by the tides." (stamp cue 176, ~12 f of dwell). Each stamp sits below its card's text.
 * Surf bed under this beat.
 */
export const Beat09Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const papers = sfxLocalAll(9, "paper"); // 0, 78
  const stamps = sfxLocalAll(9, "stamp"); // 64, 176
  const [a1, a2] = [papers[0] ?? 0, papers[1] ?? 78];
  const [s1, s2] = [stamps[0] ?? 64, stamps[1] ?? 176];
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={9.2}>
      <DeskBase />
      <IndexCard
        {...CARD1}
        title="THEORY 1 · SOMETHING BURIED"
        titleSize={40}
        lines={["DEEP BELOW THE PIT?"]}
        size={38}
        enter={progressAt(f, a1 - 2, 20)}
        typeProgress={progressAt(f, a1 + 4, 30)}
        from="right"
        pin={{ x: CARD1.w - 56, y: 24 }}
      >
        <Stamp x={560} y={234} text="UNPROVEN" size={60} rot={-8} dropScale={1.3} progress={progressAt(f, s1 - 7, 12)} />
      </IndexCard>
      <IndexCard
        {...CARD2}
        title="THEORY 2 · A NATURAL SINKHOLE"
        titleSize={38}
        lines={["FED BY THE TIDES?"]}
        size={38}
        enter={progressAt(f, a2 - 2, 20)}
        typeProgress={progressAt(f, a2 + 4, 30)}
        from="left"
        pin={{ x: CARD2.w - 38, y: 22 }}
      >
        <Print {...CAVITY} enter={progressAt(f, a2 + 10, 12)} from="right" pin={{ y: 14 }} scene={<SinkholeSection drift={f / d} />} />
        <Stamp x={206} y={440} text="UNPROVEN" size={60} rot={-8} dropScale={1.3} progress={progressAt(f, s2 - 7, 12)} />
      </IndexCard>
    </DeskStage>
  );
};
