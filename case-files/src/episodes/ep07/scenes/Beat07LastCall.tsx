import React from "react";
import { DeskStage, easeInOutCubic, Print, progressAt, RadioSet, slideIn } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { LastSlip } from "./parts/LastSlip";
import { RADIO_LABEL, RADIO_PRINT } from "./parts/Prints";
import { MessageSlip } from "./Beat06Message";

/**
 * Beat 7, the last call. The radio print and the marked 7:42 slip rest from beat 6. Under "About an
 * hour later," a second Itasca log slip (pre-printed header) slides up over the 7:42 slip (paper cue),
 * and under "she radioed one last position" its entry types "8:43 AM · LINE 157 337" (typewriter
 * cue, local 48). On "Then the ship heard nothing" the radio print dims and its dial goes dark while
 * the static burst (radio cue) fades out. Caption keyword NOTHING. No bed.
 */
export const Beat07LastCall: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(7, "paper"); // 0
  const tw = sfxLocal(7, "typewriter", 0, 48); // 48, "she radioed" starts at 45
  const radio = sfxLocal(7, "radio", 0, 108); // 108
  const slipIn = progressAt(f, paper, 12);
  const type = progressAt(f, tw + 2, 40); // done by 90, before "position" ends (98)
  const dim = easeInOutCubic(progressAt(f, radio + 14, 40)); // 122-162: "Then the ship heard nothing"
  const s = slideIn(slipIn, "bottom", 420);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 840 }} seed={7.4}>
      <DeskBase />
      <Print {...RADIO_PRINT} pin={{ x: 426, y: 18 }} label={RADIO_LABEL} scene={<RadioSet drift={0.6 + (0.4 * f) / d} dim={dim} />} />
      <MessageSlip />
      <LastSlip type={type} pin={progressAt(f, paper + 10, 4)} caret={f >= tw && f < tw + 50} lift={s.lift} transform={s.transform} opacity={s.opacity} />
    </DeskStage>
  );
};
