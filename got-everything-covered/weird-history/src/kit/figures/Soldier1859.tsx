import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { lerp } from "./human";
import { MedExpression, P, smooth } from "./medieval";
import { Bicorne, Musket, Sleeve } from "./napoleonic";
import { armTo, Bat, dirOf, Facing, FlagCloth, Head1859, legRig, LegMode, Mug, Neck1859, RIG, TrouserLeg } from "./pigwar";

/**
 * Ep 8: the soldiers of the Pig War, 1859, on the Londoner rig (scale 1 ≈ 300 px to the crown; the shako stands taller).
 * - side "us": US infantry. Navy frock coat, sky-blue trousers (navy2), navy forage cap (kepi) with a black visor,
 *   black leather belts with brass plates.
 * - side "british": Royal Marine. Brick-red coatee with navy facings, white crossbelts, black shako with a brass
 *   plate and a white ball tuft, navy trousers with a brick welt.
 * The two read apart at a glance: navy + kepi + one dark belt vs red + tall shako + a white X.
 * Admiral: Rear Admiral Baynes, Royal Navy: navy tailcoat, gold epaulettes, bicorne, white trousers, a brass telescope.
 */

const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;

export type Side = "us" | "british";
export type Soldier1859Pose = "stand" | "row" | "plantFlag" | "march" | "toast" | "play";

export type Soldier1859Props = {
  /** Foot centre (for "row": the boat floor his feet rest on; he sits on a thwart 62 units above it). */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  side?: Side;
  /**
   * "stand" (musket grounded at his side); "row" (seated, pulling an oar: the boat is the scene's, see RowBoat);
   * "plantFlag" (both hands driving his side's flag into the ground); "march" (walk cycle, musket shouldered);
   * "toast" (mug raised, smiling); "play" (US: a baseball bat swing; British: a cricket drive).
   */
  pose?: Soldier1859Pose;
  /** 0..1. march: walk loop ((frame/30)%1). row: one oar stroke loop. plantFlag: the flag's ripple. play: 0 = wind-up → 1 = follow-through. */
  phase?: number;
};

/** Top of the flag pole in "plantFlag", soldier-local (facing right). */
export const SOLDIER_FLAG_TOP: Pt = [66, -440];

export const Soldier1859: React.FC<Soldier1859Props> = ({ x, y, scale = 1, facing = "right", side = "us", pose = "stand", phase = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = dirOf(facing);
  const k = ink.outline;
  const flagId = useFigureId("flag59");
  const us = side === "us";
  const a = phase * Math.PI * 2;

  const coatC = us ? ink.navy : ink.brick;
  const coatHt = us ? "ht-navy" : "ht-brick";
  const facingC = us ? ink.navy2 : ink.navy;
  const trouser = us ? ink.navy2 : ink.navy;

  const row = pose === "row";
  const mode: LegMode = row ? "sit" : pose === "march" ? "walk" : pose === "plantFlag" || pose === "play" ? "wide" : "stand";
  const bob = pose === "march" ? -Math.abs(Math.cos(a)) * 3 : 0;
  const [legB, legF] = legRig(mode, phase, HIP_Y + bob);
  // seated: the upper body is drawn in standing coordinates, shifted down onto the thwart and leaning with the stroke
  const drop = row ? -62 - HIP_Y : bob;
  const lean = row ? -6 + Math.sin(a) * 12 : pose === "plantFlag" ? 4 : 0;
  const shY = SH_Y;
  const SB: Pt = [-SH_X, shY];
  const SF: Pt = [SH_X, shY];

  type A = { elbow: Pt; hand: Pt; shape: "fist" | "grip" | "open"; handDeg?: number };
  const hangArm = (s: Pt, swing: number, out: number): A => {
    const hand: Pt = [s[0] + out + swing, s[1] + 84 - Math.abs(swing) * 0.2];
    return { elbow: armTo(s, hand, s[0] < 0 ? 1 : -1), hand, shape: "fist" };
  };
  let armB: A;
  let armF: A;
  let ex: MedExpression = "neutral";
  let musket: [Pt, Pt] | null = null;
  let extra: React.ReactNode = null;

  switch (pose) {
    case "march": {
      musket = [[40, -138], [-4, -378]];
      armB = hangArm(SB, -Math.sin(a) * 18, -4);
      armF = { elbow: [50, shY + 52], hand: [40, -146], shape: "grip", handDeg: -100 };
      ex = "stern";
      break;
    }
    case "row": {
      const reach = 34 + (Math.sin(a) + 1) * 22;
      const hy = shY + 54;
      armB = { elbow: armTo(SB, [reach + 8, hy], -1), hand: [reach + 8, hy], shape: "grip", handDeg: 0 };
      armF = { elbow: armTo(SF, [reach + 18, hy + 4], -1), hand: [reach + 18, hy + 4], shape: "grip", handDeg: 0 };
      ex = "strain";
      break;
    }
    case "plantFlag": {
      const px = SOLDIER_FLAG_TOP[0];
      armB = { elbow: armTo(SB, [px - 2, shY - 22], -1), hand: [px - 2, shY - 22], shape: "grip", handDeg: -90 };
      armF = { elbow: armTo(SF, [px, shY + 36], -1), hand: [px, shY + 36], shape: "grip", handDeg: -90 };
      ex = "stern";
      extra = (
        <g>
          <Limb d={`M${px},6 L${px},${SOLDIER_FLAG_TOP[1]}`} width={7} color={ink.khaki} w={w * 0.7} off={off * 0.4} />
          <circle cx={px} cy={SOLDIER_FLAG_TOP[1] - 6} r={7} fill={ink.mustard} stroke={k} strokeWidth={w * 0.5} />
          <g transform={`translate(${px + 3},${SOLDIER_FLAG_TOP[1] + 4})`}>
            <FlagCloth side={side} fw={150} wave={phase} w={w} off={off} lod={lod} id={flagId} />
          </g>
        </g>
      );
      break;
    }
    case "toast": {
      armB = hangArm(SB, 0, -6);
      armF = { elbow: [60, shY + 20], hand: [62, shY - 32], shape: "grip", handDeg: -90 };
      ex = "relieved";
      extra = <Mug at={[62, shY - 42]} w={w} off={off} />;
      break;
    }
    case "play": {
      const t = smooth(Math.min(1, Math.max(0, phase)));
      if (us) {
        // baseball: from up over the back shoulder, round to a level follow-through
        const hand: Pt = lerp([-6, shY + 10], [38, shY + 44], t);
        const deg = -130 + 150 * t;
        armB = { elbow: armTo(SB, [hand[0] - 4, hand[1] + 6], 1), hand: [hand[0] - 4, hand[1] + 6], shape: "grip", handDeg: deg };
        armF = { elbow: armTo(SF, hand, -1), hand, shape: "grip", handDeg: deg };
        extra = (
          <g transform={`translate(${P(hand)}) rotate(${fmt(deg)})`}>
            <Bat kind="baseball" w={w} off={off} />
          </g>
        );
      } else {
        // cricket: bat grounded at the crease, then lofted in a drive
        const hand: Pt = lerp([30, shY + 80], [40, shY + 6], t);
        const deg = 72 - 140 * t;
        armB = { elbow: armTo(SB, [hand[0] - 2, hand[1] - 12], -1), hand: [hand[0] - 2, hand[1] - 12], shape: "grip", handDeg: deg };
        armF = { elbow: armTo(SF, hand, -1), hand, shape: "grip", handDeg: deg };
        extra = (
          <g transform={`translate(${P(hand)}) rotate(${fmt(deg)})`}>
            <Bat kind="cricket" w={w} off={off} />
          </g>
        );
      }
      ex = "neutral";
      break;
    }
    default: {
      musket = [[46, -2], [50, -340]];
      armB = hangArm(SB, 0, -6);
      armF = { elbow: [46, shY + 46], hand: [48, -170], shape: "grip", handDeg: -90 };
    }
  }

  const sleeve = (s: Pt, sp: A) => (
    <Sleeve sh={s} elbow={sp.elbow} hand={sp.hand} shape={sp.shape} handDeg={sp.handDeg} width={20} color={coatC} ht={coatHt} htOpacity={0.35} cuff={facingC} w={w} off={off} handR={10} />
  );

  // ---- torso
  const top = shY - 4;
  const coat = us
    ? `M-33,${top} L33,${top} Q41,${top + 50} 37,${HIP_Y} L41,-86 L-41,-86 L-37,${HIP_Y} Q-41,${top + 50} -33,${top} Z`
    : `M-33,${top} L33,${top} Q41,${top + 50} 36,${HIP_Y + 6} L-36,${HIP_Y + 6} Q-41,${top + 50} -33,${top} Z`;
  const tails = !us && (
    <g>
      <Plate d={`M-34,${HIP_Y} L-8,${HIP_Y} L-12,-96 L-34,-102Z`} fill={coatC} w={w} off={off} ht={coatHt} htOpacity={0.35} />
      <Plate d={`M34,${HIP_Y} L10,${HIP_Y} L14,-98 L32,-104Z`} fill={coatC} w={w} off={off} ht={coatHt} htOpacity={0.35} />
    </g>
  );
  const torso = (
    <g>
      <Plate d={coat} fill={coatC} w={w} off={off} ht={coatHt} htOpacity={0.35} />
      {us ? (
        <g>
          {!lod && [top + 18, top + 36, top + 54, top + 72].map((by) => <circle key={by} cx={3} cy={by} r={3} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />)}
          {/* one black shoulder belt with a brass plate, and the waist belt */}
          <path d={`M-26,${top + 2} L30,${HIP_Y - 8}`} stroke={k} strokeWidth={Math.max(w * 1.4, 7)} strokeLinecap="round" />
          {!lod && <circle cx={-2} cy={top + 34} r={6} fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} />}
          <Plate d={`M-38,${HIP_Y - 12} L38,${HIP_Y - 12} L38,${HIP_Y} L-38,${HIP_Y}Z`} fill={k} w={w * 0.6} off={0} />
          <Plate d={`M-8,${HIP_Y - 14} L8,${HIP_Y - 14} L8,${HIP_Y + 2} L-8,${HIP_Y + 2}Z`} fill={ink.mustard} w={w * 0.5} off={0} />
        </g>
      ) : (
        <g>
          {/* white crossbelts in an X with a brass plate where they meet */}
          <path d={`M-28,${top + 2} L30,${HIP_Y} M28,${top + 2} L-30,${HIP_Y}`} stroke={k} strokeWidth={Math.max(w * 2.2, 11)} strokeLinecap="round" />
          <path d={`M-28,${top + 2} L30,${HIP_Y} M28,${top + 2} L-30,${HIP_Y}`} stroke={ink.paper} strokeWidth={Math.max(w * 1.3, 7)} strokeLinecap="round" />
          <Plate d={ell(0, (top + HIP_Y) / 2 + 2, 7, 8)} fill={ink.mustard} w={w * 0.5} off={0} />
          {!lod && [top + 14, HIP_Y - 12].map((by) => <circle key={by} cx={0} cy={by} r={2.6} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />)}
        </g>
      )}
      {/* standing collar in the facing colour */}
      <Plate d={`M-15,${top - 6} L15,${top - 6} L17,${top + 8} L-17,${top + 8}Z`} fill={facingC} w={w * 0.7} off={off * 0.4} />
    </g>
  );

  // ---- head and headgear
  const headY = HEAD_Y;
  const hat = us ? (
    <g>
      {/* 1858 forage cap: soft crown slumping forward, black visor */}
      <Plate d="M-28,-14 L-30,-40 Q-16,-62 36,-54 Q38,-46 28,-38 L28,-14 Q0,-22 -28,-14Z" fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
      <path d="M-28,-24 Q0,-32 28,-24" stroke={ink.navy2} strokeWidth={w * 0.7} fill="none" />
      <Plate d="M6,-16 Q30,-18 44,-8 Q30,-4 6,-8Z" fill={k} w={w * 0.7} off={0} />
      {!lod && <path d={ell(10, -30, 6, 4)} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />}
    </g>
  ) : (
    <g>
      {/* shako: tall, slightly flared, brass plate, white ball tuft */}
      <Plate d="M-25,-16 L-28,-84 Q0,-90 28,-84 L25,-16 Q0,-22 -25,-16Z" fill={k} w={w} off={0} />
      <path d="M-22,-78 L-20,-26" stroke={ink.navy2} strokeWidth={w * 0.8} opacity={0.8} />
      <path d="M-25,-22 Q0,-28 25,-22" stroke={ink.mustard} strokeWidth={w * 0.6} fill="none" />
      <Plate d="M2,-40 L14,-62 L26,-40 L14,-30Z" fill={ink.mustard} w={w * 0.5} off={0} />
      <Plate d={ell(0, -96, 11, 11)} fill={ink.paper} w={w * 0.8} off={0} />
      <Plate d="M6,-18 Q30,-20 40,-10 Q28,-6 6,-10Z" fill={k} w={w * 0.7} off={0} />
    </g>
  );

  const musketNode = musket && <Musket butt={musket[0]} muzzle={musket[1]} w={w} off={off} lod={lod} />;
  const oar = row && (
    <g>
      <Limb d={`M${P(armB.hand)} L${fmt(armB.hand[0] + 120)},${fmt(armB.hand[1] + 124)}`} width={8} color={ink.khaki} w={w * 0.7} off={off * 0.4} />
    </g>
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {pose === "plantFlag" && extra}
      <TrouserLeg l={legB} width={23} color={trouser} ht="ht-navy" stripe={us ? undefined : ink.brick} w={w} off={off} />
      <g transform={`translate(0,${fmt(drop)}) rotate(${fmt(lean)} 0 ${HIP_Y})`}>
        {pose !== "row" && sleeve(SB, armB)}
        {tails}
      </g>
      <TrouserLeg l={legF} width={23} color={trouser} ht="ht-navy" stripe={us ? undefined : ink.brick} w={w} off={off} />
      <g transform={`translate(0,${fmt(drop)}) rotate(${fmt(lean)} 0 ${HIP_Y})`}>
        <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
        {torso}
        <g transform={`translate(0,${headY}) rotate(${pose === "march" ? 0 : lean * -0.5})`}>
          <Head1859 ex={ex} w={w} off={off} lod={lod}>
            {hat}
          </Head1859>
        </g>
        {row && sleeve(SB, armB)}
        {musketNode}
        {pose === "toast" && extra}
        {pose === "play" && extra}
        {sleeve(SF, armF)}
      </g>
      {oar && <g transform={`translate(0,${fmt(drop)}) rotate(${fmt(lean)} 0 ${HIP_Y})`}>{oar}</g>}
    </g>
  );
};

// ===================================================================================== Admiral

export type AdmiralPose = "telescope" | "lower" | "shakeHead";

export type AdmiralProps = {
  /** Foot centre (on the deck). */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** "telescope" (up to his eye); "lower" (telescope lowered, calm); "shakeHead" (lowered, a slow "no"). */
  pose?: AdmiralPose;
  /** 0..1 loop for "shakeHead": one full left-right shake. Use (frame / 24) % 1. */
  phase?: number;
};

/** Far end of the raised telescope, admiral-local (facing right). */
export const ADMIRAL_SCOPE_TIP: Pt = [112, -284];

export const Admiral: React.FC<AdmiralProps> = ({ x, y, scale = 1, facing = "right", pose = "telescope", phase = 0 }) => {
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
  const scope = pose === "telescope";
  const shake = pose === "shakeHead" ? Math.sin(phase * Math.PI * 2) : 0;

  type A = { elbow: Pt; hand: Pt; shape: "fist" | "grip"; handDeg?: number };
  const armB: A = scope ? { elbow: armTo(SB, [70, -262], -1), hand: [70, -262], shape: "grip", handDeg: -90 } : { elbow: armTo(SB, [-34, shY + 84], 1), hand: [-34, shY + 84], shape: "fist" };
  const armF: A = scope ? { elbow: [52, shY + 36], hand: [36, -258], shape: "grip", handDeg: -100 } : { elbow: armTo([SF[0], SF[1]], [36, -152], -1), hand: [36, -152], shape: "grip", handDeg: 70 };
  const sleeve = (s: Pt, sp: A) => <Sleeve sh={s} elbow={sp.elbow} hand={sp.hand} shape={sp.shape} handDeg={sp.handDeg} width={21} color={ink.navy} ht="ht-navy" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} />;

  const scopeTube = (from: Pt, to: Pt) => (
    <g>
      <Limb d={`M${P(from)} L${P(lerp(from, to, 0.45))}`} width={13} color={ink.mustard} w={w * 0.8} off={off * 0.4} />
      <Limb d={`M${P(lerp(from, to, 0.42))} L${P(to)}`} width={9} color={ink.mustard} w={w * 0.8} off={off * 0.4} />
      <Limb d={`M${P(lerp(from, to, 0.2))} L${P(lerp(from, to, 0.36))}`} width={14} color={ink.navy} w={w * 0.6} off={0} />
    </g>
  );

  const top = shY - 4;
  const coat = `M-35,${top} L35,${top} Q42,${top + 50} 38,${HIP_Y - 8} L24,${HIP_Y - 8} L14,${top + 36} L0,${top + 42} L-14,${top + 36} L-24,${HIP_Y - 8} L-38,${HIP_Y - 8} Q-42,${top + 50} -35,${top} Z`;
  const epaulette = (cx: number) => (
    <g>
      {!lod &&
        [-14, -8, -2, 4, 10, 16].map((dx) => <path key={dx} d={`M${cx + dx},${top + 6} L${cx + dx * 1.15},${top + 24}`} stroke={ink.mustard} strokeWidth={4} strokeLinecap="round" />)}
      {lod && <path d={`M${cx - 16},${top + 8} L${cx + 16},${top + 8} L${cx + 18},${top + 20} L${cx - 18},${top + 20}Z`} fill={ink.mustard} />}
      <Plate d={ell(cx, top + 4, 19, 8)} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
    </g>
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {/* tailcoat tails */}
      <Plate d={`M-32,${HIP_Y - 10} L-6,${HIP_Y - 10} L-10,-70 L-32,-78 Z`} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
      <Plate d={`M32,${HIP_Y - 10} L8,${HIP_Y - 10} L12,-74 L28,-80 Z`} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
      <TrouserLeg l={legB} width={22} color={ink.paper} stripe={ink.mustard} w={w} off={off} />
      {!scope && sleeve(SB, armB)}
      <TrouserLeg l={legF} width={22} color={ink.paper} stripe={ink.mustard} w={w} off={off} />
      {scope && sleeve(SB, armB)}
      <Neck1859 headY={HEAD_Y} collarY={top + 6} w={w} off={off} />
      <Plate d={`M-20,${top + 8} L20,${top + 8} L22,${HIP_Y - 6} L-22,${HIP_Y - 6} Z`} fill={ink.paper} w={w} off={off} />
      <Plate d={coat} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
      {!lod &&
        [top + 50, top + 68, top + 86].flatMap((by) => [
          <circle key={`l${by}`} cx={-20} cy={by} r={3} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />,
          <circle key={`r${by}`} cx={20} cy={by} r={3} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />,
        ])}
      {/* gold-laced collar and white stock */}
      <Plate d={`M-16,${top - 8} L16,${top - 8} L18,${top + 8} L-18,${top + 8}Z`} fill={ink.navy} w={w * 0.7} off={0} />
      <path d={`M-16,${top - 2} L16,${top - 2}`} stroke={ink.mustard} strokeWidth={w * 0.8} />
      <Plate d={ell(0, top + 12, 10, 7)} fill={ink.paper} w={w * 0.6} off={0} />
      {epaulette(-30)}
      {epaulette(30)}
      <g transform={`translate(${fmt(shake * 3)},${HEAD_Y}) rotate(${fmt(scope ? 4 : shake * 7)})`}>
        <Head1859 ex={scope ? "stern" : pose === "shakeHead" ? "weary" : "neutral"} w={w} off={off} lod={lod} look={shake * 7}>
          {/* white side-whiskers */}
          <path d="M-28,-8 L-18,-8 Q-12,18 -20,32 Q-30,26 -29,6Z M28,-8 L18,-8 Q12,18 20,32 Q30,26 29,6Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.6} strokeLinejoin="round" />
          <g transform="translate(0,4) scale(0.76)">
            <Bicorne w={w / 0.76} off={off / 0.76} lod={lod} cockade={false} />
            <g transform="translate(42,-32)">
              <circle r={10} fill={k} stroke={ink.mustard} strokeWidth={3} />
              <path d="M0,-11 L0,10" stroke={ink.mustard} strokeWidth={4} strokeLinecap="round" />
            </g>
          </g>
        </Head1859>
      </g>
      {scope ? scopeTube([18, -268], ADMIRAL_SCOPE_TIP) : scopeTube([34, -146], [62, -60])}
      {sleeve(SF, armF)}
    </g>
  );
};
