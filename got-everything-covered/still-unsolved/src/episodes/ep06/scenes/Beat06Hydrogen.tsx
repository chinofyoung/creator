import React from "react";
import { DeskStage, MarkerNote, PHOTO, Pin, Print, progressAt, RED, Sheet, SkySweep, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { SWEEP_LABEL, SWEEP_PRINT } from "./parts/Sweep";

const CARD = { x: 100, y: 640, w: 840, h: 340, rot: 1.6 };
const L1 = "1420 MHz";
const L2 = "HYDROGEN LINE";

/**
 * Beat 6: over the resting sky-sweep print, a frequency card slides in (paper cue) and types
 * "1420 MHz" then "HYDROGEN LINE" (typewriter cue), finishing before "hydrogen" is spoken. On "a channel
 * some scientists thought..." the card is pinned (pin cue) and the red marker note "WHY HERE?" is
 * written above it, in the clear folder space. Caption keyword HYDROGEN. Static bed under this beat.
 */
export const Beat06Hydrogen: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(6, "paper"); // 0
  const tw = sfxLocal(6, "typewriter"); // 3
  const pin = sfxLocal(6, "pin"); // 86
  const cardIn = progressAt(f, paper, 14);
  const t1 = progressAt(f, tw, 18);
  const t2 = progressAt(f, tw + 20, 26);
  const note = progressAt(f, pin + 2, 22);
  const c = slideIn(cardIn, "right");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.2}>
      <DeskBase />
      <Print {...SWEEP_PRINT} label={SWEEP_LABEL} scene={<SkySweep sweep={0.96} drift={0.5 + f / d / 2} />} />
      {cardIn > 0 ? (
        <Sheet {...CARD} color={PHOTO} shadow={c.lift} transform={c.transform} opacity={c.opacity}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 14, background: RED, opacity: 0.8 }} />
          <Typed text={L1} x={44} y={50} size={120} progress={t1} caret={t2 <= 0} style={{ letterSpacing: 2 }} />
          <Typed text={L2} x={50} y={226} size={60} progress={t2} />
          <Pin x={420} y={34} size={34} progress={progressAt(f, pin - 3, 4)} />
        </Sheet>
      ) : null}
      {/* in the clear folder space above the card, off the print's beam tower and source marker */}
      <MarkerNote text="WHY HERE?" x={300} y={410} size={96} rot={-5} progress={note} />
    </DeskStage>
  );
};
