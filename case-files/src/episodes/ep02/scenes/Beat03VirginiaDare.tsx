import React from "react";
import { CradleQuill, DeskStage, IndexCard, lerp, Print, progressAt } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

const TITLE = "COLONY RECORD · ROANOKE";
const LINES = ["VIRGINIA DARE · B. AUG 1587", "GRANDDAUGHTER OF J. WHITE"];
// The title is pre-typed on the card; the typewriter cue types the two record lines.
const ALL = TITLE.length + LINES.reduce((n, l) => n + l.length, 0);
const PRE = TITLE.length / ALL;

// Large cradle-and-quill print (CradleQuill reads as a chair when small): image area 728 x 564 (~800:620).
const PRINT = { x: 110, y: 790, w: 780, h: 616, rot: 2.2 };

/**
 * Beat 3: an old record card slides in (first paper cue); on "Virginia Dare" the typewriter types
 * "VIRGINIA DARE · B. AUG 1587" and "GRANDDAUGHTER OF J. WHITE". On "was the first English child" a
 * large cradle-and-quill print slides in beside it (second paper cue). No portrait.
 */
export const Beat03VirginiaDare: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [paper1, paper2] = sfxLocalAll(3, "paper"); // 3, 74
  const [tw] = sfxLocalAll(3, "typewriter"); // 35
  const enter = progressAt(f, paper1 - 3, 26);
  const type = lerp(PRE, 1, progressAt(f, tw, 40));
  const print = progressAt(f, paper2 - 3, 28);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={2.1}>
      <DeskBase />
      <IndexCard
        x={80}
        y={410}
        w={830}
        h={330}
        rot={-2}
        title={TITLE}
        lines={LINES}
        size={44}
        titleSize={36}
        typeProgress={type}
        enter={enter}
        from="left"
        pin={{ x: 780, y: 24 }}
      />
      <Print {...PRINT} enter={print} from="right" clip={{ x: 60 }} scene={<CradleQuill />} />
    </DeskStage>
  );
};
