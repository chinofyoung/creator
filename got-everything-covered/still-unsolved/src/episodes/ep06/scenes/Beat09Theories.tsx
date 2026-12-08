import React from "react";
import { DeskStage, IndexCard, progressAt, Stamp } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
const CARDS: { box: Box; title: string; line: string; from: "left" | "right" }[] = [
  { box: { x: 74, y: 392, w: 842, h: 286, rot: -1.4 }, title: "THEORY 1 · EARTH INTERFERENCE", line: "A SIGNAL FROM THE GROUND?", from: "right" },
  { box: { x: 84, y: 704, w: 832, h: 286, rot: 1.1 }, title: "THEORY 2 · NATURAL SOURCE", line: "SOMETHING IN SPACE?", from: "left" },
  { box: { x: 70, y: 1016, w: 846, h: 286, rot: -0.9 }, title: "THEORY 3 · A MESSAGE", line: "FROM SOMEONE OUT THERE?", from: "right" },
];

/**
 * Beat 9, the theories, presented as theories. Each card slides in as its question starts (paper cues
 * 0/63/122) and is stamped UNPROVEN just after that question ends (stamp cues 50/110/184). The same
 * stamp on all three: none is favoured, and the third claims nothing. No bed (by design).
 */
export const Beat09Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const papers = sfxLocalAll(9, "paper"); // 0, 63, 122
  const stamps = sfxLocalAll(9, "stamp"); // 50, 110, 184
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={9.2}>
      <DeskBase />
      {CARDS.map((c, i) => {
        const a = papers[i] ?? i * 61;
        const s = stamps[i] ?? a + 50;
        return (
          <IndexCard
            key={c.title}
            {...c.box}
            title={c.title}
            titleSize={40}
            lines={[c.line]}
            size={38}
            enter={progressAt(f, a - 2, 20)}
            typeProgress={progressAt(f, a + 4, 24)}
            from={c.from}
            pin={{ x: c.box.w - 56, y: 24 }}
          >
            <Stamp x={560} y={196} text="UNPROVEN" size={58} rot={-8} dropScale={1.3} progress={progressAt(f, s - 7, 12)} />
          </IndexCard>
        );
      })}
    </DeskStage>
  );
};
