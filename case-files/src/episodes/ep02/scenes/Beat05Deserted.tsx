import React from "react";
import { DeskStage, DismantledClearing, IndexCard, Print, progressAt } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

// image area 848 x 622 (slice-cropped from 800:620); label margin 72
const PRINT = { x: 60, y: 360, w: 900, h: 720, rot: -1.4 };

const TITLE = "SITE CHECK · AUG 1590";
const LINES = ["BODIES: NONE", "STRUGGLE: NONE"];
const ALL = TITLE.length + LINES.reduce((n, l) => n + l.length, 0);
// typeProgress breakpoints: title pre-typed, line 1 on the first burst, line 2 on the second
const T0 = TITLE.length / ALL;
const T1 = (TITLE.length + LINES[0].length) / ALL;

/**
 * Beat 5: the dismantled-clearing print slides in (paper cue) as "the houses had been taken down"
 * lands: one bare house frame, one half down, timbers stacked. The checklist card below it types
 * "BODIES: NONE" on "No bodies" (first typewriter cue) and "STRUGGLE: NONE" on "No sign of a fight"
 * (second). Wind bed under this beat.
 */
export const Beat05Deserted: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [paper] = sfxLocalAll(5, "paper"); // 2
  const [tw1, tw2] = sfxLocalAll(5, "typewriter"); // 114, 138
  const enter = progressAt(f, paper - 2, 28);
  const l1 = progressAt(f, tw1, 18);
  const l2 = progressAt(f, tw2, 20);
  const type = f < tw2 ? T0 + (T1 - T0) * l1 : T1 + (1 - T1) * l2;
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={4.2}>
      <DeskBase />
      <IndexCard
        x={130}
        y={1105}
        w={740}
        h={230}
        rot={1.5}
        title={TITLE}
        lines={LINES}
        size={44}
        titleSize={34}
        typeProgress={type}
      />
      <Print {...PRINT} enter={enter} from="left" pin={{ x: 450, y: 18 }} label="EXHIBIT A · THE SETTLEMENT" scene={<DismantledClearing drift={f / d} />} />
    </DeskStage>
  );
};
