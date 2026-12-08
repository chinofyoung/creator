// Angle-driven pose table for the character rig.
//
// Arm angle convention (degrees), per arm in its own mirrored frame:
//   shoulder: 0 = hanging straight down, +90 = straight out sideways (away
//             from the body), 180 = straight up, negative = across the body.
//   elbow:    bend added to the shoulder angle for the forearm
//             (forearm world angle = shoulder + elbow).
//   upper/fore: optional length multipliers (foreshortening when a segment
//             points toward the camera).
// "front" is the arm on the side the character faces; "back" the other one.

export type Pose =
  | "idle"
  | "wave"
  | "point"
  | "walk"
  | "think"
  | "worried"
  | "celebrate"
  | "hold"
  | "shrug";

export type Expression =
  | "neutral"
  | "happy"
  | "curious"
  | "amazed"
  | "confused"
  | "laughing"
  | "smug"
  | "shocked"
  | "thinking"
  | "teary"
  | "pain"
  | "relieved"
  | "grossed"
  | "dizzy";

export type HandShape = "mitt" | "open" | "point";

export type ArmPose = {
  shoulder: number;
  elbow: number;
  upper?: number;
  fore?: number;
  hand?: HandShape;
};

export type PoseDef = {
  front: ArmPose;
  back: ArmPose;
  /** Upper-body lean toward the facing direction (deg). */
  lean: number;
  /** Head tilt toward the facing direction (deg). */
  headTilt: number;
  /** Shoulders raised (px, hunched when worried). */
  shoulderLift: number;
};

const idleArm: ArmPose = { shoulder: 9, elbow: -10, hand: "mitt" };

export const poses: Record<Pose, PoseDef> = {
  idle: { front: idleArm, back: idleArm, lean: 0, headTilt: 0, shoulderLift: 0 },
  // Wave: elbow oscillation is added at render time.
  wave: {
    front: { shoulder: 126, elbow: 14, hand: "open" },
    back: idleArm,
    lean: -2,
    headTilt: 4,
    shoulderLift: 0,
  },
  point: {
    front: { shoulder: 94, elbow: -4, hand: "point" },
    back: { shoulder: 12, elbow: -14, hand: "mitt" },
    lean: 3,
    headTilt: 2,
    shoulderLift: 0,
  },
  // Walk arm/leg swing is generated at render time from the frame.
  walk: { front: idleArm, back: idleArm, lean: 3, headTilt: 0, shoulderLift: 0 },
  // Front hand on chin (upper arm foreshortened: elbow toward camera),
  // back arm folded across the chest supporting the elbow.
  think: {
    front: { shoulder: 9, elbow: -171, upper: 0.55, hand: "mitt" },
    back: { shoulder: -30, elbow: -72, hand: "mitt" },
    lean: 0,
    headTilt: 7,
    shoulderLift: 0,
  },
  // Both hands drawn up to the chest, shoulders hunched.
  worried: {
    front: { shoulder: -4, elbow: -150, hand: "mitt" },
    back: { shoulder: -4, elbow: -150, hand: "mitt" },
    lean: -2,
    headTilt: -4,
    shoulderLift: 7,
  },
  celebrate: {
    front: { shoulder: 136, elbow: 8, hand: "open" },
    back: { shoulder: 136, elbow: 8, hand: "open" },
    lean: 0,
    headTilt: 0,
    shoulderLift: 0,
  },
  // Elbows out, forearms up and outward, palms up, shoulders raised.
  shrug: {
    front: { shoulder: 34, elbow: 78, fore: 0.95, hand: "open" },
    back: { shoulder: 34, elbow: 78, fore: 0.95, hand: "open" },
    lean: 0,
    headTilt: -7,
    shoulderLift: 9,
  },
  // Hands in front of the chest at ~(±29, -206) local px: place props there.
  hold: {
    front: { shoulder: 10, elbow: -90, fore: 0.6, hand: "mitt" },
    back: { shoulder: 10, elbow: -90, fore: 0.6, hand: "mitt" },
    lean: 0,
    headTilt: 0,
    shoulderLift: 0,
  },
};

export const idlePose = poses.idle;
