import React from "react";
import { ink } from "../palette";
import { ell, fmt, offFor, ParentScale, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { HandShape, Motion, useLn } from "./human";
import { HeadShape, ik, Neck, Sweat } from "./medieval";
import { Bicorne, BICORNE_TOP, BootLeg, dirOf, Facing, GREY, Sleeve } from "./napoleonic";
import { Rabbit } from "./Rabbit";

/**
 * Ep 6: Napoleon Bonaparte as an original poster caricature, dignified-comic. A black bicorne worn broadside with the
 * tricolour cockade, the famous forelock, a grey greatcoat (paper + navy halftone) open over a navy coat and a paper
 * waistcoat, white breeches, tall black riding boots. Scale 1 ≈ 320 px from boot sole to hat crown; reads down to 0.5,
 * expressions read from 0.7 up.
 */

export type NapoleonPose = "stand" | "handInCoat" | "sign" | "point" | "aghast" | "run" | "victory";
export type NapoleonExpression = "proud" | "smug" | "shocked" | "glum";

export type NapoleonProps = {
  /** Foot centre (ground point between the boots). */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  pose?: NapoleonPose;
  expression?: NapoleonExpression;
  /** 0..1 loop phase for "run", e.g. (f/12)%1. */
  phase?: number;
  /** A smug paper rabbit sitting on top of the bicorne (beats 6 and 11). It rides along with every pose. */
  hatRabbit?: boolean;
};

const HIP_Y = -118;
const SH_Y = -204;
const HEAD: Pt = [0, -250];
/** The whole upper body is drawn UP px higher than its nominal coordinates, for longer legs. */
const UP = 14;
const LEG_HIP_Y = HIP_Y - UP - 2;
const THIGH = 61;
const SHIN = 61;
/** Napoleon-local (facing right, scale 1) point on the crown of the bicorne in the upright poses (stand, handInCoat, sign, point, victory). */
const HAT_LIFT = -9;
export const NAPOLEON_HAT_TOP: Pt = [0, HEAD[1] - UP + (BICORNE_TOP + HAT_LIFT + 2) * 1.12];

type ArmPose = { elbow: Pt; hand: Pt; shape: HandShape | null; handDeg?: number };
type PoseSpec = {
  lean: number;
  headTilt: number;
  back: ArmPose;
  front: ArmPose;
  legs?: [Pt, Pt]; // back / front ankle
};

const BEHIND: ArmPose = { elbow: [-46, -160], hand: [-26, -132], shape: "fist" };

const POSES: Record<Exclude<NapoleonPose, "run">, PoseSpec> = {
  stand: { lean: 0, headTilt: 0, back: BEHIND, front: { elbow: [48, -160], hand: [46, -118], shape: "fist" } },
  handInCoat: { lean: -2, headTilt: -4, back: BEHIND, front: { elbow: [50, -162], hand: [8, -166], shape: null } },
  sign: { lean: 4, headTilt: 8, back: BEHIND, front: { elbow: [54, -150], hand: [94, -140], shape: "grip", handDeg: -40 } },
  point: { lean: 0, headTilt: -6, back: BEHIND, front: { elbow: [72, -200], hand: [118, -226], shape: "point" } },
  aghast: {
    lean: -7,
    headTilt: -6,
    back: { elbow: [-62, -214], hand: [-66, -270], shape: "open", handDeg: -100 },
    front: { elbow: [62, -218], hand: [70, -272], shape: "open", handDeg: -80 },
    legs: [[-30, -12], [30, -12]],
  },
  victory: {
    lean: -3,
    headTilt: -8,
    back: { elbow: [-66, -166], hand: [-40, -128], shape: "fist" },
    front: { elbow: [58, -246], hand: [62, -306], shape: "up", handDeg: -90 },
    legs: [[-26, -12], [30, -12]],
  },
};

/** Napoleon's face, head-local (head about 30 × 33), turned a touch toward +x. */
const Face: React.FC<{ ex: NapoleonExpression; w: number; lod: boolean }> = ({ ex, w, lod }) => {
  const ln = useLn(w);
  const k = ink.outline;
  const L = -9;
  const R = 15;
  return (
    <g>
      {!lod && ex !== "glum" && (
        <>
          <circle cx={-19} cy={14} r={7} fill="url(#ht-brick)" />
          <circle cx={24} cy={14} r={7} fill="url(#ht-brick)" />
        </>
      )}
      {ex === "proud" && (
        <>
          {/* level, half-lidded imperial gaze; one brow lifted; a firm closed smile */}
          <circle cx={L} cy={2} r={4.8} fill={k} />
          <circle cx={R} cy={2} r={4.8} fill={k} />
          {ln(`M${L - 7},-2.5 L${L + 7},-2.5 M${R - 7},-2.5 L${R + 7},-2.5`, 0.9)}
          {ln(`M${L - 8},-11 Q${L},-14 ${L + 7},-10 M${R - 7},-12 Q${R},-18 ${R + 8},-13`, 1.05)}
          {ln("M-3,25 Q5,29 14,23", 0.8)}
        </>
      )}
      {ex === "smug" && (
        <>
          {/* contented closed eyes, a lopsided smirk */}
          {ln(`M${L - 7},2 Q${L},-5 ${L + 7},2 M${R - 7},2 Q${R},-5 ${R + 7},2`, 1.15)}
          {ln(`M${L - 7},-10 Q${L},-13 ${L + 7},-10 M${R - 7},-14 Q${R},-20 ${R + 8},-13`, 1)}
          {ln("M-3,25 Q8,28 17,18", 0.85)}
        </>
      )}
      {ex === "shocked" && (
        <>
          {/* saucer eyes, pin pupils, brows to the hat brim, an O mouth */}
          <circle cx={L} cy={0} r={8.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.65} />
          <circle cx={R} cy={0} r={8.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.65} />
          <circle cx={L + 1} cy={0} r={2.8} fill={k} />
          <circle cx={R + 1} cy={0} r={2.8} fill={k} />
          {ln(`M${L - 8},-15 Q${L},-21 ${L + 7},-15 M${R - 7},-15 Q${R},-21 ${R + 8},-15`, 0.9)}
          <path d={ell(4, 26, 5.5, 7)} fill={k} />
          {!lod && <path d={ell(4, 29, 3.2, 2.8)} fill={ink.brick} />}
        </>
      )}
      {ex === "glum" && (
        <>
          {/* heavy lids, low pupils, brows tilted up in the middle, a downturned mouth */}
          {ln(`M${L - 7},0 L${L + 7},0 M${R - 7},0 L${R + 7},0`, 1)}
          <circle cx={L} cy={4} r={4} fill={k} />
          <circle cx={R} cy={4} r={4} fill={k} />
          {ln(`M${L - 8},-6 L${L + 6},-12 M${R - 6},-12 L${R + 8},-6`, 1.05)}
          {ln("M-4,28 Q4,21 14,28", 0.9)}
        </>
      )}
      {/* a strong Roman nose */}
      <path d="M3,-1 Q10,9 8,12 Q5,14 2,12" fill={ink.skin} stroke={k} strokeWidth={w * 0.65} strokeLinejoin="round" strokeLinecap="round" />
      {/* cleft chin */}
      {!lod && ln("M3,33 L4,29", 0.45)}
      {ex === "shocked" && !lod && (
        <>
          <Sweat x={36} y={-6} r={4.5} w={w} />
          <Sweat x={-34} y={4} r={3.5} w={w} />
        </>
      )}
    </g>
  );
};

export const Napoleon: React.FC<NapoleonProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", expression, phase = 0, hatRabbit }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = dirOf(facing);
  const grey = useFigureId("napgrey");
  const ex: NapoleonExpression = expression ?? (pose === "aghast" || pose === "run" ? "shocked" : pose === "victory" ? "smug" : "proud");

  // pose → arms, lean, legs
  let spec: PoseSpec;
  let ankles: [Pt, Pt];
  let bob = 0;
  if (pose === "run") {
    const a = Math.PI * 2 * phase;
    const foot = (o: number): Pt => [36 * Math.cos(a + o), -12 - Math.max(0, Math.sin(a + o)) * 30];
    ankles = [foot(Math.PI), foot(0)];
    bob = -Math.abs(Math.sin(a)) * 6;
    const sw = Math.cos(a) * 22;
    spec = {
      lean: 10,
      headTilt: 4,
      back: { elbow: [-40 + sw * 0.6, -160], hand: [-20 + sw, -136], shape: "fist" },
      front: { elbow: [44 - sw * 0.6, -162], hand: [62 - sw, -150], shape: "fist" },
    };
  } else {
    spec = POSES[pose];
    ankles = spec.legs ?? [[-22, -12], [22, -12]];
  }
  const hipB: Pt = [-12, LEG_HIP_Y];
  const hipF: Pt = [12, LEG_HIP_Y];
  const kneeB = ik(hipB, ankles[0], THIGH, SHIN, -1);
  const kneeF = ik(hipF, ankles[1], THIGH, SHIN, -1);
  const toeB = pose === "run" ? 1 : -1;

  const shB: Pt = [-32, SH_Y];
  const shF: Pt = [32, SH_Y];
  const sleeve = (a: ArmPose, sh: Pt) => (
    <Sleeve sh={sh} elbow={a.elbow} hand={a.hand} shape={a.shape} handDeg={a.handDeg} width={22} color={GREY.fill} ht={grey} htOpacity={GREY.htOpacity} cuff={ink.navy} w={w} off={off} handR={11} />
  );
  const backBehind = spec.back === BEHIND;

  // coat panels: open at the front, the gap shows the uniform above the waist and the breeches below
  const coatL = "M-44,-214 L-12,-214 L-15,-122 L-22,-50 L-66,-50 L-58,-126 Q-62,-176 -44,-214Z";
  const coatR = "M44,-214 L12,-214 L15,-122 L22,-50 L66,-50 L58,-126 Q62,-176 44,-214Z";
  const tunic = "M-16,-214 L16,-214 L18,-116 L-18,-116Z";
  const waistcoat = "M-11,-200 L11,-200 Q24,-156 16,-120 L-16,-120 Q-22,-156 -11,-200Z";

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {pose === "run" && !lod && (
        <g>
          <Motion d="M-90,-200 L-130,-200" w={w} />
          <Motion d="M-96,-160 L-146,-160" w={w} />
          <Motion d="M-90,-120 L-124,-120" w={w} />
        </g>
      )}
      <g transform={`translate(0,${fmt(bob)})`}>
        {/* legs */}
        <BootLeg hip={hipB} knee={kneeB} ankle={ankles[0]} toe={toeB} width={20} w={w} off={off} />
        <BootLeg hip={hipF} knee={kneeF} ankle={ankles[1]} toe={1} width={20} w={w} off={off} />

        <g transform={`translate(0,${-UP}) rotate(${spec.lean} 0 ${HIP_Y})`}>
          <defs>
            <pattern id={grey} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <circle cx={3} cy={3} r={1.9} fill={ink.navy} />
            </pattern>
          </defs>
          {backBehind && sleeve(spec.back, shB)}
          {/* coat back + tails behind the uniform */}
          <Plate d="M-40,-200 L40,-200 L52,-56 L-52,-56Z" fill={GREY.fill} w={w} off={off} ht={grey} htOpacity={GREY.htOpacity} />
          <Plate d={tunic} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
          <Plate d={waistcoat} fill={ink.paper} w={w * 0.9} off={off * 0.6} />
          {[-188, -170, -152, -134].map((by) => (
            <circle key={by} cx={by > -160 ? 1.5 : 0} cy={by} r={lod ? 4 : 3.2} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.3} />
          ))}
          <Plate d={coatL} fill={GREY.fill} w={w} off={off} ht={grey} htOpacity={GREY.htOpacity} />
          <Plate d={coatR} fill={GREY.fill} w={w} off={off} ht={grey} htOpacity={GREY.htOpacity} />
          {/* a row of buttons down each coat edge, a pocket flap, the Légion d'honneur star */}
          {!lod &&
            [-196, -170, -144].map((by) => (
              <g key={by}>
                <circle cx={-20} cy={by} r={3} fill={ink.outline} />
                <circle cx={20} cy={by} r={3} fill={ink.outline} />
              </g>
            ))}
          {!lod && <path d="M-56,-104 L-30,-102 M30,-102 L56,-104" stroke={ink.outline} strokeWidth={w * 0.6} strokeLinecap="round" />}
          <g transform="translate(34,-176)">
            <path d="M0,-9 L2.6,-3 L9,-3 L4,1.5 L6,8 L0,4 L-6,8 L-4,1.5 L-9,-3 L-2.6,-3Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.35} strokeLinejoin="round" />
            <rect x={-3} y={-17} width={6} height={8} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.3} />
          </g>
          {/* the greatcoat's wide turned collar and the navy tunic collar */}
          <Plate d="M-48,-210 Q-30,-232 -10,-226 L0,-208 L10,-226 Q30,-232 48,-210 Q34,-200 14,-202 L0,-190 L-14,-202 Q-34,-200 -48,-210Z" fill={GREY.fill} w={w} off={off * 0.6} ht={grey} htOpacity={GREY.htOpacity} />
          <Neck headY={HEAD[1]} ry={33} collarY={-214} hw={11} w={w} off={off} />
          <Plate d="M-16,-226 L16,-226 L14,-212 L-14,-212Z" fill={ink.navy} w={w * 0.8} off={off * 0.4} />
          {/* white cravat */}
          <Plate d={ell(0, -214, 13, 7)} fill={ink.paper} w={w * 0.7} off={off * 0.4} />

          {/* head */}
          <g transform={`translate(${HEAD[0]},${HEAD[1]}) rotate(${spec.headTilt})`}>
            {/* dark side hair */}
            <g transform="scale(1.12)">
            <path d="M-34,6 Q-40,-10 -30,-24 L-24,-8Z M33,4 Q38,-10 30,-22 L25,-8Z" fill={ink.outline} />
            <HeadShape rx={30} ry={33} w={w / 1.12} off={off} />
            <Face ex={ex} w={w / 1.12} lod={lod} />
            {/* the forelock curl peeking out under the brim */}
            <path d="M-4,-26 Q-13,-14 -3,-12 Q5,-12 3,-19 Q1,-16 -3,-17 Q-5,-20 -4,-26Z" fill={ink.outline} stroke={ink.outline} strokeWidth={(w / 1.12) * 0.4} strokeLinejoin="round" />
            <g transform={`translate(0,${HAT_LIFT})`}>
              <Bicorne w={w / 1.12} off={off} lod={lod} />
              {hatRabbit && (
                <ParentScale.Provider value={screen * 1.12}>
                  <Rabbit x={-8} y={BICORNE_TOP + 7} scale={0.7} pose="smug" tint="paper" facing="right" />
                </ParentScale.Provider>
              )}
            </g>
            </g>
          </g>

          {!backBehind && sleeve(spec.back, shB)}
          {sleeve(spec.front, shF)}
          {pose === "handInCoat" && (
            // the hand slipped inside the waistcoat: a little flap of coat over the cuff
            <Plate d="M-2,-180 Q14,-176 22,-160 L4,-154 Q-4,-166 -2,-180Z" fill={ink.paper} w={w * 0.8} off={off * 0.4} />
          )}
          {pose === "sign" && (
            // a quill in the writing hand, nib down-forward
            <g>
              <path d="M108,-128 Q96,-170 120,-206 Q122,-166 112,-128Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
              <path d="M110,-126 L104,-112" stroke={ink.outline} strokeWidth={w * 0.6} strokeLinecap="round" />
            </g>
          )}
          {pose === "aghast" && !lod && (
            <g>
              <Motion d="M-92,-286 Q-100,-270 -92,-254" w={w} />
              <Motion d="M96,-290 Q104,-274 96,-258" w={w} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};
