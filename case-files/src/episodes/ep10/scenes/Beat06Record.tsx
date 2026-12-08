import React from "react";
import { DeskStage, easeInOutCubic, Headframe, Print, progressAt, slideIn } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DatesSlip } from "./parts/DatesSlip";
import { DeskBase } from "./parts/DeskBase";
import { ShaftPrint } from "./parts/LegendPile";
import { HEADFRAME_LABEL, HEADFRAME_PRINT } from "./parts/Prints";

/**
 * Beat 6, on record. A clean page after the cut: the legend's stone print, slip and stamp are cleared
 * (Ep07 convention: tags and slips do not carry across a cut), and the wooden headframe-over-a-shaft
 * print (spoil heaps either side) slides in over the resting shaft print (paper cue) on "On record:". A slip types "1861 · 1866 · 1909 · …"
 * (typewriter cue) under "from the mid-1800s". On "crew after crew" (shovel cue) the red marker
 * underlines the dates while the spade strokes play under the headframe. Caption keyword RECORD.
 */
export const Beat06Record: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(6, "paper"); // 0
  const tw = sfxLocal(6, "typewriter"); // 39, "from the mid-1800s" 39-87
  const shovel = sfxLocal(6, "shovel", 0, 99); // 99, "crew after crew" starts at 98
  const enter = progressAt(f, paper, 24);
  const slipIn = progressAt(f, tw - 10, 10);
  const type = progressAt(f, tw, 42);
  const under = easeInOutCubic(progressAt(f, shovel, 18));
  const s = slideIn(slipIn, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.2}>
      <DeskBase />
      {enter < 1 ? <ShaftPrint /> : null}
      <Print {...HEADFRAME_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={HEADFRAME_LABEL} scene={<Headframe drift={f / d} />} />
      {slipIn > 0 ? (
        <DatesSlip type={type} pin={progressAt(f, tw - 1, 4)} under={under} caret={f >= tw && f < tw + 50} lift={s.lift} transform={s.transform} opacity={s.opacity} />
      ) : null}
    </DeskStage>
  );
};
