import React, { useId } from "react";
import { Easing, useCurrentFrame } from "remotion";
import {
  BLUSH,
  cast,
  CastMember,
  CharacterId,
  FEATURE_W,
  MOUTH_DARK,
  OUTLINE,
  OUTLINE_W,
  TONGUE,
} from "./cast";
import { ArmPose, Expression, HandShape, idlePose, Pose, poses } from "./poses";
import { SwimGogglesGlyph } from "../props/SwimGoggles";
import { TearStreams } from "../props/Tears";
import { BareFoot, RingFloat, TowelColors, TowelDrape, WetDrips } from "../props/Swimwear";

// ---------------------------------------------------------------------------
// Rig geometry (local px at scale 1; feet on y = 0, character faces +x).
// Body ≈ 520px tall before the per-character height/headScale multipliers.
// ---------------------------------------------------------------------------
const HIP_Y = -170;
const HIP_X = 25;
const THIGH = 82;
const SHIN = 74; // ankle sits at y = -14 when standing
const LEG_W = 40;

const SHOULDER_Y = -282;
const SHOULDER_X = 50;
const UPPER = 66;
const FORE = 62;
const ARM_W = 30;
const HAND_R = 17;

const TORSO_TOP = -300;
const TORSO_BOT = -150;

const HEAD_CY = -400;
const HEAD_RX = 90;
const HEAD_RY = 85;
const NECK_PIVOT_Y = -312;
const FACE_X = 10; // features shift toward the facing side (3/4 read)
const EYE_Y = -390;
const EYE_DX = 33;
const MOUTH_Y = -343;

const OW = OUTLINE_W;
const FW = FEATURE_W;

export type Facing = "left" | "right";

export type CharacterProps = {
  id: CharacterId;
  pose: Pose;
  expression: Expression;
  facing: Facing;
  /** 0..1 talk amount (e.g. driven by audio volume). */
  mouthOpen?: number;
  scale?: number;
  /** Feet position in composition px. */
  x: number;
  y: number;
  /** 0..1 ease from idle into the target pose (arms, lean, walk amplitude). */
  poseProgress?: number;
  /** Fine-grained per-arm angle overrides, applied after the pose blend. */
  armOverrides?: { front?: Partial<ArmPose>; back?: Partial<ArmPose> };
  /** Extra frame offset to de-sync blink/breath between instances. */
  animOffset?: number;
  shadow?: boolean;
  /** Sunglasses (if the character has them): 0 = pushed up on the head, 1 = down over the eyes. */
  sunglasses?: number;
  /** Swim goggles over the eyes. */
  goggles?: boolean;
  /** 0..1 streaming cartoon tears. */
  tears?: number;
  /** Squirting tear droplets (only with tears > 0). */
  tearSquirt?: boolean;
  /** Optional gaze override (iris offset in face px), e.g. to glance at a speaker. */
  look?: { x: number; y: number };
  /** Props held in the front/back hand: drawn in rig px with the hand at (0, 0), behind the fist. */
  frontHandProp?: React.ReactNode;
  backHandProp?: React.ReactNode;
  /** 0..1 brain-freeze frost on the head (icy cap, icicles, orbiting crystals). */
  frost?: number;
  /** 0..1 the frost melts into drips and slides off. */
  frostMelt?: number;
  /** Wardrobe overrides merged over the cast look (e.g. SWIM_OUTFITS[id]). */
  outfit?: Partial<CastMember>;
  /** Towel over the shoulders: 0 none .. 1 draped (in-between = flopping down). */
  towel?: number;
  towelColors?: TowelColors;
  /** Inflatable ring float around the waist. */
  ringFloat?: boolean;
  /** 0..1 dripping wet (falling water drops from hair, chin, hands, hems). */
  wet?: number;
  /** Leg overrides: hip angle a (deg, + = toward facing) and knee bend k (e.g. sitting: a 90, k 90). */
  legOverrides?: { front?: { a?: number; k?: number }; back?: { a?: number; k?: number } };
  /** Something carried against the chest (e.g. a pet), rig px (feet at 0,0, facing +x): drawn over torso and head, under the arms. */
  chestProp?: React.ReactNode;
  /** Extra upper-body lean toward the facing direction (deg), added to the pose's lean. */
  leanOffset?: number;
};

type Pt = { x: number; y: number };

const rad = (d: number) => (d * Math.PI) / 180;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Two-pass stroke: outline underneath, fill on top -> clean joined outlines. */
const Limb: React.FC<{ pts: Pt[]; color: string; width: number; pass: "outline" | "fill" }> = ({
  pts,
  color,
  width,
  pass,
}) => (
  <polyline
    points={pts.map((p) => `${p.x},${p.y}`).join(" ")}
    fill="none"
    stroke={pass === "outline" ? OUTLINE : color}
    strokeWidth={pass === "outline" ? width + OW * 2 : width}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

// ---------------------------------------------------------------------------
// Arms
// ---------------------------------------------------------------------------
type ArmGeom = { s: Pt; e: Pt; h: Pt; foreAngle: number; side: 1 | -1; hand: HandShape };

const armGeom = (side: 1 | -1, shoulderX: number, lift: number, a: ArmPose, L = 1): ArmGeom => {
  const s = { x: side * shoulderX, y: SHOULDER_Y - lift };
  const th = rad(a.shoulder);
  const e = {
    x: s.x + side * Math.sin(th) * UPPER * L * (a.upper ?? 1),
    y: s.y + Math.cos(th) * UPPER * L * (a.upper ?? 1),
  };
  const ph = rad(a.shoulder + a.elbow);
  const h = {
    x: e.x + side * Math.sin(ph) * FORE * L * (a.fore ?? 1),
    y: e.y + Math.cos(ph) * FORE * L * (a.fore ?? 1),
  };
  return { s, e, h, foreAngle: ph, side, hand: a.hand ?? "mitt" };
};

const Hand: React.FC<{ g: ArmGeom; m: CastMember }> = ({ g, m }) => {
  const dx = g.side * Math.sin(g.foreAngle);
  const dy = Math.cos(g.foreAngle);
  const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
  const stroke = { stroke: OUTLINE, strokeWidth: OW, strokeLinejoin: "round" as const };
  if (g.hand === "point") {
    return (
      <g transform={`translate(${g.h.x} ${g.h.y}) rotate(${deg})`}>
        <rect x={4} y={-7.5} width={32} height={15} rx={7.5} fill={m.skin} {...stroke} />
        <circle cx={0} cy={0} r={HAND_R} fill={m.skin} {...stroke} />
        <circle cx={6} cy={-11 * g.side} r={6.5} fill={m.skin} {...stroke} />
      </g>
    );
  }
  if (g.hand === "open") {
    return (
      <g transform={`translate(${g.h.x} ${g.h.y}) rotate(${deg})`}>
        <ellipse cx={6} cy={-12 * g.side} rx={10} ry={6.5} fill={m.skin} {...stroke}
          transform={`rotate(${-40 * g.side} 6 ${-12 * g.side})`} />
        <ellipse cx={5} cy={0} rx={HAND_R + 4} ry={HAND_R} fill={m.skin} {...stroke} />
        <path d={`M 14 ${-5} L 21 ${-5} M 14 ${3} L 22 ${3}`} stroke={m.skinShade} strokeWidth={3} strokeLinecap="round" />
      </g>
    );
  }
  return <circle cx={g.h.x} cy={g.h.y} r={HAND_R} fill={m.skin} {...stroke} />;
};

const HandProp: React.FC<{ g: ArmGeom; prop?: React.ReactNode }> = ({ g, prop }) =>
  prop ? <g transform={`translate(${g.h.x} ${g.h.y})`}>{prop}</g> : null;

const Arm: React.FC<{ g: ArmGeom; m: CastMember; prop?: React.ReactNode }> = ({ g, m, prop }) => {
  const pts = [g.s, g.e, g.h];
  if (m.shortSleeves) {
    // Bare arm, then a short sleeve over the top of the upper arm.
    const se = { x: lerp(g.s.x, g.e.x, 0.58), y: lerp(g.s.y, g.e.y, 0.58) };
    return (
      <g>
        <Limb pts={pts} color={m.skin} width={ARM_W - 4} pass="outline" />
        <Limb pts={pts} color={m.skin} width={ARM_W - 4} pass="fill" />
        <Limb pts={[g.s, se]} color={m.sleeve} width={ARM_W + 6} pass="outline" />
        <Limb pts={[g.s, se]} color={m.sleeve} width={ARM_W + 6} pass="fill" />
        <HandProp g={g} prop={prop} />
        <Hand g={g} m={m} />
      </g>
    );
  }
  const c1 = { x: lerp(g.e.x, g.h.x, 0.66), y: lerp(g.e.y, g.h.y, 0.66) };
  const c2 = { x: lerp(g.e.x, g.h.x, 0.8), y: lerp(g.e.y, g.h.y, 0.8) };
  return (
    <g>
      <Limb pts={pts} color={m.sleeve} width={ARM_W} pass="outline" />
      <Limb pts={pts} color={m.sleeve} width={ARM_W} pass="fill" />
      {/* rolled cuff */}
      <Limb pts={[c1, c2]} color={m.topStyle === "rashguard" ? m.stripe ?? m.topShade : m.overShade ?? m.accent} width={ARM_W + 4} pass="outline" />
      <Limb pts={[c1, c2]} color={m.topStyle === "rashguard" ? m.stripe ?? m.topShade : m.overShade ?? m.accent} width={ARM_W + 4} pass="fill" />
      <HandProp g={g} prop={prop} />
      <Hand g={g} m={m} />
    </g>
  );
};

// ---------------------------------------------------------------------------
// Legs
// ---------------------------------------------------------------------------
const legGeom = (hipX: number, a: number, knee: number, L = 1) => {
  const hip = { x: hipX, y: HIP_Y };
  const k = { x: hip.x + Math.sin(rad(a)) * THIGH * L, y: hip.y + Math.cos(rad(a)) * THIGH * L };
  const b = rad(a - knee);
  const ankle = { x: k.x + Math.sin(b) * SHIN * L, y: k.y + Math.cos(b) * SHIN * L };
  return { hip, k, ankle };
};

const Shoe: React.FC<{ x: number; y: number; m: CastMember }> = ({ x, y, m }) => {
  const stroke = { stroke: OUTLINE, strokeWidth: OW, strokeLinejoin: "round" as const };
  const top = m.highTops ? y - 40 : y - 25;
  return (
    <g>
      {m.highTops && (
        <rect x={x - 21} y={y - 46} width={40} height={30} rx={9} fill={m.shoes} {...stroke} />
      )}
      {/* upper */}
      <path
        d={`M ${x - 24} ${y} L ${x + 36} ${y} Q ${x + 40} ${y - 16} ${x + 20} ${y - 21}
            Q ${x + 6} ${top} ${x - 14} ${top + 1} Q ${x - 27} ${y - 16} ${x - 24} ${y} Z`}
        fill={m.shoes}
        {...stroke}
      />
      {/* toe cap */}
      <path d={`M ${x + 14} ${y - 3} Q ${x + 18} ${y - 16} ${x + 30} ${y - 14}`} fill="none"
        stroke={m.shoeTrim} strokeWidth={5} strokeLinecap="round" />
      {/* laces */}
      <path d={`M ${x - 2} ${y - 20} L ${x + 8} ${y - 23} M ${x - 6} ${y - 13} L ${x + 5} ${y - 16}`}
        stroke={OUTLINE} strokeWidth={3.5} strokeLinecap="round" />
      {/* sole */}
      <path d={`M ${x - 22} ${y - 6} L ${x + 36} ${y - 6}`} stroke={m.soles} strokeWidth={6} strokeLinecap="round" />
      <path d={`M ${x - 24} ${y} L ${x + 36} ${y}`} stroke={OUTLINE} strokeWidth={OW} strokeLinecap="round" />
      {m.highTops && (
        <circle cx={x - 6} cy={y - 32} r={6} fill={m.shoeTrim} stroke={OUTLINE} strokeWidth={3.5} />
      )}
    </g>
  );
};

const Leg: React.FC<{ g: ReturnType<typeof legGeom>; m: CastMember }> = ({ g, m }) => {
  const pts = [g.hip, g.k, g.ankle];
  if (m.legStyle === "cargoShorts") {
    const sx = g.ankle.x;
    const sy = g.ankle.y + 14;
    const kd = { x: g.k.x - g.hip.x, y: g.k.y - g.hip.y };
    const past = { x: g.k.x + kd.x * 0.04, y: g.k.y + kd.y * 0.04 };
    const ad = { x: g.ankle.x - g.k.x, y: g.ankle.y - g.k.y };
    const al = Math.hypot(ad.x, ad.y) || 1;
    const sockTop = { x: g.ankle.x - (ad.x / al) * 16, y: g.ankle.y - (ad.y / al) * 16 };
    const pk = { x: lerp(g.hip.x, g.k.x, 0.5), y: lerp(g.hip.y, g.k.y, 0.5) };
    const ang = (Math.atan2(kd.y, kd.x) * 180) / Math.PI - 90;
    return (
      <g>
        <Limb pts={[g.hip, g.k, g.ankle]} color={m.skin} width={LEG_W - 14} pass="outline" />
        <Limb pts={[g.hip, g.k, g.ankle]} color={m.skin} width={LEG_W - 14} pass="fill" />
        {m.socks && (
          <>
            <Limb pts={[sockTop, g.ankle]} color={m.socks} width={LEG_W - 10} pass="outline" />
            <Limb pts={[sockTop, g.ankle]} color={m.socks} width={LEG_W - 10} pass="fill" />
          </>
        )}
        <Limb pts={[g.hip, past]} color={m.pants} width={LEG_W} pass="outline" />
        <Limb pts={[g.hip, past]} color={m.pants} width={LEG_W} pass="fill" />
        {/* hem line */}
        <path d={`M ${past.x - 16} ${past.y - 12} L ${past.x + 16} ${past.y - 12}`} stroke={m.pantsShade} strokeWidth={4} strokeLinecap="round" />
        {/* cargo pocket */}
        <g transform={`translate(${pk.x} ${pk.y}) rotate(${ang})`}>
          <rect x={0} y={-11} width={20} height={22} rx={4} fill={m.pantsShade} stroke={OUTLINE} strokeWidth={3.5} />
          <path d="M 0 -4 L 20 -4" stroke={OUTLINE} strokeWidth={3} />
        </g>
        {m.barefoot ? <BareFoot x={sx} y={sy} skin={m.skin} shade={m.skinShade} /> : <Shoe x={sx} y={sy} m={m} />}
      </g>
    );
  }
  if (m.legStyle === "swimShorts") {
    const kd = { x: g.k.x - g.hip.x, y: g.k.y - g.hip.y };
    const L = m.shortsLength ?? 1.04;
    const hem = { x: g.hip.x + kd.x * L, y: g.hip.y + kd.y * L };
    const ang = (Math.atan2(kd.y, kd.x) * 180) / Math.PI - 90;
    const sole = { x: g.ankle.x, y: g.ankle.y + 14 };
    return (
      <g>
        <Limb pts={[g.hip, g.k, g.ankle]} color={m.skin} width={LEG_W - 14} pass="outline" />
        <Limb pts={[g.hip, g.k, g.ankle]} color={m.skin} width={LEG_W - 14} pass="fill" />
        <Limb pts={[g.hip, hem]} color={m.pants} width={LEG_W + 2} pass="outline" />
        <Limb pts={[g.hip, hem]} color={m.pants} width={LEG_W + 2} pass="fill" />
        {/* side stripe + hem band */}
        <g transform={`translate(${hem.x} ${hem.y}) rotate(${ang})`}>
          <path d={`M 14 -8 L 14 ${-Math.hypot(kd.x, kd.y) * L + 10}`} stroke={m.accent} strokeWidth={6} strokeLinecap="round" />
          <path d="M -20 -9 L 20 -9" stroke={m.pantsShade} strokeWidth={5} strokeLinecap="round" />
        </g>
        {/* feet follow the shin (e.g. legs stretched out on a lounger: toes up) */}
        <g transform={`rotate(${-(Math.atan2(g.ankle.x - g.k.x, g.ankle.y - g.k.y) * 180) / Math.PI} ${g.ankle.x} ${g.ankle.y})`}>
          {m.barefoot ? <BareFoot x={sole.x} y={sole.y} skin={m.skin} shade={m.skinShade} /> : <Shoe x={sole.x} y={sole.y} m={m} />}
        </g>
      </g>
    );
  }
  const x = g.ankle.x;
  const y = g.ankle.y + 14; // sole line
  // Rolled cuff sits just above the shoe.
  const dir = { x: g.ankle.x - g.k.x, y: g.ankle.y - g.k.y };
  const len = Math.hypot(dir.x, dir.y) || 1;
  const cuffA = { x: g.ankle.x - (dir.x / len) * 26, y: g.ankle.y - (dir.y / len) * 26 };
  const cuffB = { x: g.ankle.x - (dir.x / len) * 10, y: g.ankle.y - (dir.y / len) * 10 };
  return (
    <g>
      <Limb pts={pts} color={m.pants} width={LEG_W} pass="outline" />
      <Limb pts={pts} color={m.pants} width={LEG_W} pass="fill" />
      {m.pantCuff && (
        <g>
          <Limb pts={[cuffA, cuffB]} color={m.pantCuff} width={LEG_W + 6} pass="outline" />
          <Limb pts={[cuffA, cuffB]} color={m.pantCuff} width={LEG_W + 6} pass="fill" />
        </g>
      )}
      {m.barefoot ? <BareFoot x={x} y={y} skin={m.skin} shade={m.skinShade} /> : <Shoe x={x} y={y} m={m} />}
    </g>
  );
};

// ---------------------------------------------------------------------------
// Torso + clothing
// ---------------------------------------------------------------------------
const torsoPath = (w: number) => {
  const t = 50 * w;
  const b = 58 * w;
  return `M ${-t + 14} ${TORSO_TOP} Q ${-t - 8} ${TORSO_TOP} ${-t - 10} ${TORSO_TOP + 22}
    L ${-b} ${TORSO_BOT - 16} Q ${-b} ${TORSO_BOT} ${-b + 16} ${TORSO_BOT}
    L ${b - 16} ${TORSO_BOT} Q ${b} ${TORSO_BOT} ${b} ${TORSO_BOT - 16}
    L ${t + 10} ${TORSO_TOP + 22} Q ${t + 8} ${TORSO_TOP} ${t - 14} ${TORSO_TOP} Z`;
};

const hemPath = (w: number, h: number) => {
  const b = 58 * w;
  const y0 = TORSO_BOT - h;
  return `M ${-b + 0.6} ${y0} L ${b - 0.6} ${y0} L ${b} ${TORSO_BOT - 16} Q ${b} ${TORSO_BOT} ${b - 16} ${TORSO_BOT}
    L ${-b + 16} ${TORSO_BOT} Q ${-b} ${TORSO_BOT} ${-b} ${TORSO_BOT - 16} Z`;
};

const star = (cx: number, cy: number, r: number, inner = 0.45) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * inner;
    pts.push(`${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`);
  }
  return `M ${pts.join(" L ")} Z`;
};

const Torso: React.FC<{ m: CastMember; id: string }> = ({ m, id }) => {
  const w = m.build;
  const d = torsoPath(w);
  const outline = <path d={d} fill="none" stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round" />;

  if (m.topStyle === "tee") {
    return (
      <g>
        <path d={d} fill={m.top} />
        <path d={hemPath(w, 12)} fill={m.topShade} />
        {/* side fold */}
        <path d={`M ${-44 * w} -250 Q ${-40 * w} -215 ${-46 * w} -180`} fill="none" stroke={m.topShade} strokeWidth={5} strokeLinecap="round" />
        {/* chest star */}
        <path d={star(6, -226, 25)} fill={m.accent} stroke={OUTLINE} strokeWidth={4.5} strokeLinejoin="round" />
        {outline}
        {/* crew neck */}
        <path d={`M -24 ${TORSO_TOP + 1} Q 0 ${TORSO_TOP + 24} 24 ${TORSO_TOP + 1}`} fill={m.topShade}
          stroke={OUTLINE} strokeWidth={FW} strokeLinejoin="round" />
      </g>
    );
  }

  if (m.topStyle === "rashguard") {
    // Fitted rash guard: contrast chest band, side panels, little zip mock-neck.
    const stripe = m.stripe ?? m.accent;
    const tw = 50 * w;
    return (
      <g>
        <path d={d} fill={m.top} />
        <path d={hemPath(w, 10)} fill={m.topShade} />
        {/* chest band */}
        <path d={`M ${-tw - 9} -246 L ${tw + 9} -246 L ${tw + 11} -228 L ${-tw - 11} -228 Z`} fill={stripe} />
        {/* side panels */}
        {[1, -1].map((sx) => (
          <path key={sx} d={`M ${sx * (tw - 6)} -226 L ${sx * (58 * w - 10)} ${TORSO_BOT - 12}`} stroke={m.topShade} strokeWidth={7} strokeLinecap="round" />
        ))}
        {outline}
        {/* mock neck with zip pull */}
        <path d={`M -22 ${TORSO_TOP + 2} Q 0 ${TORSO_TOP + 14} 22 ${TORSO_TOP + 2} L 20 ${TORSO_TOP - 6} Q 0 ${TORSO_TOP + 4} -20 ${TORSO_TOP - 6} Z`}
          fill={m.topShade} stroke={OUTLINE} strokeWidth={FW - 1} strokeLinejoin="round" />
        <path d={`M 2 ${TORSO_TOP + 8} L 2 ${TORSO_TOP + 30}`} stroke={OUTLINE} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={2} cy={TORSO_TOP + 32} r={4} fill={stripe} stroke={OUTLINE} strokeWidth={3} />
      </g>
    );
  }

  // overshirt: cream tee with a sun graphic, open sky-blue shirt over it.
  const t = 50 * w;
  const b = 58 * w;
  const panel = (sx: number) =>
    `M ${sx * (t - 14)} ${TORSO_TOP} Q ${sx * (t + 8)} ${TORSO_TOP} ${sx * (t + 10)} ${TORSO_TOP + 22}
     L ${sx * b} ${TORSO_BOT - 16} Q ${sx * b} ${TORSO_BOT} ${sx * (b - 16)} ${TORSO_BOT}
     L ${sx * 30} ${TORSO_BOT} L ${sx * 24} ${TORSO_TOP + 50} L ${sx * 22} ${TORSO_TOP} Z`;
  return (
    <g data-id={id}>
      <path d={d} fill={m.top} />
      {/* tee neckline */}
      <path d={`M -20 ${TORSO_TOP + 1} Q 0 ${TORSO_TOP + 20} 20 ${TORSO_TOP + 1}`} fill="none" stroke={m.topShade} strokeWidth={5} strokeLinecap="round" />
      {/* sun graphic */}
      <circle cx={2} cy={-222} r={11} fill={m.accent} stroke={OUTLINE} strokeWidth={3.5} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <path key={a} d={`M ${2 + Math.cos(rad(a)) * 15} ${-222 + Math.sin(rad(a)) * 15} L ${2 + Math.cos(rad(a)) * 21} ${-222 + Math.sin(rad(a)) * 21}`}
          stroke={m.accentShade} strokeWidth={4} strokeLinecap="round" />
      ))}
      {[1, -1].map((sx) => (
        <path key={sx} d={panel(sx)} fill={m.over} stroke={OUTLINE} strokeWidth={OW - 1} strokeLinejoin="round" />
      ))}
      {/* chest pocket on the shirt */}
      <rect x={-t + 2} y={TORSO_TOP + 44} width={20} height={20} rx={4} fill={m.overShade} />
      {/* collar points */}
      {[1, -1].map((sx) => (
        <path key={`c${sx}`} d={`M ${sx * 20} ${TORSO_TOP - 2} L ${sx * 40} ${TORSO_TOP - 4} L ${sx * 32} ${TORSO_TOP + 28} Z`}
          fill={m.overShade} stroke={OUTLINE} strokeWidth={OW - 2} strokeLinejoin="round" />
      ))}
      {outline}
    </g>
  );
};

// ---------------------------------------------------------------------------
// Hair, hats, accessories
// ---------------------------------------------------------------------------
const HairBack: React.FC<{ m: CastMember }> = ({ m }) => {
  if (m.hairStyle !== "puffs") return null;
  // Two high pigtail puffs, scalloped, with a darker inner swirl.
  const puff = (sx: number) => {
    const cx = sx * 92;
    const cy = -486;
    const n = 9;
    const r = 44;
    let d = "";
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) d += `M ${px} ${py} `;
      else {
        const am = ((i - 0.5) / n) * Math.PI * 2;
        d += `Q ${cx + Math.cos(am) * (r + 13)} ${cy + Math.sin(am) * (r + 13)} ${px} ${py} `;
      }
    }
    return (
      <g key={sx}>
        <path d={d + "Z"} fill={m.hair} stroke={OUTLINE} strokeWidth={OW} strokeLinejoin="round" />
        <path d={`M ${cx - 18} ${cy + 4} Q ${cx - 4} ${cy - 22} ${cx + 16} ${cy - 8}`} fill="none" stroke={m.hairShade} strokeWidth={5} strokeLinecap="round" />
        <path d={`M ${cx - 6} ${cy + 18} Q ${cx + 12} ${cy + 10} ${cx + 20} ${cy + 18}`} fill="none" stroke={m.hairShade} strokeWidth={5} strokeLinecap="round" />
      </g>
    );
  };
  return <>{[-1, 1].map(puff)}</>;
};

const Ears: React.FC<{ m: CastMember }> = ({ m }) => (
  <>
    {[-1, 1].map((sx) => (
      <g key={sx}>
        <circle cx={sx * (HEAD_RX - 3) - 4} cy={-388} r={17} fill={m.skin} stroke={OUTLINE} strokeWidth={OW} />
        <path d={`M ${sx * (HEAD_RX - 1) - 4} -396 Q ${sx * (HEAD_RX + 6) - 4} -388 ${sx * (HEAD_RX - 1) - 4} -380`}
          fill="none" stroke={m.skinShade} strokeWidth={4} strokeLinecap="round" />
      </g>
    ))}
  </>
);

const HairFront: React.FC<{ m: CastMember }> = ({ m }) => {
  const stroke = { stroke: OUTLINE, strokeWidth: OW, strokeLinejoin: "round" as const };
  if (m.hairStyle === "puffs") {
    return (
      <g>
        {/* hair cap with side-swept bangs */}
        <path
          d={`M -96 -390 C -106 -462 -64 -506 0 -508 C 66 -508 104 -464 96 -392
              C 90 -414 82 -428 70 -436 C 58 -424 40 -418 22 -424
              C 8 -428 -4 -438 -12 -452 C -26 -432 -52 -420 -76 -416
              C -84 -408 -90 -400 -96 -390 Z`}
          fill={m.hair}
          {...stroke}
        />
        <path d="M -54 -480 Q -20 -500 24 -494" fill="none" stroke={m.hairShade} strokeWidth={5} strokeLinecap="round" />
        {/* hair ties at the base of each puff */}
        {[-1, 1].map((sx) => (
          <ellipse key={sx} cx={sx * 70} cy={-470} rx={12} ry={16} transform={`rotate(${sx * 40} ${sx * 70} -470)`}
            fill="#ffc531" stroke={OUTLINE} strokeWidth={4.5} />
        ))}
        {/* star clips on the bangs */}
        <path d={star(40, -446, 12, 0.5)} fill="#ff6b57" stroke={OUTLINE} strokeWidth={3.5} strokeLinejoin="round" />
        <path d={star(62, -456, 9, 0.5)} fill="#ffc531" stroke={OUTLINE} strokeWidth={3} strokeLinejoin="round" />
      </g>
    );
  }
  // swoosh: short sides, big swept-up wave curling toward the facing side
  return (
    <g>
      {/* one-piece swept-up quiff curling toward the facing side */}
      <path
        d={`M -95 -384 C -106 -458 -80 -500 -30 -510
            C 4 -534 50 -546 90 -536 C 116 -528 122 -504 106 -486
            C 98 -478 94 -466 94 -446 C 95 -424 94 -410 92 -398
            C 88 -416 82 -428 74 -438 Q 60 -426 44 -446 Q 26 -430 6 -450
            Q -16 -434 -40 -446 C -62 -430 -82 -414 -95 -384 Z`}
        fill={m.hair}
        {...stroke}
      />
      <path d="M -56 -490 C -26 -516 30 -534 86 -526" fill="none" stroke={m.hairShade} strokeWidth={6} strokeLinecap="round" />
      <path d="M -70 -462 C -40 -488 10 -500 56 -496" fill="none" stroke={m.hairShade} strokeWidth={5} strokeLinecap="round" />
      <path d="M 100 -518 Q 110 -506 102 -494" fill="none" stroke={m.hairShade} strokeWidth={5} strokeLinecap="round" />
      {/* sideburns */}
      <path d="M -90 -400 L -88 -372" stroke={m.hair} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};

const Sunglasses: React.FC<{ down?: number }> = ({ down = 0 }) => (
  <g transform={`translate(${lerp(14, FACE_X, down)} ${lerp(-474, EYE_Y - 8, down)}) rotate(${lerp(-5, 0, down)}) scale(${lerp(1, 1.12, down)})`}>
    <path d="M -28 -2 Q 0 -8 28 -2" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
    {[-1, 1].map((sx) => (
      <g key={sx}>
        <path d={`M ${sx * 6} -6 L ${sx * 52} -6 Q ${sx * 54} 14 ${sx * 40} 18 L ${sx * 18} 18 Q ${sx * 4} 14 ${sx * 6} -6 Z`}
          fill="#1d3a57" stroke={OUTLINE} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M ${sx * 16} 10 L ${sx * 28} -2 M ${sx * 26} 12 L ${sx * 36} 2`} stroke="#a9dbfb" strokeWidth={4} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

// ---------------------------------------------------------------------------
// Face: eyes, brows, mouth
// ---------------------------------------------------------------------------
type Brow = [number, number, number]; // y of outer, mid, inner end (relative to eye top)
type MouthKind = "smile" | "grin" | "o" | "wow" | "squiggle" | "laugh" | "smirk" | "gasp" | "side" | "wobble" | "grimace" | "tongueUp" | "bleh";

type FaceSpec = {
  brow: Brow; // back (screen-left) eye
  browF?: Brow; // front (screen-right) eye, defaults to brow
  lidTop: number; // 0 open .. 1 closed (upper lid)
  lidTilt?: number; // + lowers the inner corner (deg)
  lidBottom?: number; // happy squint from below
  look: Pt;
  eyeScale?: number;
  pupil?: number; // iris scale
  sparkle?: boolean;
  closedHappy?: boolean;
  /** Eyes squeezed shut in pain: "> <" chevrons. */
  squeeze?: boolean;
  /** Dizzy spiral eyes. */
  swirl?: boolean;
  mouth: MouthKind;
  blush?: number;
  sweat?: boolean;
};

const faceSpec: Record<Expression, FaceSpec> = {
  neutral: { brow: [-9, -14, -11], lidTop: 0.05, look: { x: 0, y: 0 }, mouth: "smile" },
  happy: { brow: [-12, -18, -14], lidTop: 0, lidBottom: 0.22, look: { x: 0, y: 0 }, mouth: "grin", blush: 0.45 },
  curious: {
    brow: [-9, -12, -9],
    browF: [-20, -27, -19],
    lidTop: 0,
    look: { x: 4, y: -3 },
    eyeScale: 1.05,
    mouth: "o",
  },
  amazed: {
    brow: [-20, -28, -22],
    lidTop: 0,
    look: { x: 1, y: -1 },
    eyeScale: 1.12,
    pupil: 1.12,
    sparkle: true,
    mouth: "wow",
    blush: 0.5,
  },
  confused: {
    brow: [-12, -10, -3],
    browF: [-20, -27, -22],
    lidTop: 0.12,
    look: { x: -3, y: -3 },
    mouth: "squiggle",
  },
  laughing: { brow: [-14, -21, -16], lidTop: 0, closedHappy: true, look: { x: 0, y: 0 }, mouth: "laugh", blush: 0.55 },
  smug: {
    brow: [-5, -7, -5],
    browF: [-17, -24, -16],
    lidTop: 0.48,
    lidTilt: -6,
    look: { x: 4, y: 2 },
    mouth: "smirk",
    blush: 0.25,
  },
  shocked: {
    brow: [-22, -31, -27],
    lidTop: 0,
    look: { x: 0, y: 0 },
    eyeScale: 1.16,
    pupil: 0.55,
    mouth: "gasp",
    blush: 0.15,
    sweat: true,
  },
  teary: {
    brow: [-8, -15, -24],
    lidTop: 0.14,
    lidTilt: -10,
    lidBottom: 0.1,
    look: { x: 0, y: 3 },
    mouth: "wobble",
    blush: 0.6,
  },
  thinking: {
    brow: [-8, -10, -8],
    browF: [-18, -24, -17],
    lidTop: 0.2,
    look: { x: 5, y: -7 },
    mouth: "side",
  },
  // Brain-freeze agony: eyes squeezed "> <", pinched brows, clenched teeth.
  pain: { brow: [-4, -12, -24], lidTop: 0, squeeze: true, look: { x: 0, y: 0 }, mouth: "grimace", blush: 0.2, sweat: true },
  // Relief with the tongue pressed to the roof of the mouth: soft closed eyes, puffed "mmf" mouth.
  relieved: { brow: [-14, -20, -18], lidTop: 0.95, look: { x: 0, y: 0 }, mouth: "tongueUp", blush: 0.5 },
  // Grossed out: brows pinched down, eyes squinted, tongue out "bleh".
  grossed: { brow: [-16, -9, -1], browF: [-22, -14, -4], lidTop: 0.38, lidTilt: 8, lidBottom: 0.3, look: { x: 0, y: 2 }, mouth: "bleh", blush: 0.1 },
  // Bonked: spiral eyes, wobbly mouth (stars orbit the head).
  dizzy: { brow: [-16, -22, -18], lidTop: 0, swirl: true, look: { x: 0, y: 0 }, mouth: "wobble", blush: 0.4 },
};

const Eye: React.FC<{
  cx: number;
  cy: number;
  m: CastMember;
  spec: FaceSpec;
  blink: number; // 0 open .. 1 closed
  side: -1 | 1; // -1 = screen-left eye, +1 = screen-right eye
  clipId: string;
}> = ({ cx, cy, m, spec, blink, side, clipId }) => {
  const es = spec.eyeScale ?? 1;
  const rx = m.eye.rx * es;
  const ry = m.eye.ry * es;
  if (spec.squeeze) {
    // ">" on the screen-left eye, "<" on the screen-right eye (points toward the nose).
    const d = -side;
    return (
      <path d={`M ${cx - d * rx * 0.8} ${cy - ry * 0.7} L ${cx + d * rx * 0.75} ${cy} L ${cx - d * rx * 0.8} ${cy + ry * 0.7}`}
        fill="none" stroke={OUTLINE} strokeWidth={FW + 1} strokeLinecap="round" strokeLinejoin="round" />
    );
  }
  if (spec.swirl) {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const a = i * 0.47 * side;
      const r = (i / 40) * rx * 0.85;
      pts.push(`${cx + Math.cos(a) * r},${cy + Math.sin(a) * r * (ry / rx)}`);
    }
    return (
      <g>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#ffffff" stroke={OUTLINE} strokeWidth={FW} />
        <polyline points={pts.join(" ")} fill="none" stroke={OUTLINE} strokeWidth={FW - 1} strokeLinecap="round" />
      </g>
    );
  }
  if (spec.closedHappy) {
    return (
      <path d={`M ${cx - rx * 0.85} ${cy + 5} Q ${cx} ${cy - ry * 0.95} ${cx + rx * 0.85} ${cy + 5}`}
        fill="none" stroke={OUTLINE} strokeWidth={FW + 1} strokeLinecap="round" />
    );
  }
  const lid = Math.max(spec.lidTop, blink);
  if (lid > 0.9) {
    return (
      <path d={`M ${cx - rx * 0.9} ${cy + 2} Q ${cx} ${cy + ry * 0.45} ${cx + rx * 0.9} ${cy + 2}`}
        fill="none" stroke={OUTLINE} strokeWidth={FW + 0.5} strokeLinecap="round" />
    );
  }
  const ir = m.eye.iris * (spec.pupil ?? 1) * (es > 1 ? 1 + (es - 1) * 0.5 : 1);
  const ix = cx + spec.look.x;
  const iy = cy + spec.look.y + 2;
  const top = cy - ry - 2;
  const lidY = cy - ry + 2 * ry * lid;
  // Inner corner = toward the face centre (the other eye).
  const tilt = Math.tan(rad(spec.lidTilt ?? 0)) * rx * lid;
  const yInner = lidY + tilt;
  const yOuter = lidY - tilt;
  const xIn = cx - side * (rx + 3);
  const xOut = cx + side * (rx + 3);
  const lb = spec.lidBottom ?? 0;
  const lbY = cy + ry - 2 * ry * lb;
  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
        </clipPath>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#ffffff" />
      <g clipPath={`url(#${clipId})`}>
        <circle cx={ix} cy={iy} r={ir} fill={m.iris} />
        <circle cx={ix} cy={iy} r={ir * 0.55} fill={OUTLINE} />
        {spec.sparkle ? (
          <>
            <path d={star(ix + ir * 0.35, iy - ir * 0.4, ir * 0.55, 0.38)} fill="#ffffff" />
            <circle cx={ix - ir * 0.4} cy={iy + ir * 0.45} r={ir * 0.18} fill="#ffffff" />
          </>
        ) : (
          <>
            <circle cx={ix + ir * 0.32} cy={iy - ir * 0.36} r={ir * 0.3} fill="#ffffff" />
            <circle cx={ix - ir * 0.38} cy={iy + ir * 0.4} r={ir * 0.14} fill="#ffffff" />
          </>
        )}
        {lid > 0.02 && (
          <>
            <path d={`M ${xIn} ${top} L ${xOut} ${top} L ${xOut} ${yOuter} L ${xIn} ${yInner} Z`} fill={m.skin} />
            <path d={`M ${xIn} ${yInner} L ${xOut} ${yOuter}`} stroke={OUTLINE} strokeWidth={FW} />
          </>
        )}
        {lb > 0.02 && (
          <>
            <path d={`M ${cx - rx - 3} ${cy + ry + 3} L ${cx - rx - 3} ${lbY + 6} Q ${cx} ${lbY - 6} ${cx + rx + 3} ${lbY + 6} L ${cx + rx + 3} ${cy + ry + 3} Z`}
              fill={m.skin} />
            <path d={`M ${cx - rx - 3} ${lbY + 6} Q ${cx} ${lbY - 6} ${cx + rx + 3} ${lbY + 6}`} fill="none" stroke={OUTLINE} strokeWidth={FW - 1} />
          </>
        )}
      </g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={OUTLINE} strokeWidth={FW} />
      {m.lashes && <Lashes cx={cx} cy={cy} rx={rx} ry={ry} side={side} lid={lid} />}
    </g>
  );
};

/** Two short lashes flicking out from the outer upper corner (follow the lid). */
const Lashes: React.FC<{ cx: number; cy: number; rx: number; ry: number; side: -1 | 1; lid: number }> = ({ cx, cy, rx, ry, side, lid }) => {
  const a = -0.55 - lid * 0.9; // corner angle on the ellipse, drops as the lid closes
  const px = cx + side * Math.cos(a) * rx;
  const py = cy + Math.sin(a) * ry;
  return (
    <path d={`M ${px} ${py} l ${side * 9} ${-7} M ${px - side * 5} ${py - 5} l ${side * 6} ${-9}`}
      stroke={OUTLINE} strokeWidth={4} strokeLinecap="round" />
  );
};

const Mouth: React.FC<{ kind: MouthKind; open: number; cx: number; cy: number }> = ({ kind, open, cx, cy }) => {
  const frame = useCurrentFrame();
  const frameForWobble = () => frame;
  const line = {
    fill: "none",
    stroke: OUTLINE,
    strokeWidth: FW,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const filled = { stroke: OUTLINE, strokeWidth: FW - 0.5, strokeLinejoin: "round" as const };
  const openKinds: MouthKind[] = ["grin", "wow", "laugh", "gasp", "o"];
  if (kind === "grimace") {
    // Wide clenched-teeth grimace; parts a little while talking.
    const h = 14 + open * 14;
    return (
      <g>
        <rect x={cx - 24} y={cy - 4} width={48} height={h} rx={7} fill="#ffffff" {...filled} />
        <path d={`M ${cx - 22} ${cy - 4 + h / 2} L ${cx + 22} ${cy - 4 + h / 2}`} stroke={OUTLINE} strokeWidth={3.5} />
        {[-12, 0, 12].map((dx) => (
          <path key={dx} d={`M ${cx + dx} ${cy - 3} L ${cx + dx} ${cy - 5 + h}`} stroke={OUTLINE} strokeWidth={3} />
        ))}
      </g>
    );
  }
  if (kind === "tongueUp") {
    // Tongue pressed to the roof of the mouth: a small "mmf" mouth with the tongue filling the top.
    const h = 7 + open * 9;
    return (
      <g>
        <ellipse cx={cx} cy={cy + 4} rx={15} ry={h} fill={MOUTH_DARK} {...filled} />
        <path d={`M ${cx - 13} ${cy + 4 - h * 0.35} Q ${cx} ${cy + 4 - h - 3} ${cx + 13} ${cy + 4 - h * 0.35} Q ${cx} ${cy + 4 + h * 0.35} ${cx - 13} ${cy + 4 - h * 0.35} Z`} fill={TONGUE} />
        <ellipse cx={cx} cy={cy + 4} rx={15} ry={h} fill="none" {...filled} />
      </g>
    );
  }
  if (kind === "bleh") {
    // Lopsided open grimace with the tongue sticking out ("bleh!").
    const h = 10 + open * 12;
    return (
      <g>
        <path d={`M ${cx - 20} ${cy + 2} Q ${cx - 6} ${cy - 6} ${cx + 4} ${cy - 1} Q ${cx + 14} ${cy - 7} ${cx + 21} ${cy + 1} Q ${cx + 12} ${cy + h} ${cx} ${cy + h - 1} Q ${cx - 14} ${cy + h} ${cx - 20} ${cy + 2} Z`}
          fill={MOUTH_DARK} {...filled} />
        <path d={`M ${cx - 9} ${cy + h - 6} Q ${cx - 10} ${cy + h + 16} ${cx + 1} ${cy + h + 17} Q ${cx + 11} ${cy + h + 16} ${cx + 9} ${cy + h - 6} Z`}
          fill={TONGUE} {...filled} />
        <path d={`M ${cx} ${cy + h} L ${cx} ${cy + h + 10}`} stroke={MOUTH_DARK} strokeWidth={3} strokeLinecap="round" />
      </g>
    );
  }
  if (open > 0.04 && !openKinds.includes(kind)) {
    const w = kind === "smirk" ? 12 : 14;
    const h = 4 + open * 15;
    return (
      <g>
        <ellipse cx={cx} cy={cy + h * 0.4} rx={w} ry={h} fill={MOUTH_DARK} {...filled} />
        {h > 8 && <ellipse cx={cx} cy={cy + h * 0.9} rx={w * 0.55} ry={h * 0.35} fill={TONGUE} />}
      </g>
    );
  }
  const talk = 1 + open * 0.35; // open mouths stretch a bit while talking
  switch (kind) {
    case "grin":
      return (
        <g>
          <path d={`M ${cx - 20} ${cy - 3} Q ${cx} ${cy} ${cx + 20} ${cy - 3} Q ${cx + 17} ${cy + 22 * talk} ${cx} ${cy + 22 * talk} Q ${cx - 17} ${cy + 22 * talk} ${cx - 20} ${cy - 3} Z`}
            fill={MOUTH_DARK} {...filled} />
          <path d={`M ${cx - 9} ${cy + 17 * talk} Q ${cx} ${cy + 9 * talk} ${cx + 9} ${cy + 17 * talk} Q ${cx} ${cy + 21 * talk} ${cx - 9} ${cy + 17 * talk} Z`} fill={TONGUE} />
        </g>
      );
    case "o":
      return (
        <g>
          <ellipse cx={cx + 3} cy={cy + 5} rx={8} ry={9 * talk} fill={MOUTH_DARK} {...filled} />
        </g>
      );
    case "wow":
      return (
        <g>
          <path d={`M ${cx - 18} ${cy - 2} Q ${cx} ${cy - 6} ${cx + 18} ${cy - 2} Q ${cx + 16} ${cy + 30 * talk} ${cx} ${cy + 30 * talk} Q ${cx - 16} ${cy + 30 * talk} ${cx - 18} ${cy - 2} Z`}
            fill={MOUTH_DARK} {...filled} />
          <ellipse cx={cx} cy={cy + 22 * talk} rx={9} ry={5.5} fill={TONGUE} />
        </g>
      );
    case "laugh":
      return (
        <g>
          <path d={`M ${cx - 26} ${cy - 6} Q ${cx} ${cy - 2} ${cx + 26} ${cy - 6} Q ${cx + 22} ${cy + 32 * talk} ${cx} ${cy + 32 * talk} Q ${cx - 22} ${cy + 32 * talk} ${cx - 26} ${cy - 6} Z`}
            fill={MOUTH_DARK} {...filled} />
          <path d={`M ${cx - 21} ${cy - 3} Q ${cx} ${cy + 1} ${cx + 21} ${cy - 3} L ${cx + 19} ${cy + 5} Q ${cx} ${cy + 9} ${cx - 19} ${cy + 5} Z`} fill="#ffffff" />
          <path d={`M ${cx - 11} ${cy + 26 * talk} Q ${cx} ${cy + 15 * talk} ${cx + 11} ${cy + 26 * talk} Q ${cx} ${cy + 31 * talk} ${cx - 11} ${cy + 26 * talk} Z`} fill={TONGUE} />
          <path d={`M ${cx - 26} ${cy - 6} Q ${cx} ${cy - 2} ${cx + 26} ${cy - 6} Q ${cx + 22} ${cy + 32 * talk} ${cx} ${cy + 32 * talk} Q ${cx - 22} ${cy + 32 * talk} ${cx - 26} ${cy - 6} Z`}
            fill="none" {...filled} />
        </g>
      );
    case "gasp":
      return (
        <g>
          <ellipse cx={cx} cy={cy + 10} rx={13} ry={18 * talk} fill={MOUTH_DARK} {...filled} />
          <ellipse cx={cx} cy={cy + 20 * talk} rx={7} ry={5} fill={TONGUE} />
        </g>
      );
    case "squiggle":
      return <path d={`M ${cx - 15} ${cy + 5} Q ${cx - 8} ${cy - 3} ${cx} ${cy + 3} Q ${cx + 8} ${cy + 10} ${cx + 15} ${cy + 1}`} {...line} />;
    case "smirk":
      return (
        <g>
          <path d={`M ${cx - 14} ${cy + 5} Q ${cx + 4} ${cy + 9} ${cx + 19} ${cy - 6}`} {...line} />
          <path d={`M ${cx + 16} ${cy - 10} Q ${cx + 22} ${cy - 6} ${cx + 21} ${cy}`} {...line} strokeWidth={FW - 1.5} />
        </g>
      );
    case "wobble": {
      // Wobbly frown: control points jitter with the frame.
      const w = Math.sin(frameForWobble() * 1.7) * 3;
      return (
        <path d={`M ${cx - 16} ${cy + 6} Q ${cx - 9} ${cy - 4 + w} ${cx - 2} ${cy + 2} Q ${cx + 6} ${cy - 5 - w} ${cx + 16} ${cy + 7}`} {...line} />
      );
    }
    case "side":
      return <path d={`M ${cx - 4} ${cy + 5} Q ${cx + 6} ${cy + 4} ${cx + 16} ${cy - 2}`} {...line} />;
    default:
      return <path d={`M ${cx - 15} ${cy} Q ${cx} ${cy + 12} ${cx + 15} ${cy}`} {...line} />;
  }
};

type HeadExtras = { look?: Pt; sunglasses?: number; goggles?: boolean; tears?: number; tearSquirt?: boolean; frame?: number; frost?: number; frostMelt?: number };

const Face: React.FC<{ m: CastMember; expression: Expression; blink: number; mouthOpen: number; uid: string } & HeadExtras> = ({
  m,
  expression,
  blink,
  mouthOpen,
  uid,
  look,
}) => {
  const spec0 = faceSpec[expression];
  const spec = look ? { ...spec0, look } : spec0;
  const eyes: [number, -1 | 1][] = [
    [FACE_X - EYE_DX, -1],
    [FACE_X + EYE_DX, 1],
  ];
  return (
    <g>
      {/* cheeks */}
      {eyes.map(([ex, side]) => (
        <ellipse key={`ch${side}`} cx={ex + side * 16} cy={-354} rx={14} ry={8.5} fill={BLUSH} opacity={spec.blush ?? 0.3} />
      ))}
      {eyes.map(([ex, side]) => (
        <Eye key={`e${side}`} cx={ex} cy={EYE_Y} m={m} spec={spec} blink={blink} side={side} clipId={`eye-${uid}-${side}`} />
      ))}
      {/* nose */}
      <path d={`M ${FACE_X + 3} -370 Q ${FACE_X + 12} -363 ${FACE_X + 3} -357`} fill="none" stroke={m.skinShade} strokeWidth={5} strokeLinecap="round" />
      <Mouth kind={spec.mouth} open={mouthOpen} cx={FACE_X + 2} cy={MOUTH_Y} />
    </g>
  );
};

const Brows: React.FC<{ m: CastMember; expression: Expression }> = ({ m, expression }) => {
  const spec = faceSpec[expression];
  const es = spec.eyeScale ?? 1;
  const eyeTop = EYE_Y - m.eye.ry * es;
  return (
    <g>
      {([-1, 1] as const).map((side) => {
        const ex = FACE_X + side * EYE_DX;
        const b = side === 1 && spec.browF ? spec.browF : spec.brow;
        return (
          <path key={side}
            d={`M ${ex + side * 15} ${eyeTop + b[0]} Q ${ex} ${eyeTop + b[1] - 5} ${ex - side * 14} ${eyeTop + b[2]}`}
            fill="none" stroke={m.hairShade === m.hair ? OUTLINE : m.hair === "#2a1a14" ? m.hair : m.hairShade}
            strokeWidth={8} strokeLinecap="round" />
        );
      })}
    </g>
  );
};

const Head: React.FC<{ m: CastMember; expression: Expression; blink: number; mouthOpen: number; uid: string } & HeadExtras> = (p) => {
  const { m } = p;
  const spec = faceSpec[p.expression];
  const es = spec.eyeScale ?? 1;
  return (
    <g>
      <Ears m={m} />
      <ellipse cx={0} cy={HEAD_CY} rx={HEAD_RX} ry={HEAD_RY} fill={m.skin} stroke={OUTLINE} strokeWidth={OW} />
      <Face {...p} />
      <HairFront m={m} />
      <Brows m={m} expression={p.expression} />
      {(p.tears ?? 0) > 0 && (
        <TearStreams
          eyes={[-1, 1].map((sd) => ({ x: FACE_X + sd * EYE_DX, y: EYE_Y + m.eye.ry * es - 2 }))}
          amount={p.tears ?? 0}
          frame={p.frame ?? 0}
          length={62}
          squirt={p.tearSquirt}
        />
      )}
      {m.sunglassesOnHead && !p.goggles && <Sunglasses down={p.sunglasses ?? 0} />}
      {p.goggles && (
        <g transform={`translate(${FACE_X} ${EYE_Y})`}>
          <SwimGogglesGlyph eyeDx={EYE_DX} headRx={HEAD_RX - 4} />
        </g>
      )}
      {(p.frost ?? 0) > 0 && <HeadFrost amount={p.frost ?? 0} melt={p.frostMelt ?? 0} frame={p.frame ?? 0} />}
      {p.expression === "dizzy" && (
        <g>
          {[0, 1, 2].map((i) => {
            const a = (p.frame ?? 0) * 0.22 + (i * Math.PI * 2) / 3;
            const sx = Math.cos(a) * 110;
            const sy = HEAD_CY - 108 + Math.sin(a) * 26;
            return <path key={i} d={star(sx, sy, 17, 0.45)} fill="#ffc531" stroke={OUTLINE} strokeWidth={4.5} strokeLinejoin="round" />;
          })}
        </g>
      )}
      {spec.sweat && (
        <path d="M 108 -440 Q 120 -420 118 -412 A 10 10 0 1 1 98 -412 Q 96 -420 108 -440 Z"
          fill="#a9dbfb" stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />
      )}
    </g>
  );
};

/**
 * Cartoon brain-freeze frost (head px): an icy cap over the hair, icicles along
 * the brow line and ice crystals orbiting the head. `melt` 0..1 turns it into
 * drips that slide off and fade.
 */
const HeadFrost: React.FC<{ amount: number; melt: number; frame: number }> = ({ amount, melt, frame }) => {
  const a = Math.min(1, Math.max(0, amount));
  const k = 1 - melt;
  const ice = "#dff4ff";
  const iceDeep = "#a9dbfb";
  const crystal = (cx: number, cy: number, r: number, rot: number, key: string | number) => (
    <g key={key} transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${r / 20})`}>
      {[0, 60, 120].map((d) => (
        <g key={d} transform={`rotate(${d})`}>
          <path d="M 0 -20 L 0 20 M -6 -14 L 0 -9 L 6 -14 M -6 14 L 0 9 L 6 14" fill="none" stroke={OUTLINE} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 0 -20 L 0 20 M -6 -14 L 0 -9 L 6 -14 M -6 14 L 0 9 L 6 14" fill="none" stroke="#ffffff" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );
  const n = 7;
  const crystals = Array.from({ length: n }, (_, i) => {
    const ang = (i / n) * Math.PI * 2 + frame * 0.05;
    const grow = Math.min(1, Math.max(0, a * 1.6 - i * 0.08));
    const rr = 128 + Math.sin(frame * 0.2 + i) * 6;
    const cx = Math.cos(ang) * rr;
    const cy = HEAD_CY - 20 + Math.sin(ang) * rr * 0.75 + melt * melt * 260;
    return grow > 0.02 ? crystal(cx, cy, (15 + (i % 3) * 5) * grow, frame * 3 + i * 40, i) : null;
  });
  const icicles = [-62, -38, -14, 10, 34, 58].map((x, i) => {
    const len = (16 + (i % 2) * 12) * a * k;
    const y0 = -462 + Math.abs(x) * 0.25;
    return len > 1 ? (
      <path key={x} d={`M ${x - 9} ${y0} L ${x + 9} ${y0} L ${x} ${y0 + len} Z`} fill={ice} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />
    ) : null;
  });
  const drips = melt > 0.02
    ? [-50, -5, 40, 75].map((x, i) => {
        const t = Math.min(1, melt * 1.4 - i * 0.08);
        if (t <= 0) return null;
        const y = -440 + t * 200;
        return (
          <path key={`d${i}`} d={`M ${x} ${y - 16} Q ${x + 9} ${y} ${x + 7} ${y + 5} A 8 8 0 1 1 ${x - 7} ${y + 5} Q ${x - 9} ${y} ${x} ${y - 16} Z`}
            fill={iceDeep} stroke={OUTLINE} strokeWidth={3.5} opacity={1 - Math.max(0, t - 0.7) / 0.3} />
        );
      })
    : null;
  return (
    <g>
      {/* snow patches on top of the hair + icicles along the brow line */}
      <g opacity={Math.min(1, a * 1.5)}>
        {[-0.95, -0.45, 0.05, 0.55, 1.0].map((ang, i) => {
          const r = (24 + (i % 2) * 6) * Math.min(1, a * 1.3) * k;
          if (r < 1) return null;
          const x = Math.sin(ang) * 98;
          const y = HEAD_CY - Math.cos(ang) * 116;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${ang * 50})`}>
              <path d={`M ${-r} 6 Q ${-r - 4} ${-r * 0.6} ${-r * 0.3} ${-r * 0.7} Q 0 ${-r * 1.2} ${r * 0.4} ${-r * 0.7} Q ${r + 4} ${-r * 0.6} ${r} 6 Q 0 ${r * 0.5} ${-r} 6 Z`}
                fill={ice} stroke={OUTLINE} strokeWidth={4.5} strokeLinejoin="round" />
              <path d={`M ${-r * 0.5} ${-r * 0.3} Q 0 ${-r * 0.75} ${r * 0.4} ${-r * 0.35}`} fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
            </g>
          );
        })}
        {icicles}
      </g>
      <g opacity={k > 0 ? Math.min(1, k * 1.5) : 0}>{crystals}</g>
      {drips}
    </g>
  );
};

// ---------------------------------------------------------------------------
// Character
// ---------------------------------------------------------------------------
const lerpArm = (a: ArmPose, b: ArmPose, t: number): ArmPose => ({
  shoulder: lerp(a.shoulder, b.shoulder, t),
  elbow: lerp(a.elbow, b.elbow, t),
  upper: lerp(a.upper ?? 1, b.upper ?? 1, t),
  fore: lerp(a.fore ?? 1, b.fore ?? 1, t),
  hand: t > 0.5 ? b.hand : a.hand,
});

export const Character: React.FC<CharacterProps> = ({
  id,
  pose,
  expression,
  facing,
  mouthOpen = 0,
  scale = 1,
  x,
  y,
  poseProgress = 1,
  armOverrides,
  animOffset = 0,
  shadow = true,
  sunglasses,
  goggles,
  tears,
  tearSquirt,
  look,
  frontHandProp,
  backHandProp,
  frost,
  frostMelt,
  outfit,
  towel = 0,
  towelColors,
  ringFloat = false,
  wet = 0,
  legOverrides,
  chestProp,
  leanOffset = 0,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const m: CastMember = outfit ? { ...cast[id], ...outfit } : cast[id];
  const f = frame + m.animOffset + animOffset;
  const p = Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, poseProgress)));
  const target = poses[pose];

  // Blink every ~3.5s (107 frames at 30fps): lid fraction 0 open .. 1 closed.
  const bt = ((f % 107) + 107) % 107;
  const blink = bt < 7 ? [0, 0.5, 1, 1, 1, 0.5, 0][bt] : 0;

  // Breathing: subtle upper-body bob, ~3.4s cycle.
  const breath = Math.sin((f / 30) * ((2 * Math.PI) / 3.4));

  // Arms: ease idle -> target pose, then dynamic layers.
  let front = lerpArm(idlePose.front, target.front, p);
  let back = lerpArm(idlePose.back, target.back, p);
  const idleSway = breath * 1.5;
  front = { ...front, shoulder: front.shoulder + idleSway * (1 - p) };
  back = { ...back, shoulder: back.shoulder + idleSway * (1 - p) };

  let jump = 0;
  // Legs: hip angle (deg, + = toward facing) and knee bend.
  let legF = { a: 3, k: 0 };
  let legB = { a: -3, k: 0 };

  if (pose === "wave") {
    front = { ...front, elbow: front.elbow + Math.sin(f * 0.42) * 16 * p };
  }
  if (pose === "shrug") {
    const s = Math.sin(f * 0.12) * 4 * p;
    front = { ...front, elbow: front.elbow + s };
    back = { ...back, elbow: back.elbow + s };
  }
  if (pose === "celebrate") {
    const hop = Math.abs(Math.sin((f * Math.PI) / 16));
    jump = hop * 24 * p;
    const flap = Math.sin((f * Math.PI) / 8) * 8 * p;
    front = { ...front, shoulder: front.shoulder + flap };
    back = { ...back, shoulder: back.shoulder + flap };
    legF = { a: 3 + hop * 6 * p, k: hop * 18 * p };
    legB = { a: -3 - hop * 6 * p, k: -hop * 18 * p };
  }
  let walkBob = 0;
  if (pose === "walk") {
    const ph = (f / 30) * 2 * Math.PI; // one full stride per second
    legF = { a: lerp(3, Math.sin(ph) * 18, p), k: Math.max(0, Math.cos(ph)) * 30 * p };
    legB = { a: lerp(-3, Math.sin(ph + Math.PI) * 18, p), k: Math.max(0, Math.cos(ph + Math.PI)) * 30 * p };
    const swing = Math.sin(ph) * 16 * p;
    front = { ...front, shoulder: front.shoulder + 4 * p - swing, elbow: front.elbow + p * (10 + Math.max(0, -swing) * 0.8) };
    back = { ...back, shoulder: back.shoulder + 4 * p + swing, elbow: back.elbow + p * 4 };
    walkBob = Math.abs(Math.cos(ph)) * 4 * p;
  }

  if (armOverrides?.front) front = { ...front, ...armOverrides.front };
  if (armOverrides?.back) back = { ...back, ...armOverrides.back };

  if (legOverrides?.front) legF = { ...legF, ...legOverrides.front };
  if (legOverrides?.back) legB = { ...legB, ...legOverrides.back };
  const gF = legGeom(HIP_X * m.build, legF.a, legF.k, m.legLength ?? 1);
  const gB = legGeom(-HIP_X * m.build, legB.a, legB.k, m.legLength ?? 1);
  // Keep the lowest foot planted on the ground.
  const ground = -14 - Math.max(gF.ankle.y, gB.ankle.y);

  // Laughing: quick chuckle bounce of the upper body and head.
  const laugh = expression === "laughing" ? Math.abs(Math.sin(f * 0.55)) : 0;

  const lean = lerp(0, target.lean, p) + (expression === "laughing" ? -3 : 0) + leanOffset;
  const tilt = lerp(0, target.headTilt, p) + breath * 0.6 + laugh * 3 - (expression === "curious" ? 6 : 0);
  const lift = lerp(0, target.shoulderLift, p) + laugh * 3;
  const shoulderX = SHOULDER_X * m.build;
  const armF = armGeom(1, shoulderX, lift, front, m.armLength ?? 1);
  const armB = armGeom(-1, shoulderX, lift, back, m.armLength ?? 1);

  const upperY = breath * 2.2 - walkBob - laugh * 4;
  const headDy = breath * 1 + lift * 0.5;
  const hs = m.headScale;
  const headTransform = `translate(0 ${headDy}) rotate(${tilt} 0 ${NECK_PIVOT_Y}) translate(0 ${NECK_PIVOT_Y}) scale(${hs}) translate(0 ${-NECK_PIVOT_Y})`;

  const S = scale * m.height;
  const VB_X = -300;
  const VB_Y = -700;
  const VB_W = 600;
  const VB_H = 740;

  return (
    <svg
      width={VB_W * S}
      height={VB_H * S}
      viewBox={`${VB_X} ${VB_Y} ${VB_W} ${VB_H}`}
      style={{ position: "absolute", left: x + VB_X * S, top: y + VB_Y * S, overflow: "visible" }}
    >
      {shadow && (
        <ellipse cx={0} cy={2} rx={(84 - jump * 1.2) * m.build} ry={13 - jump * 0.15} fill="rgba(13, 42, 68, 0.16)" />
      )}
      <g transform={facing === "left" ? "scale(-1 1)" : undefined}>
        <g transform={`translate(0 ${ground - jump})`}>
          <Leg g={gB} m={m} />
          <Leg g={gF} m={m} />
          <g transform={`translate(0 ${upperY}) rotate(${lean} 0 ${HIP_Y})`}>
            <g transform={headTransform}>
              <HairBack m={m} />
            </g>
            {/* neck */}
            <rect x={-15} y={-336} width={30} height={44} rx={8} fill={m.skin} stroke={OUTLINE} strokeWidth={OW} />
            <path d="M -15 -318 Q 0 -308 15 -318" fill="none" stroke={m.skinShade} strokeWidth={6} />
            {ringFloat && <RingFloat half="back" uid={uid} build={m.build} y={-186} />}
            <Torso m={m} id={uid} />
            {towel > 0 && <TowelDrape layer="under" drop={towel} c={towelColors} build={m.build} />}
            <g transform={headTransform}>
              <Head m={m} expression={expression} blink={blink} mouthOpen={mouthOpen} uid={uid}
                look={look} sunglasses={sunglasses} goggles={goggles} tears={tears} tearSquirt={tearSquirt} frame={f}
                frost={frost} frostMelt={frostMelt} />
            </g>
            {ringFloat && <RingFloat half="front" uid={uid} build={m.build} y={-186} />}
            {chestProp}
            <Arm g={armB} m={m} prop={backHandProp} />
            <Arm g={armF} m={m} prop={frontHandProp} />
            {towel > 0 && <TowelDrape layer="over" drop={towel} c={towelColors} build={m.build} />}
            {wet > 0 && (
              <WetDrips frame={f} amount={wet} points={[
                { x: armF.h.x, y: armF.h.y + 14 }, { x: armB.h.x, y: armB.h.y + 14 },
                { x: FACE_X + 4, y: -318 }, { x: -86 * m.build, y: -440 }, { x: 88 * m.build, y: -446 },
                { x: 40 * m.build, y: TORSO_BOT + 4 }, { x: -46 * m.build, y: TORSO_BOT + 2 },
                { x: 0, y: -500 }, { x: 60 * m.build, y: -480 },
              ]} />
            )}
          </g>
        </g>
      </g>
    </svg>
  );
};
