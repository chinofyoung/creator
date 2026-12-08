import React from "react";
import { CrownLetter, DeskStage, MarkerNote, Pin, PHOTO, Print, progressAt, Sheet } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

// Image area 868 x 682 (~1.27:1); label margin 72.
const PR = { x: 60, y: 370, w: 920, h: 780, rot: 1.2, border: 26, bottom: 72 };
const SUM = "…600 DUCATS…";

/** The letter's faded line, typed: unrevealed characters stay as no-break spaces so the centred line holds still. */
const typedSum = (p: number) => {
  const n = Math.round(Math.max(0, Math.min(1, p)) * SUM.length);
  return SUM.slice(0, n) + " ".repeat(SUM.length - n);
};

/**
 * Beat 6: an old letter print slides in (paper cue), its cursive lines unreadable, with a slate crown
 * seal. The typewriter cue types the one faded line, "…600 DUCATS…". On "a fortune" a slip drops in, is
 * pinned at its left corner (pin cue, clear of the "?") and the red marker writes "LEGEND?" on it: the story is only said, not proven.
 */
export const Beat06Emperor: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(6, "paper"); // 0
  const tw = sfxLocal(6, "typewriter"); // 27
  const pin = sfxLocal(6, "pin"); // 60
  const enter = progressAt(f, paper, 24);
  const sum = progressAt(f, tw, 26);
  const drop = progressAt(f, pin - 10, 10);
  const note = progressAt(f, pin - 1, 14);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.2}>
      <DeskBase />
      <Print {...PR} enter={enter} from="right" pin={{ x: 460, y: 18 }} label="LETTER · 1665/66" scene={<CrownLetter text={typedSum(sum)} />} />
      {drop > 0 ? (
        <Sheet
          x={470}
          y={1168}
          w={450}
          h={150}
          rot={-4}
          color={PHOTO}
          transform={`translateY(${(1 - drop) * -50}px)`}
          opacity={Math.min(1, drop * 4)}
          shadow={1 + (1 - drop)}
        >
          <MarkerNote text="LEGEND?" x={54} y={22} size={84} rot={-3} progress={note} />
          <Pin x={24} y={22} size={30} progress={progressAt(f, pin - 3, 4)} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
