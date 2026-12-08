import React from "react";
import { AirstairForest, DeskStage, IndexCard, Print, progressAt, SLOW_CAMERA, Stamp, WashingtonSearchMap } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
// Print on each card's left (card coords): image area 344 x 266 (~800:620).
const PRINT = { x: 28, y: 108, w: 380, h: 300, rot: -1.5, border: 17 };

const CARDS: { box: Box; title: string; from: "left" | "right"; scene: React.ReactNode }[] = [
  { box: { x: 70, y: 380, w: 846, h: 440, rot: -1.6 }, title: "THEORY 1 · DIED IN THE JUMP", from: "right", scene: <AirstairForest figure={false} /> },
  { box: { x: 80, y: 850, w: 836, h: 440, rot: 1.2 }, title: "THEORY 2 · SURVIVED AND VANISHED", from: "left", scene: <WashingtonSearchMap labels={false} /> },
];

/**
 * Beat 10, the theories. Two index cards, one per paper cue ("Some think he died in the jump",
 * "Others think he survived"); each is stamped UNPROVEN on its stamp cue, just after "jump" and "disappeared".
 * Theory 1 carries the open airstair over the forest (no figure), theory 2 the search-area map.
 * Neither is favoured: both get the same stamp. Titles are pre-typed. Slow camera.
 */
export const Beat10Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const papers = sfxLocalAll(10, "paper"); // 0, 69
  const stamps = sfxLocalAll(10, "stamp"); // 50, 153: just after "jump" and "disappeared"
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} {...SLOW_CAMERA} seed={10.2}>
      <DeskBase />
      {CARDS.map((c, i) => {
        const a = papers[i] ?? i * 70;
        const s = stamps[i] ?? a + 45;
        return (
          <IndexCard key={c.title} {...c.box} title={c.title} titleSize={38} enter={progressAt(f, a - 2, 22)} from={c.from} pin={{ x: c.box.w - 56, y: 24 }}>
            <Print {...PRINT} scene={c.scene} />
            <Stamp x={575} y={262} text="UNPROVEN" size={64} rot={-9} dropScale={1.3} progress={progressAt(f, s - 7, 12)} />
          </IndexCard>
        );
      })}
    </DeskStage>
  );
};
