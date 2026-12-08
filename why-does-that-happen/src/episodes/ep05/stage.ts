import { Easing, interpolate } from "remotion";
import { ArmPose, Expression, Pose } from "../../characters/poses";
import { FernExpression, FernPose } from "../../characters/Fern";
import { biscuitPaw, BiscuitExpression, BiscuitPose } from "../../characters/Biscuit";
import { LIVING } from "../../sets/LivingRoom";
import { beatAt, beatStart, wordFrame } from "./timing";

// Staging for ep05 (pure functions of the global frame). World px: the
// 1440 x 1920 living room. Fern on top of the bookshelf (left), Biscuit on the
// coffee table (front-centre), Jess standing right of the table (later behind
// it, holding Biscuit), Max walks in from the right in beat 3.

const T = LIVING.TABLE;
export const JESS_HOME = { x: 960, y: 1640, scale: 1.75 };
export const JESS_HOLD_X = 720;
/** Beats 5-9: Jess listens a step further right. */
export const JESS_LISTEN_X = 1040;
/** Jess's rig px -> world px factor (scale x cast height 0.84). */
export const JESS_S = JESS_HOME.scale * 0.84;
export const MAX_HOME = { x: 1290, y: 1585, scale: 1.36 };
export const MAX_OFF_X = 1620;
export const FERN_POS = { x: LIVING.FERN_SPOT.x, y: LIVING.FERN_SPOT.y, scale: 0.8 };
export const CAT = { x: 585, y: T.surface, scale: 1.15 };
/** Things on the floor (fallen) rest here. */
export const FLOOR_ITEM_Y = 1742;
/** Held Biscuit: body centre in Jess's rig px, and his scale inside the rig. */
export const HELD = { x: -6, y: -215, scale: CAT.scale / JESS_S };

// --- cues ---
export const CUP_FALL_AT = 67;
export const CUP_LAND_AT = 75; // = clatter (2.5 s)
export const MEOW2_AT = beatStart(2) + Math.round(3.483 * 30);
export const PEN_FALL_AT = wordFrame(7, 3); // "falls"
export const PEN_LAND_AT = PEN_FALL_AT + 8;
export const HUNT_AT = wordFrame(6, 3); // "Tapping": hunting view closes in on the pen
export const MOVES_AT = wordFrame(7, 5);
export const B10 = beatStart(10);
export const RUSH_AT = B10 + 14;
export const RUSH_END = B10 + 30;
export const LIFT_AT = B10 + 34;
export const LIFT_END = B10 + 42;
export const MEOW15_AT = beatStart(15) + Math.round(2.469 * 30);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const ramp = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
/** Piecewise-linear keyframes [frame, value][]. */
const keys = (f: number, k: [number, number][]) =>
  interpolate(f, k.map((x) => x[0]), k.map((x) => x[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin) });

/** Paw tip in world px for Biscuit on the table (sit pose). */
export const pawTipWorld = (reach: number, lift: number) => {
  const p = biscuitPaw("sit", reach, lift);
  return { x: CAT.x + p.tip.x * CAT.scale, y: CAT.y + p.tip.y * CAT.scale };
};

// ---------------------------------------------------------------------------
// Two-bone IK for the human rig's arms (same as Eps 2-4).
// ---------------------------------------------------------------------------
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
const JESS_ARM = { build: 0.92 };

// ---------------------------------------------------------------------------
// Biscuit
// ---------------------------------------------------------------------------
export type CatState = {
  /** Where he is drawn: on the table (world), flying into Jess's arms (world), or held (Jess's chestProp). */
  mode: "table" | "lift" | "held";
  pose: BiscuitPose;
  expression: BiscuitExpression;
  look: { x: number; y: number };
  reach: number; lift: number;
  tailSwish: number; meow: number; purr: boolean; wiggle: number;
  lidOverride?: number; headTilt: number;
  /** World position for mode "lift". */
  wx: number; wy: number;
};

// Beat 1 push keyframes: [frame, reach, lift]
const PUSH1: [number, number, number][] = [
  [0, 0.12, 0], [6, 0.3, 0], [14, 0.3, 0], [18, 0.16, 0.38], [24, 0.5, 0], [32, 0.5, 0], [36, 0.36, 0.38],
  [42, 0.68, 0], [50, 0.68, 0], [54, 0.55, 0.4], [60, 0.84, 0], [64, 0.84, 0], [66, 1, 0.15], [70, 1, 0.2], [84, 0.05, 0],
];
const PUSH10: [number, number, number][] = [
  [0, 0.08, 0], [10, 0.25, 0], [16, 0.25, 0], [19, 0.15, 0.35], [28, 0.48, 0], [34, 0.48, 0],
];
const kf = (f: number, k: [number, number, number][], i: 1 | 2) => keys(f, k.map((x) => [x[0], x[i]] as [number, number]));

/** Pen tapping (beat 6, from HUNT_AT): lift pulses, reach steady on the pen's left end. */
const TAP_EVERY = 14;
const TAP_REACH = 0.38;
const tapLift = (f: number) => {
  if (f < HUNT_AT + 8) return ramp(f, HUNT_AT, HUNT_AT + 8, 0, 0.5);
  const ph = ((f - HUNT_AT - 8) % TAP_EVERY) / TAP_EVERY;
  return ph < 0.35 ? 0.5 * (1 - ph / 0.35) : 0.5 * Math.min(1, (ph - 0.35) / 0.5);
};
/** Frames (global) where a tap lands on the pen in beat 6. */
export const tapHit = (f: number) => f >= HUNT_AT + 8 && f < beatStart(7) && ((f - HUNT_AT - 8) % TAP_EVERY) === 5;

export const catState = (f: number): CatState => {
  const b = beatAt(f).n;
  const t = f - beatStart(b);
  const s: CatState = {
    mode: "table", pose: "sit", expression: "scheme", look: { x: 1, y: -0.5 }, reach: 0, lift: 0,
    tailSwish: 0, meow: 0, purr: false, wiggle: 0, headTilt: 0, wx: CAT.x, wy: CAT.y,
  };
  const toJess = { x: 1, y: -0.6 };
  switch (b) {
    case 1: {
      s.reach = kf(f, PUSH1, 1); s.lift = kf(f, PUSH1, 2);
      s.look = toJess; s.tailSwish = 0.25;
      if (f >= CUP_FALL_AT && f < CUP_LAND_AT + 10) { s.look = { x: 1, y: 1 }; s.headTilt = 10; }
      if (f >= CUP_LAND_AT + 10) { s.look = toJess; s.expression = f < CUP_LAND_AT + 20 ? "scheme" : "innocent"; }
      break;
    }
    case 2:
      // innocent; slow blink mid-beat; meow at the end
      s.expression = "innocent"; s.look = toJess; s.headTilt = -4;
      s.lidOverride = t > 46 && t < 70 ? Math.sin(((t - 46) / 24) * Math.PI) : undefined;
      if (f >= MEOW2_AT && f < MEOW2_AT + 16) s.meow = Math.sin(((f - MEOW2_AT) / 16) * Math.PI);
      break;
    case 3:
      s.look = f >= wordFrame(3, 2) ? { x: 1, y: -0.4 } : toJess;
      s.expression = f >= wordFrame(3, 2) - 2 ? "narrow" : "innocent";
      s.tailSwish = f >= wordFrame(3, 2) ? 0.6 : 0;
      break;
    case 4:
    case 5:
      s.expression = "narrow"; s.look = { x: 1, y: -0.4 }; s.tailSwish = 0.3;
      if (b === 5) { s.expression = "scheme"; s.look = { x: -1, y: -0.6 }; }
      break;
    case 6:
      if (f < HUNT_AT) {
        // "Cats are hunters": crouched, butt wiggle, eyes on the pen
        s.pose = "pounce"; s.expression = "alert"; s.look = { x: 1, y: 0.6 }; s.wiggle = ramp(t, 4, 14); s.tailSwish = 0.6; s.wx = CAT.x - 60;
      } else {
        s.expression = "scheme"; s.look = { x: 1, y: 1 }; s.reach = TAP_REACH; s.lift = tapLift(f); s.tailSwish = 0.3;
      }
      break;
    case 7: {
      // big swat pushes the pen off; pupils go huge
      const swat = ramp(f, PEN_FALL_AT - 12, PEN_FALL_AT - 4);
      s.reach = TAP_REACH + (0.78 - TAP_REACH) * swat - ramp(f, PEN_FALL_AT + 4, PEN_FALL_AT + 16, 0, 0.78);
      s.reach = Math.max(0, s.reach);
      s.lift = (1 - swat) * 0.45;
      s.look = { x: 1, y: 1 };
      s.expression = f >= PEN_FALL_AT ? "huge" : "scheme";
      s.tailSwish = f >= PEN_FALL_AT ? 1 : 0.3;
      if (f >= wordFrame(7, 6)) { s.pose = "pounce"; s.wiggle = 1; s.reach = 0; s.lift = 0; s.wx = CAT.x - 40; }
      break;
    }
    case 8:
      s.expression = "innocent"; s.look = toJess;
      break;
    case 9: {
      // batting the ball of yarn
      s.expression = "alert"; s.look = { x: 1, y: 0.8 }; s.tailSwish = 0.7;
      const ph = (t % 18) / 18;
      s.reach = 0.42 + 0.22 * Math.sin(ph * Math.PI * 2);
      s.lift = 0.25 + 0.25 * Math.cos(ph * Math.PI * 2);
      break;
    }
    case 10: {
      if (f < LIFT_AT) {
        s.reach = kf(t, PUSH10, 1); s.lift = kf(t, PUSH10, 2);
        s.look = f < RUSH_AT + 4 ? toJess : { x: 1, y: -0.2 }; s.expression = "scheme";
        if (f >= RUSH_AT) s.reach = Math.max(0, s.reach - ramp(f, RUSH_END - 2, LIFT_AT, 0, 0.48));
      } else if (f < LIFT_END) {
        s.mode = "lift"; s.pose = "held"; s.expression = "alert"; s.look = { x: 0, y: -0.5 };
        const k = Easing.inOut(Easing.quad)((f - LIFT_AT) / (LIFT_END - LIFT_AT));
        const held = heldWorld(JESS_HOLD_X);
        s.wx = CAT.x + 20 + (held.x - CAT.x - 20) * k;
        s.wy = CAT.y - 70 + (held.y - CAT.y + 70) * k - Math.sin(k * Math.PI) * 40;
      } else {
        s.mode = "held"; s.pose = "held"; s.expression = "content"; s.purr = true;
      }
      break;
    }
    case 11:
      s.mode = "held"; s.pose = "held"; s.expression = t < 20 ? "content" : "smug"; s.purr = true; s.look = { x: 1, y: -0.3 }; s.tailSwish = 0.3;
      break;
    case 12:
      s.mode = "held"; s.pose = "held"; s.expression = "smug"; s.look = { x: -0.6, y: -0.6 }; s.tailSwish = 0.4;
      break;
    case 13:
      s.mode = "held"; s.pose = "held"; s.expression = "smug"; s.look = { x: 1, y: -0.2 }; s.tailSwish = 0.5;
      break;
    case 14:
      s.mode = "held"; s.pose = "held"; s.expression = "content"; s.purr = true;
      break;
    default:
      s.mode = "held"; s.pose = "held"; s.expression = "smug"; s.look = { x: 1, y: 0 }; s.tailSwish = 0.4;
      if (f >= MEOW15_AT && f < MEOW15_AT + 16) { s.meow = Math.sin(((f - MEOW15_AT) / 16) * Math.PI); s.expression = "innocent"; }
  }
  return s;
};

/** World position of the held cat's body centre for Jess at x (facing left). */
export const heldWorld = (jx: number) => ({ x: jx - HELD.x * JESS_S, y: JESS_HOME.y + HELD.y * JESS_S });

// ---------------------------------------------------------------------------
// Table items
// ---------------------------------------------------------------------------
type Item = { x: number; y: number; rot: number } | null;

/** Plastic cup (beat 1): pushed along by the paw, tips off the right edge, clatters, rolls a little. */
export const cupAt = (f: number): Item => {
  const CUP_HALF = 34;
  if (f < CUP_FALL_AT) {
    let x = 712;
    for (let i = 0; i <= f; i++) x = Math.max(x, pawTipWorld(kf(i, PUSH1, 1), kf(i, PUSH1, 2)).x + CUP_HALF);
    // teeter right before the fall
    const teeter = f > 60 ? Math.sin((f - 60) * 1.6) * 6 * (x > 812 ? 1 : 0) : 0;
    return { x, y: T.surface, rot: teeter };
  }
  const x0 = 836;
  if (f < CUP_LAND_AT) {
    const k = (f - CUP_FALL_AT) / (CUP_LAND_AT - CUP_FALL_AT);
    return { x: x0 + 40 * k, y: T.surface + (FLOOR_ITEM_Y - T.surface) * k * k, rot: 20 + 110 * k };
  }
  const t = f - CUP_LAND_AT;
  const bounce = t < 10 ? Math.sin((t / 10) * Math.PI) * 36 : 0;
  const roll = Math.min(1, t / 18);
  return { x: x0 + 40 + 36 * Easing.out(Easing.quad)(roll), y: FLOOR_ITEM_Y - bounce, rot: 130 - 40 * Easing.out(Easing.back(2))(Math.min(1, t / 12)) + 0 * roll };
};

/** Pen (beats 6-7): tapped (jiggles), then swatted off the edge. */
export const penAt = (f: number): Item => {
  if (f < beatStart(6) || f >= beatStart(8)) return null;
  const x0 = 772;
  if (f < PEN_FALL_AT - 10) {
    // jiggle after each tap
    let jig = 0;
    for (let d = 0; d < 8; d++) if (tapHit(f - d)) jig = Math.sin(d * 1.4) * (1 - d / 8) * 10;
    return { x: x0 + jig * 0.4, y: T.surface - Math.abs(jig) * 0.5, rot: jig };
  }
  if (f < PEN_FALL_AT) {
    const k = (f - (PEN_FALL_AT - 10)) / 10;
    return { x: x0 + 70 * Easing.in(Easing.quad)(k), y: T.surface, rot: 10 * k };
  }
  if (f < PEN_LAND_AT) {
    const k = (f - PEN_FALL_AT) / (PEN_LAND_AT - PEN_FALL_AT);
    return { x: x0 + 70 + 30 * k, y: T.surface + (FLOOR_ITEM_Y - T.surface) * k * k, rot: 10 + 160 * k };
  }
  const t = f - PEN_LAND_AT;
  return { x: x0 + 100 + Math.min(40, t * 3), y: FLOOR_ITEM_Y - (t < 8 ? Math.sin((t / 8) * Math.PI) * 24 : 0), rot: 170 + Math.min(40, t * 3) * 2.2 };
};

/** Ball of yarn (beat 9): batted back and forth on the table. */
export const yarnAt = (f: number): Item => {
  if (beatAt(f).n !== 9) return null;
  const t = f - beatStart(9);
  const ph = (t % 18) / 18;
  // gets hit near ph 0.25 each cycle, rolls right, drifts back
  const push = Math.max(0, Math.sin(ph * Math.PI * 2 - 0.6));
  const x = 766 + push * 26;
  return { x, y: T.surface, rot: t * 9 + push * 40 };
};

/** TV remote (beat 10 on): pushed slowly toward the edge, left teetering. */
export const remoteAt = (f: number): Item => {
  if (f < B10) return null;
  const HALF = 76;
  const end = Math.min(f, LIFT_AT - 1) - B10;
  let x = 744;
  for (let i = 0; i <= end; i++) x = Math.max(x, pawTipWorld(kf(i, PUSH10, 1), kf(i, PUSH10, 2)).x + HALF);
  const teeter = x > 790 ? Math.sin(f * 0.5) * 3 * Math.max(0, 1 - (f - LIFT_AT) / 120) : 0;
  return { x, y: T.surface, rot: teeter };
};

// ---------------------------------------------------------------------------
// Jess
// ---------------------------------------------------------------------------
export type JessState = {
  pose: Pose; poseProgress: number; expression: Expression; facing: "left" | "right";
  look?: { x: number; y: number };
  arms?: { front?: Partial<ArmPose>; back?: Partial<ArmPose> };
  x: number; y: number; scale: number; holding: boolean; leanOffset: number;
};

/** Arms cradling Biscuit (rig px): front hand under his rear, back hand under his chest. */
const holdArms = (pointing = 0) => {
  const front = armIK({ x: 64, y: -172 }, 1, { ...JESS_ARM, hand: "mitt" });
  const back = armIK({ x: -66, y: -176 }, -1, { ...JESS_ARM, hand: "mitt" });
  const backMid = armIK({ x: -16, y: -168 }, -1, { ...JESS_ARM, hand: "mitt" });
  return {
    front: lerpArm(front, { shoulder: 140, elbow: -8, hand: "point" }, pointing),
    back: lerpArm(back, backMid, pointing),
  };
};
const handsUp = (k: number, wobble = 0) => ({
  front: lerpArm(IDLE_ARM, { shoulder: 118 + wobble, elbow: 34, hand: "open" }, k),
  back: lerpArm(IDLE_ARM, { shoulder: 118 - wobble, elbow: 34, hand: "open" }, k),
});

export const jessState = (f: number): JessState => {
  const b = beatAt(f).n;
  const t = f - beatStart(b);
  const s: JessState = { pose: "idle", poseProgress: 1, expression: "curious", facing: "left", x: JESS_HOME.x, y: JESS_HOME.y, scale: JESS_HOME.scale, holding: false, leanOffset: 0 };
  const toCat = { x: 4, y: 4 };
  const toFern = { x: 6, y: -3 };
  const toMax = { x: -6, y: 0 };
  if (f >= LIFT_END) { s.x = JESS_HOLD_X; s.holding = true; s.arms = holdArms(); }

  switch (b) {
    case 1:
      s.look = toCat;
      if (f < 56) { s.pose = "worried"; s.poseProgress = ramp(f, 2, 12); s.expression = "confused"; s.leanOffset = 4 * ramp(f, 20, 50); }
      else if (f < CUP_LAND_AT) { s.pose = "worried"; s.expression = "shocked"; s.leanOffset = 6; }
      else { s.expression = "shocked"; s.arms = handsUp(ramp(f, CUP_LAND_AT, CUP_LAND_AT + 6)); s.look = { x: 4, y: 6 }; }
      break;
    case 2:
      s.expression = "confused"; s.look = toCat;
      s.arms = handsUp(1, Math.sin(t * 0.35) * 6);
      if (t > 104) s.arms = handsUp(1 - ramp(t, 104, 118));
      break;
    case 3:
      s.expression = "confused"; s.look = f > beatStart(3) + 14 ? toMax : toCat;
      break;
    case 4:
      s.expression = "laughing"; s.look = toMax;
      break;
    case 5: case 6: case 7: case 9:
      // stepped back a little while Fern explains (keeps her out of the table close-ups)
      s.expression = "curious"; s.look = toFern; s.x = JESS_LISTEN_X;
      break;
    case 8:
      s.expression = "confused"; s.look = toCat; s.pose = "shrug"; s.poseProgress = ramp(t, 2, 12); s.x = JESS_LISTEN_X;
      break;
    case 10: {
      if (f < RUSH_AT) { s.expression = t > 6 ? "shocked" : "curious"; s.look = toCat; }
      else if (f < LIFT_AT) {
        // rush over behind the table, reach for him
        s.expression = "shocked"; s.look = toCat;
        const k = ramp(f, RUSH_AT, RUSH_END);
        s.x = JESS_HOME.x + (JESS_HOLD_X - JESS_HOME.x) * k;
        if (f < RUSH_END) { s.pose = "walk"; s.leanOffset = 8; }
        const reach = armIK({ x: 104, y: -150 }, 1, { ...JESS_ARM, hand: "open" });
        const reachB = armIK({ x: 70, y: -160 }, -1, { ...JESS_ARM, hand: "open" });
        const r = ramp(f, RUSH_END - 6, LIFT_AT);
        s.arms = { front: lerpArm(IDLE_ARM, reach, r), back: lerpArm(IDLE_ARM, reachB, r) };
      } else if (f < LIFT_END) {
        s.x = JESS_HOLD_X; s.expression = "happy"; s.look = toCat;
        const k = ramp(f, LIFT_AT, LIFT_END);
        const reach = armIK({ x: 104, y: -150 }, 1, { ...JESS_ARM, hand: "open" });
        const reachB = armIK({ x: 70, y: -160 }, -1, { ...JESS_ARM, hand: "open" });
        const h = holdArms();
        s.arms = { front: lerpArm(reach, h.front, k), back: lerpArm(reachB, h.back, k) };
      } else {
        s.expression = "happy"; s.look = { x: 2, y: 5 };
      }
      break;
    }
    case 11:
      s.expression = t < 30 ? "happy" : "curious"; s.look = toFern;
      break;
    case 12:
      s.expression = f < wordFrame(12, 2) ? "shocked" : "confused"; s.look = { x: 2, y: 6 };
      break;
    case 13:
      s.expression = "confused"; s.look = toMax;
      break;
    case 14:
      s.expression = "happy"; s.look = toFern;
      break;
    default:
      // points up-left ("comments!") with her free arm, still holding him
      s.expression = "happy"; s.look = { x: 4, y: -2 };
      s.arms = holdArms(ramp(t, 0, 10));
  }
  return { ...s, poseProgress: clamp01(s.poseProgress) };
};

// ---------------------------------------------------------------------------
// Max (walks in from the right in beat 3)
// ---------------------------------------------------------------------------
const MAX_ARM = { build: 0.98, armLength: 1.12 };
export type MaxState = {
  x: number; pose: Pose; poseProgress: number; expression: Expression; look?: { x: number; y: number };
  arms?: { front?: Partial<ArmPose>; back?: Partial<ArmPose> }; leanOffset: number; visible: boolean;
};

export const maxState = (f: number): MaxState => {
  const b = beatAt(f).n;
  const t = f - beatStart(b);
  const s: MaxState = { x: MAX_HOME.x, pose: "idle", poseProgress: 1, expression: "curious", leanOffset: 0, visible: true, look: { x: 4, y: 1 } };
  const toJess = { x: 4, y: 1 };
  switch (b) {
    case 1: case 2:
      s.visible = false; s.x = MAX_OFF_X;
      break;
    case 3: {
      // strolls in, leans toward Jess, hand cupped by his mouth: conspiratorial
      s.x = MAX_OFF_X + (MAX_HOME.x - MAX_OFF_X) * ramp(t, 0, 18);
      if (t < 18) { s.pose = "walk"; }
      s.expression = "smug"; s.look = toJess;
      const whisper = ramp(t, 16, 26);
      s.leanOffset = 4 * whisper;
      s.arms = { front: lerpArm(IDLE_ARM, armIK({ x: 122, y: -342 }, 1, { ...MAX_ARM, hand: "open" }), whisper) };
      break;
    }
    case 4:
      s.expression = "shocked"; s.look = toJess;
      break;
    case 13: {
      s.expression = "smug"; s.look = toJess;
      const up = ramp(t, 0, 8);
      s.arms = { front: lerpArm(IDLE_ARM, { shoulder: 150, elbow: 16, hand: "point" }, up) };
      s.leanOffset = 4 * up;
      break;
    }
    case 14: case 15:
      s.expression = "smug"; s.look = toJess;
      break;
    default:
      s.expression = b >= 8 ? "curious" : "confused"; s.look = b >= 11 ? toJess : { x: 6, y: -2 };
  }
  return s;
};

// ---------------------------------------------------------------------------
// Fern (asleep on the bookshelf until the buzzer)
// ---------------------------------------------------------------------------
export type FernState = { expression: FernExpression; pose: FernPose; poseProgress: number; yawn: number; asleep: number; zzz: boolean };

export const fernState = (f: number): FernState => {
  const b = beatAt(f).n;
  const t = f - beatStart(b);
  const s: FernState = { expression: "happy", pose: "idle", poseProgress: 1, yawn: 0, asleep: 0, zzz: false };
  if (b <= 3) { s.expression = "sleepy"; s.asleep = 1; s.zzz = true; }
  else if (b === 4) { s.asleep = 1 - ramp(t, 15, 21); s.expression = s.asleep > 0.5 ? "sleepy" : "unimpressed"; s.zzz = t < 15; }
  else if (b === 5) {
    s.expression = "unimpressed";
    s.yawn = t < 18 ? 0 : t < 50 ? Math.pow(Math.sin((Math.PI * (t - 18)) / 32), 1.2) : 0;
    if (f >= wordFrame(5, 1)) { s.pose = "explain"; s.poseProgress = ramp(f, wordFrame(5, 1), wordFrame(5, 1) + 10); }
  } else if (b === 6 || b === 7 || b === 9 || b === 11) {
    s.expression = "explaining"; s.pose = "explain"; s.poseProgress = b === 9 || b === 11 ? ramp(t, 0, 10) : 1;
  } else if (b === 13) {
    s.expression = "unimpressed";
  } else if (b === 14) {
    s.expression = t < 30 ? "unimpressed" : "sleepy"; s.asleep = ramp(t, 30, 44); s.zzz = t > 42;
  } else if (b === 15) {
    s.expression = "sleepy"; s.asleep = 1; s.zzz = true;
  }
  return s;
};
