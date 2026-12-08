import React from "react";
import { ClosedVellumBook, DeskStage, IndexCard, ManuscriptSpread, Print, progressAt } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { BOOK_PRINT, DeskBase } from "./parts/DeskBase";

// The hook's spread print, resting in the folder from the cut so it never reads empty (image ~1.29:1).
const SPREAD = { x: 70, y: 400, w: 700, h: 570, rot: 2.6, border: 24 };

/**
 * Beat 2: the folder tab types "CASE NO. MS 408 · VOYNICH" (typewriter cue) over the resting spread
 * print. On "the book dealer" the acquisition card slides in and is pinned (paper cue; pre-typed, no
 * typewriter here). On "bought it in 1912" the closed vellum book print lands over the spread with the
 * page-turn (pages cue). Library bed under this beat.
 */
export const Beat02Voynich: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(2, "typewriter"); // 3
  const paper = sfxLocal(2, "paper"); // 56
  const pages = sfxLocal(2, "pages"); // 87
  const tab = progressAt(f, tw, 36);
  const card = progressAt(f, paper - 4, 22);
  const book = progressAt(f, pages - 4, 26);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={1.6}>
      <DeskBase tab={tab} />
      <Print {...SPREAD} scene={<ManuscriptSpread />} />
      <Print {...BOOK_PRINT} enter={book} from="right" pin={{ x: 410, y: 18 }} label="EXHIBIT A · MS 408" scene={<ClosedVellumBook drift={f / d} />} />
      <IndexCard
        x={80}
        y={1090}
        w={840}
        h={250}
        rot={-1.8}
        title="ACQUIRED 1912"
        lines={["W. VOYNICH, BOOK DEALER"]}
        size={46}
        titleSize={40}
        enter={card}
        from="left"
        pin={{ x: 790, y: 24 }}
      />
    </DeskStage>
  );
};
