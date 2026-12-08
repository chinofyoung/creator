import React from "react";
import { ink } from "../../kit/palette";
import { titleFont } from "../../kit/fonts";
import { fmt, Limb, Plate, Pt } from "../../kit/figures/shared";
import { MedExpression } from "../../kit/figures/medieval";
import { dirOf, Facing } from "../../kit/figures/pigwar";
import { useInk } from "./lfShared";
import {
  ArmP,
  BODICE,
  HIP_Y,
  hang,
  JACKET,
  Neckerchief,
  Person,
  PersonSpec,
  RoundHat,
  SB,
  SF,
  SHIRT,
  ShortHair,
  SmallBook,
  SmallNote,
  Telescope,
  TOP,
} from "./regencyRig";

export { Investor, Shoemaker, Clerk, Reporter } from "./RegencyTown";
export type { InvestorProps, ShoemakerProps, ClerkProps, ReporterProps } from "./RegencyTown";

/**
 * LF01: the Poyais settlers of 1822–23, Scottish and English farmers, clerks and craftsmen and their families.
 * Drawn plainly and with dignity, never as a joke; no illness is ever shown on them.
 * Same RIG as the kit's 1859 figures: scale 1 ≈ 300 px to the crown (the child ≈ 200 px).
 */

export type Settler1820Variant = "man" | "woman" | "child";
export type Settler1820Pose = "stand" | "wave" | "look" | "read" | "holdNote" | "telescope";

export type Settler1820Props = {
  /** Foot centre. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /**
   * "man": navy2 jacket, khaki waistcoat and trousers, brick neckerchief, round hat.
   * "woman": khaki gown, brick tartan shawl, white cap. "child": shirt, khaki trousers, neckerchief (≈ 2/3 height).
   */
  variant?: Settler1820Variant;
  /**
   * "stand"; "wave" (farewell from a dock); "look" (hand shading the eyes, looking ashore); "read" (the guidebook,
   * open, puzzled); "holdNote" (a Poyais dollar held out); "telescope" (at the rail).
   */
  pose?: Settler1820Pose;
  /** Override the face (default per pose). */
  expression?: MedExpression;
};

/** Where the held note sits in "holdNote" (figure-local, facing right, before the child's 0.66 body scale). */
export const SETTLER_NOTE_AT: Pt = [84, -222];

const CHILD = 0.66;

export const Settler1820: React.FC<Settler1820Props> = ({ x, y, scale = 1, facing = "right", variant = "man", pose = "stand", expression }) => {
  const child = variant === "child";
  const s = scale * (child ? CHILD : 1);
  const { w, off, lod } = useInk(s);
  const dir = dirOf(facing);
  const k = ink.outline;
  const woman = variant === "woman";

  let armB: ArmP = hang(SB, -6);
  let armF: ArmP = hang(SF, 6);
  let tilt = 0;
  let ex: MedExpression = "neutral";
  let held: React.ReactNode = null;
  let front: React.ReactNode = null;
  switch (pose) {
    case "wave":
      armF = { elbow: [58, -262], hand: [70, -324], shape: "open", handDeg: -80 };
      tilt = -4;
      break;
    case "look":
      armF = { elbow: [62, -244], hand: [24, -290], shape: "open", handDeg: 180 };
      tilt = -3;
      break;
    case "read":
      armB = { elbow: [-20, -170], hand: [10, -182], shape: "grip", handDeg: -20 };
      armF = { elbow: [40, -166], hand: [50, -186], shape: "grip", handDeg: -160 };
      tilt = 10;
      ex = "puzzled";
      front = <SmallBook at={[30, -196]} w={w} off={off} open />;
      break;
    case "holdNote":
      armF = { elbow: [58, -198], hand: [SETTLER_NOTE_AT[0] - 4, SETTLER_NOTE_AT[1] + 12], shape: "grip", handDeg: -30 };
      held = <SmallNote at={SETTLER_NOTE_AT} w={w} off={off} lod={lod} />;
      tilt = 6;
      break;
    case "telescope":
      armB = { elbow: [8, -214], hand: [40, -262], shape: "grip", handDeg: -10 };
      armF = { elbow: [52, -222], hand: [86, -278], shape: "grip", handDeg: -10 };
      front = <Telescope eye={[20, -272]} w={w} off={off} />;
      break;
  }
  if (expression) ex = expression;

  let spec: PersonSpec;
  if (woman) {
    spec = {
      dress: { color: ink.khaki, ht: "ht-khaki" },
      body: { d: BODICE, color: ink.khaki, ht: "ht-khaki" },
      sleeve: { color: ink.khaki, ht: "ht-khaki", cuff: ink.paper },
      details: (
        <g>
          {/* tartan shawl: brick with navy and mustard checks */}
          <Plate d={`M-34,${TOP + 2} Q0,${TOP - 8} 34,${TOP + 2} Q40,${TOP + 34} 30,${TOP + 60} L4,${TOP + 78} L0,${TOP + 70} L-4,${TOP + 78} L-30,${TOP + 60} Q-40,${TOP + 34} -34,${TOP + 2}Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.3} />
          {!lod && (
            <g stroke={ink.navy} strokeWidth={4} opacity={0.7}>
              <path d={`M-30,${TOP + 20} L30,${TOP + 20} M-28,${TOP + 44} L28,${TOP + 44} M-14,${TOP} L-12,${TOP + 64} M14,${TOP} L12,${TOP + 64}`} />
              <path d={`M-30,${TOP + 26} L30,${TOP + 26} M-6,${TOP} L-6,${TOP + 70}`} stroke={ink.mustard} strokeWidth={2} />
            </g>
          )}
        </g>
      ),
      armB,
      armF,
      ex,
      tilt,
      head: (
        <g>
          <path d="M-24,-10 Q0,-30 24,-10 Q12,-20 0,-20 Q-12,-20 -24,-10Z" fill={k} />
          {/* white mutch (cap) with a frill */}
          <Plate d="M-30,-6 Q-36,-40 0,-44 Q36,-40 30,-6 Q24,-24 0,-26 Q-24,-24 -30,-6Z" fill={ink.paper} w={w} off={off * 0.4} />
          {!lod && <path d="M-28,-10 Q0,-30 28,-10" stroke={k} strokeWidth={w * 0.3} fill="none" strokeDasharray="3 4" />}
        </g>
      ),
      held,
      front,
    };
  } else {
    spec = {
      legs: { color: ink.khaki, ht: "ht-khaki" },
      body: child ? { d: SHIRT, color: ink.paper } : { d: JACKET, color: ink.navy2, ht: "ht-navy" },
      sleeve: child ? { color: ink.paper, cuff: undefined } : { color: ink.navy2, ht: "ht-navy", cuff: ink.paper },
      details: child ? (
        <g>
          <Limb d={`M-16,${TOP + 2} L-14,${HIP_Y - 4}`} width={6} color={ink.navy2} w={w * 0.5} off={0} />
          <Limb d={`M16,${TOP + 2} L14,${HIP_Y - 4}`} width={6} color={ink.navy2} w={w * 0.5} off={0} />
          <Neckerchief w={w} />
        </g>
      ) : (
        <g>
          <Plate d={`M-12,${TOP + 6} L12,${TOP + 6} L13,${HIP_Y - 2} L-13,${HIP_Y - 2}Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.3} ht="ht-khaki" htOpacity={0.4} />
          {!lod && [TOP + 30, TOP + 50, TOP + 70].map((by) => <circle key={by} cx={0} cy={by} r={2.4} fill={k} />)}
          <path d={`M-12,${TOP + 6} L-14,${HIP_Y + 6} M12,${TOP + 6} L14,${HIP_Y + 6}`} stroke={k} strokeWidth={w * 0.5} />
          <Neckerchief w={w} />
        </g>
      ),
      armB,
      armF,
      ex,
      tilt,
      head: child ? (
        <ShortHair color={ink.khaki} />
      ) : (
        <g>
          <ShortHair />
          <path d="M-27,-4 L-20,-4 Q-18,12 -21,22 Q-27,16 -27,4Z" fill={k} />
          <RoundHat w={w} off={off} />
        </g>
      ),
      held,
      front,
      headScale: child ? 1.28 : 1,
      headDy: child ? -6 : 0,
    };
  }
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      <Person spec={spec} w={w} off={off} lod={lod} />
    </g>
  );
};

// ===================================================================================== Trunk

export type TrunkProps = {
  /** Centre of the trunk's base. ≈ 180 × 120 at scale 1. */
  x: number;
  y: number;
  scale?: number;
  /** Painted on the lid end, e.g. "POYAIS". Optional. */
  label?: string;
};

/** A settler's travelling trunk: domed khaki lid, brick straps, mustard corner irons. */
export const Trunk: React.FC<TrunkProps> = ({ x, y, scale = 1, label }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <Plate d="M-90,0 L90,0 L90,-80 L-90,-80Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
      <Plate d="M-92,-78 L92,-78 Q92,-122 0,-124 Q-92,-122 -92,-78Z" fill={ink.khaki} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
      {[-50, 50].map((sx) => (
        <Limb key={sx} d={`M${sx},2 L${sx},-120`} width={12} color={ink.brick} w={w * 0.6} off={0} />
      ))}
      {[-90, 90].map((cx) => (
        <Plate key={cx} d={`M${cx - 10},0 L${cx + 10},0 L${cx + 10},-20 L${cx - 10},-20Z`} fill={ink.mustard} w={w * 0.5} off={0} />
      ))}
      <Plate d="M-10,-84 L10,-84 L10,-66 L-10,-66Z" fill={ink.mustard} w={w * 0.5} off={0} />
      {label && !lod && (
        <text x={0} y={-24} textAnchor="middle" fontFamily={titleFont} fontSize={26} letterSpacing={3} fill={ink.paper}>
          {label}
        </text>
      )}
      {!lod && <path d={`M-84,${fmt(-40)} L-60,-40`} stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.4} />}
    </g>
  );
};
