import React from "react";
import { DeskStage, Print, progressAt, StormShip } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

// Tall print (image area 848 x 784, slice-cropped from 800:620; the heeled ship stays centred); label margin 72.
const PRINT = { x: 60, y: 372, w: 900, h: 882, rot: -1.6 };

/**
 * Beat 9: the storm print slides in (paper cue) on "A storm stopped White from searching there": a
 * galleon heeled between dark swells. On "He never came back" its tag types "WHITE NEVER RETURNED"
 * (typewriter cue). Storm bed under this beat.
 */
export const Beat09Storm: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(9, "paper"); // 0
  const tw = sfxLocal(9, "typewriter"); // 78
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.1}>
      <DeskBase />
      <Print
        {...PRINT}
        enter={progressAt(f, paper, 24)}
        from="left"
        pin={{ x: 450, y: 18 }}
        label="WHITE NEVER RETURNED"
        labelSize={40}
        labelProgress={progressAt(f, tw, 26)}
        scene={<StormShip drift={f / d} />}
      />
    </DeskStage>
  );
};
