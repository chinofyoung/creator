import React from "react";
import { DeskStage, GLYPH_LINE_WORD, GlyphLine, MarkerCircle, MarkerNote, Pin, Print, printPoint, progressAt, rotPt } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

// Image area 880 x 682 (= 800:620, so GLYPH_LINE_WORD maps exactly); label margin 72.
const PR = { x: 74, y: 372, w: 932, h: 780, rot: -1, border: 26, bottom: 72 };
const IW = PR.w - 2 * PR.border;
const IH = PR.h - PR.border - PR.bottom;

/** The circled word is fully written at reveal ~0.4; the red marks wait for this. */
const WORD_WRITTEN = 0.45;
/** Scratch clip is 45 frames: the glyphs write on across it. */
const WRITE_SPAN = 45;

/**
 * Beat 4: the close-up glyph print slides in (paper cue) on vellum that is still blank. On "writing"
 * (scratch cue) four rows of invented script write on stroke by stroke. On "no one recognizes" a red
 * pin presses into the print (pin cue) and the red marker circles one word, then writes a "?" above
 * it, both only after the word is written. Caption keyword ALPHABET.
 */
export const Beat04Alphabet: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(4, "paper"); // 0
  const scratch = sfxLocal(4, "scratch"); // 21
  const pin = sfxLocal(4, "pin"); // 63
  const enter = progressAt(f, paper, 22);
  const reveal = progressAt(f, scratch, WRITE_SPAN);
  const marks = reveal >= WORD_WRITTEN && f >= pin;
  const circle = marks ? progressAt(f, pin + 1, 18) : 0;
  const note = marks ? progressAt(f, pin + 17, 12) : 0;
  const [wx, wy] = printPoint(PR, GLYPH_LINE_WORD.x, GLYPH_LINE_WORD.y);
  const rx = (GLYPH_LINE_WORD.w * IW) / 2 + 26;
  const ry = (GLYPH_LINE_WORD.h * IH) / 2 + 18;
  const [px, py] = rotPt([PR.x + PR.w / 2, PR.y + 18], [PR.x + PR.w / 2, PR.y + PR.h / 2], PR.rot);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 820 }} seed={3.7} push={0.045}>
      <DeskBase />
      <Print {...PR} enter={enter} from="left" label="EXHIBIT B · FOLIO DETAIL" scene={<GlyphLine reveal={reveal} />} />
      {enter >= 1 ? <Pin x={px} y={py} progress={progressAt(f, pin - 3, 4)} /> : null}
      <MarkerCircle x={wx} y={wy} rx={rx} ry={ry} rot={PR.rot - 4} progress={circle} strokeWidth={9} seed={2} />
      {/* in the gap of the row above, just right of centre, so it clears the glyphs */}
      <MarkerNote text="?" x={wx + 68} y={wy - ry - 145} size={96} rot={6} progress={note} />
    </DeskStage>
  );
};
