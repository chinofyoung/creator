import React from "react";
import { DeskStage, GlyphLine, IndexCard, ManuscriptSpread, OddPlant, Print, progressAt, Stamp } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
// Print on each card's left (card coords): image area 324 x 196.
const PRINT = { x: 28, y: 100, w: 360, h: 214, rot: -1.5, border: 18 };

const CARDS: { box: Box; title: string; from: "left" | "right"; scene: React.ReactNode }[] = [
  { box: { x: 70, y: 346, w: 846, h: 330, rot: -1.6 }, title: "THEORY 1 · CIPHER", from: "right", scene: <GlyphLine /> },
  { box: { x: 80, y: 690, w: 836, h: 330, rot: 1.2 }, title: "THEORY 2 · LOST LANGUAGE", from: "left", scene: <ManuscriptSpread /> },
  { box: { x: 70, y: 1034, w: 846, h: 330, rot: -1.2 }, title: "THEORY 3 · HOAX", from: "right", scene: <OddPlant /> },
];

/**
 * Beat 9, the theories. Three cards stack down the folder, one per paper cue ("a secret code?", "a lost
 * language?", "a brilliant hoax?"); each is stamped UNPROVEN on its stamp cue. Cipher shows the glyph
 * close-up, lost language the open spread, hoax the invented plant. Titles are pre-typed (no
 * typewriter cue). No theory is favoured: all three get the same stamp.
 */
export const Beat09Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const papers = sfxLocalAll(9, "paper"); // 0, 66, 108
  const stamps = sfxLocalAll(9, "stamp"); // 56, 96, 150
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={9.2}>
      <DeskBase />
      {CARDS.map((c, i) => {
        const a = papers[i] ?? i * 50;
        const s = stamps[i] ?? a + 40;
        const enter = progressAt(f, a - 2, 22);
        return (
          <IndexCard key={c.title} {...c.box} title={c.title} titleSize={40} enter={enter} from={c.from} pin={{ x: c.box.w - 56, y: 24 }}>
            <Print {...PRINT} scene={c.scene} />
            <Stamp x={610} y={214} text="UNPROVEN" size={60} rot={-9} dropScale={1.3} progress={progressAt(f, s - 7, 12)} />
          </IndexCard>
        );
      })}
    </DeskStage>
  );
};
