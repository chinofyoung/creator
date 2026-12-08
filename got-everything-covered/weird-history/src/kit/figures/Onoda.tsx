import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { lerp, Shoe } from "./human";
import { MedExpression, P } from "./medieval";
import { Sleeve } from "./napoleonic";
import { armTo, dirOf, Facing, Head1859, legRig, LegPts, Neck1859, RIG } from "./pigwar";
import { SwordShape } from "./JungleProps";

/**
 * Ep 9: Hiroo Onoda (Lubang Island, 1944–1974), on the Londoner / 1859 rig (feet y = 0, scale 1 ≈ 300 px to the
 * crown; the cap stands a little taller).
 *
 * Drawn plainly and with dignity: the kit's standard dot-eye face, no exaggerated features. Khaki field uniform
 * (tunic with four pockets, standing collar with a small brick tab, dark belt with two pouches), breeches with
 * puttees, soft field cap with a short visor and a small mustard star.
 *
 * `age` 0..1 is the passing of 29 years:
 * - the khaki fades: a paper halftone overprint whose dots grow with age;
 * - paper patches with stitched edges appear one by one (chest, knee, elbow, belly, cap, other knee, shoulder);
 * - the tunic hem frays (age > 0.55);
 * - the hair greys (black → paper with fine dark dots).
 *
 * The rifle is only ever slung on the back, held upright at his side, or absent (handOver). Never aimed.
 */

const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;

export type OnodaPose = "salute" | "watch" | "read" | "crumple" | "stand" | "shake" | "handOver";

export type OnodaProps = {
  /** Foot centre. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** 0 = 1944 (crisp uniform, black hair) … 1 = 1974 (faded, patched, grey). */
  age?: number;
  /**
   * "salute" (right hand to the cap, rifle slung); "watch" (shading his eyes, rifle upright at his side);
   * "read" (orders card held in both hands, head bowed to it); "crumple" (a crumpled leaflet in his fist, frowning);
   * "stand" (at ease, rifle upright at his side); "shake" (rifle upright, head shaking "no": drive with `phase`);
   * "handOver" (a slight bow, the sword offered across both hands; no rifle).
   */
  pose?: OnodaPose;
  /** 0..1 loop for "shake" (one left-right shake; use (frame / 24) % 1). */
  phase?: number;
  /** Override whether the rifle is drawn (default: every pose except handOver). */
  rifle?: boolean;
};

/** Sword centre in "handOver", in the bowed upper body's frame (rotated 12° about the hip; facing right). Hilt up. */
export const ONODA_SWORD_AT: Pt = [59, -229];

/**
 * An Arisaka-style rifle from `butt` to `muzzle`: warm khaki stock, dark barrel, bolt knob, a navy2 sling.
 * Only ever drawn upright or slung (the kit never aims it).
 */
export const Rifle: React.FC<{ butt: Pt; muzzle: Pt; w: number; off: number; lod: boolean }> = ({ butt, muzzle, w, off, lod }) => {
  const L = (t: number) => lerp(butt, muzzle, t);
  const dx = muzzle[0] - butt[0];
  const dy = muzzle[1] - butt[1];
  const len = Math.hypot(dx, dy) || 1;
  const px = -dy / len;
  const py = dx / len;
  const side = (t: number, d: number): Pt => [L(t)[0] + px * d, L(t)[1] + py * d];
  return (
    <g>
      <Limb d={`M${P(L(0.5))} L${P(muzzle)}`} width={5} color={ink.outline} w={w * 0.6} off={0} />
      <Limb d={`M${P(butt)} L${P(L(0.84))}`} width={9} color={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.45} />
      <Limb d={`M${P(butt)} L${P(L(0.2))}`} width={15} color={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.45} />
      {[0.62, 0.8].map((t) => (
        <Limb key={t} d={`M${P(L(t - 0.012))} L${P(L(t + 0.012))}`} width={11} color={ink.navy2} w={w * 0.5} off={0} />
      ))}
      {/* bolt knob */}
      {!lod && <path d={`M${P(L(0.4))} L${P(side(0.39, -12))}`} stroke={ink.outline} strokeWidth={w * 0.7} strokeLinecap="round" />}
      <circle cx={fmt(side(0.39, -13)[0])} cy={fmt(side(0.39, -13)[1])} r={4.5} fill={ink.outline} />
      {/* sling */}
      <path d={`M${P(L(0.12))} Q${P(side(0.4, 14))} ${P(L(0.68))}`} stroke={ink.outline} strokeWidth={w * 0.5 + 4} fill="none" strokeLinecap="round" />
      <path d={`M${P(L(0.12))} Q${P(side(0.4, 14))} ${P(L(0.68))}`} stroke={ink.navy2} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** A paper patch with a stitched inner edge, centred at (cx, cy). */
const Patch: React.FC<{ cx: number; cy: number; pw: number; ph: number; rot?: number; w: number; off: number; lod: boolean }> = ({ cx, cy, pw, ph, rot = 0, w, off, lod }) => (
  <g transform={`translate(${fmt(cx)},${fmt(cy)}) rotate(${fmt(rot)})`}>
    <Plate d={`M${-pw / 2},${-ph / 2} L${pw / 2},${-ph / 2 + 1} L${pw / 2 - 1},${ph / 2} L${-pw / 2 + 1},${ph / 2 - 1}Z`} fill={ink.paper} w={w * 0.55} off={off * 0.3} />
    {!lod && (
      <rect x={-pw / 2 + 3.5} y={-ph / 2 + 3.5} width={pw - 7} height={ph - 7} fill="none" stroke={ink.outline} strokeWidth={Math.max(1.2, w * 0.28)} strokeDasharray="3 2.5" opacity={0.75} />
    )}
  </g>
);

/** Breeches thigh, puttee-wrapped shin, field boot. */
const OnodaLeg: React.FC<{ l: LegPts; ht?: string; w: number; off: number; lod: boolean }> = ({ l, ht, w, off, lod }) => {
  const dx = l.ankle[0] - l.knee[0];
  const dy = l.ankle[1] - l.knee[1];
  const len = Math.hypot(dx, dy) || 1;
  const px = -dy / len;
  const py = dx / len;
  return (
    <g>
      <Limb d={`M${P(l.hip)} L${P(l.knee)}`} width={25} color={ink.khaki} w={w} off={off} ht={ht} htOpacity={1} />
      <Limb d={`M${P(lerp(l.knee, l.ankle, -0.08))} L${P(l.ankle)}`} width={19} color={ink.khaki} w={w} off={off} ht={ht} htOpacity={1} />
      {!lod && (
        <g stroke={ink.outline} strokeWidth={w * 0.32} opacity={0.6} strokeLinecap="round">
          {[0.12, 0.3, 0.48, 0.66, 0.84].map((t) => {
            const c = lerp(l.knee, l.ankle, t);
            return <path key={t} d={`M${fmt(c[0] - px * 9 - dx / len * 3)},${fmt(c[1] - py * 9 - dy / len * 3)} L${fmt(c[0] + px * 9 + dx / len * 3)},${fmt(c[1] + py * 9 + dy / len * 3)}`} />;
          })}
        </g>
      )}
      <Shoe f={l.foot} t={l.toe} kind="boot" w={w} off={off} />
    </g>
  );
};

type ArmPose = { elbow: Pt; hand: Pt; shape: "fist" | "grip" | "open" | "cup" | "flat"; handDeg?: number };

/** A flat hand, fingers together (salute / shading the eyes), wrist at (0,0) pointing along +x. */
const FlatHand: React.FC<{ at: Pt; deg: number; w: number; off: number }> = ({ at, deg, w, off }) => (
  <g transform={`translate(${P(at)}) rotate(${fmt(deg)})`}>
    <Plate d="M-4,-8 Q14,-10 26,-6 Q32,0 26,6 Q14,9 -4,8 Q-9,0 -4,-8Z" fill={ink.skin} w={w * 0.8} off={off * 0.4} />
    <path d="M2,-7 Q8,-13 14,-9" stroke={ink.outline} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />
  </g>
);

export const Onoda: React.FC<OnodaProps> = ({ x, y, scale = 1, facing = "right", age = 0, pose = "stand", phase = 0, rifle }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.42;
  const dir = dirOf(facing);
  const k = ink.outline;
  const fadeId = useFigureId("onodaFade");
  const hairId = useFigureId("onodaHair");
  const ag = Math.min(1, Math.max(0, age));

  // ---- ageing
  const fadeR = 0.4 + ag * 3.1; // paper halftone dot radius on an 8-unit grid
  const ht = ag > 0.03 ? fadeId : undefined;
  const hairR = 3.7 - ag * 2.6; // dark dots on paper: solid black at 0, fine grey at 1
  const patch = (from: number) => ag >= from;

  const SB: Pt = [-SH_X, SH_Y];
  const SF: Pt = [SH_X, SH_Y];
  const hang = (s: Pt, out: number): ArmPose => {
    const hand: Pt = [s[0] + out, s[1] + 86];
    return { elbow: armTo(s, hand, s[0] < 0 ? 1 : -1), hand, shape: "fist" };
  };

  const shake = pose === "shake" ? Math.sin(phase * Math.PI * 2) : 0;
  const showRifle = rifle ?? pose !== "handOver";
  type RifleMode = "slung" | "front" | "back";
  let rifleMode: RifleMode = "front";
  let armB: ArmPose = hang(SB, -6);
  let armF: ArmPose = hang(SF, 4);
  let backArmFront = false; // back arm drawn in front of the torso
  let ex: MedExpression = "neutral";
  let tilt = 0;
  let lean = 0;
  let prop: React.ReactNode = null;

  const RIFLE_FRONT: [Pt, Pt] = [[46, -2], [50, -248]];
  const RIFLE_BACK: [Pt, Pt] = [[-44, -2], [-40, -248]];
  const RIFLE_SLUNG: [Pt, Pt] = [[-40, -110], [-4, -340]];

  switch (pose) {
    case "salute": {
      rifleMode = "slung";
      armB = { elbow: armTo(SB, [-22, SH_Y + 88], 1), hand: [-22, SH_Y + 88], shape: "fist" };
      armF = { elbow: [64, -254], hand: [44, -282], shape: "flat", handDeg: -150 };
      ex = "stern";
      break;
    }
    case "watch": {
      rifleMode = "back";
      armB = { elbow: armTo(SB, [-42, -168], 1), hand: [-42, -168], shape: "grip", handDeg: -90 };
      armF = { elbow: [62, -246], hand: [28, -284], shape: "flat", handDeg: -6 };
      ex = "stern";
      break;
    }
    case "read": {
      rifleMode = "slung";
      backArmFront = true;
      armB = { elbow: armTo(SB, [46, -200], 1), hand: [46, -200], shape: "grip", handDeg: -70 };
      armF = { elbow: armTo(SF, [80, -204], 1), hand: [80, -204], shape: "grip", handDeg: -100 };
      ex = "stern";
      tilt = 10;
      prop = (
        <g transform="translate(64,-226) rotate(-8)">
          <Plate d="M-26,-34 L26,-34 L26,34 L-26,34Z" fill={ink.paper} w={w * 0.8} off={off * 0.5} />
          {!lod && (
            <g stroke={k} strokeWidth={3} strokeLinecap="round" opacity={0.6}>
              <path d="M-16,-18 L16,-18 M-16,-4 L12,-4 M-16,10 L16,10" />
            </g>
          )}
          <circle cx={14} cy={22} r={7} fill={ink.brick} stroke={k} strokeWidth={w * 0.35} />
        </g>
      );
      break;
    }
    case "crumple": {
      rifleMode = "slung";
      armF = { elbow: armTo(SF, [62, -214], 1), hand: [62, -214], shape: "fist", handDeg: -60 };
      ex = "puzzled";
      tilt = 4;
      prop = (
        <g transform="translate(70,-226)">
          <Plate d="M-14,-6 L-8,-16 L4,-14 L14,-18 L18,-4 L12,6 L16,14 L2,16 L-10,12 L-16,4Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
          {!lod && <path d="M-8,-10 L2,0 L-4,10 M8,-12 L4,2 L12,8" stroke={k} strokeWidth={w * 0.3} fill="none" opacity={0.7} />}
        </g>
      );
      break;
    }
    case "shake": {
      armB = hang(SB, -6);
      armF = { elbow: armTo(SF, [44, -152], 1), hand: [44, -152], shape: "grip", handDeg: -90 };
      ex = "stern";
      break;
    }
    case "handOver": {
      backArmFront = true;
      // a slight bow; the sheathed sword held out upright in both hands, hilt up (never level, so it can't read as a gun)
      lean = 12;
      tilt = 14;
      armB = { elbow: armTo(SB, [56, -251], 1), hand: [56, -251], shape: "grip", handDeg: 84 };
      armF = { elbow: armTo(SF, [63, -196], 1), hand: [63, -196], shape: "grip", handDeg: 84 };
      ex = "neutral";
      prop = (
        <g transform={`translate(${P(ONODA_SWORD_AT)}) rotate(${96 - lean}) scale(0.55)`}>
          <SwordShape w={w / 0.55} off={off / 0.55} lod={lod} />
        </g>
      );
      break;
    }
    default: {
      armB = hang(SB, -6);
      armF = { elbow: armTo(SF, [44, -152], 1), hand: [44, -152], shape: "grip", handDeg: -90 };
      ex = "neutral";
    }
  }

  const [legB, legF] = legRig("stand");
  const sleeve = (s: Pt, a: ArmPose) =>
    a.shape === "flat" ? (
      <g>
        <Sleeve sh={s} elbow={a.elbow} hand={lerp(a.elbow, a.hand, 0.86)} shape={null} width={20} color={ink.khaki} ht={ht} htOpacity={1} w={w} off={off} />
        <FlatHand at={lerp(a.elbow, a.hand, 0.8)} deg={a.handDeg ?? 0} w={w} off={off} />
      </g>
    ) : (
      <Sleeve sh={s} elbow={a.elbow} hand={a.hand} shape={a.shape} handDeg={a.handDeg} width={20} color={ink.khaki} ht={ht} htOpacity={1} w={w} off={off} handR={10} />
    );
  const sleevePatch = (s: Pt, a: ArmPose, from: number, rot: number) =>
    patch(from) && <Patch cx={lerp(s, a.elbow, 0.6)[0]} cy={lerp(s, a.elbow, 0.6)[1]} pw={15} ph={17} rot={rot} w={w} off={off} lod={lod} />;

  const rifleNode = (m: RifleMode) => {
    const [b, mz] = m === "slung" ? RIFLE_SLUNG : m === "back" ? RIFLE_BACK : RIFLE_FRONT;
    return <Rifle butt={b} muzzle={mz} w={w} off={off} lod={lod} />;
  };

  // ---- torso
  const top = SH_Y - 4;
  const hemY = -100;
  const hem = ag > 0.55 ? `L39,${hemY} L30,${hemY + 7} L22,${hemY - 1} L12,${hemY + 6} L2,${hemY} L-8,${hemY + 8} L-18,${hemY} L-28,${hemY + 6} L-39,${hemY}` : `L39,${hemY} L-39,${hemY}`;
  const tunic = `M-32,${top} L32,${top} Q40,${top + 50} 37,${HIP_Y} ${hem} L-37,${HIP_Y} Q-40,${top + 50} -32,${top} Z`;
  const pocketLines = `M4,${top + 22} L26,${top + 22} L26,${top + 48} L4,${top + 48} M4,${top + 30} L26,${top + 30} M-30,${top + 22} L-8,${top + 22} M-30,${top + 30} L-8,${top + 30} M6,-136 L30,-136 L30,-108 L6,-108 M6,-128 L30,-128`;
  const torso = (
    <g>
      <Plate d={tunic} fill={ink.khaki} w={w} off={off} ht={ht} htOpacity={1} />
      {!lod && <path d={pocketLines} stroke={k} strokeWidth={w * 0.4} fill="none" opacity={0.75} strokeLinejoin="round" />}
      {!lod &&
        [top + 18, top + 42, top + 66].map((by, i) =>
          ag > 0.7 && i === 1 ? null : <circle key={by} cx={0} cy={by} r={2.8} fill={ink.navy2} stroke={k} strokeWidth={w * 0.3} />,
        )}
      {/* belt with two cartridge pouches */}
      <Plate d={`M-38,-154 L38,-154 L38,-143 L-38,-143Z`} fill={k} w={w * 0.5} off={0} />
      <Plate d="M8,-160 L26,-160 L26,-136 L8,-136Z" fill={ink.khaki} w={w * 0.7} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
      <Plate d="M-30,-160 L-12,-160 L-12,-136 L-30,-136Z" fill={ink.khaki} w={w * 0.7} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
      {/* standing collar with a small brick tab */}
      <Plate d={`M-15,${top - 7} L15,${top - 7} L17,${top + 8} L-17,${top + 8}Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.4} ht={ht} htOpacity={1} />
      <Plate d={`M6,${top - 4} L15,${top - 4} L16,${top + 5} L7,${top + 5}Z`} fill={ink.brick} w={w * 0.4} off={0} />
      {/* patches, oldest first */}
      {patch(0.3) && <Patch cx={-18} cy={top + 36} pw={20} ph={18} rot={-6} w={w} off={off} lod={lod} />}
      {patch(0.72) && <Patch cx={22} cy={-176} pw={18} ph={16} rot={8} w={w} off={off} lod={lod} />}
      {patch(0.95) && <Patch cx={-26} cy={top + 8} pw={14} ph={12} rot={4} w={w} off={off} lod={lod} />}
      {/* sling strap across the chest when slung */}
      {showRifle && rifleMode === "slung" && (
        <g>
          <path d={`M22,${top + 2} L-34,-140`} stroke={k} strokeWidth={w * 0.5 + 5} strokeLinecap="round" />
          <path d={`M22,${top + 2} L-34,-140`} stroke={ink.navy2} strokeWidth={5} strokeLinecap="round" />
        </g>
      )}
    </g>
  );

  // ---- head: hair (greying), cap
  const hairD = "M-30,-20 L-15,-20 Q-17,-13 -19,-8 Q-23,-6 -25,-1 L-29,-2 Q-32,-12 -30,-20Z M15,-20 L30,-20 Q32,-12 29,-2 L25,-1 Q23,-6 19,-8 Q17,-13 15,-20Z";
  const backHairD = "M-39,14 Q-44,-26 -20,-32 L20,-32 Q44,-26 39,14 Q33,18 28,9 L-28,9 Q-33,18 -39,14Z";
  const head = (
    <Head1859
      ex={ex}
      w={w}
      off={off}
      lod={lod}
      look={3 + shake * 7}
      ears={false}
      under={
        <g>
          {/* hair round the back and sides of the head, behind the face: greys with age */}
          <path d={backHairD} fill={ag < 0.02 ? k : ink.paper} stroke={k} strokeWidth={w * 0.45} strokeLinejoin="round" />
          {ag >= 0.02 && <path d={backHairD} fill={`url(#${hairId})`} />}
          <Plate d={ell(-RIG.RX - 1, 6, 6, 9)} fill={ink.skin} w={w * 0.45} off={off * 0.4} />
          <Plate d={ell(RIG.RX + 1, 6, 6, 9)} fill={ink.skin} w={w * 0.45} off={off * 0.4} />
        </g>
      }
    >
      <defs>
        <pattern id={hairId} width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx={2.5} cy={2.5} r={fmt(hairR)} fill={k} />
        </pattern>
      </defs>
      <path d={hairD} fill={ag < 0.02 ? k : ink.paper} stroke={k} strokeWidth={w * 0.35} strokeLinejoin="round" />
      {ag >= 0.02 && <path d={hairD} fill={`url(#${hairId})`} />}
      {/* field cap, sitting above the brow so the eyes stay open and clear */}
      <g transform="translate(0,-6)">
      <Plate d="M-28,-10 L-30,-32 Q-24,-54 2,-54 Q28,-53 31,-34 L29,-10 Q0,-17 -28,-10Z" fill={ink.khaki} w={w} off={off} ht={ht} htOpacity={1} />
      <path d="M-28,-21 Q0,-28 30,-21" stroke={k} strokeWidth={w * 0.4} fill="none" opacity={0.7} />
      <Plate d="M8,-14 Q30,-16 44,-6 Q30,-2 8,-6Z" fill={ink.khaki} w={w * 0.7} off={0} ht="ht-navy" htOpacity={0.55} />
      {!lod && (
        <path
          d="M15,-44 L17.4,-38.4 L23.4,-38.2 L18.7,-34.5 L20.4,-28.7 L15,-32 L9.6,-28.7 L11.3,-34.5 L6.6,-38.2 L12.6,-38.4Z"
          fill={ink.mustard}
          stroke={k}
          strokeWidth={w * 0.25}
          strokeLinejoin="round"
        />
      )}
      {patch(0.85) && <Patch cx={-14} cy={-38} pw={14} ph={12} rot={-10} w={w} off={off} lod={lod} />}
      </g>
    </Head1859>
  );

  const legHt = ht;
  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {ht && (
        <defs>
          <pattern id={fadeId} width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <circle cx={4} cy={4} r={fmt(fadeR)} fill={ink.paper} />
          </pattern>
        </defs>
      )}
      <g transform={`rotate(${fmt(lean)} 0 ${HIP_Y})`}>{showRifle && rifleMode === "slung" && rifleNode("slung")}</g>
      {showRifle && rifleMode === "back" && rifleNode("back")}
      <OnodaLeg l={legB} ht={legHt} w={w} off={off} lod={lod} />
      {patch(0.9) && <Patch cx={legB.knee[0]} cy={legB.knee[1]} pw={17} ph={15} rot={6} w={w} off={off} lod={lod} />}
      <g transform={`rotate(${fmt(lean)} 0 ${HIP_Y})`}>
        {!backArmFront && sleeve(SB, armB)}
        {!backArmFront && sleevePatch(SB, armB, 0.8, 4)}
      </g>
      <OnodaLeg l={legF} ht={legHt} w={w} off={off} lod={lod} />
      {patch(0.45) && <Patch cx={legF.knee[0] + 2} cy={legF.knee[1] + 2} pw={18} ph={17} rot={-5} w={w} off={off} lod={lod} />}
      <g transform={`rotate(${fmt(lean)} 0 ${HIP_Y})`}>
        <Neck1859 headY={HEAD_Y} collarY={top + 6} w={w} off={off} />
        {torso}
        <g transform={`translate(${fmt(shake * 2)},${HEAD_Y}) rotate(${fmt(tilt + shake * 6)})`}>{head}</g>
        {showRifle && rifleMode === "front" && rifleNode("front")}
        {pose === "handOver" && prop}
        {backArmFront && sleeve(SB, armB)}
        {backArmFront && sleevePatch(SB, armB, 0.8, 4)}
        {pose === "read" && prop}
        {pose === "crumple" && prop}
        {sleeve(SF, armF)}
        {sleevePatch(SF, armF, 0.6, -8)}
      </g>
    </g>
  );
};

