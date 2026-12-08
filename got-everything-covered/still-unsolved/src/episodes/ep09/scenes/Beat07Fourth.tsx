import React from "react";
import { BuriedSpade, CipherDesk, DeskStage, easeInOutCubic, PHOTO, Print, progressAt, Sheet, TombDoorway, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { TAG_K2, TAG_K3 } from "./Beat06Messages";
import { DeskBase } from "./parts/DeskBase";
import { K4Band } from "./parts/K4Band";
import { PassageSlip, SLIPS } from "./parts/PassageSlips";
import { DESK_LABEL, DESK_PRINT, K4_LABEL, K4_PRINT, SPADE_PRINT, TOMB_PRINT } from "./parts/Prints";

/** Beat 6's finished stack (desk print, stamped slips, spade and tomb prints with their tags), at rest. */
export const MessagesRest: React.FC = () => (
  <>
    <Print {...DESK_PRINT} pin={{ x: 426, y: 18 }} label={DESK_LABEL} scene={<CipherDesk drift={1} />} />
    {SLIPS.map((s) => (
      <PassageSlip key={s.k} s={s} />
    ))}
    <Print {...SPADE_PRINT} pin={{ x: 430, y: 16 }} scene={<BuriedSpade drift={1} />} />
    <Sheet {...TAG_K2} color={PHOTO}>
      <Typed text="K2 · BURIED?" x={30} y={22} size={44} caret={false} />
    </Sheet>
    <Print {...TOMB_PRINT} pin={{ x: 436, y: 16 }} scene={<TombDoorway drift={1} />} />
    <Sheet {...TAG_K3} color={PHOTO}>
      <Typed lines={["K3 ·", "TUT'S TOMB"]} x={26} y={18} size={44} lh={1.25} caret={false} />
    </Sheet>
  </>
);

/** Beat-local cues of the K4 print's marks; beat 8 shows the print finished (all 1). */
export const k4Marks = (f: number, tumbler: number) => ({
  focus: easeInOutCubic(progressAt(f, 6, 22)), // "But the fourth," (0-26): the K4 band lifts, the rest dims
  tag: progressAt(f, 22, 6),
  ring: easeInOutCubic(progressAt(f, tumbler, 22)), // "just ninety-seven characters" (35-85), on the dial clicks
  num: progressAt(f, tumbler + 24, 6),
});

/**
 * Beat 7: the K4 print (the same abstract letter texture, never the real ciphertext) slides in over
 * beat 6's resting stack (paper cue 0). On "But the fourth," the K4 band lifts and the rest dims, and a
 * red "K4" scrap pops in beside it; on "just ninety-seven characters" a flat red marker loop is drawn
 * round the band with the dial clicks (tumbler cue 35) and a red "97" scrap lands on the loop. "refused
 * to break" plays over the finished exhibit with the push-in. Caption keyword FOURTH. Courtyard bed.
 */
export const Beat07Fourth: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(7, "paper"); // 0
  const tumbler = sfxLocal(7, "tumbler", 0, 35); // 35
  const enter = progressAt(f, paper, 24);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.4}>
      <DeskBase />
      <MessagesRest />
      <Print
        {...K4_PRINT}
        enter={enter}
        from="right"
        pin={{ x: 426, y: 18 }}
        label={K4_LABEL}
        scene={<K4Band {...k4Marks(f, tumbler)} drift={f / d} />}
      />
    </DeskStage>
  );
};
