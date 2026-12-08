import React from "react";
import { DeskStage, Hull, Print, progressAt, SeaChest, StockedHold } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

type Slot = {
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  from: "left" | "right";
  label: string;
  labelSize?: number;
  scene: React.ReactNode;
};

// Arrival follows the voice (top-left, bottom, top-right); labels never sit under a later print.
// In VO order: "seaworthy" -> "six months of food and water" -> "belongings left behind".
const SLOTS: Slot[] = [
  { x: 60, y: 350, w: 450, h: 420, rot: -3, from: "left", label: "SEAWORTHY", scene: <Hull /> },
  { x: 150, y: 830, w: 660, h: 480, rot: -1.5, from: "left", label: "FOOD & WATER · 6 MONTHS", scene: <StockedHold /> },
  { x: 505, y: 390, w: 445, h: 420, rot: 3, from: "right", label: "BELONGINGS · LEFT", labelSize: 32, scene: <SeaChest /> },
];

/**
 * Beat 5: three small prints, each slid in on its paper cue and pinned on the following pin cue, then
 * its label types on. Order follows the voice (hull "seaworthy", hold "food and water", chest
 * "belongings"), so each print lands on its own words.
 */
export const Beat05Inventory: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const papers = sfxLocalAll(5, "paper"); // 2, 50, 116
  const pins = sfxLocalAll(5, "pin"); // 10, 58, 125
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={4.2}>
      <DeskBase />
      {SLOTS.map((s, i) => {
        const a = papers[i] ?? i * 50;
        const z = pins[i] ?? a + 8;
        const enter = progressAt(f, a - 2, z - a + 2);
        const { scene, ...rest } = s;
        return (
          <Print
            key={i}
            {...rest}
            enter={enter}
            pin={{ x: s.w / 2, y: 18 }}
            labelProgress={progressAt(f, z + 2, 18)}
            scene={scene}
          />
        );
      })}
    </DeskStage>
  );
};
