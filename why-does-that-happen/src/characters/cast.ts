// Per-character look for the human cast of "Why Does That Happen?".
// Clothing/props use the channel palette (theme.ts) and tonal shades of it;
// skin, hair and iris colors are the only exceptions.

export type CharacterId = "jess" | "max";

export type HairStyle = "puffs" | "swoosh";
export type TopStyle = "tee" | "overshirt" | "rashguard";
export type LegStyle = "pants" | "cargoShorts" | "swimShorts";

export type CastMember = {
  name: string;
  skin: string;
  skinShade: string;
  hair: string;
  hairShade: string;
  hairStyle: HairStyle;
  iris: string;
  topStyle: TopStyle;
  top: string; // main garment color
  topShade: string; // folds, hems
  accent: string; // trims, patches, cuffs
  accentShade: string;
  over?: string; // open overshirt color
  overShade?: string;
  sleeve: string; // arm/sleeve color
  shortSleeves: boolean;
  legStyle: LegStyle;
  pants: string;
  pantsShade: string;
  pantCuff?: string; // rolled-up cuff color
  socks?: string;
  shoes: string;
  shoeTrim: string;
  soles: string;
  highTops: boolean;
  /** Eye white radii (x, y) and iris radius at headScale 1. */
  eye: { rx: number; ry: number; iris: number };
  sunglassesOnHead?: boolean;
  /** Upper lashes at the outer eye corners. */
  lashes?: boolean;
  /** Body width multiplier: distinct silhouettes. */
  build: number;
  /** Arm length multiplier. */
  armLength?: number;
  /** Leg length multiplier (lankier silhouettes). */
  legLength?: number;
  /** Overall height multiplier. */
  height: number;
  /** Head size multiplier (about the neck) on top of `height`. */
  headScale: number;
  /** Frame offset so blinks/breathing don't sync across the cast. */
  animOffset: number;
  /** swimShorts: hem position as a fraction of the thigh (default 1.04 = just past the knee). */
  shortsLength?: number;
  /** Bare feet instead of shoes (swimwear). */
  barefoot?: boolean;
  /** rashguard: contrast stripe colour across the chest / down the sleeves. */
  stripe?: string;
};

/** Shared outline: deep ink. */
export const OUTLINE = "#0d2a44";
export const OUTLINE_W = 6;
/** Face-feature line weight (eyes, mouth, brows use this). */
export const FEATURE_W = 5;
/** Mouth interior (deep coral shade) and tongue (coral). */
export const MOUTH_DARK = "#7c2a22";
export const TONGUE = "#ff7d6b";
export const BLUSH = "#ff6b57";

export const cast: Record<CharacterId, CastMember> = {
  jess: {
    name: "Jess",
    skin: "#c98d63",
    skinShade: "#ad7149",
    hair: "#2a1a14",
    hairShade: "#4a3127",
    hairStyle: "puffs",
    iris: "#5b3620",
    topStyle: "tee",
    top: "#ff6b57", // coral
    topShade: "#d94a38",
    accent: "#ffc531", // sunshine yellow
    accentShade: "#e8a400",
    sleeve: "#ff6b57",
    shortSleeves: true,
    legStyle: "pants",
    pants: "#2f8fd6", // deep sky (denim)
    pantsShade: "#2577b5",
    pantCuff: "#a9dbfb",
    shoes: "#ffffff",
    shoeTrim: "#ff6b57",
    soles: "#e4f4fe",
    highTops: false,
    eye: { rx: 18.5, ry: 22, iris: 13 },
    lashes: true,
    build: 0.92,
    height: 0.84,
    headScale: 1.17,
    animOffset: 0,
  },
  max: {
    name: "Max",
    skin: "#f2c8a5",
    skinShade: "#dea67d",
    hair: "#8a4f2a",
    hairShade: "#6b3a1d",
    hairStyle: "swoosh",
    iris: "#2a6d9c",
    topStyle: "overshirt",
    top: "#fff8ea", // cream tee
    topShade: "#f0e2c8",
    accent: "#ffc531", // sun graphic
    accentShade: "#e8a400",
    over: "#5bb8f5", // open sky-blue overshirt
    overShade: "#2f8fd6",
    sleeve: "#5bb8f5",
    shortSleeves: false,
    legStyle: "cargoShorts",
    pants: "#e8a400", // deep sunshine cargo shorts
    pantsShade: "#c78c00",
    socks: "#ffffff",
    shoes: "#ff6b57",
    shoeTrim: "#ffffff",
    soles: "#ffffff",
    highTops: true,
    eye: { rx: 15.5, ry: 18, iris: 11 },
    sunglassesOnHead: true,
    build: 0.98,
    legLength: 1.14,
    armLength: 1.12,
    height: 1.1,
    headScale: 0.97,
    animOffset: 41,
  },
};

/**
 * Optional wardrobe overrides (pass as <Character outfit={...}/>). Modest
 * swimwear for pool episodes: rash guards, swim/board shorts, bare feet.
 */
export const SWIM_OUTFITS: Record<CharacterId, Partial<CastMember>> = {
  jess: {
    topStyle: "rashguard",
    top: "#ff6b57", // coral rash guard
    topShade: "#d94a38",
    stripe: "#ffc531",
    sleeve: "#ff6b57",
    shortSleeves: true,
    legStyle: "swimShorts",
    pants: "#2f8fd6", // deep-sky swim shorts
    pantsShade: "#2577b5",
    accent: "#ffc531",
    shortsLength: 0.72,
    barefoot: true,
  },
  max: {
    topStyle: "rashguard",
    top: "#5bb8f5", // sky rash guard, long sleeves
    topShade: "#2f8fd6",
    stripe: "#ffffff",
    sleeve: "#5bb8f5",
    shortSleeves: false,
    legStyle: "swimShorts",
    pants: "#ffc531", // sunshine board shorts
    pantsShade: "#e8a400",
    accent: "#ff6b57",
    shortsLength: 1.04,
    barefoot: true,
  },
};
