/**
 * Evidence print slots (frame coords). Each full-size image area is exactly 800 x 620 (w - 2*26 = 800,
 * h - 26 - 72 = 620), so the oakisland-* anchors map exactly via printPoint and built-in tags render
 * at their designed 42 px (>= 32 px).
 */
const SLOT = { w: 852, h: 718, border: 26, bottom: 72 } as const;

/**
 * Beat 2 Nova Scotia map, built-in dashed ring and HALIFAX / ATLANTIC tags on. At x 90 the HALIFAX tag
 * spans frame x ~604-806, y ~520-577; ATLANTIC x ~546-774, y ~838-895 (42 px): inside the safe area.
 */
export const MAP_PRINT = { ...SLOT, x: 90, y: 392, rot: -0.8 } as const;
export const MAP_LABEL = "EXHIBIT A · MAHONE BAY";

/** Beat 3 oak-and-hollow print (rests under the beat 4 shaft as it slides in). */
export const HOLLOW_PRINT = { ...SLOT, x: 100, y: 380, rot: 1.1 } as const;
export const HOLLOW_LABEL = "EXHIBIT B · THE HOLLOW";

/**
 * Beats 4-6 legendary log shaft. Sits high (like Ep07's radio print) so the stone print below clears
 * its label. Built-in depth tags 30/60/90 FT on: frame x ~212-330, y ~504-946, 42 px.
 * Label kept short so it ends before the stone print's left edge (x 500).
 */
export const SHAFT_PRINT = { ...SLOT, x: 92, y: 352, rot: -0.9 } as const;
export const SHAFT_LABEL = "EXHIBIT C · LEGEND";

/**
 * Beats 4-6 carved stone, a smaller print laid lower right over the shaft print's corner, below its
 * 90 ft slab. Image area 380 x 295 (800:620), so the stone's abstract marks stay unreadable at any size.
 */
export const STONE_PRINT = { x: 500, y: 945, w: 420, h: 386, border: 20, bottom: 71, rot: 2.2 } as const;
export const STONE_LABEL = "EXHIBIT D · LEGEND";

/** Beats 6 and 8 headframe-over-the-shaft print (rests under the beat 7 flooded print as it slides in). */
export const HEADFRAME_PRINT = { ...SLOT, x: 100, y: 372, rot: 1.0 } as const;
export const HEADFRAME_LABEL = "EXHIBIT E · THE MONEY PIT";

/** Beats 7 and 10 flooded-shaft print (no built-in tags or rings). */
export const FLOOD_PRINT = { ...SLOT, x: 94, y: 366, rot: -1.0 } as const;
export const FLOOD_LABEL = "EXHIBIT F · FLOODED";
