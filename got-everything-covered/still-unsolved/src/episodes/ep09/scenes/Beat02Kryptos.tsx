import React from "react";
import { CourtyardScreen, DeskStage, PHOTO, Pin, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { COURTYARD_LABEL, COURTYARD_PRINT } from "./parts/Prints";

// Typed ID card under the courtyard print, clear of its exhibit label (print bottom ~1090).
const CARD = { x: 96, y: 1132, w: 830, h: 132, rot: -1.2 };

/**
 * Beat 2: the folder tab types "CASE NO. 1990-11 · KRYPTOS" (typewriter cue 3) over the courtyard
 * print, now pinned in the folder as Exhibit A (it carries over from the hook). Under "Artist Jim
 * Sanborn unveiled it in 1990" an ID card slides up (paper cue 56) and types
 * "KRYPTOS · J. SANBORN · LANGLEY, VA" (second typewriter cue 52). Sanborn appears only as a typed name.
 * Caption keyword KRYPTOS. Courtyard bed continues from beat 1.
 */
export const Beat02Kryptos: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(2, "typewriter", 0); // 3
  const tw2 = sfxLocal(2, "typewriter", 1, 52); // 52
  const paper = sfxLocal(2, "paper", 0, 56); // 56
  const tab = progressAt(f, tw, 36);
  const cardIn = progressAt(f, tw2 - 8, 10);
  const cardType = progressAt(f, tw2 + 2, 42);
  const c = slideIn(cardIn, "bottom", 420);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.6}>
      <DeskBase tab={tab} />
      <Print {...COURTYARD_PRINT} pin={{ x: 426, y: 18 }} label={COURTYARD_LABEL} scene={<CourtyardScreen drift={0.5 + (0.5 * f) / d} />} />
      {cardIn > 0 ? (
        <Sheet {...CARD} color={PHOTO} shadow={c.lift} transform={c.transform} opacity={c.opacity}>
          <Typed text="KRYPTOS · J. SANBORN · LANGLEY, VA" x={34} y={40} size={40} progress={cardType} />
          <Pin x={CARD.w - 46} y={20} size={30} progress={progressAt(f, paper - 2, 4)} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
