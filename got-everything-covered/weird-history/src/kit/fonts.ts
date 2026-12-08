import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";

export const titleFont: string = loadAnton().fontFamily;
export const bodyFont: string = loadOswald("normal", { weights: ["500", "700"] }).fontFamily;
