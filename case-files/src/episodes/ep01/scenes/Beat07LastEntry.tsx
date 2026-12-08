import React from "react";
import { DeskStage, EmptyDeck, IndexCard, MarkerNote, Pin, Print, progressAt, RedString, Stamp } from "../../../kit";
import { BeatProps, chunkLocal, sfxLocal } from "../timeline";
import { DeskBase, rotPt } from "./parts/DeskBase";

// The empty-deck print from beat 6, now smaller and pinned top-right; the log card rests below it.
const DECK = { x: 430, y: 372, w: 490, h: 420, rot: 2.5 };
const CARD = { x: 80, y: 850, w: 830, h: 420, rot: -2 };
const CARD_PIN: [number, number] = [740, 26]; // card coords
const DECK_PIN: [number, number] = [DECK.w / 2, 18]; // print coords

const LINES = ["25 NOV 1872 · 8 A.M.", "6 MILES OFF SANTA MARIA"];

const framePt = (box: { x: number; y: number; w: number; h: number; rot: number }, p: [number, number]) =>
  rotPt([box.x + p[0], box.y + p[1]], [box.x + box.w / 2, box.y + box.h / 2], box.rot);

/**
 * Beat 7: the ship's log card, already on the folder, types its last entry (typewriter cue at 0).
 * LAST ENTRY is stamped on it (stamp cue). On "nine days" the marker writes "9 DAYS"; then red
 * string runs from the card to the empty-deck print and is pinned there (pin cue).
 */
export const Beat07LastEntry: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(7, "typewriter"); // 0
  const stamp = sfxLocal(7, "stamp"); // 30
  const pin = sfxLocal(7, "pin"); // 74
  const type = progressAt(f, tw, Math.max(12, stamp - tw - 4));
  const stampP = progressAt(f, stamp - 7, 12); // impact at progress 0.6 -> on the cue
  // "nine days" sits in the second half of chunk 0 ("The last log entry was nine days earlier.")
  const days = progressAt(f, Math.max(stamp + 10, chunkLocal(7, 0) + 46), 14);
  const string = progressAt(f, pin - 14, 14);
  const from = framePt(CARD, CARD_PIN);
  const to = framePt(DECK, DECK_PIN);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={6.3}>
      <DeskBase />
      <Print {...DECK} label="EXHIBIT B" scene={<EmptyDeck drift={0.5 + (0.5 * f) / d} />} />
      <IndexCard
        {...CARD}
        title="SHIP'S LOG · MARY CELESTE"
        lines={LINES}
        size={50}
        titleSize={36}
        typeProgress={type}
        pin={{ x: CARD_PIN[0], y: CARD_PIN[1] }}
      >
        <Stamp x={560} y={318} text="LAST ENTRY" size={66} rot={-7} progress={stampP} />
      </IndexCard>
      <MarkerNote text="9 DAYS" x={82} y={610} size={88} rot={-9} progress={days} />
      <RedString from={from} to={to} sag={40} progress={string} />
      <Pin x={to[0]} y={to[1]} size={34} progress={progressAt(f, pin - 3, 5)} />
    </DeskStage>
  );
};
