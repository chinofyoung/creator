import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { Arm, ArmSpec } from "./human";
import { MedExpression } from "./medieval";
import { Musket, Sleeve } from "./napoleonic";
import { armTo, dirOf, Facing, Head1859, legRig, LegMode, Mug, Neck1859, RIG, TrouserLeg } from "./pigwar";
import { bodyFont } from "../fonts";

/**
 * Ep 8: the two civilians of San Juan Island, 1859. Same rig as the Londoner (scale 1 ≈ 300 px to the crown).
 * - Farmer: Lyman Cutlar, American settler. Straw hat, paper shirt with rolled sleeves, navy2 suspenders, khaki trousers.
 * - HbcMan: Charles Griffin of the Hudson's Bay Company. Tall top hat, cream blanket coat with the HBC stripes, navy trousers.
 */

const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;

// ===================================================================================== Farmer

export type FarmerPose = "stand" | "glare" | "aim" | "offer";

export type FarmerProps = {
  /** Foot centre. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /**
   * "stand"; "glare" (fists on hips, scowling); "aim" (rifle raised to the shoulder and levelled forward: built to read
   * as a clean silhouette, scenes show it only that way); "offer" (holding out a $10 note).
   */
  pose?: FarmerPose;
};

/** Muzzle tip of the "aim" rifle in farmer-local units (facing right), for a muzzle flash or a BANG card. */
export const FARMER_MUZZLE: Pt = [232, -276];
/** Where the "$10" note is held in the "offer" pose, farmer-local. */
export const FARMER_NOTE_AT: Pt = [104, -196];

export const Farmer: React.FC<FarmerProps> = ({ x, y, scale = 1, facing = "right", pose = "stand" }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = dirOf(facing);
  const k = ink.outline;

  const mode: LegMode = pose === "glare" || pose === "aim" ? "wide" : "stand";
  const [legB, legF] = legRig(mode);
  const shY = SH_Y;
  const SB: Pt = [-SH_X, shY];
  const SF: Pt = [SH_X, shY];

  const hang = (s: Pt, out: number): ArmSpec => {
    const hand: Pt = [s[0] + out, s[1] + 84];
    return { elbow: armTo(s, hand, out < 0 ? 1 : -1), hand, shape: "fist" };
  };
  let armB: ArmSpec;
  let armF: ArmSpec;
  let tilt = 0;
  let headDx = 0;
  let ex: MedExpression = "neutral";
  switch (pose) {
    case "glare":
      armB = { elbow: [-60, shY + 46], hand: [-30, HIP_Y - 6], shape: "fist", handDeg: 20 };
      armF = { elbow: [60, shY + 46], hand: [30, HIP_Y - 6], shape: "fist", handDeg: 160 };
      tilt = 6;
      ex = "stern";
      break;
    case "aim":
      armB = { elbow: [30, shY + 26], hand: [76, shY - 8], shape: "grip", handDeg: -10 };
      armF = { elbow: [46, shY + 40], hand: [34, shY + 6], shape: "grip", handDeg: -80 };
      tilt = 10;
      headDx = 8;
      ex = "stern";
      break;
    case "offer":
      armB = hang(SB, -6);
      armF = { elbow: [58, shY + 40], hand: [FARMER_NOTE_AT[0] - 6, FARMER_NOTE_AT[1] + 8], shape: "grip", handDeg: -20 };
      ex = "puzzled";
      break;
    default:
      armB = hang(SB, -6);
      armF = hang(SF, 6);
  }
  const arm = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={19} color={ink.paper} w={w} off={off} cuff={null} forearm={ink.skin} handR={10} />;

  const top = shY - 4;
  const shirt = `M-31,${top} L31,${top} Q39,${top + 50} 33,${HIP_Y + 2} L-33,${HIP_Y + 2} Q-39,${top + 50} -31,${top} Z`;
  const waist = `M-33,${HIP_Y - 16} L33,${HIP_Y - 16} L35,${HIP_Y + 8} L-35,${HIP_Y + 8} Z`;
  const headY = HEAD_Y + (pose === "aim" ? 6 : 0);

  const rifle = pose === "aim" && <Musket butt={[14, shY + 14]} muzzle={FARMER_MUZZLE} w={w} off={off} lod={lod} />;
  const note = pose === "offer" && (
    <g transform={`translate(${fmt(FARMER_NOTE_AT[0])},${fmt(FARMER_NOTE_AT[1])}) rotate(-8)`}>
      <Plate d="M-6,-20 L56,-20 L56,12 L-6,12Z" fill={ink.paper} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.35} />
      <path d="M0,-15 L50,-15 L50,7 L0,7Z" fill="none" stroke={k} strokeWidth={w * 0.3} />
      {!lod && (
        <text x={25} y={3} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={17} fill={k}>
          $10
        </text>
      )}
    </g>
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <TrouserLeg l={legB} width={24} color={ink.khaki} ht="ht-khaki" w={w} off={off} />
      {pose !== "aim" && arm(SB, armB)}
      <TrouserLeg l={legF} width={24} color={ink.khaki} ht="ht-khaki" w={w} off={off} />
      <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
      <Plate d={shirt} fill={ink.paper} w={w} off={off} />
      {!lod && <path d={`M0,${top + 6} L0,${HIP_Y - 16}`} stroke={k} strokeWidth={w * 0.35} opacity={0.5} />}
      {!lod && [top + 22, top + 42, top + 62].map((by) => <circle key={by} cx={4} cy={by} r={2.4} fill={k} />)}
      <Plate d={waist} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.35} />
      {/* suspenders */}
      <Limb d={`M-18,${top + 2} L-14,${HIP_Y - 10}`} width={7} color={ink.navy2} w={w * 0.6} off={off * 0.3} />
      <Limb d={`M18,${top + 2} L14,${HIP_Y - 10}`} width={7} color={ink.navy2} w={w * 0.6} off={off * 0.3} />
      {/* brick neckerchief */}
      <path d={`M-13,${top + 2} Q0,${top + 14} 13,${top + 2} L6,${top + 20} L0,${top + 13} L-6,${top + 20} Z`} fill={ink.brick} stroke={k} strokeWidth={w * 0.45} strokeLinejoin="round" />
      {pose === "aim" && arm(SB, armB)}
      {rifle}
      <g transform={`translate(${headDx},${headY}) rotate(${tilt})`}>
        <Head1859 ex={ex} w={w} off={off} lod={lod}>
          {/* scruffy chin beard and sideburns, mouth left clear */}
          <path d="M-25,12 Q-22,40 0,43 Q22,40 25,12 Q20,30 8,31 L-8,31 Q-20,30 -25,12Z" fill={k} />
          {/* straw hat: wide mustard brim, flat crown, brick band */}
          <Plate d="M-30,-18 L-26,-54 Q0,-60 26,-54 L30,-18 Q0,-26 -30,-18Z" fill={ink.mustard} w={w} off={off} ht="ht-khaki" htOpacity={0.4} />
          <Plate d="M-29,-20 Q0,-28 29,-20 L28,-30 Q0,-38 -28,-30Z" fill={ink.brick} w={w * 0.7} off={off * 0.4} />
          <Plate d="M-58,-12 Q0,-30 58,-12 Q60,-4 50,-4 Q0,-20 -50,-4 Q-60,-4 -58,-12Z" fill={ink.mustard} w={w} off={off * 0.5} ht="ht-khaki" htOpacity={0.4} />
          {!lod && <path d="M-44,-10 Q0,-24 44,-10" stroke={k} strokeWidth={w * 0.3} fill="none" opacity={0.45} strokeDasharray="4 5" />}
        </Head1859>
      </g>
      {pose !== "aim" && note}
      {arm(SF, armF)}
    </g>
  );
};

// ===================================================================================== HbcMan

export type HbcManPose = "stand" | "armsCrossed" | "toast";

export type HbcManProps = {
  /** Foot centre. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** "stand"; "armsCrossed" (unimpressed, chin up); "toast" (mug raised, smiling). */
  pose?: HbcManPose;
};

/** HBC blanket stripes, top to bottom (green is printed as khaki in the poster palette). */
const HBC_STRIPES = [ink.khaki, ink.brick, ink.mustard, ink.navy];

export const HbcMan: React.FC<HbcManProps> = ({ x, y, scale = 1, facing = "right", pose = "stand" }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = dirOf(facing);
  const k = ink.outline;
  const [legB, legF] = legRig("stand");
  const shY = SH_Y;
  const SB: Pt = [-SH_X - 2, shY];
  const SF: Pt = [SH_X + 2, shY];

  type A = { elbow: Pt; hand: Pt; shape: "fist" | "grip" | "open"; handDeg?: number };
  let armB: A;
  let armF: A;
  let tilt = 0;
  let ex: MedExpression = "neutral";
  switch (pose) {
    case "armsCrossed":
      armB = { elbow: [-38, shY + 58], hand: [22, shY + 50], shape: "fist", handDeg: -10 };
      armF = { elbow: [40, shY + 62], hand: [-22, shY + 46], shape: "fist", handDeg: 190 };
      tilt = -7;
      ex = "stern";
      break;
    case "toast":
      armB = { elbow: armTo(SB, [-30, shY + 84], 1), hand: [-30, shY + 84], shape: "fist" };
      armF = { elbow: [58, shY + 22], hand: [62, shY - 30], shape: "grip", handDeg: -90 };
      ex = "relieved";
      break;
    default:
      armB = { elbow: armTo(SB, [-32, shY + 84], 1), hand: [-32, shY + 84], shape: "fist" };
      armF = { elbow: armTo(SF, [32, shY + 84], -1), hand: [32, shY + 84], shape: "fist" };
  }
  const sleeve = (s: Pt, a: A) => <Sleeve sh={s} elbow={a.elbow} hand={a.hand} shape={a.shape} handDeg={a.handDeg} width={21} color={ink.paper} cuff={ink.brick} w={w} off={off} handR={10} />;

  const top = shY - 4;
  const coat = `M-36,${top} L36,${top} Q44,${top + 50} 41,${HIP_Y} L47,-62 L-47,-62 L-41,${HIP_Y} Q-44,${top + 50} -36,${top} Z`;
  const coatId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const headY = HEAD_Y;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <TrouserLeg l={legB} width={23} color={ink.navy} ht="ht-navy" w={w} off={off} />
      <TrouserLeg l={legF} width={23} color={ink.navy} ht="ht-navy" w={w} off={off} />
      {pose === "stand" && sleeve(SB, armB)}
      {pose === "toast" && sleeve(SB, armB)}
      <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
      <defs>
        <clipPath id={`hbc-${coatId}`}>
          <path d={coat} />
        </clipPath>
      </defs>
      <Plate d={coat} fill={ink.paper} w={w} off={off} />
      {/* the blanket stripes across the coat skirt */}
      <g clipPath={`url(#hbc-${coatId})`}>
        {HBC_STRIPES.map((c, i) => (
          <rect key={c} x={-60} y={-100 + i * 9} width={120} height={7} fill={c} />
        ))}
      </g>
      <path d={coat} fill="none" stroke={k} strokeWidth={w} strokeLinejoin="round" />
      {/* front edge and toggles */}
      <path d={`M4,${top + 10} L2,-62`} stroke={k} strokeWidth={w * 0.6} />
      {!lod && [top + 30, top + 52, top + 74].map((by) => <path key={by} d={ell(-4, by, 7, 3)} fill={ink.navy} stroke={k} strokeWidth={w * 0.3} />)}
      {/* a brick sash belt */}
      <Plate d={`M-41,${HIP_Y - 14} L41,${HIP_Y - 14} L42,${HIP_Y - 2} L-42,${HIP_Y - 2}Z`} fill={ink.brick} w={w * 0.8} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
      {/* white cravat */}
      <Plate d={ell(0, top + 8, 13, 9)} fill={ink.paper} w={w * 0.7} off={0} />
      <g transform={`translate(0,${headY}) rotate(${tilt})`}>
        <Head1859 ex={ex} w={w} off={off} lod={lod}>
          {/* mutton-chop whiskers */}
          <path d="M-27,-6 L-18,-6 Q-14,16 -20,28 Q-28,22 -28,8Z M27,-6 L18,-6 Q14,16 20,28 Q28,22 28,8Z" fill={k} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
          {/* top hat */}
          <Plate d="M-23,-22 L-25,-100 Q0,-104 25,-100 L23,-22 Z" fill={k} w={w} off={0} />
          <path d="M-20,-92 L-19,-34" stroke={ink.navy2} strokeWidth={w * 0.7} opacity={0.8} />
          <path d="M-23,-30 L23,-30 L23,-40 L-23,-40 Z" fill={ink.brick} />
          <Plate d="M-42,-18 Q-46,-30 -24,-26 L24,-26 Q46,-30 42,-18 Q20,-12 0,-14 Q-20,-12 -42,-18 Z" fill={k} w={w} off={0} />
        </Head1859>
      </g>
      {pose === "toast" && <Mug at={[62, shY - 40]} w={w} off={off} />}
      {pose === "armsCrossed" && sleeve(SB, armB)}
      {sleeve(SF, armF)}
    </g>
  );
};
