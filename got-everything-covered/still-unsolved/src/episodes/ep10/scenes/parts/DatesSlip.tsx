import React from "react";
import { PHOTO, Pin, Sheet, Typed } from "../../../../kit";
import { MarkerUnderline } from "./Underline";

/** The "1861 · 1866 · 1909 · …" slip (frame coords), below the headframe print. */
export const DATES_SLIP = { x: 120, y: 1150, w: 720, h: 116, rot: -1.4 } as const;
const DATES = "1861 · 1866 · 1909 · …";
const SIZE = 50;
// Special Elite advance ~0.56 em: 22 chars at 50 px is ~616 px.
const TEXT_W = DATES.length * SIZE * 0.56;

/** `type` types the dates; `under` draws the red marker underline beneath them ("crew after crew"). */
export const DatesSlip: React.FC<{ type?: number; pin?: number; under?: number; caret?: boolean; lift?: number; transform?: string; opacity?: number }> = ({
  type = 1,
  pin = 1,
  under = 1,
  caret = false,
  lift,
  transform,
  opacity,
}) => (
  <Sheet {...DATES_SLIP} color={PHOTO} shadow={lift} transform={transform} opacity={opacity}>
    <Typed text={DATES} x={36} y={26} size={SIZE} progress={type} caret={caret} />
    <MarkerUnderline x={36} y={26 + SIZE * 1.18} w={TEXT_W} progress={under} />
    <Pin x={DATES_SLIP.w - 44} y={20} size={30} progress={pin} />
  </Sheet>
);
