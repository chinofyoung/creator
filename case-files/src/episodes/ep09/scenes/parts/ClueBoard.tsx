import React from "react";
import { BerlinClock, MarkerNote, PHOTO, Pin, Print, RED, RedString, rotPt, Sheet, slideIn, SlideFrom, Typed } from "../../../../kit";
import { CLOCK_LABEL, CLOCK_PRINT } from "./Prints";

type Clue = { x: number; y: number; w: number; rot: number; word: string; year: string; from: SlideFrom };
const SLIP_H = 140;
/**
 * The four clue slips in a 2 x 2 grid under the Berlin clock print, pinned in the order released and laid
 * round the grid so the string never crosses a word: BERLIN (top left), CLOCK (top right), NORTHEAST
 * (bottom right), EAST (bottom left). Row 1 overlaps the K4 print's foot so none of it shows between the
 * slips. Typed words only; they are clues to K4's plaintext and are never placed in any ciphertext.
 * Right edges <= 940 (no type past ~760).
 */
export const CLUES: Clue[] = [
  { x: 84, y: 990, w: 436, rot: -1.4, word: "BERLIN", year: "CLUE · 2010", from: "left" },
  { x: 500, y: 984, w: 440, rot: 1.1, word: "CLOCK", year: "CLUE · 2014", from: "right" },
  { x: 520, y: 1146, w: 410, rot: -1.2, word: "NORTHEAST", year: "CLUE · 2020", from: "right" },
  { x: 100, y: 1140, w: 400, rot: 1.0, word: "EAST", year: "CLUE · 2020", from: "left" },
];
const PIN_DX = 46; // pins near each slip's top-right corner, on the red bar
/** Pin point of each slip in frame coords (rotated with the slip). */
export const CLUE_PINS: [number, number][] = CLUES.map((c) => rotPt([c.x + c.w - PIN_DX, c.y + 16], [c.x + c.w / 2, c.y + SLIP_H / 2], c.rot));

export type ClueState = { clock?: number; slips?: number[]; pins?: number[]; string?: number; note?: number; drift?: number };

/**
 * Beat 8-9 board: the Berlin world-clock print (slides in with `clock`), the four clue slips (`slips[i]`
 * slides slip i in, `pins[i]` presses its pin), red string joining them in order (`string` 0..1) and the
 * red marker note "WHAT DO THEY MEAN?" on the folder under them (`note`). Defaults: everything at rest.
 */
export const ClueBoard: React.FC<ClueState> = ({ clock = 1, slips = [1, 1, 1, 1], pins = [1, 1, 1, 1], string = 1, note = 1, drift = 1 }) => (
  <>
    <Print {...CLOCK_PRINT} enter={clock} from="right" pin={{ x: 430, y: 16 }} label={CLOCK_LABEL} scene={<BerlinClock drift={drift} />} />
    {CLUES.map((c, i) => {
      const e = slips[i] ?? 1;
      if (e <= 0) return null;
      const m = slideIn(e, c.from, 420);
      return (
        <Sheet key={c.word} x={c.x} y={c.y} w={c.w} h={SLIP_H} rot={c.rot} color={PHOTO} shadow={m.lift} transform={m.transform} opacity={m.opacity}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
          <Typed text={c.year} x={30} y={26} size={32} caret={false} style={{ letterSpacing: 2 }} />
          <Typed text={c.word} x={30} y={64} size={56} caret={false} />
          <Pin x={c.w - PIN_DX} y={16} size={30} progress={pins[i] ?? 1} />
        </Sheet>
      );
    })}
    <RedString pts={CLUE_PINS} sag={22} progress={string} />
    <MarkerNote text="WHAT DO THEY MEAN?" x={160} y={1304} size={50} rot={-2} progress={note} />
  </>
);
