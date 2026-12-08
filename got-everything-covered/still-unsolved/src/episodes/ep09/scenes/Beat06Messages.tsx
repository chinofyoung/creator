import React from "react";
import { BuriedSpade, CipherDesk, DeskStage, PHOTO, Print, progressAt, Sheet, slideIn, TombDoorway, Typed } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { PassageSlip, SLIPS } from "./parts/PassageSlips";
import { DESK_LABEL, DESK_PRINT, SPADE_PRINT, TOMB_PRINT } from "./parts/Prints";

// Typed tags. K2's sits on the spade print's upper-left sky (clear of the spade at x ~ 0.54);
// K3's is a two-line tag on the tomb print's lower-right brick wall, clear of the door (frame x ~460-610)
// and the candle (low-left). Text right edge ~908.
export const TAG_K2 = { x: 112, y: 398, w: 390, h: 92, rot: -2.6 };
export const TAG_K3 = { x: 636, y: 1146, w: 300, h: 146, rot: -2.4 };

/**
 * Beat 6: the cipher desk print and the three stamped passage slips rest. On "One hints at something
 * buried nearby" the spade print (a spade upright in a lawn) slides in over the top half (paper cue 0) and
 * its tag types "K2 · BURIED?" (typewriter cue 30). On "Another retells the opening of King Tut's tomb"
 * the tomb print (a sealed doorway lit by one candle) slides in over the bottom half (paper cue 87) and its
 * tag types "K3 · TUT'S TOMB" (typewriter cue 118). No plaintext is quoted. Caption keyword BURIED.
 */
export const Beat06Messages: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const papers = sfxLocalAll(6, "paper"); // 0, 87
  const tws = sfxLocalAll(6, "typewriter"); // 30, 118
  const p1 = papers[0] ?? 0;
  const p2 = papers[1] ?? 87;
  const t1 = tws[0] ?? 30;
  const t2 = tws[1] ?? 118;
  const spade = progressAt(f, p1, 22);
  const tomb = progressAt(f, p2, 22);
  const tag1 = progressAt(f, t1 - 8, 10);
  const tag2 = progressAt(f, t2 - 8, 10);
  const a = slideIn(tag1, "left", 360);
  const b = slideIn(tag2, "right", 360);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.2}>
      <DeskBase />
      <Print {...DESK_PRINT} pin={{ x: 426, y: 18 }} label={DESK_LABEL} scene={<CipherDesk drift={1} />} />
      {SLIPS.map((s) => (
        <PassageSlip key={s.k} s={s} />
      ))}
      <Print {...SPADE_PRINT} enter={spade} from="left" pin={{ x: 430, y: 16 }} scene={<BuriedSpade drift={f / d} />} />
      {tag1 > 0 ? (
        <Sheet {...TAG_K2} color={PHOTO} shadow={a.lift} transform={a.transform} opacity={a.opacity}>
          <Typed text="K2 · BURIED?" x={30} y={22} size={44} progress={progressAt(f, t1 + 2, 24)} />
        </Sheet>
      ) : null}
      <Print {...TOMB_PRINT} enter={tomb} from="right" pin={{ x: 436, y: 16 }} scene={<TombDoorway drift={progressAt(f, p2, d - p2)} />} />
      {tag2 > 0 ? (
        <Sheet {...TAG_K3} color={PHOTO} shadow={b.lift} transform={b.transform} opacity={b.opacity}>
          <Typed lines={["K3 ·", "TUT'S TOMB"]} x={26} y={18} size={44} lh={1.25} progress={progressAt(f, t2 + 2, 28)} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
