import React from "react";
import { DeskStage, PHOTO, Pin, Print, progressAt, SagittariusChart, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { CHART_LABEL, CHART_PRINT, CHART_SOURCE } from "./parts/Chart";

const TAG = { x: 120, y: 1176, w: 500, h: 124, rot: -1.6 };

/**
 * Beat 7: the Sagittarius star chart print slides in (paper cue) and its teapot lines draw in. The tag
 * "SAGITTARIUS" types (typewriter cue). On "Sagittarius" (pin cue, local 62) a red pin goes into the
 * signal direction, inside the chart's own dashed ring. Static bed under this beat.
 */
export const Beat07Sagittarius: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(7, "paper"); // 0
  const tw = sfxLocal(7, "typewriter", 0, 27); // 27
  const pin = sfxLocal(7, "pin", 0, 62); // 62, on "Sagittarius"
  const enter = progressAt(f, paper, 20);
  const lines = progressAt(f, paper + 12, 36);
  const tagIn = progressAt(f, tw - 9, 10);
  const t = slideIn(tagIn, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.1}>
      <DeskBase />
      <Print {...CHART_PRINT} enter={enter} from="right" label={CHART_LABEL} scene={<SagittariusChart lines={lines} drift={f / d} />} />
      {enter >= 1 ? <Pin x={CHART_SOURCE[0]} y={CHART_SOURCE[1]} size={36} progress={progressAt(f, pin - 3, 5)} /> : null}
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="SAGITTARIUS" x={36} y={28} size={58} progress={progressAt(f, tw, 24)} style={{ letterSpacing: 2 }} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
