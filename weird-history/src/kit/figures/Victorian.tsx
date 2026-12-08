import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { Arm, ArmSpec, Shoe } from "./human";
import { MedExpression, SoftCap } from "./medieval";
import { armTo, dirOf, Facing, Head1859, legRig, LegMode, LegPts, Neck1859, RIG } from "./pigwar";

/**
 * Ep 10 (The Great Stink, London 1858) people. Same rig as the Ep 7/8 Londoners and settlers: feet at y = 0, hips at
 * -140, shoulders at -232, head centre at (0, -270). Scale 1 ≈ 300 px to the crown (top hats stand ~80 px taller).
 *
 * - Gentleman1858: a London gentleman in a navy2 frock coat, brick waistcoat and tall black top hat.
 * - MP: a Member of Parliament in a black (navy/outline) frock coat, grey trousers and top hat. `variant` 0/1/2 changes
 *   whiskers and waistcoat so a bench of MPs is not a row of clones.
 * - Worker: a labourer in a cap, rolled shirt sleeves, waistcoat and neckerchief.
 * - Bazalgette: Joseph Bazalgette, engineer: mutton-chops and a walrus moustache, top hat, the sewer plans.
 *
 * Built on shared / human / medieval / pigwar; nothing here is used by Ep 1–9.
 */

const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;
const K = ink.outline;

const useInk = (scale: number) => {
  const screen = useScreenScale(scale);
  return { w: strokeFor(screen, Math.abs(scale)), off: offFor(screen, Math.abs(scale)), lod: screen < 0.45 };
};

/** Trouser leg with a boot; any fill and halftone strength. */
const VLeg: React.FC<{ l: LegPts; color: string; ht?: string; htOpacity?: number; width?: number; w: number; off: number }> = ({ l, color, ht, htOpacity = 0.3, width = 22, w, off }) => (
  <g>
    <Limb d={`M${fmt(l.hip[0])},${fmt(l.hip[1])} L${fmt(l.knee[0])},${fmt(l.knee[1])} L${fmt(l.ankle[0])},${fmt(l.ankle[1])}`} width={width} color={color} w={w} off={off} ht={ht} htOpacity={htOpacity} />
    <Shoe f={l.foot} t={l.toe} kind="boot" w={w} off={off} />
  </g>
);

/** A knee-length frock coat over a waistcoat, shirt front and cravat. `top` = collar line. */
const FrockCoat: React.FC<{
  top: number;
  hipY: number;
  coat: string;
  coatHt?: string;
  coatHtOpacity?: number;
  vest: string;
  vestHt?: string;
  cravat?: string;
  chain?: boolean;
  w: number;
  off: number;
  lod: boolean;
}> = ({ top, hipY, coat, coatHt, coatHtOpacity = 0.45, vest, vestHt, cravat = K, chain, w, off, lod }) => {
  const skirt = -64;
  const body = `M-33,${top} L33,${top} Q42,${top + 50} 37,${hipY} L45,${skirt} Q0,${skirt + 6} -45,${skirt} L-37,${hipY} Q-42,${top + 50} -33,${top} Z`;
  const front = `M-15,${top + 2} L15,${top + 2} L19,${hipY - 2} L0,${hipY + 6} L-19,${hipY - 2} Z`;
  return (
    <g>
      <Plate d={body} fill={coat} w={w} off={off} ht={coatHt} htOpacity={coatHtOpacity} />
      <Plate d={front} fill={vest} w={w * 0.8} off={off * 0.6} ht={vestHt} htOpacity={0.35} />
      {!lod && [top + 40, top + 58, top + 76].map((by) => <circle key={by} cx={0} cy={by} r={2.5} fill={K} />)}
      {chain && !lod && <path d={`M-2,${top + 60} Q-10,${top + 72} -16,${top + 64}`} stroke={ink.mustard} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />}
      {/* shirt front and cravat */}
      <Plate d={`M-9,${top} L9,${top} L0,${top + 26} Z`} fill={ink.paper} w={w * 0.6} off={0} />
      <Plate d={`M-11,${top + 2} L11,${top + 2} L4,${top + 10} L0,${top + 22} L-4,${top + 10} Z`} fill={cravat} w={w * 0.5} off={0} />
      {/* wide lapels */}
      <path d={`M-15,${top + 2} L-6,${top + 40} L-24,${top + 24} L-22,${top + 4} Z M15,${top + 2} L6,${top + 40} L24,${top + 24} L22,${top + 4} Z`} fill={coat} stroke={K} strokeWidth={w * 0.5} strokeLinejoin="round" />
      {/* skirt seam */}
      {!lod && <path d={`M0,${hipY + 6} L0,${skirt + 3}`} stroke={K} strokeWidth={w * 0.45} opacity={0.7} />}
      <path d={`M-37,${hipY} Q0,${hipY + 8} 37,${hipY}`} stroke={K} strokeWidth={w * 0.4} fill="none" opacity={0.55} />
    </g>
  );
};

/** A tall Victorian stovepipe hat in head-local units, brim at y ≈ -20, crown at y ≈ -106. */
const TopHat: React.FC<{ w: number; off: number; band?: string; sheen?: string }> = ({ w, band = K, sheen = ink.navy2 }) => (
  <g transform="translate(0,-5)">
    <Plate d="M-23,-22 L-25,-106 Q0,-110 25,-106 L23,-22 Z" fill={K} w={w} off={0} />
    <path d="M-17,-98 L-16,-36" stroke={sheen} strokeWidth={w * 0.9} opacity={0.9} strokeLinecap="round" />
    <path d="M-23,-28 L23,-28 L23,-40 L-23,-40 Z" fill={band} stroke={K} strokeWidth={w * 0.3} />
    <Plate d="M-42,-18 Q-46,-30 -24,-26 L24,-26 Q46,-30 42,-18 Q20,-12 0,-14 Q-20,-12 -42,-18 Z" fill={K} w={w} off={0} />
  </g>
);

type WhiskerKind = "chops" | "beard" | "walrus" | "moustache" | "none";

/** Facial hair in head-local units (head 26 × 30). Leaves the eyes and the centre of the mouth clear unless walrus. */
const Whiskers: React.FC<{ kind: WhiskerKind; w: number }> = ({ kind, w }) => {
  if (kind === "none") return null;
  const chops = "M-27,-6 L-18,-6 Q-14,16 -20,30 Q-29,24 -29,8Z M27,-6 L18,-6 Q14,16 20,30 Q29,24 29,8Z";
  return (
    <g>
      {(kind === "chops" || kind === "walrus") && <path d={chops} fill={K} stroke={K} strokeWidth={w * 0.4} strokeLinejoin="round" />}
      {kind === "beard" && <path d="M-27,0 Q-28,46 0,50 Q28,46 27,0 Q22,24 12,26 Q0,30 -12,26 Q-22,24 -27,0Z" fill={K} />}
      {(kind === "walrus" || kind === "moustache") && (
        <path
          d={kind === "walrus" ? "M1,11 Q-10,8 -24,22 Q-12,20 -2,17 L4,17 Q14,20 26,22 Q14,8 3,11Z" : "M1,12 Q-8,10 -14,17 Q-6,16 1,15 Q8,16 16,17 Q10,10 3,12Z"}
          fill={K}
          stroke={K}
          strokeWidth={w * 0.3}
          strokeLinejoin="round"
        />
      )}
    </g>
  );
};

/** A queasy khaki halftone over the lower face (for anyone caught in the stink). */
const Queasy: React.FC = () => <path d={ell(0, 16, 21, 11)} fill="url(#ht-khaki)" opacity={0.75} />;

/** Little cough puffs: outlined paper clouds and burst ticks, starting at (x, y), heading +x. */
const CoughPuffs: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g>
    {[
      [0, 0, 8],
      [18, -8, 11],
      [38, 2, 9],
    ].map(([dx, dy, r]) => (
      <circle key={dx} cx={x + dx} cy={y + dy} r={r} fill={ink.paper} stroke={K} strokeWidth={w * 0.55} />
    ))}
    <path d={`M${x + 52},${y - 18} L${x + 64},${y - 26} M${x + 56},${y + 2} L${x + 70},${y + 2} M${x + 52},${y + 18} L${x + 64},${y + 26}`} stroke={K} strokeWidth={w * 0.6} strokeLinecap="round" />
  </g>
);

// ===================================================================================== Gentleman1858

export type Gentleman1858Pose = "pinch" | "reel" | "relief";

export type Gentleman1858Props = {
  /** Foot centre. */
  x: number;
  y: number;
  /** 1 ≈ 300 px to the crown of the head (the top hat adds ~85). */
  scale?: number;
  facing?: Facing;
  /**
   * "pinch": pinching his nose shut, eyes squeezed, a queasy khaki tint on his face (beat 1);
   * "reel": recoiling backwards with a hanky clamped over his face, hat jumping off his head (beat 4);
   * "relief": nose let go, smiling, thumb at his lapel (beat 11).
   */
  pose?: Gentleman1858Pose;
};

export const Gentleman1858: React.FC<Gentleman1858Props> = ({ x, y, scale = 1, facing = "right", pose = "pinch" }) => {
  const { w, off, lod } = useInk(scale);
  const dir = dirOf(facing);
  const mode: LegMode = pose === "reel" ? "wide" : "stand";
  const [legB, legF] = legRig(mode);
  const shY = SH_Y;
  const SB: Pt = [-SH_X, shY];
  const SF: Pt = [SH_X, shY];
  const top = shY - 4;
  const headY = HEAD_Y;
  const hangB: ArmSpec = { elbow: armTo(SB, [-32, shY + 84], 1), hand: [-32, shY + 84], shape: "fist" };
  let armB = hangB;
  let armF: ArmSpec;
  let ex: MedExpression = "neutral";
  let tilt = 0;
  let lean = 0;
  switch (pose) {
    case "pinch":
      armF = { elbow: [44, shY + 28], hand: [10, headY + 12], shape: "grip", handDeg: -100 };
      ex = "strain";
      tilt = -5;
      break;
    case "reel":
      armB = { elbow: [-56, shY + 10], hand: [-94, shY - 6], shape: "open", handDeg: 190 };
      armF = { elbow: [50, shY + 30], hand: [22, headY + 22], shape: "grip", handDeg: -110 };
      ex = "dazed";
      tilt = -8;
      lean = -12;
      break;
    default:
      armF = { elbow: [40, shY + 50], hand: [12, shY + 30], shape: "fist", handDeg: -60 };
      ex = "relieved";
      tilt = 4;
  }
  const sleeve = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={19} color={ink.navy2} w={w} off={off} ht="ht-navy" cuff={ink.paper} handR={10} />;
  const hat = pose === "reel" ? "translate(-24,-46) rotate(-26)" : "";

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <VLeg l={legB} color={ink.khaki} ht="ht-khaki" w={w} off={off} />
      <VLeg l={legF} color={ink.khaki} ht="ht-khaki" w={w} off={off} />
      <g transform={`rotate(${lean},0,${HIP_Y})`}>
        {sleeve(SB, armB)}
        <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
        <FrockCoat top={top} hipY={HIP_Y} coat={ink.navy2} coatHt="ht-navy" vest={ink.brick} vestHt="ht-brick" chain w={w} off={off} lod={lod} />
        <g transform={`translate(0,${headY}) rotate(${tilt})`}>
          <Head1859 ex={ex} w={w} off={off} lod={lod}>
            {pose !== "relief" && !lod && <Queasy />}
            <Whiskers kind="moustache" w={w} />
            {pose === "reel" && (
              <g>
                <Plate d="M-8,6 L46,0 L42,46 L-6,44 Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
                {!lod && <path d="M-1,11 L39,7 L36,39 L1,38 Z" fill="none" stroke={ink.brick} strokeWidth={w * 0.45} strokeDasharray="4 3" />}
              </g>
            )}
            <g transform={hat}>
              <TopHat w={w} off={off} />
            </g>
          </Head1859>
        </g>
        {sleeve(SF, armF)}
      </g>
    </g>
  );
};

// ===================================================================================== MP

export type MPPose = "cough" | "fan" | "gesture" | "vote";

export type MPProps = {
  /** Foot centre. */
  x: number;
  y: number;
  /** 1 ≈ 300 px to the crown (top hat adds ~85). */
  scale?: number;
  facing?: Facing;
  /**
   * "cough": hunched, fist at his mouth, cough puffs (beat 5); "fan": wafting an order paper at his face (beat 5);
   * "gesture": arm out, pointing (beat 7, at the map); "vote": hand shot straight up (beat 9).
   */
  pose?: MPPose;
  /** 0 = mutton-chops + mustard waistcoat, 1 = full beard + brick waistcoat, 2 = moustache + khaki waistcoat. */
  variant?: 0 | 1 | 2;
  /** 0..1 loop phase for "fan" (the paper flaps). Use (frame / 15) % 1. */
  phase?: number;
};

const MP_LOOK: { whiskers: WhiskerKind; vest: string; vestHt: string }[] = [
  { whiskers: "chops", vest: ink.mustard, vestHt: "ht-khaki" },
  { whiskers: "beard", vest: ink.brick, vestHt: "ht-brick" },
  { whiskers: "moustache", vest: ink.khaki, vestHt: "ht-khaki" },
];

export const MP: React.FC<MPProps> = ({ x, y, scale = 1, facing = "right", pose = "cough", variant = 0, phase = 0 }) => {
  const { w, off, lod } = useInk(scale);
  const dir = dirOf(facing);
  const look = MP_LOOK[variant] ?? MP_LOOK[0];
  const [legB, legF] = legRig(pose === "gesture" ? "wide" : "stand");
  const shY = SH_Y;
  const SB: Pt = [-SH_X, shY];
  const SF: Pt = [SH_X, shY];
  const top = shY - 4;
  const headY = HEAD_Y;
  const armB: ArmSpec = { elbow: armTo(SB, [-30, shY + 84], 1), hand: [-30, shY + 84], shape: "fist" };
  let armF: ArmSpec;
  let ex: MedExpression = "neutral";
  let tilt = 0;
  let lean = 0;
  const fanDeg = -18 + Math.sin(phase * Math.PI * 2) * 22;
  switch (pose) {
    case "cough":
      armF = { elbow: [50, shY + 30], hand: [26, headY + 20], shape: "fist", handDeg: -120 };
      ex = "strain";
      tilt = 10;
      lean = 9;
      break;
    case "fan":
      armF = { elbow: [58, shY + 22], hand: [58, headY + 4], shape: "grip", handDeg: -90 };
      ex = "weary";
      tilt = -4;
      break;
    case "gesture":
      armF = { elbow: [62, shY - 8], hand: [104, shY - 26], shape: "point" };
      ex = "stern";
      tilt = -4;
      break;
    default:
      armF = { elbow: [38, shY - 44], hand: [44, shY - 96], shape: "open", handDeg: -90 };
      ex = "relieved";
      tilt = -3;
  }
  const sleeve = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={19} color={ink.navy} w={w} off={off} cuff={ink.paper} handR={10} />;
  const grey = ink.navy2;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <VLeg l={legB} color={grey} ht="ht-navy" htOpacity={0.6} w={w} off={off} />
      <VLeg l={legF} color={grey} ht="ht-navy" htOpacity={0.6} w={w} off={off} />
      <g transform={`rotate(${lean},0,${HIP_Y})`}>
        {sleeve(SB, armB)}
        <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
        <FrockCoat top={top} hipY={HIP_Y} coat={ink.navy} vest={look.vest} vestHt={look.vestHt} chain={variant === 0} w={w} off={off} lod={lod} />
        <g transform={`translate(0,${headY}) rotate(${tilt})`}>
          <Head1859 ex={ex} w={w} off={off} lod={lod}>
            {(pose === "cough" || pose === "fan") && !lod && <Queasy />}
            <Whiskers kind={look.whiskers} w={w} />
            <TopHat w={w} off={off} band={variant === 1 ? ink.navy2 : K} />
          </Head1859>
        </g>
        {pose === "fan" && (
          <g transform={`translate(${fmt(armF.hand[0])},${fmt(armF.hand[1])}) rotate(${fmt(fanDeg)})`}>
            <Plate d="M-8,-4 L52,-14 L58,40 L-2,48 Z" fill={ink.paper} w={w * 0.75} off={off * 0.4} />
            {!lod && <path d="M6,6 L46,0 M8,18 L48,12 M10,30 L50,24" stroke={K} strokeWidth={w * 0.3} opacity={0.6} />}
          </g>
        )}
        {pose === "fan" && !lod && <path d="M96,-300 Q112,-270 98,-238 M110,-310 Q130,-270 112,-228" stroke={K} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />}
        {sleeve(SF, armF)}
        {pose === "cough" && <CoughPuffs x={44} y={headY + 18} w={w} />}
        {pose === "vote" && !lod && <path d="M70,-350 L84,-360 M74,-326 L92,-326 M18,-352 L8,-366" stroke={K} strokeWidth={w * 0.6} strokeLinecap="round" />}
      </g>
    </g>
  );
};

// ===================================================================================== Worker

export type WorkerPose = "hang" | "dig";

export type WorkerProps = {
  /** Foot centre. */
  x: number;
  y: number;
  /** 1 ≈ 300 px to the crown. */
  scale?: number;
  facing?: Facing;
  /**
   * "hang": both arms raised, gripping at WORKER_GRIP (hang a curtain rod there), cheeks puffed holding his breath (beat 6);
   * "dig": crouched over a shovel biting into a clod of earth (beat 10).
   */
  pose?: WorkerPose;
};

/** Where the "hang" hands grip, worker-local (facing right): back hand and front hand. Lay a curtain rod through both. */
export const WORKER_GRIP: [Pt, Pt] = [
  [-30, -356],
  [34, -360],
];

export const Worker: React.FC<WorkerProps> = ({ x, y, scale = 1, facing = "right", pose = "hang" }) => {
  const { w, off, lod } = useInk(scale);
  const dir = dirOf(facing);
  const dig = pose === "dig";
  const hipY = dig ? -122 : HIP_Y;
  const drop = hipY - HIP_Y;
  const [legB, legF] = legRig(dig ? "wide" : "stand", 0, hipY);
  const shY = SH_Y + drop;
  const SB: Pt = [-SH_X, shY];
  const SF: Pt = [SH_X, shY];
  const top = shY - 4;
  const headY = HEAD_Y + drop + (dig ? 6 : 0);
  let armB: ArmSpec;
  let armF: ArmSpec;
  if (dig) {
    armB = { elbow: [-24, shY + 44], hand: [2, shY + 52], shape: "grip" };
    armF = { elbow: [58, shY + 40], hand: [44, shY + 100], shape: "grip" };
  } else {
    armB = { elbow: [-50, shY - 50], hand: WORKER_GRIP[0], shape: "grip", handDeg: -90 };
    armF = { elbow: [56, shY - 52], hand: WORKER_GRIP[1], shape: "grip", handDeg: -90 };
  }
  const sleeve = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={19} color={ink.paper} w={w} off={off} cuff={null} forearm={ink.skin} handR={10} />;
  const shirt = `M-31,${top} L31,${top} Q39,${top + 50} 33,${hipY + 2} L-33,${hipY + 2} Q-39,${top + 50} -31,${top} Z`;
  const vest = `M-30,${top + 4} L-10,${top + 4} L0,${top + 40} L10,${top + 4} L30,${top + 4} Q36,${top + 50} 32,${hipY + 4} L-32,${hipY + 4} Q-36,${top + 50} -30,${top + 4} Z`;
  // shovel: T-grip at the back hand, shaft through the front hand, blade in a clod of earth
  const g0: Pt = armB.hand;
  const g1: Pt = armF.hand;
  const ux = (g1[0] - g0[0]) / Math.hypot(g1[0] - g0[0], g1[1] - g0[1]);
  const uy = (g1[1] - g0[1]) / Math.hypot(g1[0] - g0[0], g1[1] - g0[1]);
  const L = (-14 - g0[1]) / uy;
  const tip: Pt = [g0[0] + ux * L, g0[1] + uy * L];
  const bladeDeg = (Math.atan2(uy, ux) * 180) / Math.PI;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {dig && <Plate d={`M${fmt(tip[0] - 52)},0 Q${fmt(tip[0] - 40)},-34 ${fmt(tip[0])},-36 Q${fmt(tip[0] + 44)},-34 ${fmt(tip[0] + 56)},0 Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.6} />}
      <VLeg l={legB} color={ink.khaki} ht="ht-khaki" width={23} w={w} off={off} />
      <VLeg l={legF} color={ink.khaki} ht="ht-khaki" width={23} w={w} off={off} />
      {!dig && sleeve(SB, armB)}
      <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
      <Plate d={shirt} fill={ink.paper} w={w} off={off} />
      <Plate d={vest} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
      <path d={`M-13,${top + 2} Q0,${top + 14} 13,${top + 2} L6,${top + 20} L0,${top + 13} L-6,${top + 20} Z`} fill={ink.brick} stroke={K} strokeWidth={w * 0.45} strokeLinejoin="round" />
      <g transform={`translate(0,${headY}) rotate(${dig ? 10 : -6})`}>
        <Head1859 ex={dig ? "strain" : "puff"} w={w} off={off} lod={lod}>
          <path d="M-25,12 Q-20,34 -8,32 M25,12 Q20,34 8,32" stroke={K} strokeWidth={w * 0.5} fill="none" opacity={0.5} />
          <g transform="translate(2,-4) scale(0.88)">
            <SoftCap color={ink.navy2} w={w / 0.88} off={off / 0.88} />
          </g>
        </Head1859>
      </g>
      {dig && (
        <g>
          <Limb d={`M${fmt(g0[0] - ux * 14)},${fmt(g0[1] - uy * 14)} L${fmt(tip[0] - ux * 20)},${fmt(tip[1] - uy * 20)}`} width={8} color={ink.mustard} w={w * 0.7} off={off * 0.4} />
          <Limb d={`M${fmt(g0[0] - ux * 14 - uy * 12)},${fmt(g0[1] - uy * 14 + ux * 12)} L${fmt(g0[0] - ux * 14 + uy * 12)},${fmt(g0[1] - uy * 14 - ux * 12)}`} width={7} color={ink.mustard} w={w * 0.7} off={off * 0.4} />
          <g transform={`translate(${fmt(tip[0])},${fmt(tip[1])}) rotate(${fmt(bladeDeg)})`}>
            <Plate d="M-24,-15 L8,-13 Q20,0 8,13 L-24,15 Z" fill={ink.navy2} w={w * 0.8} off={off * 0.4} ht="ht-navy" htOpacity={0.4} />
          </g>
          {sleeve(SB, armB)}
        </g>
      )}
      {sleeve(SF, armF)}
    </g>
  );
};

// ===================================================================================== Bazalgette

export type BazalgettePose = "proud" | "plans";

export type BazalgetteProps = {
  /** Foot centre. */
  x: number;
  y: number;
  /** 1 ≈ 300 px to the crown (top hat adds ~85). */
  scale?: number;
  facing?: Facing;
  /**
   * "proud": chest out, fist on hip, a rolled plan held upright like a baton (beat 10);
   * "plans": holding the sewer plan unrolled in front of him and studying it.
   */
  pose?: BazalgettePose;
};

/** A plan sheet: paper with navy tunnels branching from a thick main line. Local 0..pw × 0..ph. */
const PlanSheet: React.FC<{ pw: number; ph: number; w: number; off: number; lod: boolean }> = ({ pw, ph, w, off, lod }) => (
  <g>
    <Plate d={`M0,0 L${pw},0 L${pw},${ph} L0,${ph} Z`} fill={ink.paper} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.25} />
    <path d={`M8,${ph * 0.45} Q${pw * 0.5},${ph * 0.38} ${pw - 8},${ph * 0.5}`} stroke={ink.navy} strokeWidth={w * 0.9} fill="none" />
    {!lod &&
      [0.2, 0.4, 0.6, 0.8].map((t) => (
        <path key={t} d={`M${pw * t},${ph * 0.43} L${pw * t - 6},${ph * 0.12} M${pw * t},${ph * 0.45} L${pw * t + 8},${ph * 0.86}`} stroke={ink.navy2} strokeWidth={w * 0.4} fill="none" />
      ))}
    <path d={`M-4,-2 L-4,${ph + 2} M${pw + 4},-2 L${pw + 4},${ph + 2}`} stroke={K} strokeWidth={w * 1.6} strokeLinecap="round" />
  </g>
);

export const Bazalgette: React.FC<BazalgetteProps> = ({ x, y, scale = 1, facing = "right", pose = "proud" }) => {
  const { w, off, lod } = useInk(scale);
  const dir = dirOf(facing);
  const [legB, legF] = legRig(pose === "proud" ? "wide" : "stand");
  const shY = SH_Y;
  const SB: Pt = [-SH_X, shY];
  const SF: Pt = [SH_X, shY];
  const top = shY - 4;
  const headY = HEAD_Y;
  const proud = pose === "proud";
  const armB: ArmSpec = proud ? { elbow: [-62, shY + 46], hand: [-32, HIP_Y - 6], shape: "fist", handDeg: 20 } : { elbow: [-10, shY + 56], hand: [12, shY + 52], shape: "grip", handDeg: -90 };
  const armF: ArmSpec = proud ? { elbow: [54, shY + 46], hand: [50, shY + 6], shape: "grip", handDeg: -90 } : { elbow: [62, shY + 44], hand: [98, shY + 52], shape: "grip", handDeg: -90 };
  const sleeve = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={20} color={ink.navy2} w={w} off={off} ht="ht-navy" cuff={ink.paper} handR={10} />;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <VLeg l={legB} color={ink.navy} ht="ht-navy" w={w} off={off} />
      <VLeg l={legF} color={ink.navy} ht="ht-navy" w={w} off={off} />
      {proud && sleeve(SB, armB)}
      <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
      <FrockCoat top={top} hipY={HIP_Y} coat={ink.navy2} coatHt="ht-navy" coatHtOpacity={0.7} vest={ink.mustard} vestHt="ht-khaki" cravat={ink.brick} chain w={w} off={off} lod={lod} />
      <g transform={`translate(0,${headY}) rotate(${proud ? -7 : 9})`}>
        <Head1859 ex={proud ? "relieved" : "neutral"} w={w} off={off} lod={lod}>
          <Whiskers kind="walrus" w={w} />
          <TopHat w={w} off={off} band={ink.brick} />
        </Head1859>
      </g>
      {proud && (
        <g>
          <Plate d={`M38,${shY - 74} L62,${shY - 74} L62,${shY + 24} L38,${shY + 24} Z`} fill={ink.paper} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.3} />
          <path d={ell(50, shY - 74, 12, 4)} fill={ink.paper} stroke={K} strokeWidth={w * 0.6} />
          <path d={`M37,${shY - 30} L63,${shY - 30}`} stroke={ink.brick} strokeWidth={w * 0.9} />
          {sleeve(SF, armF)}
        </g>
      )}
      {!proud && (
        <g>
          {sleeve(SB, armB)}
          <g transform={`translate(10,${shY + 14}) rotate(-6)`}>
            <PlanSheet pw={92} ph={72} w={w} off={off} lod={lod} />
          </g>
          {sleeve(SF, armF)}
        </g>
      )}
    </g>
  );
};

export type { Facing };
