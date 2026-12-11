import React from "react";
import { AbsoluteFill } from "remotion";
import { CAST_GRIP_Y, CAST_LF, CAST_LU, CAST_SHOULDERS, CastArm, CastHand, CastView } from "../../kit/Person";
import { UNIT } from "../../kit/pieces";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { clamp01, lerp, wave } from "../../episode/anim";
import { ArkAfloat } from "../../sheets/Ep04DesignSheet";

// Task 5's own helpers for the Ep04 beats 7-E (Task 4's common.tsx is left alone). Reused read-only:
// Ep04DesignSheet (ArkAfloat), Task 4's ./common (Rain, NightSky, NightLayer, GodLight, Animal, Bird, ViewerGlow,
// Fam), Ep02's PaperHeart.
//   ArkRig      ArkAfloat in its own rig Frame, with children placed in rig coordinates (Pip on the deck, Noah at
//               the hatch); rigPt maps a rig point to the stage
//   LiveSea     the gentle sea, each wave strip bobbing and sliding on its own (nothing ever in the water)
//   Flyer       a flapping Ep04 bird (flight/dove-a|b, flight/raven-a|b), the dove optionally with the olive leaf
//   Clip        clips its children above a stage line (Noah looking out of the roof hatch)
//   FadeIn      a gentle dip at a change of place that never opens on a blank frame (sp01 lesson: from 0.5)
//   nightAt     the day -> night -> day amount (drawn with common's NightSky / NightLayer: plain deep blue, no stars)
//   Evening     a warm golden-evening wash

export type ArkAt = [number, number, number];

/** A rig point (ark rig fpx: origin = ground under the middle of the keel) on the stage. */
export const rigPt = (ark: ArkAt, p: [number, number]): [number, number] => [ark[0] + p[0] * ark[2], ark[1] + p[1] * ark[2]];

/** Rig landmarks (Ep03 ark rig + Ep04 afloat pieces). */
export const RIG = {
  /** Pip on the deck at the bow, under the roof's eave */
  bow: [-430, -333] as [number, number],
  /** the opening of the window (8:6) high on the cabin */
  window: [312, -412] as [number, number],
  /** the doorway's sill (the ramp's top) */
  sill: [-170, -62] as [number, number],
  /** the ramp's foot on the ground */
  rampFoot: [-430, 10] as [number, number],
  /** the roof ridge right of the covering (Pip's perch on the roof) */
  ridge: [330, -548] as [number, number],
};

/** ArkAfloat in a rig Frame; `children` are drawn after it, in rig coordinates (rocking with it). */
export const ArkRig: React.FC<
  React.ComponentProps<typeof ArkAfloat> & { children?: React.ReactNode; before?: React.ReactNode }
> = ({ x, y, scale = 1, rock = 0, children, before, ...rest }) => (
  <Frame x={x} y={y} scale={scale} rotate={rock}>
    {before}
    <ArkAfloat x={0} y={0} {...rest} />
    {children}
  </Frame>
);

/**
 * The gentle sea (sea/horizon + the three wave strips): each strip bobs (+-5 px, slow) and slides back and forth on
 * its own; `down` lowers the water (8:3). `between` = the ark (after wave-mid, before wave-front); `behind` = far
 * peaks / hills (before the horizon).
 */
export const LiveSea: React.FC<{
  f: number;
  down?: number;
  between?: React.ReactNode;
  behind?: React.ReactNode;
  calm?: number;
}> = ({ f, down = 0, between, behind, calm = 1 }) => (
  <>
    {behind}
    <WorldPiece name="sea/horizon" y={down * 0.3} />
    <WorldPiece name="sea/wave-back" x={wave(f, 260, 150 * calm)} y={down * 0.6 + wave(f, 120, 4 * calm)} />
    <WorldPiece name="sea/wave-mid" x={wave(f, 230, 170 * calm, 2)} y={down * 0.8 + wave(f, 105, 5 * calm, 1)} />
    {between}
    <WorldPiece name="sea/wave-front" x={wave(f, 210, 190 * calm, 4)} y={down + wave(f, 95, 6 * calm, 2)} />
  </>
);

/** The ark's gentle rock on the waves (deg, well inside +-2). */
export const rockAt = (f: number, k = 1) => k * (wave(f, 150, 1.1) + wave(f, 61, 0.35, 1));
/** The ark's gentle bob on the waves (px). */
export const bobAt = (f: number, k = 1) => k * wave(f, 105, 4, 1);

/**
 * A flapping Ep04 bird. kind: dove | raven. Origin = body centre; faces right unless flipX. `pose` "perch" draws the
 * dove perched (no flap). `leaf` adds flight/dove-leaf (same origin).
 */
export const Flyer: React.FC<{
  kind: "dove" | "raven";
  x: number;
  y: number;
  f: number;
  s?: number;
  flipX?: boolean;
  rate?: number;
  phase?: number;
  rotate?: number;
  perch?: boolean;
  leaf?: boolean;
  opacity?: number;
}> = ({ kind, x, y, f, s = 1, flipX = false, rate = 5, phase = 0, rotate = 0, perch = false, leaf = false, opacity }) => {
  const up = Math.floor((f + phase) / rate) % 2 === 0;
  const pose = perch && kind === "dove" ? "perch" : up ? "a" : "b";
  return (
    <Frame x={x} y={y} scale={s} flipX={flipX} rotate={rotate} opacity={opacity}>
      <WorldPiece name={`flight/${kind}-${pose}`} />
      {leaf && kind === "dove" ? <WorldPiece name="flight/dove-leaf" /> : null}
    </Frame>
  );
};

/** Position along a path of keyframes [frame, x, y] (smoothstep between keys, clamped). */
export function pathAt(f: number, path: [number, number, number][]): [number, number] {
  if (f <= path[0][0]) return [path[0][1], path[0][2]];
  for (let i = 1; i < path.length; i++) {
    const [f1, x1, y1] = path[i];
    const [f0, x0, y0] = path[i - 1];
    if (f <= f1) {
      const t = clamp01((f - f0) / Math.max(1, f1 - f0));
      const e = t * t * (3 - 2 * t);
      return [lerp(x0, x1, e), lerp(y0, y1, e)];
    }
  }
  const l = path[path.length - 1];
  return [l[1], l[2]];
}

/** Heading of a path at f: true when moving left (flip the bird). */
export function pathLeft(f: number, path: [number, number, number][]): boolean {
  const a = pathAt(f - 2, path);
  const b = pathAt(f + 2, path);
  return b[0] < a[0] - 0.01;
}

/**
 * Clips its children to the part of the parent above line y = `top` (parent coordinates; works inside a Frame):
 * Noah's head and shoulders in the roof hatch, nothing below the roof line.
 */
export const Clip: React.FC<{ top: number; children?: React.ReactNode }> = ({ top, children }) => (
  <div style={{ position: "absolute", left: -4000, top: -4000, width: 8000, height: 4000 + top, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 4000, top: 4000, width: 0, height: 0 }}>{children}</div>
  </div>
);

/** A gentle dip at a change of place: the new place already shows (half dimmed), settling in `len` frames. */
export const FadeIn: React.FC<{ t: number; len?: number; color?: string; from?: number }> = ({ t, len = 14, color = "#F3E6CC", from = 0.5 }) => {
  const k = from * (1 - clamp01(t / len));
  return k > 0.001 ? <AbsoluteFill style={{ background: color, opacity: k, pointerEvents: "none" }} /> : null;
};

/** 0..1 night amount for a soft day -> night -> day cycle centred on `mid` (half-width `half`, `hold` at full). */
export const nightAt = (f: number, mid: number, half = 26, hold = 10) => {
  const d = Math.abs(f - mid);
  if (d <= hold) return 1;
  const t = clamp01((d - hold) / half);
  return 1 - t * t * (3 - 2 * t);
};

/** A warm golden-evening wash (9.2-9.4). */
export const Evening: React.FC<{ k: number }> = ({ k }) =>
  k <= 0.001 ? null : (
    <AbsoluteFill style={{ background: "rgb(255,196,120)", opacity: 0.16 * k, mixBlendMode: "multiply", pointerEvents: "none" }} />
  );

/**
 * Where a Person's near (viewer-left, armL) hand is, on the stage: the Person kit's arm chain (shoulder, upper arm
 * CAST_LU, forearm CAST_LF, grip point CAST_GRIP_Y along the hand), unflipped. Used to keep the dove on Noah's palm.
 */
export function handPt(x: number, y: number, s: number, view: CastView, arm: CastArm): [number, number] {
  const [sx, sy] = CAST_SHOULDERS[view].L;
  const r = (d: number) => (d * Math.PI) / 180;
  const a1 = r(arm.shoulder);
  const a2 = r(arm.shoulder + arm.elbow);
  const a3 = r(arm.shoulder + arm.elbow + (arm.wrist ?? 0));
  const px = sx - CAST_LU * Math.sin(a1) - CAST_LF * Math.sin(a2) - CAST_GRIP_Y * Math.sin(a3);
  const py = sy + CAST_LU * Math.cos(a1) + CAST_LF * Math.cos(a2) + CAST_GRIP_Y * Math.cos(a3);
  return [x + px * UNIT * s, y + py * UNIT * s];
}

/** Lerp two arm poses. */
export const armLerp = (a: CastArm, b: CastArm, t: number, hand?: CastHand): CastArm => ({
  shoulder: lerp(a.shoulder, b.shoulder, t),
  elbow: lerp(a.elbow, b.elbow, t),
  hand: hand ?? (t < 0.5 ? a.hand : b.hand),
});

/** Little sprouts popping up (scaleY 0 -> 1 about their base) at frame `at`. */
export const Sprout: React.FC<{ f: number; at: number; x: number; y: number; s?: number; flipX?: boolean }> = ({ f, at, x, y, s = 1, flipX }) => {
  if (f < at) return null;
  const t = clamp01((f - at) / 14);
  const k = 1 - Math.pow(1 - t, 3);
  return <WorldPiece name="dryground/sprouts" x={x} y={y} scale={s} scaleY={k * (1 + 0.04 * Math.sin((f - at) / 9))} flipX={flipX} rotate={wave(f, 90, 2, x)} />;
};
