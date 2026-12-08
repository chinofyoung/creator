import React from "react";
import { DeskStage, easeInOutCubic, PHOTO, Pin, Print, progressAt, RED, rotPt, Sheet, SkySweep, slideIn, Typed, WowPrintout } from "../../../kit";
import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { SWEEP_LABEL, SWEEP_PRINT } from "./parts/Sweep";

// beat 4's marked printout, resting in the folder from the cut until the sweep print covers it
const REST = { x: 70, y: 560, w: 880, h: 700, rot: -1.6, border: 24 };
const CARD = { x: 130, y: 384, w: 780, h: 140, rot: -1.4 };

/**
 * Beat 5: a typed card slides in (first paper cue) and types "DURATION · 72 SECONDS" (typewriter cue)
 * as "seventy-two seconds" is spoken (the SkySweep diagram has no "72 s" text, so the card carries it).
 * On "exactly as long as Big Ear could watch" the sky-sweep diagram print slides in (second paper cue)
 * and is pinned (pin cue); the source then drifts through Big Ear's fixed beam and the inset trace
 * draws its rise and fall over the rest of the line. Beat 4's marked printout rests underneath until then. Static bed under this beat.
 */
export const Beat05Duration: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const [paper1, paper2] = sfxLocalAll(5, "paper"); // 0, 72
  const tw = sfxLocal(5, "typewriter"); // 3
  const pin = sfxLocal(5, "pin"); // 96
  const cardIn = progressAt(f, paper1, 14);
  const cardType = progressAt(f, tw, 40);
  const enter = progressAt(f, paper2 - 3, 22);
  const sweep = 0.06 + 0.9 * easeInOutCubic(progressAt(f, pin, d - pin - 6));
  const c = slideIn(cardIn, "left");
  const pr = SWEEP_PRINT;
  const [px, py] = rotPt([pr.x + pr.w / 2, pr.y + 18], [pr.x + pr.w / 2, pr.y + pr.h / 2], pr.rot);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={4.4}>
      <DeskBase />
      {enter < 1 ? <Print {...REST} scene={<WowPrintout />} /> : null}
      <Print {...SWEEP_PRINT} enter={enter} from="right" label={SWEEP_LABEL} scene={<SkySweep sweep={sweep} drift={f / d} />} />
      {enter >= 1 ? <Pin x={px} y={py} progress={progressAt(f, pin - 3, 4)} /> : null}
      {cardIn > 0 ? (
        <Sheet {...CARD} color={PHOTO} shadow={c.lift} transform={c.transform} opacity={c.opacity}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 12, background: RED, opacity: 0.8 }} />
          <Typed text="DURATION · 72 SECONDS" x={36} y={42} size={50} progress={cardType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
