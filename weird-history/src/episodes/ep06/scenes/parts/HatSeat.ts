import { BICORNE_TOP } from "../../../../kit/figures/napoleonic";

/**
 * Where a rabbit sits on Napoleon's bicorne, for scenes that draw it as a separate `Rabbit` instead of the kit's
 * `hatRabbit` prop (the nested kit rabbit's outlines scale with Napoleon, so at close-up scale it inks to a blob).
 *
 * Mirrors the kit's own hatRabbit placement in Napoleon.tsx: the rabbit at (-8, BICORNE_TOP + 7) in hat space,
 * through the hat lift (-9), the head's 1.12 scale and per-pose head tilt, the head at (0, -250), the body's per-pose
 * lean about the hip (y -118) and the body's UP shift (-14). The pose angles are copied from the kit's POSES table
 * (not exported there): keep them in step if the kit poses change.
 */
const HEAD_Y = -250;
const HIP_Y = -118;
const UP = 14;
const HAT_LIFT = -9;
const HEAD_SCALE = 1.12;

export type HatPose = "handInCoat" | "victory";
const POSE_ANGLES: Record<HatPose, { lean: number; headTilt: number }> = {
  handInCoat: { lean: -2, headTilt: -4 },
  victory: { lean: -3, headTilt: -8 },
};

const rot = ([x, y]: [number, number], deg: number, [cx, cy]: [number, number] = [0, 0]): [number, number] => {
  const a = (deg * Math.PI) / 180;
  const dx = x - cx;
  const dy = y - cy;
  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
};

/** Napoleon-local (facing right, scale 1) seat point of the hat rabbit, rounded: handInCoat [-21, -336], victory [-30, -335]. */
export const hatSeat = (pose: HatPose): [number, number] => {
  const { lean, headTilt } = POSE_ANGLES[pose];
  let p: [number, number] = [-8 * HEAD_SCALE, (BICORNE_TOP + 7 + HAT_LIFT) * HEAD_SCALE];
  p = rot(p, headTilt);
  p = rot([p[0], p[1] + HEAD_Y], lean, [0, HIP_Y]);
  return [Math.round(p[0]), Math.round(p[1] - UP)];
};

/** The hat rabbit's tilt in degrees (head tilt + body lean): handInCoat -6, victory -11. */
export const hatTilt = (pose: HatPose) => POSE_ANGLES[pose].lean + POSE_ANGLES[pose].headTilt;

/** The hat rabbit's scale relative to Napoleon's (the kit's 0.7 inside the 1.12 head): multiply by his scale. */
export const HAT_RABBIT_K = 0.7 * HEAD_SCALE;
