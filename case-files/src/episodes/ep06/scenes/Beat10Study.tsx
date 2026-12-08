import React from "react";
import { DeskStage, PHOTO, Pin, Print, progressAt, RED, SagittariusChart, Sheet, slideIn, SLOW_CAMERA, Stamp, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { CHART_LABEL, CHART_PRINT, CHART_SOURCE } from "./parts/Chart";

const SLIP = { x: 104, y: 820, w: 820, h: 420, rot: 1.4 };
const LINES = ["2024 STUDY", "HYDROGEN CLOUD?"];

/**
 * Beat 10, hedged: "one recent study suggests". The chart rests in the folder (the signal direction
 * pinned). A typed slip slides in (paper cue) and types "2024 STUDY / HYDROGEN CLOUD?" plus
 * "ONE POSSIBLE NATURAL CAUSE" (typewriter cue). Just after "But no one has proven it." it is stamped
 * UNPROVEN (stamp cue, local 163). Static bed under this beat. Slow camera.
 */
export const Beat10Study: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(10, "paper"); // 0
  const tw = sfxLocal(10, "typewriter", 0, 12); // 12
  const stamp = sfxLocal(10, "stamp", 0, 163); // 163
  const slipIn = progressAt(f, paper, 16);
  const s = slideIn(slipIn, "right");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={10.6}>
      <DeskBase />
      <Print {...CHART_PRINT} label={CHART_LABEL} scene={<SagittariusChart drift={f / d} />} />
      <Pin x={CHART_SOURCE[0]} y={CHART_SOURCE[1]} size={36} />
      {slipIn > 0 ? (
        <Sheet {...SLIP} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 14, background: RED, opacity: 0.8 }} />
          <Typed lines={LINES} x={44} y={48} size={72} lh={1.25} progress={progressAt(f, tw, 40)} caret={f < tw + 44} />
          <Typed text="ONE POSSIBLE NATURAL CAUSE" x={48} y={238} size={34} caret={false} progress={progressAt(f, tw + 44, 22)} style={{ letterSpacing: 1 }} />
          <Pin x={SLIP.w / 2 + 90} y={34} size={34} progress={progressAt(f, paper + 12, 4)} />
          <Stamp x={540} y={350} text="UNPROVEN" size={72} rot={-8} dropScale={1.3} progress={progressAt(f, stamp - 7, 12)} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
