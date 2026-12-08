import React from "react";
import { DeskStage, EmptySeaCliffs, IndexCard, Print, progressAt, SLOW_CAMERA, Stamp, Typed, WestLanding } from "../../../kit";
import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
// Print on each card's left (card coords): image area 404 x 274.
const PRINT = { x: 28, y: 104, w: 440, h: 310, rot: -1.5, border: 18 };
const CARDS: { box: Box; title: string; note: string; from: "left" | "right" }[] = [
  { box: { x: 70, y: 380, w: 846, h: 440, rot: -1.6 }, title: "THEORY 1 · FREAK WAVE", note: "OFFICIAL REPORT", from: "right" },
  { box: { x: 80, y: 856, w: 836, h: 440, rot: 1.2 }, title: "THEORY 2 · A RESCUE GONE WRONG", note: "OTHERS SUGGEST", from: "left" },
];

/**
 * Beat 10, the theories, presented as theories. Card 1 (paper cue): FREAK WAVE, the official report's
 * conclusion, over the west landing print (its surf lifts on the wave sfx); stamped UNPROVEN. Card 2
 * (second paper cue): A RESCUE GONE WRONG over the empty sea; stamped UNPROVEN. Same stamp on both:
 * neither is favoured. No figures. Slow camera.
 */
export const Beat10Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const papers = sfxLocalAll(10, "paper"); // 0, 117
  const stamps = sfxLocalAll(10, "stamp"); // 97 (after "away"), 229 (VO end + 1)
  const wave = sfxLocal(10, "wave", 0, 57); // 57, on "huge wave"
  const scenes = [<WestLanding drift={0.2 + 0.8 * progressAt(f, wave - 4, 24)} />, <EmptySeaCliffs drift={f / d} />];
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} {...SLOW_CAMERA} seed={10.4}>
      <DeskBase />
      {CARDS.map((c, i) => {
        const a = papers[i] ?? i * 117;
        const s = stamps[i] ?? a + 97;
        return (
          <IndexCard key={c.title} {...c.box} title={c.title} titleSize={40} enter={progressAt(f, a - 2, 22)} from={c.from} pin={{ x: c.box.w - 56, y: 24 }}>
            <Print {...PRINT} scene={scenes[i]} />
            <Typed text={c.note} x={500} y={130} size={34} />
            <Stamp x={620} y={300} text="UNPROVEN" size={58} rot={-9} dropScale={1.3} progress={progressAt(f, s - 7, 12)} />
          </IndexCard>
        );
      })}
    </DeskStage>
  );
};
