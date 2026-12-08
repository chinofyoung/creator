import React from "react";
import { PHOTO, Pin, RED, Sheet, slideIn, SlideFrom, Stamp, Typed } from "../../../../kit";

export const SLIP_W = 270;
export const SLIP_H = 250;
type Slip = { x: number; y: number; rot: number; k: string; from: SlideFrom; stamp: { x: number; y: number; rot: number } };

/**
 * Three passage slips "K1", "K2", "K3" in a row under the cipher desk print's exhibit label (frame coords).
 * Each SOLVED stamp sits at a different height and tilt so the rapid triple reads as three hits.
 * Stamp 44 px is ~214 px wide settled; at dropScale 1.3 its half-width is ~140, so the rightmost
 * stamp (centre x ~ 610 + 150 = 760) spans to ~900 at the top of its drop: >= 20 px clear of x 950.
 */
export const SLIPS: Slip[] = [
  { x: 92, y: 1094, rot: -2.2, k: "K1", from: "left", stamp: { x: 132, y: 194, rot: -11 } },
  { x: 356, y: 1082, rot: 1.4, k: "K2", from: "bottom", stamp: { x: 140, y: 210, rot: -4 } },
  { x: 610, y: 1098, rot: -1.0, k: "K3", from: "right", stamp: { x: 150, y: 188, rot: -13 } },
];

/** One pinned passage slip. `enter` slides it in, `pin` presses its pin, `stamp` drops its SOLVED stamp. */
export const PassageSlip: React.FC<{ s: Slip; enter?: number; pin?: number; stamp?: number }> = ({ s, enter = 1, pin = 1, stamp = 1 }) => {
  if (enter <= 0) return null;
  const m = slideIn(enter, s.from, 420);
  return (
    <Sheet x={s.x} y={s.y} w={SLIP_W} h={SLIP_H} rot={s.rot} color={PHOTO} shadow={m.lift} transform={m.transform} opacity={m.opacity}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
      <Typed text="PASSAGE" x={30} y={36} size={32} caret={false} style={{ letterSpacing: 3 }} />
      <Typed text={s.k} x={30} y={66} size={88} caret={false} />
      <Pin x={SLIP_W / 2 + 40} y={22} size={30} progress={pin} />
      <Stamp x={s.stamp.x} y={s.stamp.y} text="SOLVED" size={44} rot={s.stamp.rot} dropScale={1.3} progress={stamp} />
    </Sheet>
  );
};
