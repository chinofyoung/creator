import React, { useId } from "react";
import { Easing, useCurrentFrame } from "remotion";
import { BLUSH, FEATURE_W, MOUTH_DARK, OUTLINE, OUTLINE_W, TONGUE } from "./cast";

// ---------------------------------------------------------------------------
// Fern: a sleepy potted fern who knows the real science.
// Local px at scale 1: pot bottom centre at (0, 0), Fern faces +x.
// Pot ≈ 216px wide; overall ≈ 440px tall with fronds.
// ---------------------------------------------------------------------------

export type FernExpression = "sleepy" | "explaining" | "unimpressed" | "happy";
export type FernPose = "idle" | "explain" | "point" | "shrug" | "stretch";

export type FernProps = {
  x: number;
  y: number;
  scale?: number;
  facing?: "left" | "right";
  expression: FernExpression;
  pose?: FernPose;
  /** 0..1 ease from idle into `pose`. */
  poseProgress?: number;
  /** 0..1 talk amount (e.g. from audio volume). */
  mouthOpen?: number;
  /** Manual yawn amount 0..1. Overrides the automatic yawn when set. */
  yawn?: number;
  /** Yawn automatically every `yawnEvery` frames (default true when idle). */
  autoYawn?: boolean;
  yawnEvery?: number;
  /** Extra frame offset to de-sync idle motion between instances. */
  animOffset?: number;
  shadow?: boolean;
  /** 0..1 eyes shut (asleep). */
  asleep?: number;
};

export const FERN_COLORS = {
  leaf: "#3fa34d",
  leafLight: "#6cc477",
  leafDeep: "#2b7d37",
  leafDarker: "#21652b",
  pot: "#fff8ea",
  potShade: "#f2e2c4",
  rim: "#ff6b57",
  rimShade: "#d94a38",
  soil: "#5b3b2a",
  glasses: "#ffc531",
  flower: "#ff9c8c",
};

const OW = OUTLINE_W;
const FW = FEATURE_W;
const C = FERN_COLORS;

const rad = (d: number) => (d * Math.PI) / 180;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const POT_TOP = -196; // rim top
const RIM_H = 34;
const RIM_HW = 116; // rim half-width
const BODY_TOP_HW = 104;
const BODY_BOT_HW = 80;
const FACE_X = 6;
const EYE_Y = -112;
const EYE_DX = 38;

// ---------------------------------------------------------------------------
// Frond: tapered, scalloped leaf blade along a curved rachis.
// angle: 0 = straight up, + = toward +x. bend: total heading change (deg)
// from base to tip, + = clockwise.
// ---------------------------------------------------------------------------
type FrondSpec = { angle: number; length: number; bend: number; width: number; lobes: number };

const rachis = (s: FrondSpec, n = 24) => {
  const pts: { x: number; y: number; h: number }[] = [];
  let x = 0;
  let y = 0;
  const step = s.length / n;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const h = rad(s.angle + s.bend * t);
    pts.push({ x, y, h });
    x += Math.sin(h) * step;
    y -= Math.cos(h) * step;
  }
  return pts;
};

const sample = (pts: ReturnType<typeof rachis>, t: number) => {
  const f = t * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(f));
  const u = f - i;
  const a = pts[i];
  const b = pts[i + 1];
  return { x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), h: lerp(a.h, b.h, u) };
};

const frondPaths = (s: FrondSpec) => {
  const pts = rachis(s);
  const width = (t: number) => s.width * Math.pow(Math.sin(Math.PI * (0.1 + 0.9 * t)), 0.7);
  // edge point: side +1 = left of travel direction (normal = heading - 90°)
  const edge = (t: number, side: 1 | -1, k: number, fwd = 0) => {
    const p = sample(pts, Math.min(1, t));
    const w = width(Math.min(1, t)) * k;
    const nx = -Math.cos(p.h) * side; // normal
    const ny = -Math.sin(p.h) * side;
    const tx = Math.sin(p.h);
    const ty = -Math.cos(p.h);
    return { x: p.x + nx * w + tx * fwd, y: p.y + ny * w + ty * fwd };
  };
  const N = s.lobes;
  const t0 = 0.06;
  const seg = (1 - t0) / N;
  const fmt = (p: { x: number; y: number }) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  let d = `M 0 0 `;
  // left side base -> tip
  for (let i = 0; i < N; i++) {
    const ta = t0 + seg * i;
    const peak = edge(ta + seg * 0.62, 1, 1.25, s.width * 0.18);
    const valley = edge(ta + seg, 1, 0.32);
    if (i === 0) d += `L ${fmt(edge(ta, 1, 0.35))} `;
    d += `Q ${fmt(peak)} ${fmt(valley)} `;
  }
  const tip = sample(pts, 1);
  d += `L ${fmt(tip)} `;
  // right side tip -> base (lobes offset by half a segment)
  for (let i = N - 1; i >= 0; i--) {
    const ta = t0 + seg * i + seg * 0.5;
    const peak = edge(Math.min(0.98, ta + seg * 0.12), -1, 1.25, s.width * 0.18);
    const valley = edge(Math.max(t0, ta - seg * 0.5), -1, 0.32);
    d += `Q ${fmt(peak)} ${fmt(valley)} `;
  }
  d += "Z";
  const rib = pts
    .filter((_, i) => i <= pts.length * 0.85)
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  return { d, rib };
};

const Frond: React.FC<{ s: FrondSpec; fill: string; rib: string; x: number; y: number; mirror?: boolean }> = ({
  s,
  fill,
  rib,
  x,
  y,
  mirror,
}) => {
  const p = frondPaths(s);
  return (
    <g transform={`translate(${x} ${y})${mirror ? " scale(-1 1)" : ""}`}>
      <path d={p.d} fill={fill} stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round" />
      <polyline points={p.rib} fill="none" stroke={rib} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

// Back crown of fronds (static spec + sway phase).
const crown: { x: number; a: number; len: number; bend: number; w: number; ph: number; deep: boolean }[] = [
  { x: -30, a: -30, len: 186, bend: -20, w: 27, ph: 0.0, deep: true },
  { x: 30, a: 30, len: 190, bend: 20, w: 27, ph: 1.7, deep: true },
  { x: -14, a: -12, len: 222, bend: -14, w: 30, ph: 0.9, deep: false },
  { x: 16, a: 13, len: 218, bend: 14, w: 30, ph: 2.4, deep: false },
  { x: 1, a: 1, len: 236, bend: 8, w: 31, ph: 1.3, deep: true },
];

// Arm-frond poses, in the arm's own mirrored frame (+angle = outward).
type ArmFrond = { angle: number; bend: number; length: number };
const armIdle: ArmFrond = { angle: 112, bend: 30, length: 150 };
const armPoses: Record<FernPose, { front: ArmFrond; back: ArmFrond }> = {
  idle: { front: armIdle, back: armIdle },
  // "Well, actually...": front frond raised up and out, tip curled in like a finger.
  explain: { front: { angle: 64, bend: -84, length: 160 }, back: armIdle },
  point: { front: { angle: 84, bend: -6, length: 176 }, back: armIdle },
  shrug: { front: { angle: 86, bend: -70, length: 150 }, back: { angle: 86, bend: -70, length: 150 } },
  stretch: { front: { angle: 34, bend: -8, length: 168 }, back: { angle: 34, bend: -8, length: 168 } },
};

const lerpArm = (a: ArmFrond, b: ArmFrond, t: number): ArmFrond => ({
  angle: lerp(a.angle, b.angle, t),
  bend: lerp(a.bend, b.bend, t),
  length: lerp(a.length, b.length, t),
});

// ---------------------------------------------------------------------------
// Face
// ---------------------------------------------------------------------------
type FernFace = {
  lid: number; // upper lid 0 open .. 1 closed
  lidTilt: number; // + lowers the inner corner
  lidBottom?: number;
  look: { x: number; y: number };
  brow: [number, number, number];
  browF?: [number, number, number];
  mouth: "content" | "flat" | "smile" | "talk";
  blush: number;
};

const faces: Record<FernExpression, FernFace> = {
  sleepy: { lid: 0.56, lidTilt: 6, look: { x: 0, y: 3 }, brow: [-6, -9, -7], mouth: "content", blush: 0.3 },
  explaining: {
    lid: 0.36,
    lidTilt: 0,
    look: { x: 4, y: 0 },
    brow: [-8, -11, -8],
    browF: [-17, -23, -16],
    mouth: "talk",
    blush: 0.3,
  },
  unimpressed: { lid: 0.6, lidTilt: -4, look: { x: 6, y: 2 }, brow: [-4, -5, -4], mouth: "flat", blush: 0.12 },
  happy: { lid: 0.3, lidTilt: 0, lidBottom: 0.25, look: { x: 0, y: 0 }, brow: [-10, -15, -11], mouth: "smile", blush: 0.5 },
};

const ERX = 21;
const ERY = 23;
const IRIS = 13.5;

const FernEye: React.FC<{ cx: number; side: -1 | 1; face: FernFace; lidExtra: number; clipId: string }> = ({
  cx,
  side,
  face,
  lidExtra,
  clipId,
}) => {
  const cy = EYE_Y;
  const lid = Math.min(1, Math.max(face.lid, lidExtra));
  if (lid > 0.92) {
    const ox = cx + side * ERX * 0.9;
    return (
      <g>
        <path d={`M ${cx - ERX * 0.9} ${cy + 3} Q ${cx} ${cy + ERY * 0.5} ${cx + ERX * 0.9} ${cy + 3}`}
          fill="none" stroke={OUTLINE} strokeWidth={FW + 0.5} strokeLinecap="round" />
        <path d={`M ${ox} ${cy + 3} l ${side * 10} ${3} M ${ox - side * 6} ${cy + 7} l ${side * 7} ${7}`}
          stroke={OUTLINE} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  }
  const top = cy - ERY - 2;
  const lidY = cy - ERY + 2 * ERY * lid;
  const tilt = Math.tan(rad(face.lidTilt)) * ERX;
  const xIn = cx - side * (ERX + 3);
  const xOut = cx + side * (ERX + 3);
  const ix = cx + face.look.x;
  const iy = cy + face.look.y + 3;
  const lb = face.lidBottom ?? 0;
  const lbY = cy + ERY - 2 * ERY * lb;
  // Lashes start where the lid line meets the outer edge of the eye.
  const ly = lidY - tilt;
  const lx = cx + side * ERX * Math.sqrt(Math.max(0, 1 - ((ly - cy) / ERY) ** 2));
  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <ellipse cx={cx} cy={cy} rx={ERX} ry={ERY} />
        </clipPath>
      </defs>
      <ellipse cx={cx} cy={cy} rx={ERX} ry={ERY} fill="#ffffff" />
      <g clipPath={`url(#${clipId})`}>
        <circle cx={ix} cy={iy} r={IRIS} fill={C.leafDeep} />
        <circle cx={ix} cy={iy} r={IRIS * 0.55} fill={OUTLINE} />
        <circle cx={ix + 3.5} cy={iy - 4} r={3.3} fill="#ffffff" />
        <path d={`M ${xIn} ${top} L ${xOut} ${top} L ${xOut} ${lidY - tilt} L ${xIn} ${lidY + tilt} Z`} fill={C.pot} />
        <path d={`M ${xIn} ${lidY + tilt} L ${xOut} ${lidY - tilt}`} stroke={OUTLINE} strokeWidth={FW} />
        {lb > 0.02 && (
          <>
            <path d={`M ${cx - ERX - 3} ${cy + ERY + 3} L ${cx - ERX - 3} ${lbY + 5} Q ${cx} ${lbY - 5} ${cx + ERX + 3} ${lbY + 5} L ${cx + ERX + 3} ${cy + ERY + 3} Z`} fill={C.pot} />
            <path d={`M ${cx - ERX - 3} ${lbY + 5} Q ${cx} ${lbY - 5} ${cx + ERX + 3} ${lbY + 5}`} fill="none" stroke={OUTLINE} strokeWidth={FW - 1} />
          </>
        )}
      </g>
      <ellipse cx={cx} cy={cy} rx={ERX} ry={ERY} fill="none" stroke={OUTLINE} strokeWidth={FW} />
      {/* long lashes sweeping out from the lid line's outer end */}
      <path d={`M ${lx} ${ly} l ${side * 13} ${-4} M ${lx - side * 5} ${ly - 3} l ${side * 10} ${-10} M ${lx - side * 11} ${ly - 4} l ${side * 5} ${-12}`}
        stroke={OUTLINE} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

const FernFaceView: React.FC<{ expression: FernExpression; blink: number; yawn: number; mouthOpen: number; uid: string; asleep?: number }> = ({
  expression,
  blink,
  yawn,
  mouthOpen,
  uid,
  asleep = 0,
}) => {
  const face = faces[expression];
  const lidExtra = Math.max(blink, asleep, yawn > 0.25 ? lerp(face.lid, 1, Math.min(1, (yawn - 0.25) / 0.5)) : 0);
  const eyes: [number, -1 | 1][] = [
    [FACE_X - EYE_DX, -1],
    [FACE_X + EYE_DX, 1],
  ];
  const mx = FACE_X + 2;
  const my = -62;
  const line = { fill: "none", stroke: OUTLINE, strokeWidth: FW, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  let mouth: React.ReactNode;
  if (yawn > 0.05) {
    const h = 5 + yawn * 22;
    mouth = (
      <g>
        <ellipse cx={mx} cy={my + h * 0.35} rx={10 + yawn * 6} ry={h} fill={MOUTH_DARK} stroke={OUTLINE} strokeWidth={FW - 0.5} />
        {h > 12 && <ellipse cx={mx} cy={my + h * 0.35 + h * 0.55} rx={7 + yawn * 3} ry={h * 0.3} fill={TONGUE} />}
      </g>
    );
  } else if (mouthOpen > 0.04 || face.mouth === "talk") {
    const o = face.mouth === "talk" ? Math.max(mouthOpen, 0.25) : mouthOpen;
    const h = 3 + o * 13;
    mouth = (
      <g>
        <ellipse cx={mx} cy={my + h * 0.4} rx={11} ry={h} fill={MOUTH_DARK} stroke={OUTLINE} strokeWidth={FW - 0.5} />
        {h > 8 && <ellipse cx={mx} cy={my + h * 0.9} rx={6} ry={h * 0.35} fill={TONGUE} />}
      </g>
    );
  } else if (face.mouth === "flat") {
    mouth = <path d={`M ${mx - 12} ${my + 2} Q ${mx + 2} ${my + 3} ${mx + 13} ${my - 1}`} {...line} />;
  } else if (face.mouth === "smile") {
    mouth = <path d={`M ${mx - 15} ${my - 2} Q ${mx} ${my + 13} ${mx + 15} ${my - 2}`} {...line} />;
  } else {
    // content: small wry smile, one corner tucked up
    mouth = (
      <g>
        <path d={`M ${mx - 11} ${my + 1} Q ${mx + 2} ${my + 6} ${mx + 13} ${my - 4}`} {...line} />
        <path d={`M ${mx + 11} ${my - 7} Q ${mx + 16} ${my - 4} ${mx + 15} ${my + 1}`} {...line} strokeWidth={FW - 1.5} />
      </g>
    );
  }
  return (
    <g>
      {eyes.map(([ex, side]) => (
        <ellipse key={`c${side}`} cx={ex + side * 14} cy={-74} rx={15} ry={9} fill={BLUSH} opacity={face.blush} />
      ))}
      {eyes.map(([ex, side]) => (
        <FernEye key={side} cx={ex} side={side} face={face} lidExtra={lidExtra} clipId={`fern-${uid}-${side}`} />
      ))}
      {/* slim half-moon reading glasses, perched low */}
      <g stroke={OUTLINE} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round">
        {eyes.map(([ex, side]) => (
          <path key={`g${side}`} d={`M ${ex - 25} ${EYE_Y + 14} L ${ex + 25} ${EYE_Y + 14} Q ${ex + 23} ${EYE_Y + 31} ${ex} ${EYE_Y + 31} Q ${ex - 23} ${EYE_Y + 31} ${ex - 25} ${EYE_Y + 14} Z`}
            fill="rgba(169, 219, 251, 0.35)" />
        ))}
        <path d={`M ${FACE_X - EYE_DX + 25} ${EYE_Y + 17} Q ${FACE_X} ${EYE_Y + 10} ${FACE_X + EYE_DX - 25} ${EYE_Y + 17}`} fill="none" />
      </g>
      {/* brows */}
      {eyes.map(([ex, side]) => {
        const b = side === 1 && face.browF ? face.browF : face.brow;
        const yawnLift = yawn * 6;
        const top = EYE_Y - ERY - yawnLift;
        return (
          <path key={`b${side}`} d={`M ${ex + side * 14} ${top + b[0]} Q ${ex} ${top + b[1] - 4} ${ex - side * 13} ${top + b[2]}`}
            fill="none" stroke={C.leafDeep} strokeWidth={7} strokeLinecap="round" />
        );
      })}
      {mouth}
    </g>
  );
};

// ---------------------------------------------------------------------------
// Fern
// ---------------------------------------------------------------------------
export const Fern: React.FC<FernProps> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  expression,
  pose = "idle",
  poseProgress = 1,
  mouthOpen = 0,
  yawn: yawnProp,
  autoYawn,
  yawnEvery = 150,
  animOffset = 0,
  shadow = true,
  asleep = 0,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const f = frame + animOffset;
  const p = Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, poseProgress)));

  // Automatic yawn: 48-frame swell starting 30 frames into each cycle.
  let yawn = 0;
  if (yawnProp !== undefined) {
    yawn = yawnProp;
  } else if (autoYawn ?? pose === "idle") {
    const t = (((f - 30) % yawnEvery) + yawnEvery) % yawnEvery;
    if (t < 48) yawn = Math.pow(Math.sin((Math.PI * t) / 48), 1.4);
  }

  // Slow blink (sleepy plants blink slowly): every 120 frames, 10 frames.
  const bt = (((f + 70) % 120) + 120) % 120;
  const blink = bt < 10 ? Math.sin((Math.PI * bt) / 10) : 0;

  // Slow sway, ~4.5s.
  const sway = Math.sin((f / 30) * ((2 * Math.PI) / 4.5));
  const breathe = Math.sin((f / 30) * ((2 * Math.PI) / 3.6));

  const target = armPoses[pose];
  let front = lerpArm(armIdle, target.front, p);
  let back = lerpArm(armIdle, target.back, p);
  // Yawn: both arm-fronds stretch up.
  front = lerpArm(front, armPoses.stretch.front, yawn * 0.85);
  back = lerpArm(back, armPoses.stretch.back, yawn * 0.85);
  // Idle droop sway; small "explaining" wiggle on a raised frond.
  front = { ...front, angle: front.angle + sway * 3, bend: front.bend + breathe * 3 };
  back = { ...back, angle: back.angle - sway * 3, bend: back.bend + breathe * 3 };
  if (pose === "explain") front = { ...front, bend: front.bend + Math.sin(f * 0.25) * 6 * p };
  if (pose === "point") front = { ...front, angle: front.angle + Math.sin(f * 0.3) * 2 * p };

  const squash = 1 + yawn * 0.035 + breathe * 0.006;
  const potTilt = sway * 1.2;

  const potPath = `M ${-BODY_TOP_HW} ${POT_TOP + RIM_H - 2} L ${BODY_TOP_HW} ${POT_TOP + RIM_H - 2}
    L ${BODY_BOT_HW + 2} -22 Q ${BODY_BOT_HW} 0 ${BODY_BOT_HW - 22} 0
    L ${-BODY_BOT_HW + 22} 0 Q ${-BODY_BOT_HW} 0 ${-BODY_BOT_HW - 2} -22 Z`;

  const VB_X = -320;
  const VB_Y = -520;
  const VB_W = 640;
  const VB_H = 560;

  return (
    <svg
      width={VB_W * scale}
      height={VB_H * scale}
      viewBox={`${VB_X} ${VB_Y} ${VB_W} ${VB_H}`}
      style={{ position: "absolute", left: x + VB_X * scale, top: y + VB_Y * scale, overflow: "visible" }}
    >
      {shadow && <ellipse cx={0} cy={2} rx={96} ry={12} fill="rgba(13, 42, 68, 0.18)" />}
      <g transform={facing === "left" ? "scale(-1 1)" : undefined}>
        <g transform={`rotate(${potTilt} 0 0) scale(1 ${squash})`}>
          {/* soil */}
          <ellipse cx={0} cy={POT_TOP + 2} rx={RIM_HW - 12} ry={16} fill={C.soil} stroke={OUTLINE} strokeWidth={OW} />
          {/* back crown */}
          {crown.map((c, i) => {
            const s = sway * (4 + i * 0.4) + Math.sin(f / 30 * 1.3 + c.ph) * 1.5;
            const lift = yawn * 6 * Math.sign(c.a || 1) * -1;
            return (
              <Frond key={i} x={c.x} y={POT_TOP + 4}
                s={{ angle: c.a + s + lift, length: c.len * (1 + yawn * 0.04), bend: c.bend + s * 0.6, width: c.w, lobes: 8 }}
                fill={c.deep ? C.leafDeep : C.leaf} rib={c.deep ? C.leafDarker : C.leafDeep} />
            );
          })}
          {/* a small flower tucked among the fronds */}
          <g transform={`translate(${-58 + sway * 3} ${POT_TOP - 88}) rotate(${sway * 6})`}>
            <path d="M 0 0 Q 4 40 2 92" fill="none" stroke={OUTLINE} strokeWidth={OW + 5} strokeLinecap="round" />
            <path d="M 0 0 Q 4 40 2 92" fill="none" stroke={C.leafDeep} strokeWidth={5} strokeLinecap="round" />
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx={0} cy={-15} rx={11} ry={16} transform={`rotate(${a})`} fill={C.flower} stroke={OUTLINE} strokeWidth={4.5} />
            ))}
            <circle cx={0} cy={0} r={9} fill={C.glasses} stroke={OUTLINE} strokeWidth={4} />
          </g>
          {/* pot body */}
          <path d={potPath} fill={C.pot} stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round" />
          <path d={`M ${-BODY_TOP_HW + 18} ${POT_TOP + RIM_H + 6} L ${-BODY_BOT_HW + 12} -16`} stroke={C.potShade} strokeWidth={14} strokeLinecap="round" />
          {/* rim */}
          <rect x={-RIM_HW} y={POT_TOP} width={RIM_HW * 2} height={RIM_H} rx={12} fill={C.rim} stroke={OUTLINE} strokeWidth={OW} />
          <path d={`M ${-RIM_HW + 16} ${POT_TOP + 10} L ${RIM_HW - 40} ${POT_TOP + 10}`} stroke={C.rimShade === C.rim ? "#fff" : "#ff9c8c"} strokeWidth={5} strokeLinecap="round" />
          <FernFaceView expression={expression} blink={blink} yawn={yawn} mouthOpen={mouthOpen} uid={uid} asleep={asleep} />
          {/* arm fronds drape over the rim */}
          <Frond x={-70} y={POT_TOP + 6} mirror s={{ ...back, width: 30, lobes: 7 }} fill={C.leafLight} rib={C.leafDeep} />
          <Frond x={70} y={POT_TOP + 6} s={{ ...front, width: 30, lobes: 7 }} fill={C.leafLight} rib={C.leafDeep} />
        </g>
      </g>
    </svg>
  );
};
