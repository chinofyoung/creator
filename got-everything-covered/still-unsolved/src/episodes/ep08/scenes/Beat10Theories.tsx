import React from "react";
import { DeskStage, IndexCard, progressAt, SLOW_CAMERA, Stamp } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
const CARDS: { box: Box; title: string; line: string; from: "left" | "right" }[] = [
  { box: { x: 74, y: 430, w: 842, h: 330, rot: -1.3 }, title: "THEORY 1 · A STATION INSIDER", line: "SOMEONE WHO KNEW THE LINKS?", from: "right" },
  { box: { x: 84, y: 820, w: 832, h: 330, rot: 1.1 }, title: "THEORY 2 · CHICAGO HACKERS", line: "THE CITY'S HACKER UNDERGROUND?", from: "left" },
];

/**
 * Beat 10, the theories, presented as theories. Each card slides in as its phrase starts (paper cues
 * 0/76) and is stamped UNPROVEN just after that phrase ends (stamp cues 64 after "insider", 157 after
 * "underground"). Same stamp on both: neither is favoured, nobody is named. Slow camera. No bed.
 */
export const Beat10Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const papers = sfxLocalAll(10, "paper"); // 0, 76
  const stamps = sfxLocalAll(10, "stamp"); // 64, 157
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} {...SLOW_CAMERA} seed={10.3}>
      <DeskBase />
      {CARDS.map((c, i) => {
        const a = papers[i] ?? i * 76;
        const s = stamps[i] ?? a + 64;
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
            <Stamp x={540} y={236} text="UNPROVEN" size={64} rot={-8} dropScale={1.3} progress={progressAt(f, s - 7, 12)} />
          </IndexCard>
        );
      })}
    </DeskStage>
  );
};
