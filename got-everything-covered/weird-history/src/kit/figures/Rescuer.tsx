import React from "react";
import { ink } from "../palette";
import { fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
import { Arm, ArmSpec, lerp, Shoe } from "./human";
import { HairSides, HeadShape, ik, MedFace, Neck } from "./medieval";

export type RescuerVariant = "firefighter" | "sailor";
export type RescuerPose = "stand" | "wade" | "pullRope";

export type RescuerProps = {
  /** Foot centre (ground point under the hips), in the parent SVG's units. For "wade", put a MolassesPool in front at knee height. */
  x: number;
  y: number;
  /** 1 = about 330 px tall to the hat top. */
  scale?: number;
  /** Direction he works toward (lantern / rope end). Default "right". */
  facing?: "left" | "right";
  /** "firefighter": leather helmet, rubber slicker, lantern. "sailor": white cap, navy peacoat, coiled rope. */
  variant?: RescuerVariant;
  pose?: RescuerPose;
  /** 0..1 loop phase: slow wading steps, or the heave of a rope pull. Use (frame / 48) % 1. */
  phase?: number;
  /** "pullRope": how far the rope runs out ahead of his front hand, in local units. Default 300. */
  ropeLength?: number;
};

const HIP_Y = -150;
const SH_Y = -242;
const SH_X = 38;
const HEAD: Pt = [0, -284];
const RX = 28;
const RY = 31;
const THIGH = 76;
const SHIN = 76;
/** Knee height above the ground at scale 1: the depth a "wade" pool should reach. */
export const RESCUER_KNEE_Y = -74;

type Spec = { lean: number; footB: Pt; footF: Pt; hipDrop: number; armB: ArmSpec; armF: ArmSpec };

const spec = (pose: RescuerPose, phase: number): Spec => {
  const a = phase * Math.PI * 2;
  const SB: Pt = [-SH_X + 10, SH_Y];
  const SF: Pt = [SH_X - 10, SH_Y];
  if (pose === "wade") {
    // slow, high, effortful steps: one knee hauled up at a time
    const s = Math.sin(a);
    return {
      lean: 9,
      hipDrop: 6,
      footF: [34 + 18 * s, -Math.max(0, s) * 46],
      footB: [-30 - 14 * s, -Math.max(0, -s) * 40],
      armB: { elbow: [SB[0] - 34, SB[1] + 40], hand: [SB[0] - 50, SB[1] + 72 - 10 * s], shape: "open" },
      armF: { elbow: [SF[0] + 34, SF[1] + 30], hand: [SF[0] + 70, SF[1] + 24 + 6 * s], shape: "grip", handDeg: 0 },
    };
  }
  if (pose === "pullRope") {
    const heave = (1 - Math.cos(a)) / 2; // 0 reach → 1 hauled back
    return {
      lean: -10 - 10 * heave,
      hipDrop: 14 + 8 * heave,
      footF: [58, 0],
      footB: [-46, 0],
      armB: { elbow: [SB[0] + 18, SB[1] + 60], hand: [SB[0] + 62 - 18 * heave, SB[1] + 52], shape: "grip", handDeg: 0 },
      armF: { elbow: [SF[0] + 30, SF[1] + 48], hand: [SF[0] + 84 - 22 * heave, SF[1] + 44], shape: "grip", handDeg: 0 },
    };
  }
  return {
    lean: 0,
    hipDrop: 0,
    footF: [16, 0],
    footB: [-16, 0],
    armB: { elbow: [SB[0] - 12, SB[1] + 48], hand: [SB[0] - 8, SB[1] + 94], shape: "fist" },
    armF: { elbow: [SF[0] + 14, SF[1] + 46], hand: [SF[0] + 18, SF[1] + 90], shape: "grip", handDeg: 90 },
  };
};

const Helmet: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
  <g>
    {/* long back brim, crown, front shield */}
    <Plate d="M-78,0 Q-52,-22 -28,-20 L32,-20 Q46,-18 46,-8 Q14,-12 -12,-10 Q-46,-8 -78,0 Z" fill={ink.navy} w={w} off={off * 0.5} />
    <Plate d="M-28,-16 Q-32,-58 0,-60 Q32,-58 28,-16 Z" fill={ink.navy} w={w} off={off * 0.5} ht="ht-navy" htOpacity={0.4} />
    {!lod && <path d="M-12,-58 Q-16,-36 -14,-18 M10,-58 Q14,-36 12,-18" stroke={ink.outline} strokeWidth={w * 0.5} fill="none" />}
    <Plate d="M14,-64 L38,-60 L40,-34 Q30,-22 18,-28 Z" fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
    {!lod && <circle cx={28} cy={-44} r={5} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.4} />}
    {!lod && <path d="M-18,-48 Q-6,-56 6,-56" stroke={ink.paper} strokeWidth={3} fill="none" opacity={0.5} strokeLinecap="round" />}
  </g>
);

const SailorCap: React.FC<{ w: number; off: number }> = ({ w, off }) => (
  <g>
    <Plate d="M-26,-16 Q-24,-48 0,-48 Q24,-48 26,-16 Z" fill={ink.paper} w={w} off={off * 0.5} />
    <Plate d="M-31,-12 Q0,-24 31,-12 L29,-22 Q0,-34 -29,-22 Z" fill={ink.paper} w={w * 0.9} off={off * 0.4} />
  </g>
);

/** A 1919 rescuer: a Boston firefighter in slicker and leather helmet, or a navy sailor in a peacoat. */
export const Rescuer: React.FC<RescuerProps> = ({ x, y, scale = 1, facing = "right", variant = "firefighter", pose = "stand", phase = 0, ropeLength = 300 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = facing === "left" ? -1 : 1;
  const ff = variant === "firefighter";
  const sp = spec(pose, phase);
  const hipY = HIP_Y + sp.hipDrop;
  const coat = ff ? ink.navy : ink.navy;
  const coatHt = "ht-navy";
  const trousers = ff ? ink.navy2 : ink.navy;

  const hipF: Pt = [10, hipY];
  const hipB: Pt = [-10, hipY];
  const ank = (f: Pt): Pt => [f[0] - 2, f[1] - 14];
  const kneeF = ik(hipF, ank(sp.footF), THIGH, SHIN, -1);
  const kneeB = ik(hipB, ank(sp.footB), THIGH, SHIN, -1);
  const leg = (hip: Pt, knee: Pt, f: Pt, color: string) => {
    const a = ank(f);
    const bootTop = lerp(knee, a, -0.05);
    return (
      <g>
        <Limb d={`M${fmt(hip[0])},${fmt(hip[1])} L${fmt(knee[0])},${fmt(knee[1])} L${fmt(a[0])},${fmt(a[1])}`} width={27} color={color} w={w} off={off} />
        {/* tall rubber boot to the knee */}
        <Limb d={`M${fmt(bootTop[0])},${fmt(bootTop[1])} L${fmt(a[0])},${fmt(a[1])}`} width={32} color={ink.outline} w={w * 0.6} off={0} />
        {!lod && <path d={`M${fmt(bootTop[0] - 15)},${fmt(bootTop[1])} L${fmt(bootTop[0] + 15)},${fmt(bootTop[1])}`} stroke={ink.paper} strokeWidth={2.4} opacity={0.5} />}
        <Shoe f={f} t={1} kind="boot" w={w} off={off} />
      </g>
    );
  };

  const SB: Pt = [-SH_X + 10, SH_Y + sp.hipDrop];
  const SF: Pt = [SH_X - 10, SH_Y + sp.hipDrop];
  const shift = (a: ArmSpec): ArmSpec => ({ ...a, elbow: [a.elbow[0], a.elbow[1] + sp.hipDrop], hand: [a.hand[0], a.hand[1] + sp.hipDrop] });
  const armB = shift(sp.armB);
  const armF = shift(sp.armF);
  const armNode = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={26} color={coat} w={w} off={off} ht={coatHt} cuff={ff ? ink.navy2 : null} handR={12} />;

  const top = SH_Y + sp.hipDrop - 6;
  const hem = ff ? -62 : -112;
  const coatD = ff
    ? `M-42,${top} L42,${top} Q54,${top + 60} 50,${hipY} L56,${hem} L-56,${hem} L-50,${hipY} Q-54,${top + 60} -42,${top} Z`
    : `M-42,${top} L42,${top} Q52,${top + 60} 48,${hipY} L50,${hem} L-50,${hem} L-48,${hipY} Q-52,${top + 60} -42,${top} Z`;
  const headY = HEAD[1] + sp.hipDrop;
  const upper = `rotate(${sp.lean} 0 ${hipY})`;
  const lantern = ff && pose !== "pullRope";
  const ropeHand = armF.hand;

  // lantern hanging from the front hand
  const lanternNode = lantern ? (
    <g transform={`translate(${fmt(ropeHand[0])},${fmt(ropeHand[1])}) rotate(${-sp.lean})`}>
      <path d="M-10,4 Q0,-10 10,4" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" />
      <Plate d="M-14,8 L14,8 L12,14 L-12,14 Z" fill={ink.outline} w={w * 0.5} off={0} />
      <Plate d="M-13,14 L13,14 L15,50 L-15,50 Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
      {!lod && <path d="M0,14 L0,50 M-14,32 L14,32" stroke={ink.outline} strokeWidth={w * 0.4} />}
      {!lod && <circle cx={0} cy={34} r={5} fill={ink.paper} />}
      <Plate d="M-17,50 L17,50 L17,58 L-17,58 Z" fill={ink.outline} w={w * 0.5} off={0} />
      {/* glow */}
      <circle cx={0} cy={32} r={34} fill="url(#ht-mustard)" opacity={0.6} />
    </g>
  ) : null;

  // rope out ahead of the hands
  const ropeNode =
    pose === "pullRope" ? (
      (() => {
        const hb = armB.hand;
        const hf = armF.hand;
        const end: Pt = [hf[0] + ropeLength, hf[1] + 24];
        const tail: Pt = [hb[0] - 40, 0 - sp.hipDrop + 40];
        const d = `M${fmt(tail[0])},${fmt(tail[1])} Q${fmt(hb[0] - 50)},${fmt(hb[1] + 30)} ${fmt(hb[0])},${fmt(hb[1])} L${fmt(hf[0])},${fmt(hf[1])} L${fmt(end[0])},${fmt(end[1])}`;
        return (
          <g>
            <path d={d} stroke={ink.outline} strokeWidth={9 + 2 * w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} stroke={ink.khaki} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {!lod && <path d={d} stroke={ink.outline} strokeWidth={9} fill="none" strokeDasharray="2 9" opacity={0.6} />}
          </g>
        );
      })()
    ) : null;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {leg(hipB, kneeB, sp.footB, ff ? ink.navy : ink.navy2)}
      {pose !== "pullRope" && <g transform={upper}>{armNode(SB, armB)}</g>}
      {leg(hipF, kneeF, sp.footF, trousers)}
      <g transform={upper}>
        <Neck headY={headY} ry={RY} collarY={top + 6} hw={14} w={w} off={off} />
        <Plate d={coatD} fill={coat} w={w} off={off} ht={coatHt} htOpacity={ff ? 0.55 : 0.35} />
        {ff ? (
          <g>
            {/* slicker clasps and a gloss streak on the rubber */}
            {[top + 40, top + 76, top + 112, top + 148].map((cy) => (
              <Plate key={cy} d={`M-4,${cy - 5} L14,${cy - 5} L14,${cy + 5} L-4,${cy + 5} Z`} fill={ink.mustard} w={w * 0.5} off={0} />
            ))}
            <path d={`M2,${top + 4} L2,${hem}`} stroke={ink.outline} strokeWidth={w * 0.6} />
            {!lod && <path d={`M-30,${top + 20} Q-38,${top + 100} -34,${hem - 10}`} stroke={ink.paper} strokeWidth={4} fill="none" opacity={0.35} strokeLinecap="round" />}
            <path d={`M-22,${top} L0,${top + 26} L22,${top} L22,${top - 10} L-22,${top - 10} Z`} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
          </g>
        ) : (
          <g>
            {/* peacoat: wide lapels, two rows of buttons */}
            <path d={`M-24,${top} L0,${top + 50} L24,${top} L36,${top + 26} L10,${top + 58} L-10,${top + 58} L-36,${top + 26} Z`} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
            <path d={`M-12,${top} L0,${top + 28} L12,${top} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.4} />
            {!lod &&
              [top + 74, top + 100, top + 126].map((by) => (
                <g key={by}>
                  <circle cx={-14} cy={by} r={4} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.35} />
                  <circle cx={18} cy={by} r={4} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.35} />
                </g>
              ))}
            {/* coil of rope across the chest (not while pulling) */}
            {pose !== "pullRope" && (
              <g>
                <ellipse cx={-6} cy={top + 72} rx={46} ry={62} transform={`rotate(-28 -6 ${top + 72})`} fill="none" stroke={ink.outline} strokeWidth={13 + 2 * w} />
                <ellipse cx={-6} cy={top + 72} rx={46} ry={62} transform={`rotate(-28 -6 ${top + 72})`} fill="none" stroke={ink.khaki} strokeWidth={13} />
                {!lod && <ellipse cx={-6} cy={top + 72} rx={46} ry={62} transform={`rotate(-28 -6 ${top + 72})`} fill="none" stroke={ink.outline} strokeWidth={13} strokeDasharray="2 9" opacity={0.6} />}
              </g>
            )}
          </g>
        )}
        <g transform={`translate(${HEAD[0]},${headY})`}>
          <HeadShape rx={RX} ry={RY} w={w} off={off} />
          <HairSides rx={RX} w={w} />
          {!lod ? <MedFace ex={pose === "pullRope" ? "strain" : pose === "wade" ? "stern" : "neutral"} w={w} lod={lod} rx={RX} sweat={false} /> : <circle cx={15} cy={0} r={4} fill={ink.outline} />}
          {ff && !lod && <path d={`M-14,16 Q0,12 14,16 Q8,20 0,18 Q-8,20 -14,16Z`} fill={ink.outline} />}
          {ff ? <Helmet w={w} off={off} lod={lod} /> : <SailorCap w={w} off={off} />}
        </g>
        {ropeNode}
        {pose === "pullRope" && armNode(SB, armB)}
        {armNode(SF, armF)}
        {lanternNode}
      </g>
    </g>
  );
};
