import React from "react";
import { ink } from "../../kit/palette";
import { fmt, Limb, ParentScale, Plate, Pt } from "../../kit/figures/shared";
import { MedExpression } from "../../kit/figures/medieval";
import { dirOf, Facing } from "../../kit/figures/pigwar";
import { Txt, useInk } from "./lfShared";
import { Bond } from "./Poyais";
import { ArmP, Cravat, HIP_Y, hang, JACKET, Person, PersonSpec, RoundHat, SB, SF, SHIRT, ShortHair, Specs, TAILCOAT, tails, TallHat, TOP } from "./regencyRig";

/**
 * LF01 townsfolk of the 1820s (same RIG, scale 1 ≈ 300 px to the crown, hats extra):
 * Investor (City of London / Paris), Shoemaker (2.17), Clerk (office counter, passport office), Reporter (1823).
 */

type Base = { x: number; y: number; scale?: number; facing?: Facing; expression?: MedExpression };

const Wrap: React.FC<{ x: number; y: number; scale: number; facing: Facing; children: React.ReactNode }> = ({ x, y, scale, facing, children }) => (
  <g transform={`translate(${x},${y}) scale(${scale * dirOf(facing)},${scale})`}>{children}</g>
);

const Whiskers: React.FC<{ color?: string }> = ({ color = ink.outline }) => (
  <path d="M-27,-6 L-18,-6 Q-14,16 -20,28 Q-28,22 -28,8Z M27,-6 L18,-6 Q14,16 20,28 Q28,22 28,8Z" fill={color} />
);
const Moustache: React.FC = () => <path d="M-8,15 Q2,11 14,15 Q16,20 10,19 Q2,16 -6,20 Q-11,19 -8,15Z" fill={ink.outline} />;

// ===================================================================================== Investor

export type InvestorTint = "navy" | "brick" | "khaki";
export type InvestorProps = Base & {
  /** "stand"; "holdBond" (a Poyais bond held up to show); "cheer" (top hat raised); "queue" (hands behind, waiting). */
  pose?: "stand" | "holdBond" | "cheer" | "queue";
  /** Coat colour, to tell a crowd apart. Default "navy". */
  tint?: InvestorTint;
  /** French investor (1824): moustache, paper waistcoat, mustard cravat. Default false. */
  french?: boolean;
  spectacles?: boolean;
};

const COAT: Record<InvestorTint, { c: string; ht: string }> = {
  navy: { c: ink.navy, ht: "ht-navy" },
  brick: { c: ink.brick, ht: "ht-brick" },
  khaki: { c: ink.khaki, ht: "ht-khaki" },
};

/** A Regency investor: tailcoat, waistcoat, cravat, top hat, side-whiskers. */
export const Investor: React.FC<InvestorProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", tint = "navy", french = false, spectacles = false, expression }) => {
  const { screen, w, off, lod } = useInk(scale);
  const coat = COAT[tint];
  let armB = hang(SB, -6);
  let armF = hang(SF, 6);
  let ex: MedExpression = "neutral";
  let held: React.ReactNode = null;
  let hatInHand = false;
  let tilt = 0;
  if (pose === "holdBond") {
    armF = { elbow: [58, -206], hand: [80, -246], shape: "grip", handDeg: -60 };
    held = (
      <ParentScale.Provider value={screen}>
        <Bond x={98} y={-300} scale={0.24} rot={6} seal={false} />
      </ParentScale.Provider>
    );
    ex = "relieved";
  } else if (pose === "cheer") {
    armF = { elbow: [56, -262], hand: [64, -330], shape: "grip", handDeg: -90 };
    hatInHand = true;
    ex = "relieved";
    tilt = -5;
  } else if (pose === "queue") {
    armB = { elbow: [-40, -180], hand: [-14, -150], shape: "fist" };
    armF = { elbow: [30, -180], hand: [-6, -152], shape: "fist", handDeg: 180 };
    tilt = 4;
  }
  const hat = <TallHat w={w} off={off} color={tint === "navy" ? ink.outline : ink.navy} />;
  const spec: PersonSpec = {
    legs: { color: tint === "khaki" ? ink.navy2 : ink.khaki, ht: tint === "khaki" ? "ht-navy" : "ht-khaki" },
    behind: tails(coat.c, coat.ht, w, off),
    body: { d: TAILCOAT, color: coat.c, ht: coat.ht },
    sleeve: { color: coat.c, ht: coat.ht, cuff: ink.paper },
    details: (
      <g>
        <Plate d={`M-20,${TOP + 8} L20,${TOP + 8} L22,${HIP_Y - 6} L-22,${HIP_Y - 6}Z`} fill={french ? ink.paper : ink.mustard} w={w * 0.6} off={off * 0.3} />
        <path d={TAILCOAT} fill={coat.c} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
        <path d={TAILCOAT} fill={`url(#${coat.ht})`} opacity={0.35} />
        <Cravat w={w} color={french ? ink.mustard : ink.paper} />
        {!lod && <path d={`M10,${HIP_Y - 8} Q16,${HIP_Y + 4} 22,${HIP_Y - 8}`} stroke={ink.mustard} strokeWidth={2.4} fill="none" />}
      </g>
    ),
    armB,
    armF,
    ex: expression ?? ex,
    tilt,
    head: (
      <g>
        {hatInHand ? <ShortHair /> : null}
        <Whiskers />
        {french && <Moustache />}
        {spectacles && <Specs w={w} />}
        {!hatInHand && hat}
      </g>
    ),
    held,
    front: hatInHand ? <g transform={`translate(${fmt(armF.hand[0] - 2)},${fmt(armF.hand[1] + 24)}) rotate(-14)`}>{hat}</g> : null,
  };
  return (
    <Wrap x={x} y={y} scale={scale} facing={facing}>
      <Person spec={spec} w={w} off={off} lod={lod} />
    </Wrap>
  );
};

// ===================================================================================== Shoemaker

export type ShoemakerProps = Base & {
  /** "stand"; "proud" (holding up his appointment certificate and a tiny royal shoe). */
  pose?: "stand" | "proud";
};

/** The shoemaker appointed "Official Shoemaker to the Princess of Poyais": shirt sleeves, leather apron, cap. */
export const Shoemaker: React.FC<ShoemakerProps> = ({ x, y, scale = 1, facing = "right", pose = "proud", expression }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  const proud = pose === "proud";
  const armB: ArmP = proud ? { elbow: [-56, -206], hand: [-50, -258], shape: "grip", handDeg: -90 } : hang(SB, -6);
  const armF: ArmP = proud ? { elbow: [58, -210], hand: [76, -252], shape: "grip", handDeg: -70 } : hang(SF, 6);
  const cert = proud && (
    <g transform="translate(-50,-312) rotate(-6)">
      <Plate d="M-58,-44 L58,-44 L58,44 L-58,44Z" fill={ink.paper} w={w * 0.8} off={off * 0.4} ht="ht-mustard" htOpacity={0.15} />
      <rect x={-50} y={-36} width={100} height={72} fill="none" stroke={ink.mustard} strokeWidth={4} />
      {!lod && (
        <g>
          <Txt x={0} y={-14} size={11} spacing={0.5}>OFFICIAL SHOEMAKER</Txt>
          <Txt x={0} y={2} size={11} spacing={0.5}>TO THE PRINCESS</Txt>
          <Txt x={0} y={18} size={11} spacing={0.5}>OF POYAIS</Txt>
        </g>
      )}
      <circle cx={34} cy={30} r={9} fill={ink.brick} stroke={k} strokeWidth={w * 0.4} />
    </g>
  );
  const shoe = proud && (
    <g transform="translate(84,-270)">
      <Plate d="M-22,0 L-20,-16 Q-6,-20 4,-12 Q18,-8 24,-2 Q24,6 14,6 L-22,6Z" fill={ink.brick} w={w * 0.7} off={off * 0.4} ht="ht-brick" htOpacity={0.3} />
      <path d="M-24,6 L-26,16 M-20,6 L-20,14" stroke={k} strokeWidth={w * 0.6} strokeLinecap="round" />
      <Plate d="M-4,-14 L6,-14 L6,-6 L-4,-6Z" fill={ink.mustard} w={w * 0.4} off={0} />
    </g>
  );
  const spec: PersonSpec = {
    legs: { color: ink.navy2, ht: "ht-navy" },
    body: { d: SHIRT, color: ink.paper },
    sleeve: { color: ink.paper, cuff: undefined },
    details: (
      <g>
        {/* leather apron (khaki overprinted navy), neck strap, a tool in the pocket */}
        <Plate d={`M-24,${TOP + 26} L24,${TOP + 26} L26,${HIP_Y - 8} L36,-60 Q0,-52 -36,-60 L-26,${HIP_Y - 8}Z`} fill={ink.khaki} w={w} off={off} ht="ht-navy" htOpacity={0.45} />
        <path d={`M-20,${TOP + 26} L-10,${TOP + 2} M20,${TOP + 26} L10,${TOP + 2}`} stroke={k} strokeWidth={w * 0.6} />
        <path d={`M-12,${TOP + 2} Q0,${TOP + 12} 12,${TOP + 2} L6,${TOP + 16} L0,${TOP + 10} L-6,${TOP + 16}Z`} fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
        {!lod && <Limb d={`M14,${HIP_Y - 4} L18,${HIP_Y - 30}`} width={5} color={ink.outline} w={w * 0.4} off={0} />}
      </g>
    ),
    armB,
    armF,
    ex: expression ?? (proud ? "relieved" : "neutral"),
    tilt: proud ? -5 : 0,
    head: (
      <g>
        <ShortHair />
        <Moustache />
        {/* flat cap */}
        <Plate d="M-28,-14 Q-30,-44 0,-46 Q30,-44 36,-22 Q20,-26 6,-22 L-28,-14Z" fill={ink.navy2} w={w} off={off * 0.4} ht="ht-navy" htOpacity={0.4} />
        <Plate d="M6,-24 Q28,-26 44,-16 Q28,-12 4,-16Z" fill={ink.navy2} w={w * 0.7} off={0} />
      </g>
    ),
    held: cert,
    front: shoe,
  };
  return (
    <Wrap x={x} y={y} scale={scale} facing={facing}>
      <Person spec={spec} w={w} off={off} lod={lod} />
    </Wrap>
  );
};

// ===================================================================================== Clerk

export type ClerkProps = Base & {
  /** "stand"; "write" (quill to a ledger at counter height, CLERK_QUILL_AT); "shrug" (palms up); "puzzled" (scratching his head). */
  pose?: "stand" | "write" | "shrug" | "puzzled";
  /** Coat colour: navy2 (London) or brick-free khaki (Paris). Default "navy2". */
  tint?: "navy2" | "khaki";
};

/** Quill nib in "write", clerk-local facing right: a counter top at ≈ y -150 sits just under it. */
export const CLERK_QUILL_AT: Pt = [86, -150];

/** An office clerk of the 1820s: high collar, short coat, spectacles, a quill behind the ear. */
export const Clerk: React.FC<ClerkProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", tint = "navy2", expression }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  let armB = hang(SB, -6);
  let armF = hang(SF, 6);
  let ex: MedExpression = "neutral";
  let tilt = 0;
  let quillInHand = false;
  if (pose === "write") {
    armB = { elbow: [-10, -176], hand: [30, -164], shape: "open", handDeg: 0 };
    armF = { elbow: [50, -180], hand: [CLERK_QUILL_AT[0] - 14, CLERK_QUILL_AT[1] - 18], shape: "grip", handDeg: 30 };
    quillInHand = true;
    tilt = 10;
  } else if (pose === "shrug") {
    armB = { elbow: [-44, -190], hand: [-80, -202], shape: "open", handDeg: 200 };
    armF = { elbow: [44, -190], hand: [80, -202], shape: "open", handDeg: -20 };
    ex = "puzzled";
    tilt = -6;
  } else if (pose === "puzzled") {
    armF = { elbow: [62, -250], hand: [22, -300], shape: "point", handDeg: -150 };
    ex = "puzzled";
    tilt = 6;
  }
  const c = tint === "khaki" ? ink.khaki : ink.navy2;
  const cht = tint === "khaki" ? "ht-khaki" : "ht-navy";
  const quill = (
    <g>
      <path d="M0,0 L-24,-30" stroke={k} strokeWidth={w * 0.5} />
      <Plate d="M-12,-14 Q-32,-26 -40,-54 Q-18,-44 -10,-18Z" fill={ink.paper} w={w * 0.5} off={0} />
    </g>
  );
  const spec: PersonSpec = {
    legs: { color: ink.khaki, ht: "ht-khaki" },
    body: { d: JACKET, color: c, ht: cht },
    sleeve: { color: c, ht: cht, cuff: ink.paper },
    details: (
      <g>
        <Plate d={`M-12,${TOP + 6} L12,${TOP + 6} L12,${HIP_Y - 2} L-12,${HIP_Y - 2}Z`} fill={ink.paper} w={w * 0.6} off={0} ht="ht-khaki" htOpacity={0.3} />
        {!lod && [TOP + 28, TOP + 46, TOP + 64].map((by) => <circle key={by} cx={0} cy={by} r={2.4} fill={k} />)}
        {/* very high collar points and a black stock */}
        <path d={`M-14,${TOP - 16} L-6,${TOP + 4} L-16,${TOP + 2}Z M14,${TOP - 16} L6,${TOP + 4} L16,${TOP + 2}Z`} fill={ink.paper} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
        <Plate d={`M-12,${TOP + 2} L12,${TOP + 2} L10,${TOP + 14} L-10,${TOP + 14}Z`} fill={k} w={w * 0.4} off={0} />
      </g>
    ),
    armB,
    armF,
    ex: expression ?? ex,
    tilt,
    head: (
      <g>
        {/* centre-parted, flattened hair */}
        <path d="M-27,4 Q-32,-30 -2,-32 L0,-22 L2,-32 Q30,-30 27,4 Q24,-16 4,-18 L0,-14 L-4,-18 Q-24,-16 -27,4Z" fill={ink.khaki} stroke={k} strokeWidth={w * 0.4} />
        <Specs w={w} />
        {!quillInHand && <g transform="translate(-22,-6) rotate(-30)">{quill}</g>}
      </g>
    ),
    front: quillInHand ? <g transform={`translate(${CLERK_QUILL_AT[0]},${CLERK_QUILL_AT[1]})`}>{quill}</g> : null,
  };
  return (
    <Wrap x={x} y={y} scale={scale} facing={facing}>
      <Person spec={spec} w={w} off={off} lod={lod} />
    </Wrap>
  );
};

// ===================================================================================== Reporter

export type ReporterProps = Base & {
  /** "stand"; "note" (pencil to notebook); "listen" (notebook ready, head cocked). */
  pose?: "stand" | "note" | "listen";
};

/** A newspaper reporter of 1823: khaki coat, round hat, notebook and pencil. */
export const Reporter: React.FC<ReporterProps> = ({ x, y, scale = 1, facing = "right", pose = "note", expression }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  const writing = pose !== "stand";
  const armB: ArmP = writing ? { elbow: [-14, -184], hand: [24, -200], shape: "grip", handDeg: -40 } : hang(SB, -6);
  const armF: ArmP = writing ? { elbow: [48, -176], hand: [44, -210], shape: "grip", handDeg: -120 } : hang(SF, 6);
  const spec: PersonSpec = {
    legs: { color: ink.navy2, ht: "ht-navy" },
    behind: tails(ink.khaki, "ht-khaki", w, off),
    body: { d: TAILCOAT, color: ink.khaki, ht: "ht-khaki" },
    sleeve: { color: ink.khaki, ht: "ht-khaki", cuff: ink.paper },
    details: (
      <g>
        <Plate d={`M-20,${TOP + 8} L20,${TOP + 8} L22,${HIP_Y - 6} L-22,${HIP_Y - 6}Z`} fill={ink.brick} w={w * 0.6} off={off * 0.3} ht="ht-brick" htOpacity={0.3} />
        <path d={TAILCOAT} fill={ink.khaki} stroke={k} strokeWidth={w} strokeLinejoin="round" />
        <path d={TAILCOAT} fill="url(#ht-khaki)" opacity={0.35} />
        <Cravat w={w} />
      </g>
    ),
    armB,
    armF,
    ex: expression ?? (pose === "listen" ? "puzzled" : "neutral"),
    tilt: pose === "note" ? 9 : pose === "listen" ? -7 : 0,
    head: (
      <g>
        <ShortHair />
        <Whiskers />
        <RoundHat w={w} off={off} color={ink.outline} />
      </g>
    ),
    held: writing && (
      <g transform="translate(28,-210) rotate(-20)">
        <Plate d="M-18,-26 L18,-26 L18,24 L-18,24Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
        {!lod && <path d="M-12,-14 L12,-14 M-12,-4 L12,-4 M-12,6 L6,6" stroke={k} strokeWidth={w * 0.3} opacity={0.6} />}
      </g>
    ),
    front: writing && <Limb d="M44,-212 L30,-240" width={4} color={ink.mustard} w={w * 0.4} off={0} />,
  };
  return (
    <Wrap x={x} y={y} scale={scale} facing={facing}>
      <Person spec={spec} w={w} off={off} lod={lod} />
    </Wrap>
  );
};

