/**
 * Evidence print slots (frame coords). Each image area is exactly 800 x 620 (w - 2*26 = 800,
 * h - 26 - 72 = 620), so the intrusion-* anchors map exactly via printPoint.
 */
const SLOT = { w: 852, h: 718, border: 26, bottom: 72 } as const;

/** Beat 2 skyline print (rests under beat 3). Built-in TV ANTENNAS tag is on here (42 px at 800 wide). */
export const SKYLINE_PRINT = { ...SLOT, x: 80, y: 396, rot: -0.8 } as const;
export const SKYLINE_LABEL = "EXHIBIT A · CHICAGO, 1987";

/** Beat 3 news-desk TV print (rests under beat 4, screen black). */
export const NEWS_PRINT = { ...SLOT, x: 104, y: 380, rot: 1.1 } as const;
export const NEWS_LABEL = "EXHIBIT B · NINE O'CLOCK NEWS";

/** Beat 4 blank-figure TV print (rests under beat 5). */
export const FIGURE_PRINT = { ...SLOT, x: 86, y: 392, rot: -1.3 } as const;
export const FIGURE_LABEL = "EXHIBIT C · THE INTRUSION";

/** Beat 5 control-room rack print (rests under beat 6). */
export const RACK_PRINT = { ...SLOT, x: 96, y: 372, rot: 0.9 } as const;
export const RACK_LABEL = "EXHIBIT D · CONTROL ROOM";

/** Beat 6 living-room print (rests in beat 7). Sits high so the small print + tag below clear its label. */
export const LIVING_PRINT = { ...SLOT, x: 96, y: 352, rot: -0.8 } as const;
export const LIVING_LABEL = "EXHIBIT E · SECOND STATION";

/**
 * Beat 6: the beat 4 blank-figure print, small, parked lower right (image area 226 x 174 ~ 800:620, so
 * printPoint maps). The red string runs from its top border up to the living-room TV; parked right so
 * the string clears the big print's exhibit label (text spans x ~150-560).
 */
export const FIGURE_SMALL = { x: 650, y: 1140, w: 262, h: 210, rot: 4, border: 18 } as const;

/** Tube centres (fractions of the 800 x 620 box) used as string ends. */
export const FIGURE_PIN = { x: 0.5, y: -0.05 }; // on the small print's top border (no pin on the figure)
export const LIVING_TV = { x: 0.66, y: 0.37 }; // top of LivingRoomTv's small set's tube

/** Beat 7 broadcast-tower print (rests under beat 8). */
export const TOWER_PRINT = { ...SLOT, x: 92, y: 376, rot: 1.0 } as const;
export const TOWER_LABEL = "EXHIBIT F · WTTW TRANSMITTER";

/** Beat 8 rooftop microwave-dish print (rests under beat 9's memo). */
export const MICRO_PRINT = { ...SLOT, x: 100, y: 368, rot: -1.0 } as const;
export const MICRO_LABEL = "EXHIBIT G · MICROWAVE LINK";
