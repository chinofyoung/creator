import { loadFont as loadElite } from "@remotion/google-fonts/SpecialElite";
import { loadFont as loadStencil } from "@remotion/google-fonts/BigShouldersStencil";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";

/** Special Elite: typewriter labels. */
export const TYPE = loadElite().fontFamily;
/** Big Shoulders Stencil (use weight 800): titles and stamps. */
export const TITLE = loadStencil("normal", { weights: ["700", "800", "900"], subsets: ["latin"] }).fontFamily;
/** Oswald (use weight 700): caption pills. */
export const CAPTION = loadOswald("normal", { weights: ["600", "700"], subsets: ["latin"] }).fontFamily;
/** Permanent Marker: handwritten notes. */
export const MARKER = loadMarker().fontFamily;
