import React from "react";
import { ink } from "../../kit/palette";
import { ell, fmt, Limb, ParentScale, Plate, Pt } from "../../kit/figures/shared";
import { lerp } from "../../kit/figures/human";
import { BootLeg, Sleeve } from "../../kit/figures/napoleonic";
import { armTo, dirOf, Facing, legRig, LegMode, Neck1859, RIG, TrouserLeg } from "../../kit/figures/pigwar";
import { Horse } from "../../kit/figures/Coach";
import { useInk } from "./lfShared";
import { HatFor, MacGregorExpression, MacGregorHead, MacGregorOutfit, OUTFIT } from "./macgregorParts";
import { BackEpaulette, Behind, Over, Torso } from "./macgregorBody";

export type { MacGregorOutfit, MacGregorExpression } from "./macgregorParts";
export type MacGregorPose = "stand" | "gesture" | "salute" | "tiphat" | "ride" | "swim";

export type MacGregorProps = {
  /** Foot centre (ride: the ground under the horse; swim: the waterline under the log). */
  x: number;
  y: number;
  /** 1 ≈ 300 px feet to crown (hats add 60–150 px; ride ≈ 400 px to the hat; swim ≈ 120 px tall, 260 wide). */
  scale?: number;
  facing?: Facing;
  /**
   * "redcoat": British officer c. 1803–10 (red coat, yellow facings, stovepipe shako).
   * "general": Venezuelan patriot general c. 1817 (navy coat, red facings, gold epaulettes, plumed bicorne, sword).
   * "cazique": the invented regalia of "Gregor I" (white-and-gold coat, brick sash, star, ermine-trimmed cape, plumed hat).
   * "civilian": Regency gentleman (khaki tailcoat, mustard waistcoat, top hat, cane).
   * "old": 1840s veteran in Caracas (white hair, long navy frock coat, medal, cane, slight stoop, no hat).
   */
  outfit?: MacGregorOutfit;
  /**
   * "stand"; "gesture" (front arm sweeping out, palm up: describing Poyais); "salute"; "tiphat" (hat raised high;
   * "old" waves instead); "ride" (on a horse, sabre raised; the horse is drawn); "swim" (Porto Bello: clinging to a
   * log in the water, paddling; the sea strip is drawn).
   */
  pose?: MacGregorPose;
  /** 0..1 loop: ride = gallop cycle ((frame/16)%1), swim = paddle stroke ((frame/24)%1). */
  phase?: number;
  /** Default "smug" ("alarm" when swimming). */
  expression?: MacGregorExpression;
};

/** Where the "gesture" open hand is, figure-local facing right (for a thought-cloud or a prop). */
export const MACGREGOR_GESTURE_HAND: Pt = [104, -238];

const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;

type A = { elbow: Pt; hand: Pt; shape: "fist" | "grip" | "open" | "point"; handDeg?: number };

export const MacGregor: React.FC<MacGregorProps> = ({ x, y, scale = 1, facing = "right", outfit = "cazique", pose = "stand", phase = 0, expression }) => {
  const { screen, w, off, lod } = useInk(scale);
  const dir = dirOf(facing);
  const k = ink.outline;
  const o = OUTFIT[outfit];
  const old = outfit === "old";
  const ex: MacGregorExpression = expression ?? (pose === "swim" ? "alarm" : "smug");
  const a = phase * Math.PI * 2;

  if (pose === "swim") return <Swim x={x} y={y} scale={scale} dir={dir} outfit={outfit} ex={ex} a={a} w={w} off={off} lod={lod} />;

  const ride = pose === "ride";
  const drop = ride ? -64 : 0;
  const SB: Pt = [-SH_X, SH_Y];
  const SF: Pt = [SH_X, SH_Y];
  const hang = (s: Pt, out: number): A => {
    const hand: Pt = [s[0] + out, s[1] + 84];
    return { elbow: armTo(s, hand, s[0] < 0 ? 1 : -1), hand, shape: "fist" };
  };

  let armB = hang(SB, -6);
  let armF = hang(SF, 6);
  let tilt = 0;
  let hatInHand = false;
  let cane: [Pt, Pt] | null = null;
  let sabre: Pt | null = null;
  const caneUser = outfit === "civilian" || old;

  switch (pose) {
    case "gesture":
      armF = { elbow: [66, -206], hand: MACGREGOR_GESTURE_HAND, shape: "open", handDeg: -24 };
      tilt = -6;
      break;
    case "salute":
      armF = { elbow: [74, -254], hand: [42, -298], shape: "open", handDeg: -150 };
      break;
    case "tiphat":
      armF = { elbow: [58, -262], hand: [62, -330], shape: old ? "open" : "grip", handDeg: -90 };
      hatInHand = !old;
      tilt = -4;
      break;
    case "ride":
      armB = { elbow: armTo(SB, [58, -168], -1), hand: [58, -168], shape: "grip", handDeg: 0 };
      armF = { elbow: [56, -282], hand: [70, -326], shape: "grip", handDeg: -60 };
      sabre = armF.hand;
      tilt = -4;
      break;
    default:
      if (caneUser) {
        armF = { elbow: armTo(SF, [46, -150], -1), hand: [46, -150], shape: "grip", handDeg: 90 };
        cane = [[48, -160], [60, 0]];
      } else if (outfit === "cazique") {
        armF = { elbow: [62, -186], hand: [34, -150], shape: "fist", handDeg: 200 };
      } else if (outfit === "general") {
        armB = { elbow: armTo(SB, [-34, -150], 1), hand: [-34, -150], shape: "grip", handDeg: 90 };
      }
  }

  const mode: LegMode = pose === "gesture" || pose === "tiphat" ? "wide" : "stand";
  const [legB, legF] = legRig(mode);
  const leg = (l: (typeof legB), back: boolean) =>
    o.boots ? (
      <BootLeg hip={l.hip} knee={l.knee} ankle={l.ankle} toe={l.toe} width={22} breeches={back && o.legs === ink.paper ? ink.paper : o.legs} w={w} off={off} />
    ) : (
      <TrouserLeg l={l} width={22} color={o.legs} ht={o.legHt} stripe={outfit === "civilian" ? undefined : undefined} w={w} off={off} />
    );
  const rideLeg = <BootLeg hip={[4, -204]} knee={[42, -174]} ankle={[34, -114]} toe={1} width={22} breeches={o.legs} w={w} off={off} />;

  const sleeve = (s: Pt, sp: A) => (
    <Sleeve sh={s} elbow={sp.elbow} hand={sp.hand} shape={sp.shape} handDeg={sp.handDeg} width={20} color={o.coat} ht={o.coatHt} htOpacity={0.35} cuff={o.cuff} w={w} off={off} handR={10} />
  );
  const stoop = old ? 5 : 0;
  const hat = <HatFor outfit={outfit} w={w} off={off} lod={lod} />;
  const L = { outfit, w, off, lod };

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {ride && (
        <ParentScale.Provider value={screen}>
          <Horse x={0} y={0} scale={1} phase={phase} harness={false} />
          {/* saddle cloth, bridle and reins */}
          <Plate d="M-44,-206 L22,-206 L26,-148 L-48,-148Z" fill={ink.brick} w={w * 0.8} off={off * 0.4} ht="ht-brick" htOpacity={0.35} />
          {!lod && <path d="M-42,-158 L24,-158" stroke={ink.mustard} strokeWidth={5} />}
          <path d="M128,-264 L184,-196 M118,-232 L170,-218" stroke={k} strokeWidth={w * 0.7} fill="none" strokeLinecap="round" />
        </ParentScale.Provider>
      )}
      {!ride && leg(legB, true)}
      <g transform={`translate(0,${drop}) rotate(${stoop} 0 ${HIP_Y})`}>
        <Behind {...L} sword={pose !== "ride"} />
        <BackEpaulette {...L} shX={SH_X} />
        {sleeve(SB, armB)}
      </g>
      {!ride && leg(legF, false)}
      {cane && <Limb d={`M${fmt(cane[0][0])},${fmt(cane[0][1])} L${fmt(cane[1][0])},${fmt(cane[1][1])}`} width={6} color={old ? ink.outline : ink.navy} w={w * 0.6} off={0} />}
      {cane && <circle cx={cane[0][0]} cy={cane[0][1] - 4} r={7} fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} />}
      <g transform={`translate(0,${drop}) rotate(${stoop} 0 ${HIP_Y})`}>
        <Neck1859 headY={HEAD_Y} collarY={SH_Y + 2} w={w} off={off} />
        <Torso {...L} />
        <g transform={`translate(${old ? 5 : 0},${HEAD_Y}) rotate(${tilt + (old ? 3 : 0)})`}>
          <MacGregorHead ex={ex} old={old} w={w} off={off} lod={lod} hatted={!hatInHand && !old} />
          {!hatInHand && hat}
        </g>
      </g>
      {ride && rideLeg}
      <g transform={`translate(0,${drop}) rotate(${stoop} 0 ${HIP_Y})`}>
        {sabre && (
          <g transform={`translate(${fmt(sabre[0])},${fmt(sabre[1])}) rotate(-62)`}>
            <path d="M6,0 Q70,-6 128,-26 L132,-20 Q74,4 6,8Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.6} strokeLinejoin="round" />
            <path d="M-4,-10 L-4,12" stroke={ink.mustard} strokeWidth={7} strokeLinecap="round" />
          </g>
        )}
        {sleeve(SF, armF)}
        {hatInHand && <g transform={`translate(${fmt(armF.hand[0] - 2)},${fmt(armF.hand[1] + 26)}) rotate(-14)`}>{hat}</g>}
        <Over {...L} shX={SH_X} />
      </g>
      {ride && <path d={`M58,${-168 + drop} L186,-192`} stroke={k} strokeWidth={w * 0.5} fill="none" />}
    </g>
  );
};

/** Porto Bello, 1819: MacGregor clinging to a log, paddling out to his ship. Origin = waterline centre. */
const Swim: React.FC<{
  x: number;
  y: number;
  scale: number;
  dir: 1 | -1;
  outfit: MacGregorOutfit;
  ex: MacGregorExpression;
  a: number;
  w: number;
  off: number;
  lod: boolean;
}> = ({ x, y, scale, dir, outfit, ex, a, w, off, lod }) => {
  const o = OUTFIT[outfit];
  const k = ink.outline;
  const bob = Math.sin(a) * 3;
  const hand: Pt = [118 + Math.cos(a) * 34, -2 + Math.sin(a) * 16];
  const sh: Pt = [52, -30 + bob];
  const elbow = lerp(sh, hand, 0.5);
  elbow[1] -= 18;
  const wave = (yy: number, amp: number, ph: number) =>
    `M-150,${yy} ` + Array.from({ length: 10 }, (_, i) => `Q${-135 + i * 30},${fmt(yy - amp * Math.sin(ph + i))} ${-120 + i * 30},${yy}`).join(" ");
  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <g transform={`translate(0,${fmt(bob)})`}>
        {/* the log */}
        <Plate d="M-120,-22 L110,-28 Q124,-14 110,0 L-120,4 Q-132,-9 -120,-22Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
        <Plate d={ell(-120, -9, 8, 13)} fill={ink.mustard} w={w * 0.6} off={0} />
        {!lod && <path d="M-90,-12 L-30,-14 M0,-20 L70,-22" stroke={k} strokeWidth={w * 0.35} opacity={0.6} />}
        {/* soaked coat across the log, back arm hugging it */}
        <Plate d="M-10,-24 Q20,-52 60,-44 Q76,-30 66,-14 L-6,-12Z" fill={o.coat} w={w} off={off} ht={o.coatHt} htOpacity={0.35} />
        <Sleeve sh={[16, -36]} elbow={[0, -10]} hand={[-28, -14]} shape="grip" width={18} color={o.coat} ht={o.coatHt} cuff={o.cuff} w={w} off={off} handR={9} />
        <g transform={`translate(78,-58) rotate(10) scale(0.9)`}>
          <MacGregorHead ex={ex} old={outfit === "old"} w={w / 0.9} off={off} lod={lod} hatted={false} />
        </g>
      </g>
      {/* the sea strip */}
      <path d={`M-160,-2 L170,-2 L170,40 L-160,40Z`} fill={ink.navy} />
      <path d={`M-160,-2 L170,-2 L170,40 L-160,40Z`} fill="url(#ht-navy)" opacity={0.6} />
      <path d={wave(-2, 6, a)} stroke={ink.paper} strokeWidth={w * 0.6} fill="none" opacity={0.85} />
      <path d={wave(18, 4, a + 1.5)} stroke={ink.paper} strokeWidth={w * 0.4} fill="none" opacity={0.5} />
      {/* paddling arm over the water, with a splash */}
      <Sleeve sh={sh} elbow={elbow} hand={hand} shape="open" width={18} color={o.coat} ht={o.coatHt} cuff={o.cuff} w={w} off={off} handR={9} />
      {!lod &&
        [0, 1, 2].map((i) => (
          <circle key={i} cx={fmt(hand[0] + 16 + i * 10)} cy={fmt(hand[1] - 14 - i * 8 - Math.sin(a + i) * 4)} r={4 - i} fill={ink.paper} stroke={k} strokeWidth={w * 0.3} />
        ))}
    </g>
  );
};
