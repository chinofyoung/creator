import React from "react";
import { DeskStage, Print, progressAt, TwoShipsFog } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

// image area 848 x 657 (~1.29:1); label margin 72
const PRINT = { x: 66, y: 400, w: 900, h: 755, rot: 1.6 };

/**
 * Beat 4: the two-ships-in-fog print slides in (paper cue) and is pinned (pin cue: the pin presses in
 * over the last 14% of the slide). The exhibit label is printed on it (no typewriter cue in this beat).
 * Sea bed under this beat.
 */
export const Beat04Sighting: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(4, "paper"); // 3
  const pin = sfxLocal(4, "pin"); // 39
  const enter = progressAt(f, paper - 2, pin - paper + 2);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={3.4}>
      <DeskBase />
      <Print
        {...PRINT}
        enter={enter}
        from="left"
        pin={{ x: 450, y: 18 }}
        label="EXHIBIT A · 4 DEC 1872"
        scene={<TwoShipsFog drift={f / d} />}
      />
    </DeskStage>
  );
};
