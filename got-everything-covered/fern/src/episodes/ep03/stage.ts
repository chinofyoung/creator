import { Easing, interpolate } from "remotion";
import { ArmPose, Expression, Pose } from "../../characters/poses";
import { FernExpression, FernPose } from "../../characters/Fern";
import { WAGON_BED_Y } from "../../props/Wagon";
import { beatAt, beatStart, wordFrame } from "./timing";

// Staging for ep03 (pure functions of the global frame). World px: the
// 1440 x 1920 park. Fern rides in Jess's wagon (left), Jess stands in the
// middle, Max (right) in front of the ice cream truck parked on the path.

export const GROUND_Y = 1740;
export const WAGON = { x: 300, y: 1752, s: 1 };
/** Fern's pot sits up on a folded blanket in the wagon bed, so her face clears the side panel. */
export const FERN_POS = { x: WAGON.x + 4, y: WAGON.y + WAGON_BED_Y - 52, scale: 0.8 };
export const JESS_POS = { x: 590, y: 1752, scale: 1.9 };
export const MAX_POS = { x: 885, y: 1742, scale: 1.62 };
export const TRUCK = { x: 1130, y: 1370, s: 0.82 };

/** Truck arrival (beat 1): drives in from off-screen right and brakes. */
export const TRUCK_STOP = 40;
export const AWNING_AT = 46;
export const SHAKE_ON_COUNTER = 60;

/** SFX nudges onto the words they illustrate (timeline offsets are estimates). */
export const SQUEAK_AT = wordFrame(7, 14);
export const WHOOSH_AT = wordFrame(7, 18);
/** Beat 4: "AAAH!" */
export const AAAH_AT = wordFrame(4, 4);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const ramp = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });

export const truckState = (f: number) => {
  const p = interpolate(f, [0, TRUCK_STOP], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const dx = (1 - p) * 820;
  const settle = f >= TRUCK_STOP ? Math.sin((f - TRUCK_STOP) * 0.7) * 10 * Math.exp(-(f - TRUCK_STOP) * 0.12) : Math.sin(f * 1.3) * 2;
  return {
    dx,
    driven: -dx,
    bounce: settle,
    awning: ramp(f, AWNING_AT, AWNING_AT + 8),
    notes: f < 240 ? 1 : 0,
    shakeOnCounter: f >= SHAKE_ON_COUNTER && f < beatStart(2) ? interpolate(f, [SHAKE_ON_COUNTER, SHAKE_ON_COUNTER + 6], [0.3, 1], { extrapolateRight: "clamp" }) : 0,
  };
};

/**
 * Two-bone IK for the rig's arms (rig px, character facing +x, feet at 0,0).
 * side +1 = front arm, -1 = back arm. Same as Ep 2.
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
// Max: giant milkshake in his back hand all episode (from beat 2).
// ---------------------------------------------------------------------------
const MAX_ARM = { build: 0.98, armLength: 1.12 };
/** Max's mouth in rig px (head scale 0.97 about the neck pivot). */
export const MAX_MOUTH = { x: 12, y: -342 };
const SHAKE_REST = { x: -6, y: -150 };
const SHAKE_SIP = { x: 0, y: -168 };
/** Arm hanging at his side, cup dangling (frozen). */
const SHAKE_LOW = { x: -66, y: -146 };

export type MaxState = {
  pose: Pose; poseProgress: number; expression: Expression; facing: "left" | "right";
  look?: { x: number; y: number };
  arms?: { front?: Partial<ArmPose>; back?: Partial<ArmPose> };
  sunglasses: number; frost: number; frostMelt: number; shiver: number;
  /** Milkshake: shown, hand position (rig px), level, sucking, straw tip relative to the hand. */
  shake: boolean; hand: { x: number; y: number }; level: number; sucking: number; strawTip: { x: number; y: number };
  hop: number;
  /** World x offset (he steps back toward the truck while frozen). */
  dx: number;
};

export const maxState = (f: number): MaxState => {
  const b = beatAt(f).n;
  const t = f - beatStart(b);
  let pose: Pose = "idle";
  let pp = 1;
  let expression: Expression = "smug";
  let facing: "left" | "right" = "left";
  let look: { x: number; y: number } | undefined;
  let front: ArmPose | undefined;
  let sunglasses = 1;
  let frost = 0;
  let frostMelt = 0;
  let shiver = 0;
  let hand = SHAKE_REST;
  let level = 0.92;
  let sucking = 0;
  let strawTipAbs = { x: 40, y: -250 };
  let hop = 0;
  let dx = 0;
  const shake = b >= 2;

  const frozen = () => {
    expression = "pain"; sunglasses = 0; frost = 1; shiver = 1; level = 0.06;
    hand = SHAKE_LOW;
    strawTipAbs = { x: SHAKE_LOW.x + 26, y: SHAKE_LOW.y - 112 };
    front = armIK({ x: 104, y: -398 }, 1, { ...MAX_ARM, hand: "open" });
  };

  switch (b) {
    case 1:
      // waiting for the truck: turns to it, hops when it stops
      facing = "right"; expression = f < TRUCK_STOP ? "curious" : "amazed"; sunglasses = 0;
      if (f > TRUCK_STOP + 2) { pose = "celebrate"; pp = ramp(f, TRUCK_STOP + 2, TRUCK_STOP + 10) * (1 - ramp(f, 84, 94)); }
      look = { x: 6, y: -2 };
      break;
    case 2:
      // smug boast, sunglasses down; points on "Watch me"
      expression = "smug"; look = { x: -2, y: 0 };
      // "Watch me": index finger up
      if (f >= wordFrame(2, 4) - 4) front = lerpArm(IDLE_ARM, { shoulder: 152, elbow: 14, hand: "point" }, ramp(f, wordFrame(2, 4) - 4, wordFrame(2, 4) + 6));
      break;
    case 3: {
      // the big slurp: straw to the mouth, level drops fast
      const up = ramp(t, 0, 6);
      hand = { x: SHAKE_REST.x + (SHAKE_SIP.x - SHAKE_REST.x) * up, y: SHAKE_REST.y + (SHAKE_SIP.y - SHAKE_REST.y) * up };
      strawTipAbs = { x: MAX_MOUTH.x + 2 * up + 40 * (1 - up), y: MAX_MOUTH.y + 6 + (1 - up) * 92 };
      sucking = ramp(t, 4, 8);
      level = interpolate(t, [6, 54], [0.92, 0.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
      expression = "smug";
      // cheeks pull in a bit: small shiver of effort
      shiver = 0.25;
      break;
    }
    case 4: {
      level = 0.06;
      if (f < AAAH_AT - 2) {
        // "See? Totally fine. Totally..."
        expression = t < 50 ? "smug" : "happy"; sunglasses = 1;
        const down = ramp(t, 0, 8);
        hand = { x: SHAKE_SIP.x + (SHAKE_REST.x - SHAKE_SIP.x) * down, y: SHAKE_SIP.y + (SHAKE_REST.y - SHAKE_SIP.y) * down };
        // proud hand on his own chest: "see?"
        front = lerpArm(IDLE_ARM, armIK({ x: 34, y: -236 }, 1, { ...MAX_ARM, hand: "open" }), ramp(t, 6, 14) * (1 - ramp(f, AAAH_AT - 14, AAAH_AT - 4)));
        // a little stiffening wobble on the second "Totally..."
        if (f > wordFrame(4, 3)) shiver = 0.3;
      } else {
        frozen();
        frost = ramp(f, AAAH_AT - 2, AAAH_AT + 22);
        sunglasses = 1 - ramp(f, AAAH_AT - 2, AAAH_AT + 4);
        front = lerpArm(IDLE_ARM, armIK({ x: 104, y: -398 }, 1, { ...MAX_ARM, hand: "open" }), ramp(f, AAAH_AT - 2, AAAH_AT + 5));
      }
      break;
    }
    case 13:
      // tongue pressed up: relief, frost melts away
      frozen();
      expression = "relieved"; shiver = 1 - ramp(t, 0, 20);
      frostMelt = ramp(t, 4, 56);
      front = lerpArm(armIK({ x: 104, y: -398 }, 1, { ...MAX_ARM, hand: "open" }), IDLE_ARM, ramp(t, 20, 34));
      break;
    case 14:
      expression = "happy"; hand = SHAKE_REST; level = 0.06; sunglasses = ramp(t, 10, 18);
      pose = "point"; pp = 0; look = { x: -3, y: 0 };
      // relaxed and grinning; the empty cup hangs at his side
      hand = SHAKE_LOW; strawTipAbs = { x: SHAKE_LOW.x + 26, y: SHAKE_LOW.y - 112 };
      hop = 0;
      break;
    default:
      // beats 5-12: still frozen in the background, a step back toward the
      // truck so his hand-on-head stays clear of Jess in her shots
      frozen();
      dx = 95;
  }

  const strawTip = { x: strawTipAbs.x - hand.x, y: strawTipAbs.y - hand.y };
  const back = armIK(hand, -1, { ...MAX_ARM, elbowOut: true });
  return {
    pose, poseProgress: clamp01(pp), expression, facing, look,
    arms: { back: shake ? back : undefined, front },
    sunglasses, frost, frostMelt, shiver, shake, hand, level, sucking, strawTip, hop, dx,
  };
};

// ---------------------------------------------------------------------------
// Jess
// ---------------------------------------------------------------------------
export type JessState = {
  pose: Pose; poseProgress: number; expression: Expression; facing: "left" | "right";
  look?: { x: number; y: number };
  arms?: { front?: Partial<ArmPose>; back?: Partial<ArmPose> };
};

const CROSSED = { front: { shoulder: -26, elbow: -84, hand: "mitt" as const }, back: { shoulder: -34, elbow: -70, hand: "mitt" as const } };

export const jessState = (f: number): JessState => {
  const b = beatAt(f).n;
  const t = f - beatStart(b);
  let pose: Pose = "idle";
  let pp = 1;
  let expression: Expression = "happy";
  let facing: "left" | "right" = "right";
  let look: { x: number; y: number } | undefined;
  let arms: JessState["arms"];
  const toMax = { x: 6, y: -2 };
  const toFern = { x: 6, y: 3 };

  switch (b) {
    case 1:
      expression = f < TRUCK_STOP ? "curious" : "amazed"; look = { x: 6, y: -4 };
      if (f > TRUCK_STOP) { pose = "wave"; pp = ramp(f, TRUCK_STOP, TRUCK_STOP + 8) * (1 - ramp(f, 84, 94)); }
      break;
    case 2: {
      // skeptical: arms crossed, one brow up
      expression = t < 40 ? "confused" : "smug"; look = toMax;
      const k = ramp(t, 2, 12);
      arms = { front: lerpArm(IDLE_ARM, CROSSED.front, k), back: lerpArm(IDLE_ARM, CROSSED.back, k) };
      break;
    }
    case 3:
      expression = "shocked"; look = toMax;
      arms = { front: CROSSED.front, back: CROSSED.back };
      break;
    case 4:
      look = toMax;
      if (f < AAAH_AT) { expression = "confused"; arms = { front: CROSSED.front, back: CROSSED.back }; }
      else { expression = "shocked"; pose = "worried"; pp = ramp(f, AAAH_AT, AAAH_AT + 8); }
      break;
    case 5:
      // turns to the wagon and points at Fern
      facing = "left"; expression = "curious"; look = toFern;
      pose = "point"; pp = ramp(t, 4, 14) * (1 - ramp(t, 70, 84));
      break;
    case 6:
      facing = "left"; expression = t < 60 ? "curious" : "laughing"; look = toFern;
      if (t >= 60) look = undefined;
      break;
    case 9:
      facing = "left"; pose = "shrug"; pp = ramp(t, 2, 12); expression = "curious"; look = toFern;
      break;
    case 10:
      facing = "left"; expression = "laughing";
      break;
    case 11:
      facing = "left"; pose = "worried"; pp = ramp(t, 2, 10); expression = "confused"; look = toFern;
      break;
    case 13:
      expression = "amazed"; look = toMax;
      break;
    case 14:
      // turns out and points up-left ("comments!"), arm clear of Max
      expression = "happy"; facing = "left"; look = { x: 4, y: -2 };
      arms = { front: lerpArm(IDLE_ARM, { shoulder: 140, elbow: -8, hand: "point" }, ramp(t, 0, 10)) };
      break;
    default:
      facing = "left"; expression = "curious"; look = toFern;
  }
  return { pose, poseProgress: clamp01(pp), expression, facing, look, arms };
};

// ---------------------------------------------------------------------------
// Fern (dozing in the wagon until Jess asks)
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
  const facing: "left" | "right" = "right";
  let yawn = 0;
  let asleep = 0;

  if (b <= 4) {
    expression = "sleepy"; asleep = 1;
  } else if (b === 5) {
    expression = "sleepy"; asleep = 1 - ramp(f, wordFrame(5, 0) + 4, wordFrame(5, 0) + 12);
    if (asleep < 0.5) expression = "unimpressed";
  } else if (b === 6) {
    expression = "unimpressed";
    // big yawn over "Mmm..."
    yawn = t < 50 ? Math.pow(Math.sin((Math.PI * t) / 50), 1.2) : 0;
    if (f >= wordFrame(6, 7) - 4) { pose = "shrug"; pp = ramp(f, wordFrame(6, 7) - 4, wordFrame(6, 7) + 8); }
  } else if (b === 9) {
    expression = "happy";
  } else if (b === 10) {
    expression = "unimpressed"; pose = "explain"; pp = ramp(t, 0, 10);
  } else if (b === 11) {
    expression = "happy";
  } else if (b === 13) {
    expression = "unimpressed";
  } else {
    expression = "happy";
  }
  return { expression, pose, poseProgress: clamp01(pp), facing, yawn, asleep };
};
