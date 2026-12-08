import React from "react";
import { ink } from "../../kit/palette";
import { titleFont } from "../../kit/fonts";
import { ell, fmt, Limb, Plate, Pt } from "../../kit/figures/shared";
import { MedExpression, ik } from "../../kit/figures/medieval";
import { dirOf, Facing, LegPts, Mug, RIG, TrouserLeg } from "../../kit/figures/pigwar";
import { useInk } from "./lfShared";
import { ArmP, BODICE, Cravat, HIP_Y, hang, JACKET, Neckerchief, Person, PersonSpec, RoundHat, SB, SF, SHIRT, ShortHair, Specs, TAILCOAT, tails, TallHat, TOP } from "./regencyRig";

/**
 * LF02 (The Great Moon Hoax, New York 1835): the people. Same RIG as the LF01 Regency figures (regencyRig.tsx):
 * feet at y = 0, scale 1 ≈ 300 px to the crown (hats extra), the newsboy ≈ 200 px.
 * 1830s dress only: tailcoats, high collars and cravats, top hats and round hats, poke bonnets and
 * leg-of-mutton sleeves. No bowlers (1850s+), no frock-coat Victoriana.
 */

type Base = { x: number; y: number; scale?: number; facing?: Facing; expression?: MedExpression };

const Wrap: React.FC<{ x: number; y: number; scale: number; facing: Facing; children: React.ReactNode }> = ({ x, y, scale, facing, children }) => (
  <g transform={`translate(${x},${y}) scale(${fmt(scale * dirOf(facing))},${fmt(scale)})`}>{children}</g>
);

// ---- shared head-local bits -----------------------------------------------------------------------------------------

const Sideburns: React.FC<{ color?: string; long?: boolean }> = ({ color = ink.outline, long }) => (
  <path d={long ? "M-27,-6 L-19,-6 Q-16,18 -21,30 Q-29,22 -28,6Z M27,-6 L19,-6 Q16,18 21,30 Q29,22 28,6Z" : "M-27,-4 L-20,-4 Q-18,10 -21,18 Q-27,13 -27,3Z M27,-4 L20,-4 Q18,10 21,18 Q27,13 27,3Z"} fill={color} />
);
const CurlyHair: React.FC<{ color?: string }> = ({ color = ink.outline }) => (
  <path
    d="M-28,6 Q-36,-6 -30,-18 Q-34,-32 -20,-36 Q-12,-46 0,-40 Q12,-46 22,-36 Q36,-32 31,-16 Q36,-4 28,6 Q24,-12 12,-18 Q0,-24 -12,-18 Q-24,-12 -28,6Z"
    fill={color}
  />
);
/** Swept-back, high hair with a quiff (Herschel), dark. */
const SweptHair: React.FC<{ color?: string }> = ({ color = ink.outline }) => (
  <path d="M-28,4 Q-34,-26 -14,-38 Q4,-48 22,-40 Q34,-30 28,2 Q26,-16 16,-24 Q2,-30 -10,-26 Q-22,-20 -28,4Z" fill={color} />
);
/** Poe: dark wavy hair heaped on one side, the high forehead left bare. */
const PoeHair: React.FC = () => (
  <path d="M-28,8 Q-38,-10 -30,-26 Q-24,-40 -8,-38 Q-2,-30 -14,-26 Q-24,-18 -24,-4 Q-26,4 -28,8Z M14,-36 Q30,-34 32,-14 Q34,2 28,10 Q26,-10 18,-22Z" fill={ink.outline} />
);
const WhiteHair: React.FC = () => (
  <g>
    <path d="M-29,8 Q-34,-8 -28,-18 Q-24,-8 -24,4Z M29,8 Q34,-8 28,-18 Q24,-8 24,4Z" fill={ink.paper} stroke={ink.outline} strokeWidth={2.4} />
  </g>
);
/** Folded newspaper printer's cap (a square paper hat), head-local. */
const PaperCap: React.FC<{ w: number; off: number }> = ({ w, off }) => (
  <g>
    <Plate d="M-30,-18 L30,-18 L26,-40 L-26,-40Z" fill={ink.paper} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.25} />
    <path d="M-22,-24 L22,-24 M-24,-32 L-8,-32" stroke={ink.outline} strokeWidth={w * 0.25} opacity={0.5} />
  </g>
);
/** An 1830s peaked boy's cap. */
const BoyCap: React.FC<{ w: number; off: number }> = ({ w, off }) => (
  <g>
    <Plate d="M-28,-12 Q-30,-44 0,-46 Q30,-44 30,-14Z" fill={ink.brick} w={w} off={off * 0.4} ht="ht-brick" htOpacity={0.35} />
    <Plate d="M2,-16 Q28,-20 46,-10 Q28,-4 2,-8Z" fill={ink.outline} w={w * 0.6} off={0} />
  </g>
);

/** An open broadsheet held in both hands across the chest (body-local), with a tiny "THE SUN" masthead. */
const HeldPaper: React.FC<{ w: number; off: number; lod: boolean; at?: Pt; rot?: number }> = ({ w, off, lod, at = [26, -184], rot = -4 }) => (
  <g transform={`translate(${at[0]},${at[1]}) rotate(${rot})`}>
    <Plate d="M-60,-46 L0,-50 L60,-46 L58,40 L0,44 L-58,40Z" fill={ink.paper} w={w * 0.75} off={off * 0.4} ht="ht-khaki" htOpacity={0.12} />
    <path d="M0,-50 L0,44" stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.5} />
    {!lod && (
      <g>
        <text x={-30} y={-26} textAnchor="middle" fontFamily={titleFont} fontSize={15} fill={ink.outline}>
          THE SUN
        </text>
        <path d="M-52,-20 L-8,-20" stroke={ink.outline} strokeWidth={1.6} />
        {[-12, -4, 4, 12, 20, 28].map((ly) => (
          <path key={ly} d={`M-52,${ly} L-26,${ly} M-22,${ly} L-8,${ly} M8,${ly - 14} L30,${ly - 14} M34,${ly - 14} L52,${ly - 14}`} stroke={ink.outline} strokeWidth={2} opacity={0.45} />
        ))}
        <path d="M8,22 L52,22 M8,30 L40,30" stroke={ink.outline} strokeWidth={2} opacity={0.45} />
      </g>
    )}
  </g>
);

const Quill: React.FC<{ w: number }> = ({ w }) => (
  <g>
    <path d="M0,0 L-22,-28" stroke={ink.outline} strokeWidth={w * 0.5} />
    <Plate d="M-12,-14 Q-34,-28 -42,-58 Q-18,-46 -10,-18Z" fill={ink.paper} w={w * 0.5} off={0} />
  </g>
);

/** Run legs: a longer stride than the rig's walk, with the back foot kicked up. */
const runLegs = (phase: number): [LegPts, LegPts] => {
  const a = phase * Math.PI * 2;
  const leg = (o: number, hx: number): LegPts => {
    const s = Math.sin(a + o);
    const c = Math.cos(a + o);
    const foot: Pt = [42 * s, c > 0 ? -c * 34 : 0];
    const ankle: Pt = [foot[0] - 2, foot[1] - 12];
    const hip: Pt = [hx, HIP_Y];
    return { hip, knee: ik(hip, ankle, RIG.THIGH, RIG.SHIN, -1), ankle, foot, toe: 1 };
  };
  return [leg(Math.PI, -8), leg(0, 8)];
};

// ===================================================================================== Locke

export type LockePose = "write" | "stand" | "drink" | "gesture";
export type LockeProps = Base & {
  /**
   * "write": quill to paper at a tall slant-top writing desk with an oil lamp (the desk is drawn; set desk=false to
   * supply your own, the nib is at LOCKE_QUILL_AT); "stand"; "drink" (a tankard raised, at the tavern);
   * "gesture" (one hand open, explaining — the confession, or showing off his astronomy).
   */
  pose?: LockePose;
  /** Draw the standing desk + lamp in "write". Default true. */
  desk?: boolean;
  /** Top hat on (outdoors). Default false. */
  hat?: boolean;
  /** 0..1 lamp flicker (write). */
  flicker?: number;
};

export const LOCKE_QUILL_AT: Pt = [92, -168];

/**
 * Richard Adams Locke, 35, reporter at The Sun: an educated Englishman. Dark curly hair, side-whiskers,
 * spectacles, a brick waistcoat under a navy2 tailcoat, white cravat.
 */
export const Locke: React.FC<LockeProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", desk = true, hat = false, flicker = 0, expression }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  let armB: ArmP = hang(SB, -6);
  let armF: ArmP = hang(SF, 6);
  let ex: MedExpression = "neutral";
  let tilt = 0;
  let held: React.ReactNode = null;
  let front: React.ReactNode = null;
  let behindAll: React.ReactNode = null;
  let overAll: React.ReactNode = null;
  if (pose === "write") {
    armB = { elbow: [-6, -178], hand: [40, -176], shape: "open", handDeg: 10 };
    armF = { elbow: [52, -184], hand: [LOCKE_QUILL_AT[0] - 12, LOCKE_QUILL_AT[1] - 16], shape: "grip", handDeg: 30 };
    tilt = 12;
    front = (
      <g transform={`translate(${LOCKE_QUILL_AT[0]},${LOCKE_QUILL_AT[1]})`}>
        <Quill w={w} />
      </g>
    );
    if (desk) {
      const fl = 1 + Math.sin(flicker * Math.PI * 2) * 0.08;
      // the desk stands in front of him (drawn over the legs), the lamp on its back corner
      overAll = (
        <g>
          <Plate d="M18,-150 L176,-176 L176,-160 L22,-134Z" fill={ink.khaki} w={w} off={off * 0.4} ht="ht-khaki" htOpacity={0.5} />
          <Plate d="M22,-134 L176,-160 L176,-90 L22,-90Z" fill={ink.khaki} w={w} off={off * 0.4} ht="ht-navy" htOpacity={0.35} />
          <Limb d="M34,-90 L34,0 M164,-90 L164,0" width={12} color={ink.khaki} w={w * 0.7} off={0} />
          <Limb d="M34,-30 L164,-30" width={7} color={ink.khaki} w={w * 0.6} off={0} />
          {/* the manuscript */}
          <Plate d="M52,-152 L120,-163 L124,-150 L56,-139Z" fill={ink.paper} w={w * 0.5} off={0} />
          {!lod && <path d="M62,-150 L110,-158 M64,-145 L100,-151" stroke={k} strokeWidth={w * 0.25} opacity={0.6} />}
          {/* inkwell */}
          <Plate d="M132,-170 L150,-173 L151,-160 L133,-157Z" fill={k} w={w * 0.5} off={0} />
          {/* oil lamp on the desk's high end */}
          <g transform="translate(160,-176)">
            <circle cy={-56} r={40 * fl} fill={ink.mustard} opacity={0.22} />
            <Plate d="M-14,0 L14,0 L10,-12 L-10,-12Z" fill={ink.mustard} w={w * 0.6} off={0} />
            <Limb d="M0,-12 L0,-30" width={6} color={ink.mustard} w={w * 0.5} off={0} />
            <Plate d={ell(0, -40, 13, 12)} fill={ink.mustard} w={w * 0.6} off={off * 0.3} ht="ht-brick" htOpacity={0.25} />
            <Plate d="M-8,-50 L8,-50 L10,-80 L-10,-80Z" fill={ink.paper} w={w * 0.5} off={0} />
            <path d={`M0,-54 Q${fmt(-5 * fl)},-64 0,${fmt(-72 * fl)} Q${fmt(5 * fl)},-64 0,-54Z`} fill={ink.brick} />
          </g>
        </g>
      );
    }
  } else if (pose === "drink") {
    armF = { elbow: [58, -196], hand: [66, -240], shape: "grip", handDeg: -100 };
    held = <Mug at={[74, -236]} w={w} off={off} foam={false} />;
    tilt = -10;
    ex = "relieved";
  } else if (pose === "gesture") {
    armF = { elbow: [58, -210], hand: [94, -238], shape: "open", handDeg: -30 };
    armB = { elbow: [-40, -186], hand: [-8, -160], shape: "fist" };
    tilt = -4;
    ex = "relieved";
  }
  const spec: PersonSpec = {
    legs: { color: ink.khaki, ht: "ht-khaki" },
    behind: tails(ink.navy2, "ht-navy", w, off),
    body: { d: TAILCOAT, color: ink.navy2, ht: "ht-navy" },
    sleeve: { color: ink.navy2, ht: "ht-navy", cuff: ink.paper },
    details: (
      <g>
        <Plate d={`M-20,${TOP + 8} L20,${TOP + 8} L22,${HIP_Y - 6} L-22,${HIP_Y - 6}Z`} fill={ink.brick} w={w * 0.6} off={off * 0.3} ht="ht-brick" htOpacity={0.3} />
        <path d={TAILCOAT} fill={ink.navy2} stroke={k} strokeWidth={w} strokeLinejoin="round" />
        <path d={TAILCOAT} fill="url(#ht-navy)" opacity={0.35} />
        <Cravat w={w} />
        {!lod && <path d={`M-16,${HIP_Y - 12} L-6,${HIP_Y - 10}`} stroke={ink.mustard} strokeWidth={2.4} />}
      </g>
    ),
    armB,
    armF,
    ex: expression ?? ex,
    tilt,
    head: (
      <g>
        <CurlyHair />
        <Sideburns />
        <Specs w={w} />
        {hat && <TallHat w={w} off={off} />}
      </g>
    ),
    held,
    front,
  };
  return (
    <Wrap x={x} y={y} scale={scale} facing={facing}>
      {behindAll}
      <Person spec={spec} w={w} off={off} lod={lod} />
      {overAll}
    </Wrap>
  );
};

// ===================================================================================== Herschel

export type HerschelPose = "observe" | "read" | "smile" | "sigh";
export type HerschelProps = Base & {
  /**
   * "observe": head up, eye to a short brass eyepiece (stand him at the HerschelTelescope's eyepiece, HERSCHEL_EYE);
   * "read": the pamphlet held open, studying it; "smile": the same, amused; "sigh": hand to brow, weary of the man-bats.
   */
  pose?: HerschelPose;
};

/** Eye position (figure-local, facing right) in "observe": put the telescope's eyepiece here. */
export const HERSCHEL_EYE: Pt = [40, -284];

/**
 * Sir John Herschel at the Cape, 1834–35, aged 43: the most famous astronomer in Britain. Dark swept hair, long
 * side-whiskers, high white collar and black stock, a khaki (nankeen) waistcoat under a navy tailcoat.
 */
export const Herschel: React.FC<HerschelProps> = ({ x, y, scale = 1, facing = "right", pose = "observe", expression }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  let armB: ArmP = hang(SB, -6);
  let armF: ArmP = hang(SF, 6);
  let ex: MedExpression = "neutral";
  let tilt = 0;
  let front: React.ReactNode = null;
  let headExtra: React.ReactNode = null;
  if (pose === "observe") {
    armF = { elbow: [52, -238], hand: [40, -272], shape: "grip", handDeg: -60 };
    armB = { elbow: [-40, -186], hand: [-10, -160], shape: "fist" };
    tilt = -10;
    ex = "stern";
    headExtra = (
      <g transform="translate(10,-2) rotate(-28)">
        <Limb d="M4,0 L40,0" width={9} color={ink.navy2} w={w * 0.6} off={off * 0.3} />
        <Limb d="M4,0 L10,0" width={13} color={ink.mustard} w={w * 0.6} off={0} />
        <Limb d="M36,0 L46,0" width={14} color={ink.mustard} w={w * 0.6} off={0} />
      </g>
    );
  } else if (pose === "read" || pose === "smile") {
    armB = { elbow: [-20, -176], hand: [6, -192], shape: "grip", handDeg: -20 };
    armF = { elbow: [44, -170], hand: [62, -194], shape: "grip", handDeg: -160 };
    tilt = 10;
    ex = pose === "smile" ? "relieved" : "puzzled";
    front = (
      <g transform="translate(34,-206) rotate(-10)">
        <Plate d="M-34,-40 L34,-40 L34,40 L-34,40Z" fill={ink.paper} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.12} />
        {!lod && (
          <g>
            <text x={0} y={-22} textAnchor="middle" fontFamily={titleFont} fontSize={10} fill={ink.outline}>
              GREAT
            </text>
            <text x={0} y={-10} textAnchor="middle" fontFamily={titleFont} fontSize={10} fill={ink.outline}>
              DISCOVERIES
            </text>
            <circle cx={0} cy={10} r={10} fill={ink.navy2} stroke={k} strokeWidth={w * 0.3} />
            <path d="M-24,28 L24,28 M-24,34 L16,34" stroke={k} strokeWidth={1.6} opacity={0.5} />
          </g>
        )}
      </g>
    );
  } else if (pose === "sigh") {
    armF = { elbow: [60, -232], hand: [16, -284], shape: "open", handDeg: 190 };
    tilt = 8;
    ex = "weary";
  }
  const spec: PersonSpec = {
    legs: { color: ink.khaki, ht: "ht-khaki" },
    behind: tails(ink.navy, "ht-navy", w, off),
    body: { d: TAILCOAT, color: ink.navy, ht: "ht-navy" },
    sleeve: { color: ink.navy, ht: "ht-navy", cuff: ink.paper },
    details: (
      <g>
        <Plate d={`M-20,${TOP + 8} L20,${TOP + 8} L22,${HIP_Y - 6} L-22,${HIP_Y - 6}Z`} fill={ink.mustard} w={w * 0.6} off={off * 0.3} ht="ht-khaki" htOpacity={0.5} />
        <path d={TAILCOAT} fill={ink.navy} stroke={k} strokeWidth={w} strokeLinejoin="round" />
        <path d={TAILCOAT} fill="url(#ht-navy)" opacity={0.35} />
        {/* very high collar points, black stock */}
        <path d={`M-15,${TOP - 18} L-6,${TOP + 4} L-17,${TOP + 2}Z M15,${TOP - 18} L6,${TOP + 4} L17,${TOP + 2}Z`} fill={ink.paper} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
        <Plate d={`M-13,${TOP + 2} L13,${TOP + 2} L10,${TOP + 16} L-10,${TOP + 16}Z`} fill={k} w={w * 0.4} off={0} />
      </g>
    ),
    armB,
    armF,
    ex: expression ?? ex,
    tilt,
    head: (
      <g>
        <SweptHair />
        <Sideburns long />
        {headExtra}
      </g>
    ),
    front,
  };
  return (
    <Wrap x={x} y={y} scale={scale} facing={facing}>
      <Person spec={spec} w={w} off={off} lod={lod} />
    </Wrap>
  );
};

// ===================================================================================== BenDay

export type BenDayProps = Base & {
  /** "press": both hands on a press bar at BENDAY_GRIP, leaning into the pull; "stand": proud, thumbs in his waistcoat. */
  pose?: "press" | "stand";
};

/** Hands in "press" (figure-local, facing right): put the HandPress bar end here. */
export const BENDAY_GRIP: Pt = [100, -214];

/**
 * Benjamin Day, 25, printer and founder of The Sun (1833): shirt sleeves, mustard waistcoat, ink-stained printer's
 * apron, a folded-paper printer's cap. Young, clean-shaven, sandy (khaki) hair.
 */
export const BenDay: React.FC<BenDayProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", expression }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  const press = pose === "press";
  const armB: ArmP = press ? { elbow: [44, -214], hand: [BENDAY_GRIP[0] - 14, BENDAY_GRIP[1] + 4], shape: "grip", handDeg: 10 } : { elbow: [-44, -196], hand: [-16, -214], shape: "fist" };
  const armF: ArmP = press ? { elbow: [64, -204], hand: BENDAY_GRIP, shape: "grip", handDeg: 10 } : { elbow: [44, -196], hand: [16, -214], shape: "fist", handDeg: 180 };
  const spec: PersonSpec = {
    legs: { color: ink.navy2, ht: "ht-navy", mode: press ? "wide" : "stand" },
    body: { d: SHIRT, color: ink.paper },
    sleeve: { color: ink.paper },
    details: (
      <g>
        <Plate d={`M-26,${TOP + 4} L-8,${TOP + 4} L-4,${HIP_Y + 2} L-28,${HIP_Y + 2}Z M26,${TOP + 4} L8,${TOP + 4} L4,${HIP_Y + 2} L28,${HIP_Y + 2}Z`} fill={ink.mustard} w={w * 0.6} off={off * 0.3} ht="ht-khaki" htOpacity={0.3} />
        {/* printer's apron, ink-smudged */}
        <Plate d={`M-24,${TOP + 40} L24,${TOP + 40} L30,${HIP_Y} L36,-50 Q0,-44 -36,-50 L-30,${HIP_Y}Z`} fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.35} />
        {!lod && <path d="M-14,-120 q6,-4 10,2 M10,-90 q8,-2 10,4 M-20,-76 q4,4 10,0" stroke={k} strokeWidth={w * 0.6} fill="none" opacity={0.7} />}
        <Neckerchief w={w} color={ink.navy2} />
      </g>
    ),
    armB,
    armF,
    ex: expression ?? (press ? "strain" : "neutral"),
    tilt: press ? 8 : -3,
    head: (
      <g>
        <ShortHair color={ink.khaki} />
        <PaperCap w={w} off={off} />
      </g>
    ),
  };
  return (
    <Wrap x={x} y={y} scale={scale} facing={facing}>
      <g transform={press ? "rotate(6 0 -10)" : undefined}>
        <Person spec={spec} w={w} off={off} lod={lod} />
      </g>
    </Wrap>
  );
};

// ===================================================================================== Poe

export type PoeProps = Base & {
  /** "write": quill raised over a sheet held on a board; "glower": arms folded, scowling. */
  pose?: "write" | "glower";
  /** 1844 Poe wears a moustache; in 1835 he was clean-shaven. Default false. */
  moustache?: boolean;
};

/**
 * Edgar Allan Poe in 1835, aged 26, at the Southern Literary Messenger: black tailcoat and black stock, white
 * shirt, dark wavy hair heaped to one side over a high bare forehead. Brooding, never comic.
 */
export const Poe: React.FC<PoeProps> = ({ x, y, scale = 1, facing = "right", pose = "glower", moustache = false, expression }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  const glower = pose === "glower";
  const armB: ArmP = glower ? { elbow: [-36, -176], hand: [24, -190], shape: "fist", handDeg: 0 } : { elbow: [-10, -176], hand: [26, -186], shape: "grip", handDeg: -30 };
  const armF: ArmP = glower ? { elbow: [40, -178], hand: [-18, -196], shape: "fist", handDeg: 180 } : { elbow: [58, -206], hand: [70, -244], shape: "grip", handDeg: -50 };
  const spec: PersonSpec = {
    legs: { color: ink.outline },
    behind: tails(ink.outline, undefined, w, off),
    body: { d: TAILCOAT, color: ink.outline },
    sleeve: { color: ink.outline, cuff: ink.paper },
    details: (
      <g>
        <Plate d={`M-16,${TOP + 6} L16,${TOP + 6} L18,${HIP_Y - 6} L-18,${HIP_Y - 6}Z`} fill={ink.paper} w={w * 0.6} off={0} />
        <path d={TAILCOAT} fill={ink.outline} stroke={k} strokeWidth={w} strokeLinejoin="round" />
        {/* lapel edges picked out so the black coat reads */}
        <path d={`M-12,${TOP + 34} L-22,${HIP_Y - 8} M12,${TOP + 34} L22,${HIP_Y - 8}`} stroke={ink.navy2} strokeWidth={w * 0.7} />
        <Plate d={`M-14,${TOP - 2} L14,${TOP - 2} L10,${TOP + 16} L-10,${TOP + 16}Z`} fill={k} w={w * 0.4} off={0} />
        <path d={`M-14,${TOP - 10} L-6,${TOP + 2} L-15,${TOP}Z M14,${TOP - 10} L6,${TOP + 2} L15,${TOP}Z`} fill={ink.paper} stroke={k} strokeWidth={w * 0.4} />
      </g>
    ),
    armB,
    armF,
    ex: expression ?? (glower ? "stern" : "neutral"),
    tilt: glower ? -6 : 8,
    head: (
      <g>
        <PoeHair />
        {moustache && <path d="M-10,14 Q0,10 12,14 Q14,19 8,18 Q0,16 -8,19 Q-12,18 -10,14Z" fill={k} />}
        {glower && !lod && <path d="M-22,-10 L-4,-6 M4,-6 L22,-10" stroke={k} strokeWidth={w * 0.9} strokeLinecap="round" />}
      </g>
    ),
    held: !glower && (
      <g transform="translate(30,-196) rotate(-14)">
        <Plate d="M-30,-36 L30,-36 L30,36 L-30,36Z" fill={ink.khaki} w={w * 0.7} off={off * 0.4} />
        <Plate d="M-24,-30 L24,-30 L24,30 L-24,30Z" fill={ink.paper} w={w * 0.4} off={0} />
        {!lod && <path d="M-18,-18 L18,-18 M-18,-8 L18,-8 M-18,2 L10,2" stroke={k} strokeWidth={w * 0.3} opacity={0.6} />}
      </g>
    ),
    front: !glower && (
      <g transform="translate(74,-240) rotate(20)">
        <Quill w={w} />
      </g>
    ),
  };
  return (
    <Wrap x={x} y={y} scale={scale} facing={facing}>
      <Person spec={spec} w={w} off={off} lod={lod} />
    </Wrap>
  );
};

// ===================================================================================== Newsboy

export type NewsboyProps = Base & {
  /** "shout": standing, one paper held high, mouth open; "run": mid-stride, paper waving (loop with `phase`). */
  pose?: "shout" | "run";
  /** 0..1 loop: run cycle / shout bob. Use (frame / 18) % 1 for a run. */
  phase?: number;
};

const BOY = 0.68;

/** A New York newsboy of 1835 (≈ 2/3 adult height): peaked cap, patched khaki jacket, a bundle of Suns under one arm. */
export const Newsboy: React.FC<NewsboyProps> = ({ x, y, scale = 1, facing = "right", pose = "shout", phase = 0, expression }) => {
  const s = scale * BOY;
  const { w, off, lod } = useInk(s);
  const k = ink.outline;
  const a = phase * Math.PI * 2;
  const run = pose === "run";
  const bob = run ? -Math.abs(Math.sin(a)) * 10 : Math.sin(a) * 3;
  const legs = run ? runLegs(phase) : null;
  const armF: ArmP = run
    ? { elbow: [50, -264], hand: [70, -318 + Math.sin(a) * 8], shape: "grip", handDeg: -80 }
    : { elbow: [44, -276], hand: [36, -334], shape: "grip", handDeg: -90 };
  const armB: ArmP = { elbow: [-40, -196], hand: [-20, -178], shape: "grip", handDeg: 40 };
  const raisedPaper = (
    <g transform={`translate(${fmt(armF.hand[0] + 8)},${fmt(armF.hand[1] - 18)}) rotate(${fmt(run ? 10 + Math.sin(a) * 8 : 6)})`}>
      <Plate d="M-26,-30 L26,-30 L24,30 L-24,28Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} ht="ht-khaki" htOpacity={0.12} />
      {!lod && (
        <g>
          <text x={0} y={-12} textAnchor="middle" fontFamily={titleFont} fontSize={13} fill={k}>
            SUN
          </text>
          <path d="M-18,0 L18,0 M-18,8 L18,8 M-18,16 L10,16" stroke={k} strokeWidth={2} opacity={0.5} />
        </g>
      )}
    </g>
  );
  const bundle = (
    <g transform="translate(-34,-196) rotate(-8)">
      <Plate d="M-30,-22 L30,-22 L30,22 L-30,22Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} ht="ht-khaki" htOpacity={0.2} />
      {!lod && <path d="M-30,-10 L30,-10 M-30,0 L30,0 M-30,10 L30,10" stroke={k} strokeWidth={w * 0.25} opacity={0.6} />}
      <path d="M-6,-22 L-6,22" stroke={ink.brick} strokeWidth={4} />
    </g>
  );
  const spec: PersonSpec = {
    legs: run ? undefined : { color: ink.navy2, ht: "ht-navy" },
    behind: legs && (
      <g>
        <TrouserLeg l={legs[0]} width={22} color={ink.navy2} ht="ht-navy" w={w} off={off} />
        <TrouserLeg l={legs[1]} width={22} color={ink.navy2} ht="ht-navy" w={w} off={off} />
      </g>
    ),
    body: { d: JACKET, color: ink.khaki, ht: "ht-khaki" },
    sleeve: { color: ink.khaki, ht: "ht-khaki", cuff: undefined },
    details: (
      <g>
        <Plate d={`M-12,${TOP + 6} L12,${TOP + 6} L13,${HIP_Y + 4} L-13,${HIP_Y + 4}Z`} fill={ink.paper} w={w * 0.5} off={0} />
        {!lod && <Plate d={`M14,${TOP + 50} L28,${TOP + 48} L29,${TOP + 64} L15,${TOP + 66}Z`} fill={ink.brick} w={w * 0.5} off={0} />}
        <Neckerchief w={w} color={ink.navy2} />
      </g>
    ),
    armB,
    armF,
    ex: expression ?? "dazed",
    tilt: run ? 8 : -8,
    head: (
      <g>
        <ShortHair color={ink.brick} />
        <BoyCap w={w} off={off} />
      </g>
    ),
    held: bundle,
    front: raisedPaper,
    headScale: 1.28,
    headDy: -6,
  };
  return (
    <Wrap x={x} y={y + bob * s} scale={s} facing={facing}>
      <g transform={run ? "rotate(8 0 -60)" : undefined}>
        <Person spec={spec} w={w} off={off} lod={lod} />
      </g>
    </Wrap>
  );
};

// ===================================================================================== Reader1835

export type ReaderVariant = "man" | "woman" | "gent";
export type ReaderPose = "read" | "point" | "gasp";
export type Reader1835Props = Base & {
  /** "man": working man (khaki jacket, round hat); "woman": poke bonnet, pelerine, leg-of-mutton sleeves; "gent": tailcoat, top hat. */
  variant?: ReaderVariant;
  /** "read": a Sun held open; "point": paper in one hand, pointing up (at the Moon); "gasp": hand to cheek, paper lowered. */
  pose?: ReaderPose;
  /** Coat / gown colour override to tell a crowd apart. */
  tint?: "navy" | "navy2" | "brick" | "khaki";
};

const TINT: Record<"navy" | "navy2" | "brick" | "khaki", { c: string; ht: string }> = {
  navy: { c: ink.navy, ht: "ht-navy" },
  navy2: { c: ink.navy2, ht: "ht-navy" },
  brick: { c: ink.brick, ht: "ht-brick" },
  khaki: { c: ink.khaki, ht: "ht-khaki" },
};

/** A New York reader of 1835 with a copy of The Sun. */
export const Reader1835: React.FC<Reader1835Props> = ({ x, y, scale = 1, facing = "right", variant = "gent", pose = "read", tint, expression }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  const woman = variant === "woman";
  const def = variant === "man" ? "khaki" : woman ? "navy2" : "navy";
  const t = TINT[tint ?? def];
  let armB: ArmP = hang(SB, -6);
  let armF: ArmP = hang(SF, 6);
  let ex: MedExpression = "neutral";
  let tilt = 0;
  let held: React.ReactNode = null;
  let front: React.ReactNode = null;
  if (pose === "read") {
    armB = { elbow: [-30, -164], hand: [-28, -190], shape: "grip", handDeg: -80 };
    armF = { elbow: [60, -160], hand: [82, -190], shape: "grip", handDeg: -100 };
    tilt = 12;
    ex = "puzzled";
    front = <HeldPaper w={w} off={off} lod={lod} />;
  } else if (pose === "point") {
    armB = { elbow: [-36, -184], hand: [-10, -170], shape: "grip", handDeg: 30 };
    armF = { elbow: [56, -270], hand: [78, -336], shape: "point", handDeg: -72 };
    tilt = -10;
    ex = "dazed";
    held = <HeldPaper w={w} off={off} lod={lod} at={[-14, -170]} rot={-20} />;
  } else if (pose === "gasp") {
    armF = { elbow: [58, -228], hand: [24, -262], shape: "open", handDeg: 170 };
    armB = { elbow: [-40, -186], hand: [-34, -150], shape: "grip", handDeg: 80 };
    tilt = -6;
    ex = "dazed";
    held = <HeldPaper w={w} off={off} lod={lod} at={[-44, -134]} rot={-78} />;
  }
  let spec: PersonSpec;
  if (woman) {
    spec = {
      dress: { color: t.c, ht: t.ht },
      body: { d: BODICE, color: t.c, ht: t.ht },
      sleeve: { color: t.c, ht: t.ht, cuff: ink.paper },
      details: (
        <g>
          {/* pelerine (short shoulder cape) with a lace edge */}
          <Plate d={`M-40,${TOP + 10} Q0,${TOP - 10} 40,${TOP + 10} Q42,${TOP + 34} 26,${TOP + 44} Q0,${TOP + 54} -26,${TOP + 44} Q-42,${TOP + 34} -40,${TOP + 10}Z`} fill={ink.paper} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.2} />
          {!lod && <path d={`M-30,${TOP + 42} Q0,${TOP + 56} 30,${TOP + 42}`} stroke={k} strokeWidth={w * 0.3} strokeDasharray="3 4" fill="none" />}
          {/* leg-of-mutton puffs */}
          <Plate d={ell(SF[0] + 10, SF[1] + 18, 18, 24)} fill={t.c} w={w * 0.8} off={off * 0.4} ht={t.ht} htOpacity={0.35} />
          <Plate d={ell(SB[0] - 10, SB[1] + 18, 18, 24)} fill={t.c} w={w * 0.8} off={off * 0.4} ht={t.ht} htOpacity={0.35} />
          {/* belt */}
          <Plate d={`M-30,${HIP_Y - 30} L30,${HIP_Y - 30} L30,${HIP_Y - 22} L-30,${HIP_Y - 22}Z`} fill={ink.mustard} w={w * 0.5} off={0} />
        </g>
      ),
      armB,
      armF,
      ex: expression ?? ex,
      tilt,
      headUnder: (
        // poke bonnet: the deep brim framing the face from behind, and its crown
        <g>
          <Plate d="M-44,12 Q-50,-40 -20,-58 Q10,-70 38,-52 Q54,-30 46,14 Q40,0 30,-4 Q0,-12 -30,-4 Q-40,0 -44,12Z" fill={ink.mustard} w={w} off={off * 0.5} ht="ht-khaki" htOpacity={0.4} />
        </g>
      ),
      head: (
        <g>
          <path d="M-24,-6 Q-26,-24 0,-26 Q26,-24 24,-6 Q14,-16 0,-16 Q-14,-16 -24,-6Z" fill={ink.outline} />
          <path d="M-40,2 Q-44,-38 -16,-52 Q12,-62 36,-46 Q48,-26 42,4" fill="none" stroke={k} strokeWidth={w * 0.6} />
          <path d="M-36,-24 Q0,-46 38,-24" fill="none" stroke={ink.brick} strokeWidth={7} />
          {/* ribbon bow under the chin */}
          <path d="M-30,-2 Q-24,26 -6,36 M30,-2 Q24,26 6,36" stroke={ink.brick} strokeWidth={5} fill="none" />
          <path d="M0,36 L-14,30 L-14,44Z M0,36 L14,30 L14,44Z" fill={ink.brick} stroke={k} strokeWidth={w * 0.3} />
        </g>
      ),
      held,
      front,
    };
  } else {
    const gent = variant === "gent";
    spec = {
      legs: { color: gent ? ink.khaki : ink.navy2, ht: gent ? "ht-khaki" : "ht-navy" },
      behind: gent ? tails(t.c, t.ht, w, off) : null,
      body: gent ? { d: TAILCOAT, color: t.c, ht: t.ht } : { d: JACKET, color: t.c, ht: t.ht },
      sleeve: { color: t.c, ht: t.ht, cuff: ink.paper },
      details: gent ? (
        <g>
          <Plate d={`M-20,${TOP + 8} L20,${TOP + 8} L22,${HIP_Y - 6} L-22,${HIP_Y - 6}Z`} fill={t.c === ink.brick ? ink.mustard : ink.paper} w={w * 0.6} off={off * 0.3} />
          <path d={TAILCOAT} fill={t.c} stroke={k} strokeWidth={w} strokeLinejoin="round" />
          <path d={TAILCOAT} fill={`url(#${t.ht})`} opacity={0.35} />
          <Cravat w={w} />
        </g>
      ) : (
        <g>
          <Plate d={`M-12,${TOP + 6} L12,${TOP + 6} L13,${HIP_Y - 2} L-13,${HIP_Y - 2}Z`} fill={ink.brick} w={w * 0.7} off={off * 0.3} ht="ht-brick" htOpacity={0.3} />
          <Neckerchief w={w} color={ink.navy2} />
        </g>
      ),
      armB,
      armF,
      ex: expression ?? ex,
      tilt,
      head: (
        <g>
          <ShortHair color={gent ? ink.outline : ink.khaki} />
          {gent ? <Sideburns /> : null}
          {gent ? <TallHat w={w} off={off} color={t.c === ink.navy ? ink.outline : ink.navy} /> : <RoundHat w={w} off={off} color={ink.navy} />}
        </g>
      ),
      held,
      front,
    };
  }
  return (
    <Wrap x={x} y={y} scale={scale} facing={facing}>
      <Person spec={spec} w={w} off={off} lod={lod} />
    </Wrap>
  );
};

// ===================================================================================== Professor

export type ProfessorProps = Base & {
  /** "stand"; "knock" (rapping on a door at PROF_KNOCK_AT); "shrug" (sent away again). */
  pose?: "stand" | "knock" | "shrug";
  /** Two looks so a pair reads as two people: 0 tall-hatted, spectacles, white hair; 1 round-hatted, grey whiskers, khaki coat. */
  variant?: 0 | 1;
};

/** Knuckles in "knock" (figure-local, facing right): a door face at x ≈ 96 fits. */
export const PROF_KNOCK_AT: Pt = [92, -236];

/** A Yale professor of 1835 (the "story goes" visit): black or khaki tailcoat, white hair, spectacles, top hat or round hat. */
export const Professor: React.FC<ProfessorProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", variant = 0, expression }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  const c = variant === 0 ? ink.outline : ink.khaki;
  const ht = variant === 0 ? undefined : "ht-khaki";
  let armB: ArmP = hang(SB, -6);
  let armF: ArmP = hang(SF, 6);
  let ex: MedExpression = variant === 0 ? "stern" : "neutral";
  let tilt = 0;
  if (pose === "knock") {
    armF = { elbow: [60, -214], hand: PROF_KNOCK_AT, shape: "fist", handDeg: -20 };
    tilt = 4;
  } else if (pose === "shrug") {
    armB = { elbow: [-44, -190], hand: [-80, -202], shape: "open", handDeg: 200 };
    armF = { elbow: [44, -190], hand: [80, -202], shape: "open", handDeg: -20 };
    ex = "puzzled";
    tilt = -6;
  }
  // a walking cane in the back hand (stand / knock)
  const cane = pose !== "shrug" && (
    <g>
      <Limb d={`M${armB.hand[0] - 2},${armB.hand[1] - 4} L${armB.hand[0] - 10},0`} width={5} color={ink.khaki} w={w * 0.5} off={0} />
    </g>
  );
  const spec: PersonSpec = {
    legs: { color: variant === 0 ? ink.khaki : ink.navy2, ht: variant === 0 ? "ht-khaki" : "ht-navy" },
    behind: (
      <g>
        {tails(c, ht, w, off)}
        {cane}
      </g>
    ),
    body: { d: TAILCOAT, color: c, ht },
    sleeve: { color: c, ht, cuff: ink.paper },
    details: (
      <g>
        <Plate d={`M-20,${TOP + 8} L20,${TOP + 8} L22,${HIP_Y - 6} L-22,${HIP_Y - 6}Z`} fill={variant === 0 ? ink.paper : ink.brick} w={w * 0.6} off={off * 0.3} />
        <path d={TAILCOAT} fill={c} stroke={k} strokeWidth={w} strokeLinejoin="round" />
        {ht && <path d={TAILCOAT} fill={`url(#${ht})`} opacity={0.35} />}
        {variant === 0 && <path d={`M-12,${TOP + 34} L-22,${HIP_Y - 8} M12,${TOP + 34} L22,${HIP_Y - 8}`} stroke={ink.navy2} strokeWidth={w * 0.7} />}
        <Cravat w={w} />
      </g>
    ),
    armB,
    armF,
    ex: expression ?? ex,
    tilt,
    head: (
      <g>
        <WhiteHair />
        {variant === 1 && <Sideburns long color={ink.paper} />}
        {variant === 0 && <Specs w={w} />}
        {variant === 0 ? <TallHat w={w} off={off} /> : <RoundHat w={w} off={off} color={ink.outline} />}
      </g>
    ),
  };
  return (
    <Wrap x={x} y={y} scale={scale} facing={facing}>
      <Person spec={spec} w={w} off={off} lod={lod} />
    </Wrap>
  );
};
