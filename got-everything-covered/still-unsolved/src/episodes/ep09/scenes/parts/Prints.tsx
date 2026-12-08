/**
 * Evidence print slots (frame coords). Each image area is exactly 800 x 620 (w - 2*26 = 800,
 * h - 26 - 72 = 620), so the kryptos-* anchors (fractions of 800 x 620) map 1:1 via printPoint and
 * overlays drawn in a 0 0 800 620 viewBox line up with the art.
 */
const SLOT = { w: 852, h: 718, border: 26, bottom: 72 } as const;

/** Beats 2-3 courtyard screen print (rests under the letter print as it slides in). */
export const COURTYARD_PRINT = { ...SLOT, x: 92, y: 372, rot: -1.0 } as const;
export const COURTYARD_LABEL = "EXHIBIT A · KRYPTOS, LANGLEY";

/** Beat 3 letter-texture close-up (rests under beat 4). */
export const LETTERS_PRINT = { ...SLOT, x: 100, y: 384, rot: 0.8 } as const;
export const LETTERS_LABEL = "EXHIBIT B · THE CUT LETTERS";

/** Beat 4 cipher desk (rests under beats 5-6). */
export const DESK_PRINT = { ...SLOT, x: 88, y: 364, rot: -1.1 } as const;
export const DESK_LABEL = "EXHIBIT C · CODE DESIGN";

/**
 * Beat 6 letterbox prints: image area ~808 x 448 (border 26, no label strip); the 800 x 620 scenes
 * slice-fill it (about 86 px cropped top and bottom). Stacked, the two cover the resting desk print
 * and slips once both have landed. Spade top, tomb below.
 */
const WIDE = { w: 860, h: 500, border: 26 } as const;
export const SPADE_PRINT = { ...WIDE, x: 80, y: 352, rot: -1.2 } as const;
// Tomb print is a little larger (872 x 520) so its edges fully hide the beat 5 slips beneath.
export const TOMB_PRINT = { ...WIDE, w: 872, h: 520, x: 84, y: 840, rot: 1.0 } as const;

/** Beat 7 K4 close-up (rests under beat 8). Same 800 x 620 image area as the letter print. */
export const K4_PRINT = { ...SLOT, x: 94, y: 380, rot: -0.7 } as const;
export const K4_LABEL = "EXHIBIT D · PASSAGE K4";

/**
 * Beat 8 Berlin clock: full width over the K4 print (image 808 x 542; the 800 x 620 scene slice-fills it,
 * ~42 px cropped top and bottom, orbit model still in). The clue slips cover the K4 print's foot below it.
 */
export const CLOCK_PRINT = { w: 860, h: 640, border: 26, bottom: 72, x: 90, y: 346, rot: -1.2 } as const;
export const CLOCK_LABEL = "EXHIBIT E · BERLIN CLOCK";

/**
 * Beat 10 archive shelves: a slightly shorter print (image 800 x 562; the scene slice-fills it at 1:1,
 * ~29 px cropped top and bottom), leaving the folder below for the slip, the marker note and the stamp.
 * The built-in "SANBORN PAPERS" tag stays 42 px (1:1) and inside the crop.
 */
export const ARCHIVE_PRINT = { ...SLOT, h: 660, x: 98, y: 356, rot: 0.9 } as const;
export const ARCHIVE_LABEL = "EXHIBIT F · ARCHIVED PAPERS";
