import React from "react";
import { DeskStage, easeInOutCubic, progressAt, slideIn, Stamp } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { AccountsSlip, ShaftPrint, StonePrint, UNVERIFIED_AT, UNVERIFIED_SIZE } from "./parts/LegendPile";

/**
 * Beat 5, legend versus record. The shaft and stone prints rest from beat 4. Under "But the first
 * written accounts came decades later" a slip slides up (paper cue) and types "FIRST PRINTED ACCOUNTS
 * / 1850s–60s" (typewriter cue). On "and that stone is long lost" the stone print greys and darkens,
 * then the UNVERIFIED stamp lands on the stone print (clear of the slip text) on the stamp cue, just after "lost."
 * (audible end 150, cue 152). Caption keyword DECADES. No bed.
 */
export const Beat05Accounts: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(5, "paper"); // 0
  const tw = sfxLocal(5, "typewriter"); // 9
  const unverified = sfxLocal(5, "stamp", 0, 152); // 152
  const slipIn = progressAt(f, paper, 12);
  const type = progressAt(f, tw, 44); // done by 53, inside "came decades later" (ends ~83)
  // "that stone is long lost" ~ local 112-150
  const dim = easeInOutCubic(progressAt(f, 112, 34));
  const stamp = progressAt(f, unverified - 7, 12); // impact at progress 0.6
  const s = slideIn(slipIn, "bottom", 420);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={4.4}>
      <DeskBase />
      <ShaftPrint />
      <StonePrint dim={dim} />
      <AccountsSlip type={type} pin={progressAt(f, paper + 9, 4)} caret={f >= tw && f < tw + 60} lift={s.lift} transform={s.transform} opacity={s.opacity} />
      <Stamp {...UNVERIFIED_AT} rot={-8} text="UNVERIFIED" size={UNVERIFIED_SIZE} progress={stamp} dropScale={1.3} />
    </DeskStage>
  );
};
