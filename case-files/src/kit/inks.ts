// Still Unsolved: noir inks, frame size, safe area and a deterministic rng.
// RED is the only accent: string, pins, stamps, marker notes, caption keyword.

export const INK = "#121417"; // desk / ink
export const SLATE = "#1c2530"; // deep navy shadow, photo darks
export const SLATE_MID = "#3d4b5a"; // photo mid-tone
export const FOG = "#8e9ba6"; // cold blue-grey: fog, sea haze
export const MANILA = "#e6d8b8"; // folder / paper
export const MANILA_SHADE = "#c8b48a"; // folder edge / crease
export const PHOTO = "#efe9dc"; // aged photo off-white
export const RED = "#b0261c"; // evidence red (sparingly)

export const W = 1080;
export const H = 1920;

/** Type must stay inside: y >= top, y <= bottom, x <= right. */
export const SAFE = { top: 154, bottom: 1498, right: 950, left: 130 } as const;

export const rng = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
