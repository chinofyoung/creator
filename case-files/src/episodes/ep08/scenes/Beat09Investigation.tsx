import React from "react";
import { DeskStage, MicrowaveDish, PHOTO, Pin, Print, progressAt, RED, Sheet, slideIn, Stamp, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { MICRO_LABEL, MICRO_PRINT } from "./parts/Prints";

// The memo slip over the microwave print. Right edge 920; the stamp's drop stays clear of x 930.
const MEMO = { x: 110, y: 560, w: 810, h: 560, rot: -1.2 };
const LINES = ["RE: SIGNAL INTRUSION", "WGN-TV · WTTW", "22 NOV 1987"];

/**
 * Beat 9: the typed memo slip slides in over the resting microwave print (paper cue) and types
 * "FCC · INVESTIGATION · 1987" (typewriter cue), then "RE: SIGNAL INTRUSION / WGN-TV · WTTW /
 * 22 NOV 1987" and "IDENTIFIED:". UNIDENTIFIED thuds onto the memo just after "identified" (stamp cue,
 * 123; ~10 frames of dwell to the cut). Caption keyword IDENTIFIED. No bed.
 */
export const Beat09Investigation: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(9, "paper"); // 0
  const tw = sfxLocal(9, "typewriter", 0, 3); // 3
  const stamp = sfxLocal(9, "stamp", 0, 123); // 123, just after "identified" (ends 121)
  const memoIn = progressAt(f, paper, 16);
  const m = slideIn(memoIn, "bottom", 600);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.9}>
      <DeskBase />
      <Print {...MICRO_PRINT} label={MICRO_LABEL} scene={<MicrowaveDish drift={1} beam={1} />} />
      {memoIn > 0 ? (
        <Sheet {...MEMO} color={PHOTO} shadow={m.lift} transform={m.transform} opacity={m.opacity}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 14, background: RED, opacity: 0.8 }} />
          <Typed text="FCC · INVESTIGATION · 1987" x={44} y={50} size={46} progress={progressAt(f, tw, 34)} caret={f < tw + 36} />
          <div style={{ position: "absolute", left: 44, right: 44, top: 122, height: 2, background: "rgba(18,20,23,0.3)" }} />
          <Typed lines={LINES} x={44} y={150} size={38} lh={1.4} progress={progressAt(f, tw + 36, 40)} caret={false} />
          <Typed text="IDENTIFIED:" x={44} y={340} size={38} progress={progressAt(f, tw + 80, 14)} caret={false} />
          <Pin x={MEMO.w / 2} y={30} size={34} progress={progressAt(f, paper + 12, 4)} />
          <Stamp x={410} y={450} text="UNIDENTIFIED" size={72} rot={-7} dropScale={1.3} progress={progressAt(f, stamp - 7, 12)} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
