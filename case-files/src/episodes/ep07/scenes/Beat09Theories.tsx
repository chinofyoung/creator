import React from "react";
import { DeskStage, IndexCard, NikumaroroAtoll, Print, progressAt, Stamp } from "../../../kit";
import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
const CARD1: Box = { x: 74, y: 384, w: 842, h: 320, rot: -1.4 };
const CARD2: Box = { x: 84, y: 736, w: 832, h: 600, rot: 1.1 };
// Small Nikumaroro print on theory 2 (card-local). Image area 364 x 282 (800:620), label-free.
const ATOLL = { x: 396, y: 196, w: 400, h: 318, rot: 2.5, border: 18 };

/**
 * Beat 9, the theories, presented as theories (as Ep06): no card is favoured, both get the same stamp.
 * THEORY 1 · OUT OF FUEL, SANK slides in with the line (paper cue 0) and is stamped UNPROVEN just after
 * "ran out of fuel and sank." (stamp cue 85). THEORY 2 · CASTAWAYS ON NIKUMARORO slides in on "Others
 * think" (paper cue 102); a small print of the atoll is pinned to it (pin cue 126). UNPROVEN lands just
 * after "a remote island." (stamp cue 193, ~17 f of dwell). No bed.
 */
export const Beat09Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const papers = sfxLocalAll(9, "paper"); // 0, 102
  const stamps = sfxLocalAll(9, "stamp"); // 85, 193
  const pin = sfxLocal(9, "pin", 0, 126); // 126
  const [a1, a2] = [papers[0] ?? 0, papers[1] ?? 102];
  const [s1, s2] = [stamps[0] ?? 85, stamps[1] ?? 193];
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={9.4}>
      <DeskBase />
      <IndexCard
        {...CARD1}
        title="THEORY 1 · OUT OF FUEL, SANK"
        titleSize={40}
        lines={["NEAR HOWLAND ISLAND?"]}
        size={38}
        enter={progressAt(f, a1 - 2, 20)}
        typeProgress={progressAt(f, a1 + 4, 26)}
        from="right"
        pin={{ x: CARD1.w - 56, y: 24 }}
      >
        <Stamp x={590} y={232} text="UNPROVEN" size={58} rot={-8} dropScale={1.3} progress={progressAt(f, s1 - 7, 12)} />
      </IndexCard>
      <IndexCard
        {...CARD2}
        title="THEORY 2 · CASTAWAYS ON NIKUMARORO"
        titleSize={38}
        lines={["GARDNER ISLAND?"]}
        size={38}
        enter={progressAt(f, a2 - 2, 20)}
        typeProgress={progressAt(f, a2 + 4, 28)}
        from="left"
        pin={{ x: CARD2.w - 38, y: 22 }}
      >
        <Print {...ATOLL} enter={progressAt(f, pin - 9, 10)} from="right" pin={{ y: 14 }} scene={<NikumaroroAtoll drift={f / d} />} />
        <Stamp x={214} y={440} text="UNPROVEN" size={58} rot={-8} dropScale={1.3} progress={progressAt(f, s2 - 7, 12)} />
      </IndexCard>
    </DeskStage>
  );
};
