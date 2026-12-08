import React from "react";
import { BarrelVapour, DeskStage, IndexCard, Print, progressAt, PumpParts, Stamp, Waterspout } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

type Theory = {
  card: { x: number; y: number; w: number; h: number; rot: number };
  title: string;
  scene: (drift: number) => React.ReactNode;
  from: "left" | "right";
};

// Two theory cards, one above the other. Each holds a print (image area 444 x 340, ~1.3:1) on its left
// and takes its UNPROVEN stamp on the right. Titles are pre-typed (no typewriter cue in this beat).
const THEORIES: Theory[] = [
  { card: { x: 70, y: 352, w: 850, h: 470, rot: -1.8 }, title: "THEORY 2 · BROKEN PUMP", scene: (dr) => <PumpParts drift={dr} />, from: "left" },
  { card: { x: 84, y: 856, w: 836, h: 470, rot: 1.6 }, title: "THEORY 3 · WATERSPOUT", scene: (dr) => <Waterspout drift={dr} />, from: "right" },
];
const PRINT = { x: 30, y: 98, w: 496, h: 392, rot: -1.5, border: 26 };
// Theory 1, filed in the lower slot (already stamped) until theory 3 slides over it, so the folder
// never reads half empty while the pump is discussed.
const FILED = { x: 100, y: 874, w: 820, h: 452, rot: -2.6 };

/**
 * Beat 9, theories 2 and 3. Each card slides in on its paper cue ("a broken pump", "a sudden
 * waterspout") and is stamped UNPROVEN on its stamp cue.
 */
export const Beat09Pump: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const papers = sfxLocalAll(9, "paper"); // 0, 105
  const stamps = sfxLocalAll(9, "stamp"); // 87, 144
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={8.9}>
      <DeskBase />
      <IndexCard {...FILED} title="THEORY 1 · FUMES" titleSize={40} pin={{ x: FILED.w - 60, y: 24 }}>
        <Print {...PRINT} h={FILED.h - PRINT.y - 26} scene={<BarrelVapour drift={0.6 + (0.4 * f) / d} />} />
        <Stamp x={640} y={290} text="UNPROVEN" size={58} rot={-10} />
      </IndexCard>
      {THEORIES.map((t, i) => {
        const a = papers[i] ?? i * 105;
        const s = stamps[i] ?? a + 60;
        return (
          <IndexCard
            key={t.title}
            {...t.card}
            title={t.title}
            titleSize={40}
            enter={progressAt(f, a - 2, 22)}
            from={t.from}
            pin={{ x: t.card.w - 60, y: 24 }}
          >
            <Print {...PRINT} h={t.card.h - PRINT.y - 26} scene={t.scene(f / d)} />
            <Stamp x={660} y={290} text="UNPROVEN" size={58} rot={-10} progress={progressAt(f, s - 7, 12)} />
          </IndexCard>
        );
      })}
    </DeskStage>
  );
};
