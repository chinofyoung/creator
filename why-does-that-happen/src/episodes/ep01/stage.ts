import { Easing, interpolate, spring } from "remotion";
import { Expression, Pose } from "../../characters/poses";
import { FernExpression, FernPose } from "../../characters/Fern";
import { KITCHEN } from "../../sets/Kitchen";
import { beatAt, beatStart, FPS, wordFrame } from "./timing";

// Staging for ep01: where everyone is and how they feel, as pure functions of
// the global frame. Positions are world px (the 1080x1920 kitchen).

export const JESS_POS = { x: 300, y: 1640, scale: 1.95 };
export const MAX_POS = { x: 860, y: 1700, scale: 1.85 };
export const MAX_PEEK_Y = 2060; // only eyes + quiff above the counter
export const FERN_POS = { x: 560, y: KITCHEN.SILL_Y + 2, scale: 0.95 };
export const ONION_POS = { x: 585, y: 1304 };
/** Jess's right (screen-right) eye in world px, for the car-wash close-up. */
export const JESS_EYE = { x: 383, y: 978 };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ramp = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });

/** Chop hits (frames) of chop.wav at beat 1 (measured transients). */
export const CHOP_HITS = [1, 5, 9, 13, 17, 21, 25, 30];

export const chopDown = (f: number): number => {
  // 1 = knife on the board, 0 = raised.
  let last = -99;
  for (const c of CHOP_HITS) if (c <= f) last = c;
  const t = f - last;
  if (last < 0 || t > 4) return f < 1 ? 0.6 : 0;
  return [1, 0.45, 0.05, 0.4][t] ?? 0;
};

export type JessState = {
  x: number; y: number; scale: number;
  pose: Pose; poseProgress: number; expression: Expression;
  tears: number; tearSquirt: boolean; look?: { x: number; y: number };
  holdingKnife: boolean; chop: number; animOffset: number;
};

export const jessState = (f: number): JessState => {
  const b = beatAt(f).n;
  const s = beatStart(b);
  const t = f - s;
  let pose: Pose = "idle";
  let pp = 1;
  let expression: Expression = "neutral";
  let tears = 0;
  let squirt = false;
  let look: { x: number; y: number } | undefined;
  let holdingKnife = false;
  let animOffset = 0;
  const toFern = { x: 4, y: -6 };
  const toMax = { x: 6, y: -1 };

  switch (b) {
    case 1:
      pose = "hold"; expression = "teary"; holdingKnife = true;
      tears = ramp(t, 0, 20, 0.55, 1); squirt = t >= 22 && t < 40;
      break;
    case 2:
      pose = "hold"; expression = "teary"; holdingKnife = true; tears = 1;
      break;
    case 3:
      expression = f < wordFrame(3, 5) ? "teary" : "confused";
      tears = ramp(t, 0, 120, 0.85, 0.45); look = f < wordFrame(3, 5) ? undefined : toMax;
      pp = ramp(t, 0, 10);
      break;
    case 4:
    case 5:
      expression = "confused"; tears = 0.45; look = b === 4 ? toMax : toFern;
      break;
    case 6:
      expression = "curious"; tears = 0.4; look = toFern;
      break;
    case 7: {
      const reached = t >= 92;
      expression = reached ? "teary" : "curious";
      tears = reached ? ramp(t, 92, 104, 0.3, 1) : 0.3; squirt = reached;
      look = reached ? undefined : { x: 5, y: 5 };
      break;
    }
    case 8:
      expression = "curious"; tears = 0.7; animOffset = 12; // lands a blink on the beat
      break;
    case 9: {
      const splash = beatStart(9) + 3 * FPS;
      expression = f < splash + 4 ? "teary" : "happy";
      tears = f < splash ? 0.8 : ramp(f, splash, splash + 10, 0.8, 0);
      look = f < splash ? toFern : undefined;
      break;
    }
    case 10:
      expression = "confused"; tears = 0; look = toMax;
      break;
    case 11:
      expression = "curious"; look = toFern;
      break;
    case 12:
      pose = "shrug"; pp = ramp(t, 0, 10); expression = "confused"; tears = 0.3;
      break;
    case 13:
      expression = t < 70 ? "amazed" : "curious"; look = t < 50 ? { x: -4, y: -8 } : toFern;
      break;
    case 14:
      expression = t < 14 ? "amazed" : "laughing"; look = toMax;
      break;
    case 15:
      expression = "happy"; look = toFern;
      break;
    case 16:
      pose = "point"; pp = ramp(t, 0, 10); expression = "happy";
      break;
  }
  return {
    ...JESS_POS, pose, poseProgress: pp, expression, tears, tearSquirt: squirt, look,
    holdingKnife, chop: b === 1 ? chopDown(t) : 0, animOffset,
  };
};

export type MaxState = {
  x: number; y: number; scale: number; lean: number;
  pose: Pose; poseProgress: number; expression: Expression;
  sunglasses: number; goggles: boolean; look?: { x: number; y: number };
};

export const maxState = (f: number): MaxState => {
  const b = beatAt(f).n;
  const t = f - beatStart(b);
  let x = MAX_POS.x;
  let y = MAX_POS.y;
  let lean = 0;
  let pose: Pose = "idle";
  let pp = 1;
  let expression: Expression = "smug";
  let sunglasses = 0;
  let goggles = false;
  let look: { x: number; y: number } | undefined;
  const toFern = { x: 4, y: -7 };

  if (b < 3) {
    x = 1500;
  } else if (b === 3) {
    const p = spring({ frame: t, fps: FPS, config: { damping: 12, mass: 1, stiffness: 110 } });
    x = 1500 + (MAX_POS.x - 1500) * p;
    // Leans back while braking, overshoot swings it forward.
    lean = interpolate(t, [0, 8, 16, 24], [-4, 10, -3, 0], { extrapolateRight: "clamp" });
    const down0 = wordFrame(3, 1);
    const up0 = wordFrame(3, 10);
    sunglasses = f < up0 ? ramp(f, down0 - 2, down0 + 4) : ramp(f, up0, up0 + 5, 1, 0);
    if (f >= wordFrame(3, 4) && f < wordFrame(3, 7)) {
      pose = "shrug";
      pp = ramp(f, wordFrame(3, 4), wordFrame(3, 4) + 8);
    }
    if (f >= wordFrame(3, 7)) {
      pose = "point";
      pp = ramp(f, wordFrame(3, 7), wordFrame(3, 7) + 8);
    }
  } else if (b === 4) {
    expression = "shocked";
  } else if (b === 5) {
    expression = "confused"; look = toFern;
  } else if (b <= 9) {
    expression = b === 9 ? "curious" : "thinking"; look = toFern;
  } else if (b === 10) {
    expression = "shocked"; pose = "worried"; pp = ramp(t, 0, 8);
    const duck = spring({ frame: t - 64, fps: FPS, config: { damping: 14, stiffness: 140 } });
    y = MAX_POS.y + (MAX_PEEK_Y - MAX_POS.y) * duck;
  } else if (b <= 13) {
    expression = "shocked"; pose = "worried";
    y = MAX_PEEK_Y + Math.sin(f * 0.15) * 6;
    look = { x: Math.sin(f * 0.05) > 0 ? -5 : 5, y: -2 };
  } else if (b === 14) {
    const up = spring({ frame: t, fps: FPS, config: { damping: 9, mass: 0.6, stiffness: 160 } });
    y = MAX_PEEK_Y + (MAX_POS.y - MAX_PEEK_Y) * up;
    goggles = true; expression = t < 20 ? "smug" : "happy";
    pose = "celebrate"; pp = ramp(t, 4, 14);
  } else {
    goggles = true; expression = "happy"; look = b === 15 ? toFern : undefined;
  }
  return { x, y, scale: MAX_POS.scale, lean, pose, poseProgress: pp, expression, sunglasses, goggles, look };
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
  let facing: "left" | "right" = "left";
  let yawn = 0;
  let asleep = 0;

  if (b <= 3) {
    expression = "sleepy"; asleep = 1;
    // a sleepy breath-yawn during Max's boast
    if (b === 3) yawn = 0;
  } else if (b === 4) {
    expression = "unimpressed"; facing = "right";
    asleep = 1 - ramp(t, 3, 7);
  } else if (b === 5) {
    expression = "unimpressed"; facing = "right";
    yawn = t < 30 ? Math.pow(Math.sin((Math.PI * t) / 30), 1.2) : 0;
  } else if (b >= 6 && b <= 13 && ![8, 10, 12].includes(b)) {
    expression = "happy"; pose = b === 6 || b === 9 || b === 13 ? "explain" : "point"; pp = ramp(t, 0, 10);
    facing = b === 11 ? "right" : "left";
  } else if (b === 8 || b === 12) {
    expression = "happy"; facing = "left";
  } else if (b === 10) {
    expression = "unimpressed"; facing = "right";
  } else if (b === 14) {
    expression = "unimpressed"; facing = "right";
  } else if (b === 15) {
    expression = "unimpressed"; pose = "shrug"; pp = ramp(t, 0, 10); facing = "right";
  } else {
    expression = "happy"; facing = "left";
  }
  return { expression, pose, poseProgress: clamp01(pp), facing, yawn, asleep };
};
