import React from "react";
import { CipherDesk, DeskStage, Print, progressAt } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { PassageSlip, SLIPS } from "./parts/PassageSlips";
import { DESK_LABEL, DESK_PRINT } from "./parts/Prints";

/**
 * Beat 5: the cipher desk print rests. Three passage slips "K1", "K2", "K3" slide in one by one, each
 * in place one frame before its pin (pin cues 3/12/21) under "By 1999". Just after "the first three."
 * (phrase end 113 local) the three SOLVED stamps land as a rapid triple on the stamp cues 114/116/118,
 * each at its own height and tilt so all three read. 10-14 f dwell before the cut (beat is 128 f).
 * Caption keyword CRACKED. No bed.
 */
export const Beat05Solved: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const pins = sfxLocalAll(5, "pin"); // 3, 12, 21
  const stamps = sfxLocalAll(5, "stamp"); // 114, 116, 118
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={4.4}>
      <DeskBase />
      <Print {...DESK_PRINT} pin={{ x: 426, y: 18 }} label={DESK_LABEL} scene={<CipherDesk drift={0.6 + (0.4 * f) / d} />} />
      {SLIPS.map((s, i) => {
        const p = pins[i] ?? 3 + 9 * i;
        const st = stamps[i] ?? 114 + 2 * i;
        // impact at progress 0.6 of the 12-frame window = the stamp cue
        return <PassageSlip key={s.k} s={s} enter={progressAt(f, p - 9, 8)} pin={progressAt(f, p - 3, 4)} stamp={progressAt(f, st - 7, 12)} />;
      })}
    </DeskStage>
  );
};
