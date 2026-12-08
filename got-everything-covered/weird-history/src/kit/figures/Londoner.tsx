import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { Arm, ArmSpec, Shoe } from "./human";
import { HairSides, HeadShape, ik, MedExpression, MedFace, Neck, SoftCap } from "./medieval";

export type LondonerVariant = "worker" | "woman" | "man";
export type LondonerPose = "stand" | "shrug" | "note" | "stroll" | "point";

export type LondonerProps = {
  /** Foot centre (ground point under the hips), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 300 px tall to the cap (the man's top hat stands taller). Reads at 0.2–0.5. */
  scale?: number;
  /** Which way they face. Default "right". 1 / -1 are accepted too. */
  facing?: "left" | "right" | 1 | -1;
  /**
   * 1814 dress. "worker": brewery hand in shirt sleeves, waistcoat, long apron and cap;
   * "woman": high-waisted gown, shawl and straw bonnet; "man": tailcoat, cravat and top hat.
   */
  variant?: LondonerVariant;
  /** "stand", "shrug" (palms up), "note" (writing in a pocket book), "stroll" (walk cycle), "point". */
  pose?: LondonerPose;
  /** 0..1 loop phase for "stroll". Use (frame / 30) % 1. */
  phase?: number;
};

const HIP_Y = -140;
const SH_Y = -232;
const SH_X = 22;
const HEAD: Pt = [0, -270];
const RX = 26;
const RY = 30;
const THIGH = 72;
const SHIN = 70;
const UPPER = 46;
const FORE = 44;

/** A Londoner of 1814, drawn plainly and with dignity: a brewery worker, a woman of St Giles, a gentleman. */
export const Londoner: React.FC<LondonerProps> = ({ x, y, scale = 1, facing = "right", variant = "worker", pose = "stand", phase = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = facing === "left" || facing === -1 ? -1 : 1;
  const a = phase * Math.PI * 2;
  const strolling = pose === "stroll";
  const bob = strolling ? -Math.abs(Math.cos(a)) * 2 : 0;
  const hipY = HIP_Y + bob;
  const shrugUp = pose === "shrug" ? -7 : 0;
  const shY = SH_Y + bob + shrugUp;
  const woman = variant === "woman";
  const man = variant === "man";

  // ---- legs (hidden under the gown for the woman: only her shoes peek out)
  const stride = woman ? 14 : 28;
  const foot = (o: number): Pt => {
    if (!strolling) return [o > 0 ? 12 : -12, 0];
    const s = Math.sin(a + o);
    const c = Math.cos(a + o);
    return [stride * s, c > 0 ? -c * (woman ? 4 : 12) : 0];
  };
  const fF = foot(0);
  const fB = foot(Math.PI);
  const hipF: Pt = [8, hipY];
  const hipB: Pt = [-8, hipY];
  const ankleF: Pt = [fF[0] - 2, fF[1] - 12];
  const ankleB: Pt = [fB[0] - 2, fB[1] - 12];
  const kneeF = ik(hipF, ankleF, THIGH, SHIN, -1);
  const kneeB = ik(hipB, ankleB, THIGH, SHIN, -1);
  const legColor = man ? ink.khaki : ink.navy2;
  const leg = (hip: Pt, knee: Pt, ankle: Pt, f: Pt, back: boolean) =>
    woman ? (
      <Shoe f={f} t={1} kind="oxford" w={w} off={off} small />
    ) : (
      <g>
        <Limb d={`M${fmt(hip[0])},${fmt(hip[1])} L${fmt(knee[0])},${fmt(knee[1])} L${fmt(ankle[0])},${fmt(ankle[1])}`} width={man ? 20 : 23} color={back && !man ? ink.navy : legColor} w={w} off={off} ht={man ? "ht-khaki" : undefined} htOpacity={0.3} />
        <Shoe f={f} t={1} kind="boot" w={w} off={off} />
      </g>
    );

  // ---- arms
  const SB: Pt = [-SH_X, shY];
  const SF: Pt = [SH_X, shY];
  const hang = (s: Pt, swing: number, out: number): ArmSpec => {
    const hand: Pt = [s[0] + out - swing, s[1] + UPPER + FORE - 6];
    return { elbow: ik(s, hand, UPPER, FORE, 1), hand, shape: "fist" };
  };
  let armB: ArmSpec;
  let armF: ArmSpec;
  const sway = strolling ? 16 : 0;
  switch (pose) {
    case "shrug":
      armB = { elbow: [-44, shY + 42], hand: [-80, shY + 30], shape: "open", handDeg: 200 };
      armF = { elbow: [44, shY + 42], hand: [80, shY + 30], shape: "open", handDeg: -20 };
      break;
    case "note":
      armB = { elbow: [-14, shY + 50], hand: [22, shY + 46], shape: "grip", handDeg: -10 };
      armF = { elbow: [48, shY + 44], hand: [34, shY + 36], shape: "fist", handDeg: 200 };
      break;
    case "point":
      armB = hang(SB, 0, -4);
      armF = { elbow: [SH_X + 42, shY - 10], hand: [SH_X + 84, shY - 26], shape: "point" };
      break;
    default:
      armB = hang(SB, Math.sin(a) * sway, -4);
      armF = hang(SF, Math.sin(a + Math.PI) * sway, 4);
  }

  const sleeve = man ? ink.navy : woman ? ink.navy2 : ink.paper;
  const sleeveHt = man ? "ht-navy" : woman ? "ht-navy" : undefined;
  const armNode = (s: Pt, sp: ArmSpec) => (
    <Arm sh={s} a={sp} width={woman ? 15 : 18} color={sleeve} w={w} off={off} ht={sleeveHt} cuff={man ? ink.paper : null} forearm={variant === "worker" ? ink.skin : undefined} handR={9.5} />
  );

  // ---- torso
  const top = shY - 4;
  const torso = (() => {
    if (variant === "worker") {
      const shirt = `M-30,${top} L30,${top} Q38,${top + 50} 32,${hipY + 2} L-32,${hipY + 2} Q-38,${top + 50} -30,${top} Z`;
      const vest = `M-29,${top + 4} L-9,${top + 4} L0,${top + 38} L9,${top + 4} L29,${top + 4} Q35,${top + 50} 31,${hipY + 4} L-31,${hipY + 4} Q-35,${top + 50} -29,${top + 4} Z`;
      const apron = `M-17,${top + 34} L17,${top + 34} L19,${hipY - 12} L36,${hipY + 2} L33,-62 Q0,-56 -33,-62 L-36,${hipY + 2} L-19,${hipY - 12} Z`;
      return (
        <g>
          <Plate d={shirt} fill={ink.paper} w={w} off={off} />
          <Plate d={vest} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
          <Plate d={apron} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.45} />
          {/* apron strap round the neck and a tie at the waist */}
          <path d={`M-15,${top + 34} L-8,${top + 4} M15,${top + 34} L8,${top + 4}`} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinecap="round" />
          <path d={`M-34,${hipY - 4} L34,${hipY - 4}`} stroke={ink.outline} strokeWidth={w * 0.5} opacity={0.6} />
          {!lod && <path d={`M0,${top + 50} L0,-70`} stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.35} />}
          {/* neckerchief */}
          <path d={`M-12,${top + 2} Q0,${top + 14} 12,${top + 2} L6,${top + 18} L0,${top + 12} L-6,${top + 18} Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinejoin="round" />
        </g>
      );
    }
    if (man) {
      const vest = `M-20,${top + 8} L20,${top + 8} L22,${hipY - 6} L-22,${hipY - 6} Z`;
      const coat = `M-32,${top} L32,${top} Q40,${top + 46} 34,${hipY - 8} L22,${hipY - 8} L12,${top + 34} L0,${top + 40} L-12,${top + 34} L-22,${hipY - 8} L-34,${hipY - 8} Q-40,${top + 46} -32,${top} Z`;
      return (
        <g>
          <Plate d={vest} fill={ink.mustard} w={w} off={off} />
          {!lod && [top + 50, top + 66, top + 82].map((by) => <circle key={by} cx={0} cy={by} r={2.6} fill={ink.outline} />)}
          <Plate d={coat} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
          {/* lapels */}
          <path d={`M-14,${top + 2} L-6,${top + 36} L-18,${top + 22} Z M14,${top + 2} L6,${top + 36} L18,${top + 22} Z`} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinejoin="round" />
          {/* cravat and high collar points */}
          <path d={`M-12,${top - 8} L-6,${top + 6} L-14,${top + 4} Z M12,${top - 8} L6,${top + 6} L14,${top + 4} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.4} strokeLinejoin="round" />
          <Plate d={ell(0, top + 10, 12, 9)} fill={ink.paper} w={w * 0.7} off={0} />
          <path d={`M-4,${top + 18} L-7,${top + 30} M4,${top + 18} L7,${top + 30}`} stroke={ink.paper} strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    }
    // woman: high-waisted gown, shawl
    const swing = strolling ? 6 * Math.sin(a) : 0;
    const gown = `M-22,${top + 2} L22,${top + 2} Q30,${top + 30} 26,${top + 40} Q40,-90 ${fmt(48 + swing)},-12 Q0,-4 ${fmt(-48 + swing)},-12 Q-40,-90 -26,${top + 40} Q-30,${top + 30} -22,${top + 2} Z`;
    const shawl = `M-32,${top + 2} Q0,${top - 8} 32,${top + 2} Q38,${top + 30} 30,${top + 52} L4,${top + 70} L0,${top + 62} L-4,${top + 70} L-30,${top + 52} Q-38,${top + 30} -32,${top + 2} Z`;
    return (
      <g>
        <Plate d={gown} fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
        {!lod && <path d={`M-30,-60 Q0,-52 30,-60`} stroke={ink.outline} strokeWidth={w * 0.35} fill="none" opacity={0.4} />}
        <path d={`M-26,${top + 40} Q0,${top + 46} 26,${top + 40}`} stroke={ink.paper} strokeWidth={5} fill="none" />
        <Plate d={shawl} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
        {!lod && <path d={`M-28,${top + 52} L4,${top + 70} M28,${top + 52} L-4,${top + 70}`} stroke={ink.paper} strokeWidth={2.4} strokeDasharray="3 4" opacity={0.8} />}
      </g>
    );
  })();

  // ---- head and headwear
  const tilt = pose === "shrug" ? -7 : pose === "note" ? 8 : 0;
  const expression: MedExpression = pose === "shrug" ? "puzzled" : "neutral";
  const headY = HEAD[1] + bob + shrugUp * 0.4 + (pose === "note" ? 4 : 0);
  const head = (
    <g transform={`translate(${HEAD[0]},${headY}) rotate(${tilt})`}>
      {woman && <Plate d={ell(0, -16, 34, 30)} fill={ink.mustard} w={w} off={off * 0.5} ht="ht-khaki" htOpacity={0.35} />}
      <HeadShape rx={RX} ry={RY} w={w} off={off} ears={!woman} />
      {!woman && <HairSides rx={RX} w={w} />}
      {woman && <path d={`M-24,-12 Q0,-30 24,-12 Q12,-20 0,-20 Q-12,-20 -24,-12 Z`} fill={ink.outline} />}
      {man && !lod && <path d={`M${-RX + 2},2 L${-RX + 4},16 M${RX - 2},2 L${RX - 4},16`} stroke={ink.outline} strokeWidth={w * 0.9} strokeLinecap="round" />}
      {!lod && (
        <g transform={`translate(0,${pose === "note" ? 3 : 0}) scale(0.85)`}>
          <MedFace ex={expression} w={w / 0.85} lod={lod} rx={RX / 0.85} />
        </g>
      )}
      {lod && <circle cx={10} cy={0} r={4} fill={ink.outline} />}
      {variant === "worker" && (
        <g transform="translate(2,-4) scale(0.88)">
          <SoftCap color={ink.navy2} w={w / 0.88} off={off / 0.88} />
        </g>
      )}
      {man && (
        <g>
          {/* 1814 top hat: tall, slightly flared crown, curled brim */}
          <Plate d="M-21,-24 L-25,-100 Q0,-106 25,-100 L21,-24 Z" fill={ink.navy} w={w} off={off * 0.6} ht="ht-navy" htOpacity={0.5} />
          <path d="M-22,-36 L22,-36 L22,-44 L-22,-44 Z" fill={ink.outline} />
          <Plate d="M-40,-20 Q-44,-32 -22,-28 L22,-28 Q44,-32 40,-20 Q20,-14 0,-16 Q-20,-14 -40,-20 Z" fill={ink.navy} w={w} off={off * 0.5} />
        </g>
      )}
      {woman && (
        <g>
          {/* poke bonnet brim framing the face, ribbon tied under the chin */}
          <Plate d="M-40,20 Q-50,-52 0,-56 Q50,-52 40,20 L31,16 Q36,-34 0,-36 Q-36,-34 -31,16 Z" fill={ink.mustard} w={w} off={off * 0.5} />
          {!lod && <path d="M-36,4 Q-40,-40 0,-46 Q40,-40 36,4" stroke={ink.outline} strokeWidth={w * 0.35} fill="none" opacity={0.45} />}
          <path d="M-32,14 Q-18,34 0,36 Q18,34 32,14" stroke={ink.brick} strokeWidth={6} fill="none" />
          <path d="M0,36 L-10,50 M0,36 L8,52" stroke={ink.brick} strokeWidth={5} strokeLinecap="round" />
        </g>
      )}
    </g>
  );

  // ---- props: the pocket book
  const notebook = pose === "note" && (
    <g transform={`translate(${fmt(armB.hand[0] + 4)},${fmt(armB.hand[1] - 10)}) rotate(-14)`}>
      <Plate d="M-4,-16 L22,-16 L22,16 L-4,16 Z" fill={ink.paper} w={w * 0.7} off={off * 0.3} />
      <path d="M-4,-16 L-4,16" stroke={ink.brick} strokeWidth={4} />
      {!lod && <path d="M2,-8 L18,-8 M2,-2 L16,-2 M2,4 L18,4" stroke={ink.outline} strokeWidth={w * 0.25} />}
    </g>
  );
  const pencil = pose === "note" && <path d={`M${fmt(armF.hand[0] - 2)},${fmt(armF.hand[1] + 4)} L${fmt(armF.hand[0] - 14)},${fmt(armF.hand[1] + 16)}`} stroke={ink.outline} strokeWidth={w * 0.7} strokeLinecap="round" />;

  // ---- tailcoat tails behind the legs
  const tails = man && (
    <g>
      <Plate d={`M-30,${hipY - 10} L-6,${hipY - 10} L-10,-66 L-32,-74 Z`} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
      <Plate d={`M30,${hipY - 10} L8,${hipY - 10} L12,-70 L28,-76 Z`} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
    </g>
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {tails}
      {leg(hipB, kneeB, ankleB, fB, true)}
      {pose !== "note" && armNode(SB, armB)}
      {leg(hipF, kneeF, ankleF, fF, false)}
      <Neck headY={headY} ry={RY} collarY={top + 6} hw={11} w={w} off={off} />
      {torso}
      {head}
      {pose === "note" && armNode(SB, armB)}
      {notebook}
      {armNode(SF, armF)}
      {pencil}
    </g>
  );
};
