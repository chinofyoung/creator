import { Easing, interpolate, spring } from "remotion";
import { ArmPose, Expression, Pose } from "../../characters/poses";
import { FernExpression, FernPose } from "../../characters/Fern";
import { BEDROOM } from "../../sets/Bedroom";
import { beatAt, beatStart, FPS, wordFrame } from "./timing";

// Staging for ep02 (pure functions of the global frame). World px: the
// 1440 x 1920 bedroom. Jess vlogs to the phone on the ring light (right of her),
// Max lounges on a beanbag (far left), Fern sits on the desk (right).

export const JESS_POS = { x: 720, y: 1700, scale: 1.95 };
/** Jess rig px -> world px factor (scale * height). */
export const JESS_S = JESS_POS.scale * 0.84;
export const RING = { x: 1000, y: 1050, floorY: 1720 };
export const BEANBAG = { x: 250, y: 1850, w: 470 };
export const MAX_POS = { x: 250, scale: 1.7, hipY: 1610 };
export const MAX_S = MAX_POS.scale * 1.1;
/** Max's feet (hidden in the beanbag) so his hips sit on the seat. */
export const MAX_FEET_Y = MAX_POS.hipY + 170 * MAX_S;
export const FERN_POS = { x: BEDROOM.FERN_SPOT.x, y: BEDROOM.FERN_SPOT.y, scale: 0.85 };

/** Chime moved a few frames earlier than its beat so it doesn't sit on the phone line's first word. */
export const TAP_AT = beatStart(2) - 12;
export const CHIME_AT = beatStart(2) - 6;
/** Beat 14: record tap lands on the bloop. */
export const BLOOP2_AT = beatStart(14) + Math.round(1.719 * FPS);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const ramp = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });

/**
 * Two-bone IK for the rig's arms. Target is in rig px (character facing +x,
 * feet at 0,0). side +1 = front arm, -1 = back arm. Returns shoulder/elbow angles
 * in the pose-table convention. `elbowOut` picks the bend direction.
 */
export const armIK = (
  target: { x: number; y: number },
  side: 1 | -1,
  opts: { build?: number; armLength?: number; lift?: number; elbowOut?: boolean; hand?: ArmPose["hand"] } = {},
): ArmPose => {
  const L = opts.armLength ?? 1;
  const U = 66 * L;
  const F = 62 * L;
  const sx = 50 * (opts.build ?? 1);
  const sy = -282 - (opts.lift ?? 0);
  // arm frame: x outward (away from body on that side), y down
  const dx = (target.x - side * sx) * side;
  const dy = target.y - sy;
  const D = Math.max(Math.abs(U - F) + 1, Math.min(U + F - 0.5, Math.hypot(dx, dy)));
  const phi = Math.atan2(dx, dy);
  const alpha = Math.acos(Math.min(1, Math.max(-1, (U * U + D * D - F * F) / (2 * U * D))));
  const sh = phi + (opts.elbowOut === false ? -alpha : alpha);
  const ex = Math.sin(sh) * U;
  const ey = Math.cos(sh) * U;
  const fa = Math.atan2(dx - ex, dy - ey);
  const deg = (r: number) => (r * 180) / Math.PI;
  return { shoulder: deg(sh), elbow: deg(fa - sh), hand: opts.hand ?? "mitt" };
};

const lerpArm = (a: ArmPose, b: ArmPose, t: number): ArmPose => ({
  shoulder: a.shoulder + (b.shoulder - a.shoulder) * t,
  elbow: a.elbow + (b.elbow - a.elbow) * t,
  hand: t > 0.5 ? b.hand : a.hand,
});

const JESS_ARM = { build: 0.92 };
const toLocalJ = (wx: number, wy: number) => ({ x: (wx - JESS_POS.x) / JESS_S, y: (wy - JESS_POS.y) / JESS_S });
/** Where Jess taps the phone (world px), a bit left of the phone on the ring. */
const TAP_TARGET = toLocalJ(RING.x - 72, RING.y + 30);

export type JessState = {
  pose: Pose; poseProgress: number; expression: Expression; facing: "left" | "right";
  look?: { x: number; y: number };
  arms?: { front?: Partial<ArmPose>; back?: Partial<ArmPose> };
  animOffset: number;
};

const IDLE_ARM: ArmPose = { shoulder: 9, elbow: -10, hand: "mitt" };

export const jessState = (f: number): JessState => {
  const b = beatAt(f).n;
  const t = f - beatStart(b);
  let pose: Pose = "idle";
  let pp = 1;
  let expression: Expression = "happy";
  let facing: "left" | "right" = "right";
  let look: { x: number; y: number } | undefined;
  let arms: JessState["arms"];
  const toFern = { x: 6, y: -3 };
  const toPhone = { x: 6, y: 1 };

  // reach to tap the phone: 0 -> 1 -> 0 around `at`
  const tapArm = (at: number) => {
    const k = interpolate(f, [at - 8, at - 1, at + 6, at + 14], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
    return k > 0 ? lerpArm(IDLE_ARM, armIK(TAP_TARGET, 1, { ...JESS_ARM, hand: "point" }), k) : undefined;
  };

  switch (b) {
    case 1: {
      // big wave with the back (screen-left) arm so it stays clear of the ring light
      expression = "happy"; look = { x: 5, y: 0 };
      const wk = ramp(t, 0, 6) * (1 - ramp(f, TAP_AT - 16, TAP_AT - 8));
      arms = { back: lerpArm(IDLE_ARM, { shoulder: 130, elbow: 16 + Math.sin(f * 0.42) * 18, hand: "open" }, wk) };
      const tap = tapArm(TAP_AT);
      if (tap) { arms.front = tap; look = toPhone; }
      break;
    }
    case 2: {
      expression = f < beatStart(2) + 30 ? "smug" : "confused";
      look = toPhone;
      const tap = tapArm(TAP_AT);
      if (tap) arms = { front: tap };
      break;
    }
    case 3: {
      // horrified, hands on cheeks
      const k = ramp(t, 0, 7);
      expression = "shocked";
      arms = {
        front: lerpArm(IDLE_ARM, armIK({ x: 74, y: -338 }, 1, { ...JESS_ARM, hand: "open", elbowOut: false }), k),
        back: lerpArm(IDLE_ARM, armIK({ x: -58, y: -338 }, -1, { ...JESS_ARM, hand: "open", elbowOut: false }), k),
      };
      look = { x: 0, y: 0 };
      break;
    }
    case 4:
      expression = "confused"; facing = "left"; look = { x: 6, y: 2 };
      break;
    case 5:
    case 6:
      expression = b === 5 ? "confused" : "curious"; look = toFern;
      break;
    case 7:
      pose = "shrug"; pp = ramp(t, 4, 14); expression = "confused"; look = toFern;
      break;
    case 8:
    case 9:
      expression = "curious"; look = toFern;
      break;
    case 10:
      pose = "point"; pp = ramp(t, 2, 12); expression = "curious"; look = toPhone;
      break;
    case 11:
      expression = "amazed"; look = toFern;
      break;
    case 12:
    case 13:
      expression = "laughing"; facing = "left";
      break;
    case 14: {
      // fixes her hair (back hand pats the puff), then taps record on the bloop
      expression = t < 30 ? "smug" : "happy";
      const hairK = interpolate(t, [0, 6, 30, 38], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const pat = Math.sin(t * 0.6) * 10;
      arms = {};
      if (hairK > 0) arms.back = lerpArm(IDLE_ARM, armIK({ x: -96, y: -392 + pat }, -1, { ...JESS_ARM, hand: "open" }), hairK);
      const tap = tapArm(BLOOP2_AT);
      if (tap) arms.front = tap;
      look = t > 30 ? toPhone : { x: 0, y: -2 };
      break;
    }
    case 15:
      pose = "point"; pp = ramp(t, 0, 10); expression = "happy"; look = { x: 4, y: 0 };
      break;
  }
  return { pose, poseProgress: clamp01(pp), expression, facing, look, arms, animOffset: 0 };
};

export type MaxState = {
  pose: Pose; poseProgress: number; expression: Expression; lean: number;
  look?: { x: number; y: number };
  arms?: { front?: Partial<ArmPose>; back?: Partial<ArmPose> };
  /** Phone in hand: scroll offset; drop 0..1 (slips out of his hand). */
  scroll: number; phoneDrop: number; sunglasses: number;
};

const MAX_ARM = { build: 0.98, armLength: 1.12 };
const PHONE_HOLD = {
  front: armIK({ x: 78, y: -262 }, 1, MAX_ARM),
  back: armIK({ x: 48, y: -246 }, -1, MAX_ARM),
};

export const maxState = (f: number): MaxState => {
  const b = beatAt(f).n;
  const t = f - beatStart(b);
  let pose: Pose = "idle";
  let pp = 1;
  let expression: Expression = "smug";
  let lean = -9;
  let look: { x: number; y: number } | undefined = { x: 5, y: 6 };
  let arms: MaxState["arms"] = { front: PHONE_HOLD.front, back: PHONE_HOLD.back };
  let scroll = f * 3.2;
  let phoneDrop = 0;
  let sunglasses = 0;

  if (b === 4) {
    // smug explainer: glances up from the phone toward Jess on "cringe filter"
    look = f > wordFrame(4, 5) - 4 ? { x: 6, y: -2 } : { x: 5, y: 6 };
    sunglasses = ramp(f, wordFrame(4, 5) - 3, wordFrame(4, 5) + 3);
  } else if (b === 5) {
    expression = "shocked"; look = { x: 7, y: -4 }; scroll = beatStart(5) * 3.2;
  } else if (b === 6 || b === 7) {
    expression = "confused"; look = { x: 7, y: -4 };
  } else if (b >= 8 && b <= 11) {
    expression = b === 11 ? "curious" : "thinking"; look = { x: 7, y: -3 };
  } else if (b === 12) {
    // frozen; the phone slips out of his hand on "cringe"
    expression = "shocked"; look = { x: 0, y: 0 }; lean = -9 + ramp(t, 0, 8, 0, 5);
    scroll = beatStart(12) * 3.2;
    phoneDrop = ramp(f, wordFrame(12, 5) - 2, wordFrame(12, 5) + 14);
    arms = {
      front: lerpArm(PHONE_HOLD.front, { shoulder: 30, elbow: -40, hand: "open" }, ramp(f, wordFrame(12, 5), wordFrame(12, 5) + 6)),
      back: lerpArm(PHONE_HOLD.back, { shoulder: 24, elbow: -30, hand: "open" }, ramp(f, wordFrame(12, 5), wordFrame(12, 5) + 6)),
    };
  } else if (b >= 13) {
    expression = "shocked"; lean = -4; look = { x: 0, y: 0 }; phoneDrop = 1;
    arms = { front: { shoulder: 30, elbow: -40, hand: "open" }, back: { shoulder: 24, elbow: -30, hand: "open" } };
  }
  return { pose, poseProgress: pp, expression, lean, look, arms, scroll, phoneDrop, sunglasses };
};

export type FernState = {
  expression: FernExpression; pose: FernPose; poseProgress: number;
  facing: "left" | "right"; yawn: number; asleep: number;
};

export const fernState = (f: number): FernState => {
  const b = beatAt(f).n;
  const t = f - beatStart(b);
  let expression: FernExpression = "happy";
  let pose: FernPose = "idle";
  let pp = 1;
  const facing: "left" | "right" = "left";
  let yawn = 0;
  let asleep = 0;

  if (b <= 4) {
    expression = "sleepy"; asleep = 1;
  } else if (b === 5) {
    expression = "unimpressed"; asleep = 1 - ramp(t, 3, 8);
  } else if (b === 6) {
    expression = "unimpressed";
    yawn = t < 32 ? Math.pow(Math.sin((Math.PI * t) / 32), 1.2) : 0;
    if (t > 60) { pose = "shrug"; pp = ramp(t, 60, 72); }
  } else if (b === 11) {
    expression = "happy"; pose = "explain"; pp = ramp(t, 0, 10);
  } else if (b === 12) {
    expression = "unimpressed";
  } else if (b === 13) {
    expression = "unimpressed"; pose = "shrug"; pp = ramp(t, 0, 10);
  } else {
    expression = "happy";
  }
  return { expression, pose, poseProgress: clamp01(pp), facing, yawn, asleep };
};

/** Phone falling out of Max's hand: offset (rig px) and rotation. */
export const phoneFall = (drop: number) => ({ dy: drop * drop * 260, dx: drop * 30, rot: drop * 120, opacity: drop < 0.95 ? 1 : 0 });

export { spring };
