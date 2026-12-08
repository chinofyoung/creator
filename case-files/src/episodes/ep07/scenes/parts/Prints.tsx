/**
 * Evidence print slots (frame coords). Each image area is exactly 800 x 620 (w - 2*26 = 800,
 * h - 26 - 72 = 620), so the earhart-* anchors map exactly via printPoint and the built-in map tags
 * render at their designed 38 px (>= 32 px).
 */
const SLOT = { w: 852, h: 718, border: 26, bottom: 72 } as const;

/**
 * Beats 2-3 world route map. x 80 keeps the built-in HOWLAND tag (right edge 786 of 800 in the box)
 * at frame x ~ 893, inside the 915 camera-safe line; the LAE tag sits at x ~ 671-762.
 */
export const MAP_PRINT = { ...SLOT, x: 80, y: 396, rot: -0.8 } as const;
export const MAP_LABEL = "EXHIBIT A · ROUTE, 1937";

/** Beat 4 Howland print (rests under beat 5). */
export const HOWLAND_PRINT = { ...SLOT, x: 104, y: 380, rot: 1.1 } as const;
export const HOWLAND_LABEL = "EXHIBIT B · HOWLAND ISLAND";

/** Beat 5 Itasca print (rests under beat 6). */
export const ITASCA_PRINT = { ...SLOT, x: 86, y: 392, rot: -1.3 } as const;
export const ITASCA_LABEL = "EXHIBIT C · USCGC ITASCA";

/** Beat 6 radio print (rests in beat 7). Sits high so the log slip below clears its exhibit label. */
export const RADIO_PRINT = { ...SLOT, x: 96, y: 352, rot: 0.9 } as const;
export const RADIO_LABEL = "EXHIBIT D · RADIO, 2 JUL 1937";

/** Beat 8 search seaplane print (over the dimmed radio print). */
export const SEARCH_PRINT = { ...SLOT, x: 104, y: 372, rot: 1.0 } as const;
export const SEARCH_LABEL = "EXHIBIT E · SEARCH, JULY 1937";

/** Beat 10 sonar strip print. */
export const SONAR_PRINT = { ...SLOT, x: 92, y: 384, rot: -0.9 } as const;
export const SONAR_LABEL = "EXHIBIT F · SONAR, 2024";
