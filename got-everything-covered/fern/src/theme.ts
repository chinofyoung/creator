import { loadFont as loadBaloo } from "@remotion/google-fonts/Baloo2";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

/** Display font: titles, name labels, captions. */
export const { fontFamily: displayFont } = loadBaloo("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

/** Body font: small UI text, notes. */
export const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

// "Why Does That Happen?" channel palette.
// Core: sky blue, sunshine yellow, deep ink. Fern gets leaf green; coral is the
// single warm accent. Use these and their listed tints/shades only.
export const colors = {
  // sky blue family
  sky: "#5bb8f5",
  skyLight: "#a9dbfb",
  skyPale: "#e4f4fe",
  skyDeep: "#2f8fd6",
  // sunshine yellow family
  sun: "#ffc531",
  sunLight: "#ffe08a",
  sunDeep: "#e8a400",
  // deep ink (outlines, text)
  ink: "#0d2a44",
  inkSoft: "#28496a",
  // leaf green family (Fern)
  leaf: "#3fa34d",
  leafLight: "#6cc477",
  leafDeep: "#2b7d37",
  // warm accent
  coral: "#ff6b57",
  coralLight: "#ff9c8c",
  coralDeep: "#d94a38",
  // neutrals
  white: "#ffffff",
  cream: "#fff8ea",
};

export const fadeInk = (alpha: number) => `rgba(13, 42, 68, ${alpha})`;
export const fadeWhite = (alpha: number) => `rgba(255, 255, 255, ${alpha})`;
