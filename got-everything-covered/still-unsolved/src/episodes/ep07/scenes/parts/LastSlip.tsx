import React from "react";
import { INK, PHOTO, Pin, RED, Sheet, Typed } from "../../../../kit";

/** The 8:43 log slip (frame coords), laid over the 7:42 slip in beat 7; rests in beat 8. */
export const LAST_SLIP = { x: 120, y: 1096, w: 800, h: 250, rot: 1.6 } as const;
const ENTRY = "8:43 AM · LINE 157 337";

/**
 * Pre-printed "ITASCA RADIO LOG · 2 JUL 1937" header (32 px, faint ink), then the typed entry
 * "8:43 AM · LINE 157 337" (60 px). `type` 0..1 types the entry; `pin` presses its pin in.
 */
export const LastSlip: React.FC<{ type?: number; pin?: number; caret?: boolean; lift?: number; transform?: string; opacity?: number }> = ({
  type = 1,
  pin = 1,
  caret = false,
  lift,
  transform,
  opacity,
}) => (
  <Sheet {...LAST_SLIP} color={PHOTO} shadow={lift} transform={transform} opacity={opacity}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
    <Typed text="ITASCA RADIO LOG · 2 JUL 1937" x={40} y={34} size={32} caret={false} color={INK} style={{ opacity: 0.6, letterSpacing: 1 }} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 86, height: 2, background: INK, opacity: 0.25 }} />
    <Typed text={ENTRY} x={40} y={118} size={60} progress={type} caret={caret} />
    <Pin x={LAST_SLIP.w - 60} y={24} size={30} progress={pin} />
  </Sheet>
);
