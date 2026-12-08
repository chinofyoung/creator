import React from "react";
import { ink } from "../palette";
import { fmt, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { Arm, ArmSpec, HandShape, Motion } from "./human";
import {
  CoifBack,
  CoifFront,
  HairSides,
  HeadShape,
  HoseLeg,
  ik,
  Kerchief,
  MedFace,
  mix,
  mixPt,
  Neck,
  smooth,
  SoftCap,
} from "./medieval";

export type DancerVariant = "troffea" | "woman" | "man";
export type DancerTint = "khaki" | "brick" | "navy2" | "mustard";
export type DancerPose = "dance" | "armsUp" | "held" | "walk" | "sit" | "stand";
export type DancerExpression = "neutral" | "weary" | "dazed" | "relieved";

export type DancerProps = {
  /** Foot centre (ground point between the shoes), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = hero size, about 300 px tall to the top of the head. */
  scale?: number;
  /** Which way the figure walks / sits. Default "right". */
  facing?: "left" | "right";
  /** "troffea" = Frau Troffea (brick kerchief, paper apron); "woman" = coif + laced bodice; "man" = cap, tunic, hose. */
  variant?: DancerVariant;
  /** Clothing colour for the crowd ("woman" / "man"). Troffea always wears navy. Default "khaki". */
  tint?: DancerTint;
  pose?: DancerPose;
  /** 0..1 loop phase for "dance" and "walk". Animate as (frame / framesPerCycle) % 1; 18–22 frames reads well at 30 fps. */
  phase?: number;
  expression?: DancerExpression;
  /** "red" paints the shoes brick (the red-shoes pilgrimage). */
  shoes?: "red";
  /** "sit": draw the stone step she sits on. Default true. */
  step?: boolean;
};

// ---- skeleton (figure-local; ground at y=0) ----------------------------------------------
const HIP_Y = -112; // hip joints
const WAIST_Y = -124;
const SH: Pt = [30, -196];
const HEAD: Pt = [0, -248];
const RX = 30;
const RY = 34;
const THIGH = 51;
const SHIN = 51;
const ANKLE_Y = -12;
const SEAT_Y = -52;

/** Where a StrongMan's gripping hand goes, relative to a "held" Dancer's foot point (scale 1, +x side; mirror for −x). */
export const DANCER_ARMPIT: Pt = [44, -200];
/** How far a "held" Dancer is hoisted off the ground (feet dangling), at scale 1. */
const HELD_LIFT = -24;

type Key = {
  bx: number;
  by: number;
  lean: number;
  headRot: number;
  headDy: number;
  ankB: Pt;
  ankF: Pt;
  footB: number;
  footF: number;
  /** Knee direction: +1 = to the figure's −x, −1 = to +x (see ik). */
  bendB: 1 | -1;
  bendF: 1 | -1;
  armB: ArmSpec;
  armF: ArmSpec;
  /** 0..1 how far the skirt / tunic hem rides up on each side. */
  liftB: number;
  liftF: number;
  kneeB?: Pt;
  kneeF?: Pt;
};

const mirrorArm = (a: ArmSpec): ArmSpec => ({
  ...a,
  elbow: [-a.elbow[0], a.elbow[1]],
  hand: [-a.hand[0], a.hand[1]],
  handDeg: a.handDeg === undefined ? undefined : 180 - a.handDeg,
});
const mx = (p: Pt): Pt => [-p[0], p[1]];
/** Mirror a key left↔right (the dance's second step is the first step mirrored). */
const mirror = (k: Key): Key => ({
  bx: -k.bx,
  by: k.by,
  lean: -k.lean,
  headRot: -k.headRot,
  headDy: k.headDy,
  ankB: mx(k.ankF),
  ankF: mx(k.ankB),
  footB: k.footF,
  footF: k.footB,
  bendB: (-k.bendF) as 1 | -1,
  bendF: (-k.bendB) as 1 | -1,
  armB: mirrorArm(k.armF),
  armF: mirrorArm(k.armB),
  liftB: k.liftF,
  liftF: k.liftB,
});

const mixArm = (a: ArmSpec, b: ArmSpec, t: number): ArmSpec => ({
  elbow: mixPt(a.elbow, b.elbow, t),
  hand: mixPt(a.hand, b.hand, t),
  shape: t < 0.5 ? a.shape : b.shape,
  handDeg: a.handDeg !== undefined && b.handDeg !== undefined ? mix(a.handDeg, b.handDeg, t) : undefined,
});
const mixKey = (a: Key, b: Key, t: number): Key => ({
  bx: mix(a.bx, b.bx, t),
  by: mix(a.by, b.by, t),
  lean: mix(a.lean, b.lean, t),
  headRot: mix(a.headRot, b.headRot, t),
  headDy: mix(a.headDy, b.headDy, t),
  ankB: mixPt(a.ankB, b.ankB, t),
  ankF: mixPt(a.ankF, b.ankF, t),
  footB: mix(a.footB, b.footB, t),
  footF: mix(a.footF, b.footF, t),
  bendB: t < 0.5 ? a.bendB : b.bendB,
  bendF: t < 0.5 ? a.bendF : b.bendF,
  armB: mixArm(a.armB, b.armB, t),
  armF: mixArm(a.armF, b.armF, t),
  liftB: mix(a.liftB, b.liftB, t),
  liftF: mix(a.liftF, b.liftF, t),
});

const HAND: HandShape = "fist";

// The two-step: hop on the front foot with the back knee hiked out and the opposite arm high,
// drop into a knees-out bounce, then the mirror step. Phase 0 / .5 = up, .25 / .75 = down.
const DANCE_UP: Key = {
  bx: 6,
  by: -18,
  lean: 6,
  headRot: -7,
  headDy: 0,
  ankB: [-40, -64],
  ankF: [18, -26],
  footB: 30,
  footF: 24,
  bendB: 1,
  bendF: -1,
  // hand on hip on the hiked-knee side, the other arm flung high
  armB: { elbow: [-66, -164], hand: [-34, -132], shape: HAND },
  armF: { elbow: [56, -258], hand: [50, -318], shape: HAND },
  liftB: 1,
  liftF: 0,
};
const DANCE_DOWN: Key = {
  bx: 0,
  by: 18,
  lean: 0,
  headRot: 0,
  headDy: 5,
  ankB: [-34, ANKLE_Y],
  ankF: [34, ANKLE_Y],
  footB: 0,
  footF: 0,
  bendB: 1,
  bendF: -1,
  // knees out in the bounce, both arms swinging out at shoulder height
  armB: { elbow: [-70, -190], hand: [-82, -234], shape: HAND },
  armF: { elbow: [70, -190], hand: [82, -234], shape: HAND },
  liftB: 0.2,
  liftF: 0.2,
};
const DANCE_KEYS = [DANCE_UP, DANCE_DOWN, mirror(DANCE_UP), DANCE_DOWN];

// The trudge (walking toward +x): contact, passing, contact (legs swapped), passing.
const WALK_A: Key = {
  bx: 0,
  by: 2,
  lean: 5,
  headRot: 6,
  headDy: 5,
  ankB: [-30, ANKLE_Y],
  ankF: [30, ANKLE_Y],
  footB: -14,
  footF: -8,
  bendB: -1,
  bendF: -1,
  armB: { elbow: [-20, -152], hand: [-10, -112] },
  armF: { elbow: [36, -152], hand: [46, -116] },
  liftB: 0,
  liftF: 0.2,
};
const WALK_PASS: Key = {
  ...WALK_A,
  by: -4,
  ankB: [6, -36],
  ankF: [0, ANKLE_Y],
  footB: 18,
  footF: 0,
  armB: { elbow: [-30, -154], hand: [-24, -114] },
  armF: { elbow: [30, -154], hand: [26, -114] },
  liftB: 0.3,
  liftF: 0,
};
const swapLegs = (k: Key): Key => ({
  ...k,
  ankB: k.ankF,
  ankF: k.ankB,
  footB: k.footF,
  footF: k.footB,
  armB: k.armF,
  armF: k.armB,
  liftB: k.liftF,
  liftF: k.liftB,
});
const WALK_KEYS = [WALK_A, WALK_PASS, swapLegs(WALK_A), swapLegs(WALK_PASS)];

const cycle = (keys: Key[], phase: number): Key => {
  const p = ((phase % 1) + 1) % 1;
  const f = p * keys.length;
  const i = Math.floor(f);
  return mixKey(keys[i], keys[(i + 1) % keys.length], smooth(f - i));
};

const STAND: Key = {
  bx: 0,
  by: 0,
  lean: 0,
  headRot: 0,
  headDy: 0,
  ankB: [-14, ANKLE_Y],
  ankF: [14, ANKLE_Y],
  footB: 0,
  footF: 0,
  bendB: 1,
  bendF: -1,
  armB: { elbow: [-38, -152], hand: [-36, -112] },
  armF: { elbow: [38, -152], hand: [36, -112] },
  liftB: 0,
  liftF: 0,
};

const keyFor = (pose: DancerPose, phase: number): Key => {
  switch (pose) {
    case "dance":
      return cycle(DANCE_KEYS, phase);
    case "walk":
      return cycle(WALK_KEYS, phase);
    case "armsUp":
      return {
        ...DANCE_DOWN,
        by: 4,
        headRot: -4,
        headDy: 0,
        ankB: [-20, ANKLE_Y],
        ankF: [20, ANKLE_Y],
        armB: { elbow: [-56, -262], hand: [-50, -322], shape: HAND },
        armF: { elbow: [56, -262], hand: [50, -322], shape: HAND },
        liftB: 0,
        liftF: 0,
      };
    case "held":
      // Slumped and hoisted: arms draped out over two StrongMen's shoulders, toes dragging.
      return {
        ...STAND,
        by: HELD_LIFT,
        headRot: 14,
        headDy: 9,
        ankB: [-10, -44],
        ankF: [12, -40],
        footB: 50,
        footF: 44,
        bendB: -1,
        bendF: -1,
        armB: { elbow: [-70, -222], hand: [-106, -224], shape: "open", handDeg: 115 },
        armF: { elbow: [70, -222], hand: [106, -224], shape: "open", handDeg: 65 },
      };
    case "sit":
      return {
        ...STAND,
        bx: -6,
        by: SEAT_Y - 6 - HIP_Y,
        lean: -3,
        headRot: -4,
        ankB: [44, ANKLE_Y],
        ankF: [60, ANKLE_Y],
        kneeB: [40, SEAT_Y - 8],
        kneeF: [56, SEAT_Y - 6],
        armB: { elbow: [-4, -152], hand: [34, -116] },
        armF: { elbow: [14, -150], hand: [52, -114] },
      };
    case "stand":
    default:
      return STAND;
  }
};

type Look = { body: string; skirt: string; sleeve: string; hose: string; cap: string };
const WOMAN: Record<DancerTint, Look> = {
  khaki: { body: ink.khaki, skirt: ink.navy2, sleeve: ink.khaki, hose: ink.skin, cap: ink.paper },
  brick: { body: ink.brick, skirt: ink.khaki, sleeve: ink.brick, hose: ink.skin, cap: ink.paper },
  navy2: { body: ink.navy2, skirt: ink.brick, sleeve: ink.navy2, hose: ink.skin, cap: ink.paper },
  mustard: { body: ink.mustard, skirt: ink.navy, sleeve: ink.mustard, hose: ink.skin, cap: ink.paper },
};
const MAN: Record<DancerTint, Look> = {
  khaki: { body: ink.khaki, skirt: ink.khaki, sleeve: ink.khaki, hose: ink.navy, cap: ink.brick },
  brick: { body: ink.brick, skirt: ink.brick, sleeve: ink.brick, hose: ink.navy2, cap: ink.navy },
  navy2: { body: ink.navy2, skirt: ink.navy2, sleeve: ink.navy2, hose: ink.khaki, cap: ink.brick },
  mustard: { body: ink.mustard, skirt: ink.mustard, sleeve: ink.mustard, hose: ink.brick, cap: ink.navy },
};
const TROFFEA: Look = { body: ink.navy, skirt: ink.navy, sleeve: ink.navy, hose: ink.skin, cap: ink.brick };

/** A dancer of Strasbourg, 1518: Frau Troffea or one of the crowd. Weary, dazed, never mocked. */
export const Dancer: React.FC<DancerProps> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  variant = "woman",
  tint = "khaki",
  pose = "stand",
  phase = 0,
  expression = "neutral",
  shoes,
  step = true,
}) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("dancer");
  const dir = facing === "left" ? -1 : 1;
  const k = keyFor(pose, phase);
  const look = variant === "troffea" ? TROFFEA : variant === "man" ? MAN[tint] : WOMAN[tint];
  const man = variant === "man";
  const sit = pose === "sit";
  const shoeColor = shoes === "red" ? ink.brick : ink.outline;

  // legs
  const hipB: Pt = [-12 + k.bx, HIP_Y + k.by];
  const hipF: Pt = [12 + k.bx, HIP_Y + k.by];
  const kneeB = k.kneeB ?? ik(hipB, k.ankB, THIGH, SHIN, k.bendB);
  const kneeF = k.kneeF ?? ik(hipF, k.ankF, THIGH, SHIN, k.bendF);
  const toeB = sit || pose === "walk" ? 1 : -1;
  const toeF = 1;
  const legW = man ? 17 : 14;
  const leg = (hip: Pt, knee: Pt, ank: Pt, toe: number, deg: number) => (
    <HoseLeg hip={hip} knee={knee} ankle={ank} toe={toe} footDeg={deg} width={legW} color={look.hose} shoe={shoeColor} w={w * 0.9} off={off} ht={man ? "ht-navy" : undefined} />
  );

  // hem (skirt for women, tunic for men), in body coordinates (body = translate(bx,by))
  const hemBase = man ? -78 : -40;
  const hemRise = man ? 22 : 62;
  const hemB = hemBase - hemRise * k.liftB;
  const hemF = hemBase - hemRise * k.liftF;
  const flare = man ? 44 : 54;
  const fxB = -flare - 14 * k.liftB;
  const fxF = flare + 14 * k.liftF;
  const sway = -k.lean * 1.6;
  const skirt = sit
    ? `M-32,${WAIST_Y - 2} L32,${WAIST_Y - 2} Q36,${SEAT_Y - 14 - k.by} 58,${SEAT_Y - 16 - k.by} L70,${SEAT_Y - 16 - k.by} Q88,${SEAT_Y - 12 - k.by} 86,${SEAT_Y + (man ? -4 : 16) - k.by} Q30,${SEAT_Y + (man ? 0 : 22) - k.by} -38,${SEAT_Y + (man ? -6 : 10) - k.by}Z`
    : `M-30,${WAIST_Y - 2} L30,${WAIST_Y - 2} Q${fxF * 0.8 + sway},${(WAIST_Y + hemF) / 2} ${fxF + sway},${hemF} Q${sway},${(hemB + hemF) / 2 + 8} ${fxB + sway},${hemB} Q${fxB * 0.8 + sway},${(WAIST_Y + hemB) / 2} -30,${WAIST_Y - 2}Z`;
  const apron = sit
    ? `M-20,${WAIST_Y} L22,${WAIST_Y} L64,${SEAT_Y - 14 - k.by} L70,${SEAT_Y + 12 - k.by} L-10,${SEAT_Y + 8 - k.by}Z`
    : `M-21,${WAIST_Y} L21,${WAIST_Y} L${28 + sway},${Math.max(hemF, hemB) + 2 - Math.abs(hemF - hemB) * 0.5} L${-28 + sway},${Math.max(hemF, hemB) + 2 - Math.abs(hemF - hemB) * 0.5}Z`;

  const SB: Pt = [-SH[0], SH[1]];
  const SF: Pt = [SH[0], SH[1]];
  const bodice = man
    ? "M-30,-206 L30,-206 Q40,-184 36,-150 L34,-118 L-34,-118 L-36,-150 Q-40,-184 -30,-206Z"
    : "M-27,-204 L27,-204 Q35,-184 31,-150 L29,-122 L-29,-122 L-31,-150 Q-35,-184 -27,-204Z";
  const arm = (s: Pt, a: ArmSpec) => (
    <Arm sh={s} a={a} width={man ? 19 : 16} color={look.sleeve} w={w} off={off} cuff={variant === "man" ? null : ink.paper} handR={10} ht={look.sleeve === ink.navy ? undefined : "ht-navy"} />
  );
  const upper = `rotate(${fmt(k.lean)} 0 ${HIP_Y})`;
  const headT = `translate(${HEAD[0]},${HEAD[1] + k.headDy}) rotate(${fmt(k.headRot)})`;
  const dancing = pose === "dance" || pose === "armsUp";

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {sit && step && (
        <g>
          <Plate d={`M-64,${SEAT_Y} L104,${SEAT_Y} L104,0 L-64,0Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
          <path d={`M-64,${SEAT_Y + 4} L104,${SEAT_Y + 4} M20,${SEAT_Y + 4} L20,0`} stroke={ink.outline} strokeWidth={w * 0.5} opacity={0.6} />
        </g>
      )}
      {/* motion ticks around the hiked foot and raised hands */}
      {pose === "dance" && !lod && (
        <g opacity={0.9}>
          <Motion d={`M${fmt(k.ankB[0] - 26)},${fmt(k.ankB[1] + 22)} q-8,-10 -2,-22`} w={w} />
          <Motion d={`M${fmt(k.ankF[0] + 30)},${fmt(k.ankF[1] + 22)} q8,-10 2,-22`} w={w} />
        </g>
      )}
      {leg(hipB, kneeB, k.ankB, toeB, k.footB)}
      {leg(hipF, kneeF, k.ankF, toeF, k.footF)}
      <g transform={`translate(${fmt(k.bx)},${fmt(k.by)})`}>
        {/* hem garment */}
        <defs>
          <clipPath id={`${id}-sk`}>
            <path d={skirt} />
          </clipPath>
        </defs>
        <Plate d={skirt} fill={look.skirt} w={w} off={off} />
        <g clipPath={`url(#${id}-sk)`}>
          <rect x={14} y={WAIST_Y - 4} width={120} height={200} fill="url(#ht-navy)" opacity={0.4} />
          {!lod && !sit && !man && (
            <g stroke={ink.outline} strokeWidth={w * 0.4} strokeLinecap="round" opacity={0.7}>
              {[-22, 0, 22].map((px) => (
                <path key={px} d={`M${px * 0.6},${WAIST_Y + 6} L${px * 1.3 + sway},${Math.max(hemB, hemF) - 4}`} />
              ))}
            </g>
          )}
        </g>
        {variant === "troffea" && (
          <g>
            <Plate d={apron} fill={ink.paper} w={w * 0.85} off={off * 0.5} />
            {!sit && !lod && (
              <path d={`M${-27 + sway},${Math.max(hemF, hemB) - 10 - Math.abs(hemF - hemB) * 0.5} L${27 + sway},${Math.max(hemF, hemB) - 10 - Math.abs(hemF - hemB) * 0.5}`} stroke={ink.brick} strokeWidth={5} />
            )}
          </g>
        )}
        <g transform={upper}>
          {arm(SB, k.armB)}
          {arm(SF, k.armF)}
          <Neck headY={HEAD[1]} ry={RY} collarY={-200} hw={9} w={w} off={off} />
          <Plate d={bodice} fill={look.body} w={w} off={off} />
          <path d={man ? "M20,-206 L30,-206 Q40,-184 36,-150 L34,-118 L22,-118Z" : "M18,-204 L27,-204 Q35,-184 31,-150 L29,-122 L19,-122Z"} fill="url(#ht-navy)" opacity={0.45} />
          {man ? (
            <g>
              <Plate d="M-35,-128 L35,-128 L35,-116 L-35,-116Z" fill={ink.outline} w={w * 0.5} off={0} />
              <rect x={-7} y={-130} width={14} height={16} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} />
              <path d="M-14,-206 L0,-190 L14,-206" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
            </g>
          ) : (
            <g>
              {/* chemise neckline and lacing */}
              <path d="M-21,-204 Q0,-184 21,-204Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
              {!lod && (
                <path d="M-8,-188 L8,-176 M8,-188 L-8,-176 M-8,-176 L8,-164 M8,-176 L-8,-164 M-8,-164 L8,-152 M8,-164 L-8,-152 M-8,-152 L8,-140 M8,-152 L-8,-140" stroke={variant === "troffea" ? ink.mustard : ink.paper} strokeWidth={2.2} strokeLinecap="round" />
              )}
              {variant === "troffea" && <Plate d="M-30,-130 L30,-130 L30,-120 L-30,-120Z" fill={ink.paper} w={w * 0.5} off={off * 0.3} />}
            </g>
          )}
          {/* head */}
          <g transform={headT}>
            {variant === "woman" && <CoifBack w={w} off={off} />}
            {variant === "troffea" && (
              <path d="M-34,24 Q-42,-6 -30,-20 L30,-20 Q42,-6 34,24 Q28,30 22,20 L-22,20 Q-28,30 -34,24Z" fill={ink.outline} />
            )}
            <HeadShape rx={RX} ry={RY} w={w} off={off} ears={man} />
            {man && <HairSides rx={RX} w={w} />}
            <MedFace ex={expression} w={w} lod={lod} rx={RX} />
            {variant === "woman" && <CoifFront w={w} off={off} lod={lod} />}
            {variant === "troffea" && <Kerchief w={w} off={off} lod={lod} />}
            {man && <SoftCap color={look.cap} w={w} off={off} />}
          </g>
        </g>
      </g>
      {dancing && !lod && (
        <g>
          <Motion d={`M${fmt(k.armF.hand[0] + k.bx + 22)},${fmt(k.armF.hand[1] + k.by - 8)} q12,8 10,22`} w={w} />
          <Motion d={`M${fmt(k.armB.hand[0] + k.bx - 22)},${fmt(k.armB.hand[1] + k.by - 8)} q-12,8 -10,22`} w={w} />
        </g>
      )}
      {sit && expression === "relieved" && !lod && (
        <path d={`M${44 - 6},${HEAD[1] + k.by + 30} q10,-6 20,0 q10,6 20,0 M${44},${HEAD[1] + k.by + 42} q8,-5 16,0`} stroke={ink.outline} strokeWidth={w * 0.55} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
