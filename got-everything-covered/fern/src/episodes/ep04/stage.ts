import { Easing, interpolate } from "remotion";
import { ArmPose, Expression, Pose } from "../../characters/poses";
import { FernExpression, FernPose } from "../../characters/Fern";
import { beatAt, beatStart, wordFrame } from "./timing";

// Staging for ep04 (pure functions of the global frame). World px: the
// 1440 x 1920 pool. Fern sits on a little table in the umbrella's shade (left),
// Jess climbs out of the pool and stands in the middle, Max lounges on a
// lounge chair (right) with a ring float around his waist.

export const FEET_Y = 1800;
export const TABLE = { x: 232, y: FEET_Y, h: 190 };
export const UMBRELLA = { x: 112, y: FEET_Y + 4, h: 660, tilt: 8 };
export const FERN_POS = { x: TABLE.x, y: TABLE.y - TABLE.h - 4, scale: 0.78 };
export const JESS_POS = { x: 660, y: FEET_Y, scale: 1.9 };
/** In the pool, Jess is a little smaller (further away). */
export const JESS_POOL_SCALE = 1.72;
/** Water line at Jess's spot: anything of hers below is under water. */
export const WATER_LINE = 1505;
export const LOUNGER = { x: 995, y: FEET_Y };
/** Max lounges with his legs stretched out along the cushion (hip on the seat). */
export const MAX_S = 1.62 * 1.1;
export const MAX_POS = { x: 1185, y: 1600 + 14 * MAX_S, scale: 1.62 };
export const MAX_LEGS = { front: { a: 86, k: 0 }, back: { a: 92, k: 0 } };
/** Rig px -> world (Max faces left, his body is shifted down 156 rig px by the seated legs). */
export const maxRigToWorld = (p: { x: number; y: number }) => ({ x: MAX_POS.x - p.x * MAX_S, y: MAX_POS.y + (p.y + 156) * MAX_S });

// --- beat 1 cues ---
export const SPLASH_AT = 0;
export const LEAP_AT = 30;
export const LEAP_APEX = 41;
export const LAND_AT = 52;
export const TOWEL_THROW = 46;
export const TOWEL_LAND = 62;
// --- beat 12 cues: the wet beach ball ---
export const SQUIRT_AT = beatStart(12) + 66;
export const BONK_AT = beatStart(12) + 77; // = boing (2.58 s)
/** Beat 6: zap SFX nudged onto "tell" (timeline offset is an estimate). */
export const ZAP_AT = wordFrame(6, 12);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const ramp = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });

/**
 * Two-bone IK for the rig's arms (rig px, character facing +x, feet at 0,0).
 * side +1 = front arm, -1 = back arm. Same as Eps 2-3.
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

export const lerpArm = (a: ArmPose, b: ArmPose, t: number): ArmPose => ({
  shoulder: a.shoulder + (b.shoulder - a.shoulder) * t,
  elbow: a.elbow + (b.elbow - a.elbow) * t,
  hand: t > 0.5 ? b.hand : a.hand,
});

const IDLE_ARM: ArmPose = { shoulder: 9, elbow: -10, hand: "mitt" };

// ---------------------------------------------------------------------------
// Jess
// ---------------------------------------------------------------------------
export type JessState = {
  pose: Pose; poseProgress: number; expression: Expression; facing: "left" | "right";
  look?: { x: number; y: number };
  arms?: { front?: Partial<ArmPose>; back?: Partial<ArmPose> };
  /** Feet position + scale (beat 1: rising out of the pool, leaping onto the deck). */
  x: number; y: number; scale: number;
  /** Clip everything below the water line (in the pool). */
  inPool: boolean;
  towel: number; wet: number; shiver: number;
  legs?: { front?: { a?: number; k?: number }; back?: { a?: number; k?: number } };
};

const JESS_ARM = { build: 0.92 };
/** Hands up in front of her face, palms toward her: looking at her fingers. */
const lookAtHands = (k: number) => ({
  front: lerpArm(IDLE_ARM, armIK({ x: 100, y: -246 }, 1, { ...JESS_ARM, hand: "open" }), k),
  back: lerpArm(IDLE_ARM, armIK({ x: -80, y: -246 }, -1, { ...JESS_ARM, hand: "open" }), k),
});

export const jessState = (f: number): JessState => {
  const b = beatAt(f).n;
  const t = f - beatStart(b);
  let pose: Pose = "idle";
  let pp = 1;
  let expression: Expression = "happy";
  let facing: "left" | "right" = "right";
  let look: { x: number; y: number } | undefined;
  let arms: JessState["arms"];
  let x = JESS_POS.x;
  let y = JESS_POS.y;
  let scale = JESS_POS.scale;
  let inPool = false;
  let towel = 1;
  let wet = 0.55;
  let shiver = 0;
  let legs: JessState["legs"];
  const toMax = { x: 6, y: -1 };
  const toFern = { x: 6, y: 3 };

  switch (b) {
    case 1: {
      wet = 1;
      towel = f < TOWEL_LAND ? 0 : ramp(f, TOWEL_LAND, TOWEL_LAND + 6);
      if (f < LEAP_AT) {
        // pops up out of the water, arms up, happy
        inPool = true; scale = JESS_POOL_SCALE;
        const pop = interpolate(f, [0, 8, 13, 18], [2150, 1880, 1915, 1900], { extrapolateRight: "clamp" });
        y = pop + Math.sin(f * 0.35) * 6;
        expression = "laughing"; pose = "celebrate"; pp = ramp(f, 4, 12);
      } else if (f < LAND_AT) {
        // leaps out onto the deck (feet clear the water line at the apex)
        const k = (f - LEAP_AT) / (LAND_AT - LEAP_AT);
        const yUp = interpolate(f, [LEAP_AT, LEAP_APEX], [1900, 1470], { extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
        const yDown = interpolate(f, [LEAP_APEX, LAND_AT], [1470, JESS_POS.y], { extrapolateLeft: "clamp", easing: Easing.in(Easing.quad) });
        y = f < LEAP_APEX ? yUp : yDown;
        inPool = f < LEAP_APEX;
        scale = JESS_POOL_SCALE + (JESS_POS.scale - JESS_POOL_SCALE) * k;
        expression = "laughing"; pose = "celebrate"; pp = 1;
        // knees tucked in the air
        const tuck = Math.sin(k * Math.PI);
        legs = { front: { a: 3 + 40 * tuck, k: 75 * tuck }, back: { a: -3 + 25 * tuck, k: 60 * tuck } };
      } else {
        // lands, dripping; towel flops on; shivers, then looks at her fingers
        expression = f < 70 ? "happy" : "curious"; look = f >= 70 ? { x: 2, y: 4 } : undefined;
        shiver = f < 72 ? 1 - ramp(f, 64, 72) : 0;
        pose = "celebrate"; pp = 1 - ramp(f, LAND_AT, LAND_AT + 8);
        if (f >= 70) arms = lookAtHands(ramp(f, 70, 82));
        // landing squash
        if (f < LAND_AT + 5) y = JESS_POS.y;
      }
      break;
    }
    case 2:
      // grossed out at her fingers: "Ew!"
      wet = 0.7; expression = "grossed"; look = { x: 2, y: 4 };
      arms = lookAtHands(1);
      shiver = t > 54 && t < 70 ? 0.6 : 0;
      break;
    case 3:
      expression = "confused"; look = toMax; arms = lookAtHands(1 - ramp(t, 20, 32));
      break;
    case 4:
      expression = "laughing"; look = toMax;
      break;
    case 5:
    case 6:
    case 7:
      facing = "left"; expression = "curious"; look = toFern;
      break;
    case 8:
      // amazed, looking at her fingers again
      expression = "amazed"; look = { x: 2, y: 3 };
      arms = lookAtHands(ramp(t, 0, 10));
      break;
    case 9:
      facing = "left"; expression = "curious"; look = toFern;
      arms = lookAtHands(1 - ramp(t, 0, 10));
      break;
    case 10:
      facing = "left"; pose = "shrug"; pp = ramp(t, 2, 12); expression = "curious"; look = toFern;
      break;
    case 11:
      facing = "left"; expression = "amazed"; look = toFern;
      break;
    case 12:
      expression = "shocked"; look = toMax;
      if (f >= BONK_AT) { expression = "laughing"; look = undefined; }
      break;
    case 13:
      expression = "laughing";
      break;
    case 14:
      // turns out and points up-left ("comments!")
      expression = "happy"; facing = "left"; look = { x: 4, y: -2 };
      arms = { front: lerpArm(IDLE_ARM, { shoulder: 140, elbow: -8, hand: "point" }, ramp(t, 0, 10)) };
      break;
    default:
      facing = "left"; expression = "curious"; look = toFern;
  }
  return { pose, poseProgress: clamp01(pp), expression, facing, look, arms, x, y, scale, inPool, towel, wet, shiver, legs };
};

/** Towel flying from Max's hand to Jess's shoulders (beat 1). Returns null when not in flight. */
export const towelFlight = (f: number) => {
  if (f < TOWEL_THROW || f >= TOWEL_LAND) return null;
  const k = (f - TOWEL_THROW) / (TOWEL_LAND - TOWEL_THROW);
  const from = { x: 1080, y: 1330 };
  const to = { x: JESS_POS.x + 4, y: 1340 };
  return { x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k - Math.sin(k * Math.PI) * 260, rot: -k * 340, k };
};

// ---------------------------------------------------------------------------
// Max (lounging, ring float around his waist)
// ---------------------------------------------------------------------------
const MAX_ARM = { build: 0.98, armLength: 1.12 };
/** Beach ball held in front of the chest (rig px): centre, radius. */
export const BALL = { x: 34, y: -236, r: 50 };

export type MaxState = {
  pose: Pose; poseProgress: number; expression: Expression;
  look?: { x: number; y: number };
  arms?: { front?: Partial<ArmPose>; back?: Partial<ArmPose> };
  sunglasses: number;
  /** Ball in his hands (rig px squash 0..1) or flying in world px. */
  ballHeld: boolean; ballSquash: number;
  ballFly: { x: number; y: number; spin: number; squash: number } | null;
  shiverX: number;
};

export const maxState = (f: number): MaxState => {
  const b = beatAt(f).n;
  const t = f - beatStart(b);
  let pose: Pose = "idle";
  let pp = 1;
  let expression: Expression = "smug";
  let look: { x: number; y: number } | undefined;
  let front: ArmPose | undefined;
  let back: ArmPose | undefined;
  let sunglasses = 1;
  let ballHeld = false;
  let ballSquash = 0;
  let ballFly: MaxState["ballFly"] = null;
  let shiverX = 0;
  // relaxed: back hand resting on the ring float
  const REST_BACK = armIK({ x: -70, y: -196 }, -1, { ...MAX_ARM, hand: "mitt" });

  switch (b) {
    case 1:
      expression = "happy"; back = REST_BACK;
      // tosses the towel to Jess
      if (f >= TOWEL_THROW - 8) {
        const wind = ramp(f, TOWEL_THROW - 8, TOWEL_THROW - 2);
        const fling = ramp(f, TOWEL_THROW - 2, TOWEL_THROW + 4);
        front = lerpArm(lerpArm(IDLE_ARM, { shoulder: 40, elbow: -90, hand: "mitt" }, wind), { shoulder: 128, elbow: 6, hand: "open" }, fling);
        front = lerpArm(front, IDLE_ARM, ramp(f, TOWEL_THROW + 16, TOWEL_THROW + 26));
      }
      look = { x: 4, y: 0 };
      break;
    case 2:
      expression = "smug"; back = REST_BACK;
      break;
    case 3: {
      // smug "explaining": one finger up on "Easy.", then palm-up on "That's why"
      expression = "smug"; back = REST_BACK; look = { x: 3, y: 0 };
      const up = ramp(f, beatStart(3) + 2, beatStart(3) + 9) * (1 - ramp(f, wordFrame(3, 3) - 6, wordFrame(3, 3)));
      const palm = ramp(f, wordFrame(3, 6) - 4, wordFrame(3, 6) + 6);
      front = lerpArm(lerpArm(IDLE_ARM, { shoulder: 150, elbow: 16, hand: "point" }, up), armIK({ x: 120, y: -250 }, 1, { ...MAX_ARM, hand: "open" }), palm);
      break;
    }
    case 4:
      expression = "shocked"; sunglasses = 1 - ramp(t, 0, 5); back = REST_BACK;
      break;
    case 12: {
      // "Grip... is... optional." — squeezes the wet ball harder and harder
      expression = "smug"; sunglasses = 0; look = { x: 0, y: 2 };
      ballSquash = f < SQUIRT_AT ? interpolate(f, [beatStart(12) + 6, SQUIRT_AT], [0, 0.7], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) }) : 0;
      const squeezeIn = f < SQUIRT_AT ? ballSquash * 14 : 26;
      front = armIK({ x: BALL.x + BALL.r + 8 - squeezeIn, y: BALL.y + 6 }, 1, { ...MAX_ARM, hand: "mitt" });
      back = armIK({ x: BALL.x - BALL.r - 8 + squeezeIn, y: BALL.y + 6 }, -1, { ...MAX_ARM, hand: "mitt" });
      ballHeld = f < SQUIRT_AT;
      if (f >= SQUIRT_AT - 8 && f < SQUIRT_AT) shiverX = Math.sin(f * 3) * 3;
      if (f >= SQUIRT_AT) {
        expression = f < BONK_AT ? "shocked" : "dizzy";
        look = f < BONK_AT ? { x: 0, y: -6 } : undefined;
        const start = maxRigToWorld({ x: BALL.x, y: BALL.y });
        const head = maxRigToWorld({ x: 10, y: -560 });
        if (f < BONK_AT) {
          // squirts up and over, drops onto his head
          const k = (f - SQUIRT_AT) / (BONK_AT - SQUIRT_AT);
          ballFly = { x: start.x + (head.x - start.x) * k - Math.sin(k * Math.PI) * 30, y: start.y + (head.y - start.y) * k - Math.sin(k * Math.PI) * 300, spin: k * 540, squash: 0 };
        } else {
          // boing! bounces off up and away to the left
          const k = f - BONK_AT;
          ballFly = { x: head.x - k * 22, y: head.y - k * 26 + 0.9 * k * k, spin: 540 + k * 30, squash: k < 4 ? (1 - k / 4) * 0.6 : 0 };
        }
      }
      break;
    }
    case 13:
      expression = "dizzy"; sunglasses = 0; back = REST_BACK;
      break;
    case 14:
      expression = "dizzy"; sunglasses = 0; back = REST_BACK;
      if (t > 40) expression = "laughing";
      break;
    default:
      // beats 5-11: lounging, listening
      expression = b >= 8 ? "curious" : "confused"; sunglasses = b >= 8 ? 0 : 1; back = REST_BACK; look = { x: 4, y: 1 };
  }
  return { pose, poseProgress: clamp01(pp), expression, look, arms: { front, back }, sunglasses, ballHeld, ballSquash, ballFly, shiverX };
};

// ---------------------------------------------------------------------------
// Fern (dozing under the umbrella until the buzzer)
// ---------------------------------------------------------------------------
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
  let yawn = 0;
  let asleep = 0;

  if (b <= 3) {
    expression = "sleepy"; asleep = 1;
  } else if (b === 4) {
    // the buzzer wakes her
    asleep = 1 - ramp(t, 15, 21);
    expression = asleep > 0.5 ? "sleepy" : "unimpressed";
  } else if (b === 5) {
    expression = "unimpressed";
    // big yawn over "Mmm..."
    yawn = t < 40 ? Math.pow(Math.sin((Math.PI * t) / 40), 1.2) : 0;
    if (f >= wordFrame(5, 1)) { pose = "explain"; pp = ramp(f, wordFrame(5, 1), wordFrame(5, 1) + 10); }
  } else if (b === 9) {
    expression = "explaining"; pose = "explain"; pp = ramp(t, 0, 10);
  } else if (b === 13) {
    expression = "unimpressed";
  } else {
    expression = "happy";
  }
  return { expression, pose, poseProgress: clamp01(pp), facing: "right", yawn, asleep };
};
