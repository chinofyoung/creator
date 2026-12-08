import { Pt } from "./shared";
import { ArmSpec } from "./human";
import { mix, mixPt, smooth } from "./medieval";

/**
 * Pose keys for ItalianSoldier (Ep 5). Figure-local units, ground at y=0, facing +x.
 * Arms and the spear live in the upper-body frame: translate(bx,by) then rotate(lean) about the hip.
 */

export type SoldierPose = "stand" | "march" | "tiptoe" | "carryBucket" | "charge" | "cheer" | "sit" | "herald";

export const HIP_Y = -112;
export const SH: Pt = [30, -196];
export const HEAD: Pt = [0, -250];
export const THIGH = 51;
export const SHIN = 51;
export const ANKLE_Y = -12;
/** Seat height of the "sit" pose at scale 1 (top of the stone block, or a well rim). */
export const SOLDIER_SEAT_Y = -56;

/** A spear in the hand: grip point, angle from vertical (0 = tip up, +90 = tip toward +x), shaft lengths each side of the grip. */
export type SpearSpec = { grip: Pt; deg: number; up: number; down: number };

export type SoldierKey = {
  bx: number;
  by: number;
  lean: number;
  headRot: number;
  ankB: Pt;
  ankF: Pt;
  footB: number;
  footF: number;
  bendB: 1 | -1;
  bendF: 1 | -1;
  kneeB?: Pt;
  kneeF?: Pt;
  armB: ArmSpec;
  armF: ArmSpec;
  /** "slung" = carried diagonally across the back; null = no spear. */
  spear: SpearSpec | "slung" | null;
};

const mixArm = (a: ArmSpec, b: ArmSpec, t: number): ArmSpec => ({
  elbow: mixPt(a.elbow, b.elbow, t),
  hand: mixPt(a.hand, b.hand, t),
  shape: t < 0.5 ? a.shape : b.shape,
  handDeg: a.handDeg !== undefined && b.handDeg !== undefined ? mix(a.handDeg, b.handDeg, t) : a.handDeg ?? b.handDeg,
});

const mixSpear = (a: SoldierKey["spear"], b: SoldierKey["spear"], t: number): SoldierKey["spear"] => {
  if (a && b && a !== "slung" && b !== "slung") {
    return { grip: mixPt(a.grip, b.grip, t), deg: mix(a.deg, b.deg, t), up: mix(a.up, b.up, t), down: mix(a.down, b.down, t) };
  }
  return t < 0.5 ? a : b;
};

const mixKey = (a: SoldierKey, b: SoldierKey, t: number): SoldierKey => ({
  bx: mix(a.bx, b.bx, t),
  by: mix(a.by, b.by, t),
  lean: mix(a.lean, b.lean, t),
  headRot: mix(a.headRot, b.headRot, t),
  ankB: mixPt(a.ankB, b.ankB, t),
  ankF: mixPt(a.ankF, b.ankF, t),
  footB: mix(a.footB, b.footB, t),
  footF: mix(a.footF, b.footF, t),
  bendB: t < 0.5 ? a.bendB : b.bendB,
  bendF: t < 0.5 ? a.bendF : b.bendF,
  kneeB: a.kneeB && b.kneeB ? mixPt(a.kneeB, b.kneeB, t) : undefined,
  kneeF: a.kneeF && b.kneeF ? mixPt(a.kneeF, b.kneeF, t) : undefined,
  armB: mixArm(a.armB, b.armB, t),
  armF: mixArm(a.armF, b.armF, t),
  spear: mixSpear(a.spear, b.spear, t),
});

/** Swap the legs of a key (the second half of a stride); `armB` swings to `swing`. */
const swapLegs = (k: SoldierKey, armB?: ArmSpec): SoldierKey => ({
  ...k,
  ankB: k.ankF,
  ankF: k.ankB,
  footB: k.footF,
  footF: k.footB,
  bendB: k.bendF,
  bendF: k.bendB,
  armB: armB ?? k.armB,
});

/** Interpolate a 4-key loop at phase 0..1. */
const loop4 = (keys: SoldierKey[], phase: number) => {
  const p = (((phase % 1) + 1) % 1) * keys.length;
  const i = Math.floor(p);
  return mixKey(keys[i], keys[(i + 1) % keys.length], smooth(p - i));
};

const STAND: SoldierKey = {
  bx: 0,
  by: 0,
  lean: 0,
  headRot: 0,
  ankB: [-18, ANKLE_Y],
  ankF: [18, ANKLE_Y],
  footB: 0,
  footF: 0,
  bendB: -1,
  bendF: -1,
  armB: { elbow: [-40, -152], hand: [-36, -114], shape: "fist" },
  armF: { elbow: [52, -158], hand: [58, -130], shape: "grip", handDeg: -90 },
  spear: { grip: [58, -130], deg: 0, up: 270, down: 126 },
};

// March: proud, chest out, spear sloped on the shoulder, the free arm swinging high.
const MARCH_A: SoldierKey = {
  ...STAND,
  by: 2,
  lean: -2,
  headRot: -4,
  ankB: [-38, ANKLE_Y],
  ankF: [38, ANKLE_Y],
  footB: 18,
  footF: -14,
  armB: { elbow: [6, -158], hand: [32, -128], shape: "fist" },
  armF: { elbow: [52, -160], hand: [40, -200], shape: "grip", handDeg: -60 },
  spear: { grip: [40, -200], deg: -32, up: 290, down: 96 },
};
const MARCH_PASS: SoldierKey = {
  ...MARCH_A,
  by: -6,
  ankB: [12, -52],
  ankF: [-2, ANKLE_Y],
  footB: 10,
  footF: 0,
  armB: { elbow: [-22, -154], hand: [-14, -116], shape: "fist" },
};
const MARCH_ARM_BACK: ArmSpec = { elbow: [-50, -152], hand: [-66, -124], shape: "fist" };
const MARCH_KEYS = [MARCH_A, MARCH_PASS, swapLegs(MARCH_A, MARCH_ARM_BACK), swapLegs(MARCH_PASS)];

// Tiptoe: hunched over, high knees, on the toes, both hands up like paws.
const TIPTOE_A: SoldierKey = {
  bx: -4,
  by: -6,
  lean: 24,
  headRot: -18,
  ankB: [-40, -18],
  ankF: [40, -66],
  footB: 46,
  footF: 30,
  bendB: -1,
  bendF: -1,
  armB: { elbow: [24, -172], hand: [52, -204], shape: "open", handDeg: 70 },
  armF: { elbow: [56, -176], hand: [84, -196], shape: "open", handDeg: 70 },
  spear: "slung",
};
const TIPTOE_MID: SoldierKey = {
  ...TIPTOE_A,
  by: -4,
  ankB: [-24, -18],
  ankF: [20, -18],
  footB: 46,
  footF: 46,
  armB: { elbow: [26, -168], hand: [54, -196], shape: "open", handDeg: 74 },
  armF: { elbow: [58, -172], hand: [86, -188], shape: "open", handDeg: 74 },
};
const TIPTOE_KEYS = [TIPTOE_A, TIPTOE_MID, swapLegs(TIPTOE_A), TIPTOE_MID];

// Carry the bucket: tiptoeing off with it held high over the helmet in both hands.
/** Where the carried bucket's base sits in "carryBucket" (upper-body frame), and its scale relative to the soldier. */
export const CARRY_BUCKET: Pt = [19, -318];
export const CARRY_BUCKET_SCALE = 0.62;
const CARRY_A: SoldierKey = {
  ...TIPTOE_A,
  by: -8,
  lean: 6,
  headRot: -4,
  ankF: [32, -58],
  armB: { elbow: [-40, -262], hand: [-12, -350], shape: "grip", handDeg: -60 },
  armF: { elbow: [72, -262], hand: [50, -350], shape: "grip", handDeg: -120 },
};
const CARRY_MID: SoldierKey = { ...TIPTOE_MID, lean: 6, headRot: -4, armB: CARRY_A.armB, armF: CARRY_A.armF };
const CARRY_KEYS = [CARRY_A, CARRY_MID, swapLegs(CARRY_A), CARRY_MID];

// Charge: running hard, spear levelled forward in both hands.
const CHARGE_GRIP: Pt = [64, -172];
const CHARGE_DEG = 82;
const chargeBack: Pt = [CHARGE_GRIP[0] - 84 * Math.sin((CHARGE_DEG * Math.PI) / 180), CHARGE_GRIP[1] + 84 * Math.cos((CHARGE_DEG * Math.PI) / 180)];
const CHARGE_A: SoldierKey = {
  bx: 8,
  by: 0,
  lean: 16,
  headRot: -10,
  ankB: [-58, -34],
  ankF: [44, ANKLE_Y],
  footB: 40,
  footF: -10,
  bendB: -1,
  bendF: -1,
  armB: { elbow: [-36, -146], hand: chargeBack, shape: "grip", handDeg: -8 },
  armF: { elbow: [40, -146], hand: CHARGE_GRIP, shape: "grip", handDeg: -8 },
  spear: { grip: CHARGE_GRIP, deg: CHARGE_DEG, up: 280, down: 150 },
};
const CHARGE_PASS: SoldierKey = { ...CHARGE_A, by: -14, ankB: [14, -70], ankF: [-10, -22], footB: 10, footF: 20 };
const CHARGE_KEYS = [CHARGE_A, CHARGE_PASS, swapLegs(CHARGE_A), swapLegs(CHARGE_PASS)];

const SIT: SoldierKey = {
  bx: -6,
  by: SOLDIER_SEAT_Y - 6 - HIP_Y,
  lean: 18,
  headRot: 4,
  ankB: [58, ANKLE_Y],
  ankF: [72, ANKLE_Y],
  footB: 0,
  footF: 0,
  bendB: -1,
  bendF: -1,
  kneeB: [52, SOLDIER_SEAT_Y - 8],
  kneeF: [66, SOLDIER_SEAT_Y - 6],
  // slumped: elbow planted on the front knee, chin propped on the fist; the back hand loosely holds the spear
  armF: { elbow: [60, -134], hand: [16, -212], shape: "fist", handDeg: -100 },
  armB: { elbow: [-34, -150], hand: [-10, -126], shape: "grip", handDeg: -90 },
  spear: { grip: [-10, -126], deg: -14, up: 250, down: 40 },
};

const HERALD: SoldierKey = {
  ...STAND,
  lean: -4,
  headRot: -6,
  ankB: [-20, ANKLE_Y],
  ankF: [22, ANKLE_Y],
  armB: { elbow: [-20, -128], hand: [32, -64], shape: "grip", handDeg: -90 },
  armF: { elbow: [96, -258], hand: [146, -238], shape: "grip", handDeg: -90 },
  spear: "slung",
};
/** The herald's unrolled scroll (facing right, scale 1, upper-body frame): the text area inside the paper. */
export const HERALD_SCROLL = { x: 34, y: -222, width: 110, height: 150 };

/** The pose at a loop phase (march / tiptoe / carryBucket / charge / cheer loop; the rest are static). */
export const soldierKey = (pose: SoldierPose, phase: number): SoldierKey => {
  switch (pose) {
    case "march":
      return loop4(MARCH_KEYS, phase);
    case "tiptoe":
      return loop4(TIPTOE_KEYS, phase);
    case "carryBucket":
      return loop4(CARRY_KEYS, phase);
    case "charge":
      return loop4(CHARGE_KEYS, phase);
    case "cheer": {
      const hop = Math.abs(Math.sin(phase * Math.PI * 2));
      const by = -22 * hop;
      return {
        ...STAND,
        by,
        lean: -4,
        headRot: -10,
        ankB: [-26, ANKLE_Y + by - 4 * hop],
        ankF: [28, ANKLE_Y + by - 10 * hop],
        footB: 20 * hop,
        footF: 24 * hop,
        armB: { elbow: [-62, -248], hand: [-56, -310 - 8 * hop], shape: "fist" },
        armF: { elbow: [64, -250], hand: [56, -306 - 8 * hop], shape: "grip", handDeg: -90 },
        spear: { grip: [56, -306 - 8 * hop], deg: 8, up: 190, down: 180 },
      };
    }
    case "sit":
      return SIT;
    case "herald":
      return HERALD;
    case "stand":
    default:
      return STAND;
  }
};
