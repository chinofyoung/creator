// Pip's expressions, ported from EXPR in D/generators/pip-gen.py (keep in sync).

export type Expr = "curious" | "amazed" | "giggling" | "worried" | "thinking" | "happy" | "neutral";
export type EyeType = "open" | "wide" | "happy" | "squeeze" | "half";
export type Gape = "smile" | "frown" | "flat" | null;

/** dy: brow raise (negative = up); tilt: deg, > 0 = inner end up (worried), < 0 = inner end down. */
export type Brow = { dy: number; tilt: number };

export type PipExpression = {
  eyes: EyeType;
  /** left brow (and the right one too, unless browR is given) */
  brows: Brow;
  /** right brow when the two differ (curious, thinking) */
  browR?: Brow;
  /** resting beak opening 0..1 (the `mouth` prop overrides it while Pip speaks) */
  beakBase: number;
  /** pupil offset for open / half eyes (sheet units) */
  look: [number, number];
  /** little corner-of-beak line */
  gape: Gape;
  /** blush opacity */
  blush: number;
  /** default head tilt, deg */
  tilt: number;
  /** eye size multiplier */
  eyeScale: number;
};

const base = { look: [0, 0] as [number, number], gape: null, blush: 0.5, tilt: 0, eyeScale: 1 };

export const PIP_EXPR: Record<Expr, PipExpression> = {
  neutral: { ...base, eyes: "open", brows: { dy: 0, tilt: 0 }, beakBase: 0 },
  happy: { ...base, eyes: "happy", brows: { dy: -3, tilt: 4 }, beakBase: 0.5, gape: "smile", blush: 0.7 },
  curious: {
    ...base,
    eyes: "open",
    look: [2, -1],
    brows: { dy: -1, tilt: 0 },
    browR: { dy: -7, tilt: -10 },
    beakBase: 0,
    tilt: 14,
  },
  amazed: { ...base, eyes: "wide", brows: { dy: -8, tilt: 8 }, beakBase: 1 },
  giggling: {
    ...base,
    eyes: "squeeze",
    brows: { dy: -3, tilt: 10 },
    beakBase: 0.75,
    gape: "smile",
    blush: 0.8,
    tilt: -12,
  },
  worried: {
    ...base,
    eyes: "open",
    look: [-2, 1],
    brows: { dy: -6, tilt: 30 },
    beakBase: 0.3,
    gape: "frown",
    eyeScale: 1.08,
  },
  thinking: {
    ...base,
    eyes: "half",
    look: [3, -3],
    brows: { dy: 1, tilt: -6 },
    browR: { dy: -7, tilt: 10 },
    beakBase: 0,
    gape: "flat",
    tilt: -6,
  },
};

export const PIP_EXPRS = Object.keys(PIP_EXPR) as Expr[];
