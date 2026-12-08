import React from "react";
import { DeskStage, FloodedShaft, PHOTO, Pin, Print, progressAt, RED, Sheet, slideIn, SLOW_CAMERA, Stamp, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { FLOOD_LABEL, FLOOD_PRINT } from "./parts/Prints";

// The study slip under the print: "1995 STUDY · WOODS HOLE" (23 chars at 50 px ~ 644 px), a rule, and
// "FINDINGS:" with blank paper to its lower right where NO TUNNELS lands (a stamp on the dark print
// multiplies to near-black and the cribbing cuts its letters). Right edge 896; bottom ~1334, ~50 px above the one-line pill (top ~1385).
const SLIP = { x: 104, y: 1096, w: 792, h: 238, rot: -1.2 };
// Slip-local stamp centre: right of and below "FINDINGS:" (ends x ~240, y ~152). Landed half-width ~240;
// at the 1.3x drop ~312, so the right edge stays near 104 + 520 + 312 = 936 - rot margin (checked on stills).
const NO_TUNNELS_AT = { x: 488, y: 170 } as const;

/**
 * Beat 10, hedged. The flooded-shaft print (full to the sea line) slides back in (paper cue) and a slip
 * slides on and types "1995 STUDY · WOODS HOLE" (typewriter cue, 3), then "FINDINGS:", under "A 1995 study suggested the
 * flooding was natural,". Just after "and found no sign of man-made tunnels." NO TUNNELS lands on the
 * slip's blank findings area (stamp cue, local 175; ~12 f of dwell). Caption keyword 1995 STUDY. Slow camera. No bed.
 */
export const Beat10Study: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(10, "paper"); // 0
  const tw = sfxLocal(10, "typewriter", 0, 3); // 3
  const stamp = sfxLocal(10, "stamp", 0, 175); // 175 = "tunnels." end + 2
  const enter = progressAt(f, paper, 22);
  const slipIn = progressAt(f, tw - 3, 12);
  const s = slideIn(slipIn, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} {...SLOW_CAMERA} seed={10.6}>
      <DeskBase />
      <Print {...FLOOD_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={FLOOD_LABEL} scene={<FloodedShaft water={1} drift={f / d} />} />
      {slipIn > 0 ? (
        <Sheet {...SLIP} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
          <Typed text="1995 STUDY · WOODS HOLE" x={36} y={32} size={50} progress={progressAt(f, tw + 4, 40)} caret={f < tw + 50} />
          <div style={{ position: "absolute", left: 36, right: 36, top: 102, height: 2, background: "rgba(18,20,23,0.3)" }} />
          <Typed text="FINDINGS:" x={36} y={118} size={40} progress={progressAt(f, tw + 46, 12)} caret={false} />
          <Pin x={SLIP.w - 40} y={24} size={30} progress={progressAt(f, tw + 6, 4)} />
          <Stamp {...NO_TUNNELS_AT} text="NO TUNNELS" size={76} rot={-7} dropScale={1.3} progress={progressAt(f, stamp - 7, 12)} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
