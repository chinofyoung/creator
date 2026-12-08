import React from "react";
import { ink } from "../palette";
import { titleFont } from "../fonts";
import { ell, fmt, offFor, Plate, Pt, rot, strokeFor, useFigureId, useScreenScale, Limb } from "./shared";
import { add, Arm, ArmSpec, Hand, Leg, LegSpec, Motion, Sparkle, useLn } from "./human";

export type GentlemanVariant = "lustig" | "dealer" | "poisson";
export type GentlemanPose = "stand" | "tipHat" | "point" | "shush" | "whisper" | "readPaper" | "sit" | "wave" | "hideFace" | "run";
export type GentlemanExpression = "neutral" | "wink" | "smug" | "eager" | "greedy" | "embarrassed" | "shocked";
export type DealerTint = "khaki" | "brick" | "navy2";

export type GentlemanProps = {
  /** Foot centre (ground point between the shoes), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = hero size, about 340 px tall to the hat crown. */
  scale?: number;
  /** Which way the action points (pointing arm, wink side, seated legs, run). Default "right". */
  facing?: "left" | "right";
  /** "lustig" = the con man; "dealer" = a bowler-hatted scrap dealer; "poisson" = André Poisson. */
  variant?: GentlemanVariant;
  pose?: GentlemanPose;
  expression?: GentlemanExpression;
  /** Dealer jacket colour, for telling the dealers apart. Default "khaki". */
  tint?: DealerTint;
  /** Lustig's cane (only drawn in poses with a free hand). Default true for Lustig. */
  cane?: boolean;
  /** "sit": draw the café chair. Default true. */
  chair?: boolean;
  /** "readPaper": optional headline printed on the front page. */
  headline?: string;
};

type Build = {
  hipY: number;
  hipX: number;
  shY: number;
  shX: number;
  head: Pt;
  rx: number;
  ry: number;
  armW: number;
  legW: number;
  footX: number;
  kneeY: number;
};

const BUILDS: Record<GentlemanVariant, Build> = {
  lustig: { hipY: -140, hipX: 14, shY: -206, shX: 38, head: [0, -268], rx: 34, ry: 41, armW: 23, legW: 25, footX: 16, kneeY: -72 },
  dealer: { hipY: -134, hipX: 18, shY: -202, shX: 45, head: [0, -257], rx: 39, ry: 38, armW: 27, legW: 30, footX: 19, kneeY: -70 },
  poisson: { hipY: -106, hipX: 22, shY: -190, shX: 50, head: [0, -241], rx: 42, ry: 38, armW: 28, legW: 32, footX: 23, kneeY: -54 },
};

type HatState = "on" | "tip" | "face";
type Spec = {
  lean: number;
  drop: number;
  headRot: number;
  headDy: number;
  legB: LegSpec;
  legF: LegSpec;
  armB: ArmSpec;
  armF: ArmSpec;
  armBTop?: boolean;
  armFTop?: boolean;
  hat: HatState;
  cane?: "B" | "F";
  paper?: boolean;
  chair?: boolean;
  wave?: boolean;
  run?: boolean;
  sweat?: boolean;
};

const SEAT_Y = -96;
/** Head-local brim position of the hat (at rest), as a fraction of the head's ry. */
const HAT_Y = 0.6;

/** Where a hat-local point ends up, head-local, for a given hat state. */
const hatXform = (st: HatState, b: Build, tilt: number) => {
  const k = b.rx / 32;
  if (st === "tip") return { t: [22, -b.ry * HAT_Y - 46] as Pt, r: -26, k };
  if (st === "face") return { t: [0, 10] as Pt, r: -4, k: k * 1.1 };
  return { t: [0, -b.ry * HAT_Y] as Pt, r: tilt, k };
};
const hatPoint = (st: HatState, b: Build, tilt: number, p: Pt): Pt => {
  const x = hatXform(st, b, tilt);
  return add(x.t, rot([p[0] * x.k, p[1] * x.k], x.r));
};

const spec = (pose: GentlemanPose, b: Build, v: GentlemanVariant, tilt: number): Spec => {
  const SB: Pt = [-b.shX, b.shY];
  const SF: Pt = [b.shX, b.shY];
  const H = b.head;
  const legs = (): [LegSpec, LegSpec] => [
    { hip: [-b.hipX, b.hipY], knee: [-b.footX - 1, b.kneeY], foot: [-b.footX, 0] },
    { hip: [b.hipX, b.hipY], knee: [b.footX + 1, b.kneeY], foot: [b.footX, 0] },
  ];
  const [legB, legF] = legs();
  const down = (s: Pt, dir: number): ArmSpec => ({ elbow: add(s, [dir * 10, 44]), hand: add(s, [dir * 9, 86]) });
  const caneArm = (s: Pt, dir: number): ArmSpec => ({ elbow: add(s, [dir * 14, 44]), hand: add(s, [dir * 20, 84]), shape: "grip" });
  const lustig = v === "lustig";
  switch (pose) {
    case "tipHat": {
      const hr = 4;
      const hand = add(H, rot(hatPoint("tip", b, tilt, [50, -3]), hr));
      return {
        lean: 2,
        drop: 0,
        headRot: hr,
        headDy: 0,
        legB,
        legF: { ...legF, foot: [b.footX + 6, 0], knee: [b.footX + 5, b.kneeY] },
        armB: lustig ? caneArm(SB, -1) : down(SB, -1),
        armF: { elbow: add(SF, [54, -30]), hand, shape: "grip", handDeg: -80 },
        armFTop: true,
        hat: "tip",
        cane: lustig ? "B" : undefined,
      };
    }
    case "point":
      return {
        lean: -2,
        drop: 0,
        headRot: 3,
        headDy: 0,
        legB,
        legF,
        armB: { elbow: add(SB, [-34, 40]), hand: [-b.hipX - 18, b.hipY - 12], shape: "fist" },
        armF: { elbow: add(SF, [42, 10]), hand: add(SF, [94, 2]), shape: "point" },
        hat: "on",
      };
    case "shush":
      return {
        lean: 0,
        drop: 0,
        headRot: 0,
        headDy: 0,
        legB,
        legF,
        armB: lustig ? caneArm(SB, -1) : down(SB, -1),
        armF: { elbow: add(SF, [22, 52]), hand: add(H, [12, 50]), shape: "up", handDeg: -92 },
        armFTop: true,
        hat: "on",
        cane: lustig ? "B" : undefined,
      };
    case "whisper":
      return {
        lean: 7,
        drop: 0,
        headRot: 8,
        headDy: 0,
        legB,
        legF,
        armB: { elbow: add(SB, [-6, 44]), hand: add(SB, [6, 84]) },
        armF: { elbow: add(SF, [34, 50]), hand: add(H, [42, 32]), shape: "cup", handDeg: -80 },
        armFTop: true,
        hat: "on",
      };
    case "readPaper":
      return {
        lean: 0,
        drop: 0,
        headRot: 0,
        headDy: 0,
        legB,
        legF,
        armB: { elbow: add(SB, [-26, 50]), hand: [-100, H[1] + 64], shape: "grip", handDeg: -90 },
        armF: { elbow: add(SF, [26, 50]), hand: [100, H[1] + 64], shape: "grip", handDeg: -90 },
        hat: "on",
        paper: true,
      };
    case "sit": {
      const drop = SEAT_Y - 8 - b.hipY;
      return {
        lean: 0,
        drop,
        headRot: 0,
        headDy: 0,
        legB: { hip: [-6, SEAT_Y - 10], knee: [56, SEAT_Y - 8], foot: [60, 0], toe: 1 },
        legF: { hip: [10, SEAT_Y - 6], knee: [72, SEAT_Y - 4], foot: [78, 0], toe: 1 },
        armB: { elbow: add(SB, [2, 46]), hand: [44, SEAT_Y - 14 - drop], shape: "fist" },
        armF: { elbow: add(SF, [16, 44]), hand: [70, SEAT_Y - 10 - drop], shape: "fist" },
        armBTop: true,
        armFTop: true,
        hat: "on",
        chair: true,
      };
    }
    case "wave":
      return {
        lean: -2,
        drop: 0,
        headRot: 4,
        headDy: 0,
        legB,
        legF,
        armB: lustig ? caneArm(SB, -1) : down(SB, -1),
        armF: { elbow: add(SF, [46, -26]), hand: add(SF, [56, -90]), shape: "open" },
        hat: "on",
        cane: lustig ? "B" : undefined,
        wave: true,
      };
    case "hideFace": {
      const hr = 6;
      const hp = (p: Pt) => add(add(H, [0, 8]), rot(hatPoint("face", b, tilt, p), hr));
      return {
        lean: 4,
        drop: 8,
        headRot: hr,
        headDy: 8,
        legB: { ...legB, knee: [-b.footX + 4, b.kneeY], foot: [-b.footX + 6, 0] },
        legF: { ...legF, knee: [b.footX - 4, b.kneeY], foot: [b.footX - 6, 0] },
        armB: { elbow: add(SB, [-12, 50]), hand: hp([-40, -4]), shape: "grip", handDeg: -60 },
        armF: { elbow: add(SF, [12, 50]), hand: hp([40, -4]), shape: "grip", handDeg: -120 },
        armBTop: true,
        armFTop: true,
        hat: "face",
        sweat: true,
      };
    }
    case "run":
      return {
        lean: 10,
        drop: 4,
        headRot: 4,
        headDy: 0,
        legB: { hip: [-b.hipX, b.hipY], knee: [-44, b.kneeY + 4], foot: [-84, -36], toe: 1 },
        legF: { hip: [b.hipX, b.hipY], knee: [56, b.kneeY - 18], foot: [50, 0], toe: 1 },
        armB: { elbow: add(SB, [-34, 34]), hand: add(SB, [-60, 6]) },
        armF: { elbow: add(SF, [30, 34]), hand: add(SF, [62, 4]) },
        armFTop: true,
        hat: "on",
        run: true,
      };
    case "stand":
    default:
      return {
        lean: 0,
        drop: 0,
        headRot: 0,
        headDy: 0,
        legB,
        legF,
        armB: down(SB, -1),
        armF: lustig ? caneArm(SF, 1) : down(SF, 1),
        hat: "on",
        cane: lustig ? "F" : undefined,
      };
  }
};

// ---- hats (hat-local, brim centre at 0,0, drawn for a head of rx 32) -----------
const Fedora: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
  <g>
    <Plate d="M-30,-4 Q-35,-34 -25,-50 Q-12,-43 0,-48 Q12,-43 25,-50 Q35,-34 30,-4 Z" fill={ink.navy2} w={w} off={off} />
    <path d="M12,-45 Q25,-50 31,-30 L30,-6 L14,-8Z" fill="url(#ht-navy)" opacity={0.7} />
    {!lod && <path d="M0,-46 Q-2,-34 1,-22" stroke={ink.outline} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />}
    <Plate d="M-31,-16 Q0,-21 31,-16 L30,-4 Q0,-9 -30,-4 Z" fill={ink.brick} w={w * 0.8} off={off * 0.6} />
    {!lod && <path d="M21,-16 L27,-8 M25,-17 L30,-10" stroke={ink.outline} strokeWidth={w * 0.4} strokeLinecap="round" />}
    <Plate d="M-62,1 Q-60,-9 -30,-7 Q0,-10 30,-7 Q60,-9 64,0 Q52,6 30,4 Q0,9 -30,4 Q-52,6 -62,1 Z" fill={ink.navy2} w={w} off={off} />
    <path d="M-50,2 Q-20,6 0,6 Q24,6 52,2" stroke="url(#ht-navy)" strokeWidth={5} fill="none" opacity={0.8} />
  </g>
);

const Bowler: React.FC<{ w: number; off: number; lod: boolean; color?: string }> = ({ w, off, lod, color = ink.outline }) => (
  <g>
    <Plate d="M-31,-5 Q-34,-50 0,-50 Q34,-50 31,-5 Z" fill={color} w={w} off={off * 0.5} />
    {!lod && <path d="M-20,-36 Q-12,-45 2,-46" stroke={ink.paper} strokeWidth={3.5} fill="none" opacity={0.5} strokeLinecap="round" />}
    <path d="M-31,-14 Q0,-18 31,-14 L31,-6 Q0,-10 -31,-6Z" fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.5} />
    <Plate d="M-45,0 Q-48,-11 -34,-8 Q0,-12 34,-8 Q48,-11 45,0 Q30,-3 0,-1 Q-30,-3 -45,0 Z" fill={color} w={w} off={off * 0.5} />
  </g>
);

// ---- faces (head-local, centre at origin) -------------------------------------
const Face: React.FC<{
  ex: GentlemanExpression;
  v: GentlemanVariant;
  tint: DealerTint;
  w: number;
  lod: boolean;
  b: Build;
}> = ({ ex, v, tint, w, lod, b }) => {
  const ln = useLn(w);
  const k = ink.outline;
  const fx = v === "lustig" ? 4 : 0;
  const ey = v === "poisson" ? -1 : -4;
  const sep = v === "poisson" ? 15 : 13;
  const L = fx - sep;
  const R = fx + sep;
  const my = v === "lustig" ? 27 : v === "poisson" ? 22 : 25;
  const walrus = v === "dealer" && tint === "navy2";
  const showMouth = !walrus;
  const blush = ex === "embarrassed" || ex === "eager" || v === "poisson";
  return (
    <g>
      {!lod && (
        <>
          <circle cx={L - 9} cy={12} r={blush ? 9 : 6.5} fill="url(#ht-brick)" />
          <circle cx={R + 9} cy={12} r={blush ? 9 : 6.5} fill="url(#ht-brick)" />
        </>
      )}
      {ex === "embarrassed" && (
        <g stroke={ink.brick} strokeWidth={w * 0.45} strokeLinecap="round">
          <path d={`M${L - 15},14 l5,-7 M${L - 9},16 l5,-7 M${L - 3},15 l4,-6 M${R + 15},14 l-5,-7 M${R + 9},16 l-5,-7 M${R + 3},15 l-4,-6`} />
        </g>
      )}
      {/* eyes + brows */}
      {ex === "neutral" && (
        <>
          <circle cx={L} cy={ey} r={4.6} fill={k} />
          <circle cx={R} cy={ey} r={4.6} fill={k} />
          {ln(`M${L - 8},${ey - 12} Q${L},${ey - 16} ${L + 8},${ey - 12} M${R - 8},${ey - 12} Q${R},${ey - 16} ${R + 8},${ey - 12}`, 0.9)}
        </>
      )}
      {ex === "wink" && (
        <>
          <circle cx={L} cy={ey} r={5} fill={k} />
          <circle cx={L + 1.6} cy={ey - 1.6} r={1.5} fill={ink.paper} />
          {ln(`M${L - 9},${ey - 13} Q${L},${ey - 24} ${L + 9},${ey - 14}`, 1)}
          {ln(`M${R - 9},${ey + 1} Q${R},${ey - 9} ${R + 9},${ey + 1}`, 1.2)}
          {ln(`M${R + 9},${ey + 1} l5,1`, 0.8)}
          {ln(`M${R - 9},${ey - 11} Q${R},${ey - 10} ${R + 9},${ey - 7}`, 1)}
        </>
      )}
      {ex === "smug" && (
        <>
          {ln(`M${L - 8},${ey - 1} Q${L},${ey - 5} ${L + 8},${ey - 1} M${R - 8},${ey - 1} Q${R},${ey - 5} ${R + 8},${ey - 1}`, 1.05)}
          <circle cx={L + 2} cy={ey + 3.5} r={3.6} fill={k} />
          <circle cx={R + 2} cy={ey + 3.5} r={3.6} fill={k} />
          {ln(`M${L - 9},${ey - 13} Q${L},${ey - 22} ${L + 9},${ey - 14} M${R - 9},${ey - 10} Q${R},${ey - 12} ${R + 9},${ey - 11}`, 0.95)}
        </>
      )}
      {(ex === "eager" || ex === "shocked") && (
        <>
          <circle cx={L} cy={ey - 1} r={ex === "shocked" ? 10.5 : 9.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.75} />
          <circle cx={R} cy={ey - 1} r={ex === "shocked" ? 10.5 : 9.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.75} />
          <circle cx={L + (ex === "eager" ? 2 : 0)} cy={ey} r={ex === "eager" ? 5.6 : 3.4} fill={k} />
          <circle cx={R + (ex === "eager" ? 2 : 0)} cy={ey} r={ex === "eager" ? 5.6 : 3.4} fill={k} />
          {ex === "eager" && (
            <>
              <circle cx={L + 4} cy={ey - 2.5} r={1.8} fill={ink.paper} />
              <circle cx={R + 4} cy={ey - 2.5} r={1.8} fill={ink.paper} />
            </>
          )}
          {ln(`M${L - 10},${ey - 18} Q${L},${ey - 27} ${L + 9},${ey - 19} M${R - 9},${ey - 19} Q${R},${ey - 27} ${R + 10},${ey - 18}`, 0.9)}
        </>
      )}
      {ex === "greedy" && (
        <>
          {[L, R].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy={ey - 1} r={10.5} fill={ink.mustard} stroke={k} strokeWidth={w * 0.75} />
              <circle cx={cx} cy={ey - 1} r={6} fill="none" stroke={k} strokeWidth={w * 0.4} />
              {ln(`M${cx},${ey - 5} L${cx},${ey + 3}`, 0.45)}
            </g>
          ))}
          {ln(`M${L - 10},${ey - 16} Q${L},${ey - 24} ${L + 9},${ey - 20} M${R - 9},${ey - 20} Q${R},${ey - 24} ${R + 10},${ey - 16}`, 0.9)}
          {!lod && <Sparkle x={R + 22} y={ey - 20} r={7} w={w} />}
        </>
      )}
      {ex === "embarrassed" && (
        <>
          {ln(`M${L - 8},${ey - 5} L${L + 5},${ey} L${L - 8},${ey + 5} M${R + 8},${ey - 5} L${R - 5},${ey} L${R + 8},${ey + 5}`, 1)}
          {ln(`M${L - 9},${ey - 12} Q${L - 1},${ey - 14} ${L + 7},${ey - 20} M${R + 9},${ey - 12} Q${R + 1},${ey - 14} ${R - 7},${ey - 20}`, 0.9)}
        </>
      )}
      {/* nose */}
      {ln(`M${fx + 1},${1} Q${fx + 8},${9} ${fx + 1},${9}`, 0.7)}
      {/* mouths */}
      {showMouth && ex === "neutral" && ln(`M${fx - 8},${my} Q${fx},${my + 4} ${fx + 8},${my - 1}`, 0.8)}
      {showMouth && (ex === "wink" || ex === "smug") && (
        <>
          {ln(`M${fx - 9},${my} Q${fx + 3},${my + 5} ${fx + 15},${my - 6}`, 0.95)}
          {ln(`M${fx + 15},${my - 6} l3,3`, 0.6)}
        </>
      )}
      {showMouth && ex === "eager" && (
        <>
          <path d={`M${fx - 14},${my - 6} Q${fx},${my + 16} ${fx + 14},${my - 6} Z`} fill={k} />
          <path d={`M${fx - 11},${my - 5} Q${fx},${my - 2} ${fx + 11},${my - 5} L${fx + 10},${my - 1} Q${fx},${my + 2} ${fx - 10},${my - 1}Z`} fill={ink.paper} />
          <path d={`M${fx - 6},${my + 4} Q${fx},${my} ${fx + 6},${my + 4} Q${fx},${my + 8} ${fx - 6},${my + 4}Z`} fill={ink.brick} />
        </>
      )}
      {showMouth && ex === "greedy" && (
        <>
          <path d={`M${fx - 17},${my - 7} Q${fx},${my + 14} ${fx + 17},${my - 7} Q${fx},${my - 2} ${fx - 17},${my - 7}Z`} fill={ink.paper} stroke={k} strokeWidth={w * 0.7} strokeLinejoin="round" />
          {ln(`M${fx - 15},${my - 3} Q${fx},${my + 3} ${fx + 15},${my - 3} M${fx - 6},${my - 4} L${fx - 6},${my + 4} M${fx + 6},${my - 4} L${fx + 6},${my + 4}`, 0.4)}
        </>
      )}
      {showMouth && ex === "embarrassed" && ln(`M${fx - 10},${my} q5,-4 10,0 q5,4 10,0`, 0.85)}
      {showMouth && ex === "shocked" && (
        <>
          <path d={ell(fx, my + 1, 8, 10)} fill={k} />
          <path d={`M${fx - 4},${my + 7} Q${fx},${my + 2} ${fx + 4},${my + 7} Q${fx},${my + 10} ${fx - 4},${my + 7}Z`} fill={ink.brick} />
        </>
      )}
      {/* facial hair and specs */}
      {v === "lustig" && (
        <path
          d={`M${fx - 14},${16} Q${fx - 7},${12} ${fx},${14} Q${fx + 7},${12} ${fx + 14},${16} Q${fx + 7},${14.4} ${fx},${15.8} Q${fx - 7},${14.4} ${fx - 14},${16}Z`}
          fill={k}
          stroke={k}
          strokeWidth={w * 0.3}
          strokeLinejoin="round"
        />
      )}
      {v === "poisson" && (
        <path d="M0,13 Q-9,9 -15,13 Q-20,16 -21,11 Q-19,18 -12,17 Q-5,17 0,15 Q5,17 12,17 Q19,18 21,11 Q20,16 15,13 Q9,9 0,13Z" fill={ink.navy} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
      )}
      {walrus && (
        <path d="M0,10 Q-14,6 -24,14 Q-26,26 -18,30 Q-14,22 -8,24 Q-3,26 0,22 Q3,26 8,24 Q14,22 18,30 Q26,26 24,14 Q14,6 0,10Z" fill={ink.outline} />
      )}
      {v === "dealer" && tint === "khaki" && (
        <g>
          <path d={`M${-b.rx + 1},-10 Q${-b.rx - 3},16 -16,22 Q-6,16 0,17 Q6,16 16,22 Q${b.rx + 3},16 ${b.rx - 1},-10 L${b.rx - 7},-6 Q${b.rx - 8},10 14,14 Q4,11 0,13 Q-4,11 -14,14 Q${-b.rx + 8},10 ${-b.rx + 7},-6Z`} fill={ink.brick} stroke={k} strokeWidth={w * 0.55} strokeLinejoin="round" />
        </g>
      )}
      {v === "dealer" && tint === "brick" && (
        <g fill="none" stroke={k} strokeWidth={w * 0.6}>
          <circle cx={L} cy={ey} r={10} fill={ink.paper} fillOpacity={0.35} />
          <circle cx={R} cy={ey} r={10} fill={ink.paper} fillOpacity={0.35} />
          <path d={`M${L + 10},${ey} Q${fx},${ey - 4} ${R - 10},${ey} M${L - 10},${ey - 1} L${-b.rx},${ey - 4} M${R + 10},${ey - 1} L${b.rx},${ey - 4}`} />
        </g>
      )}
      {v === "dealer" && tint === "brick" && ex !== "eager" && ex !== "greedy" && ex !== "shocked" && (
        <path d="M-12,14 Q0,10 12,14 Q6,18 0,16 Q-6,18 -12,14Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.5} />
      )}
    </g>
  );
};

/** A 1920s gentleman: Victor Lustig (the con man), a bowler-hatted scrap dealer, or André Poisson. */
export const Gentleman: React.FC<GentlemanProps> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  variant = "lustig",
  pose = "stand",
  expression = "neutral",
  tint = "khaki",
  cane,
  chair = true,
  headline,
}) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("gent");
  const dir = facing === "left" ? -1 : 1;
  const b = BUILDS[variant];
  const lustig = variant === "lustig";
  const tilt = lustig ? 7 : variant === "poisson" ? -4 : 0;
  const sp = spec(pose, b, variant, tilt);
  const withCane = (cane ?? lustig) && !!sp.cane;
  const H = b.head;

  // colours
  const suit = lustig ? ink.navy : variant === "poisson" ? ink.khaki : ink[tint];
  const suitHt = lustig ? undefined : "ht-navy";
  const trousers = lustig ? ink.navy : variant === "poisson" ? ink.khaki : tint === "brick" ? ink.navy : ink[tint];
  const vest = variant === "poisson" ? ink.mustard : tint === "khaki" ? ink.brick : ink.mustard;
  const shoe = lustig ? "spat" : "oxford";

  const upper = `translate(0,${sp.drop}) rotate(${sp.lean} 0 ${b.hipY})`;
  const headT = `translate(${H[0]},${H[1] + sp.headDy}) rotate(${sp.headRot})`;
  const SB: Pt = [-b.shX, b.shY];
  const SF: Pt = [b.shX, b.shY];

  // ---- torso ----
  let torso: React.ReactNode;
  if (lustig) {
    const jacket = "M-41,-212 L41,-212 Q51,-188 42,-160 Q36,-140 45,-104 L-45,-104 Q-36,-140 -42,-160 Q-51,-188 -41,-212Z";
    torso = (
      <g>
        <defs>
          <clipPath id={`${id}-jk`}>
            <path d={jacket} />
          </clipPath>
        </defs>
        <Plate d={jacket} fill={ink.navy} w={w} off={off} />
        {!lod && (
          <g clipPath={`url(#${id}-jk)`} stroke={ink.paper} strokeWidth={1.6} opacity={0.42}>
            {Array.from({ length: 12 }).map((_, i) => (
              <path key={i} d={`M${-44 + i * 8},-214 L${-44 + i * 8},-100`} />
            ))}
          </g>
        )}
        <path d="M22,-212 L41,-212 Q51,-188 42,-160 Q36,-140 45,-104 L26,-104 Z" fill={ink.outline} opacity={0.28} />
        {/* shirt, tie, collar */}
        <path d="M-15,-214 L15,-214 L0,-163Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
        <path d="M-4.5,-205 L4.5,-205 L7,-180 L0,-168 L-7,-180Z" fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
        <path d="M-6,-215 L6,-215 L4.5,-205 L-4.5,-205Z" fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
        {/* peak lapels */}
        <path d="M-15,-214 L0,-162 L-13,-184 L-27,-190 L-20,-200 Z M15,-214 L0,-162 L13,-184 L27,-190 L20,-200 Z" fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
        <path d="M-17,-217 L-4,-214 L-11,-205Z M17,-217 L4,-214 L11,-205Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinejoin="round" />
        {/* cutaway front, button, pockets */}
        <path d="M0,-162 Q-1,-130 -14,-105 M0,-162 Q1,-130 14,-105" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" />
        <circle cx={0} cy={-150} r={3.4} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.4} />
        {!lod && <path d="M-37,-128 L-19,-130 M37,-128 L19,-130" stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round" />}
        <path d="M-36,-191 L-20,-191" stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round" />
        <path d="M-34,-191 L-22,-191 L-24,-200 L-28,-195 L-31,-201Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} strokeLinejoin="round" />
        {/* boutonniere */}
        <circle cx={21} cy={-195} r={5} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.45} />
        {!lod && <circle cx={21} cy={-195} r={1.6} fill={ink.mustard} />}
      </g>
    );
  } else if (variant === "dealer") {
    const jacket = "M-46,-208 L46,-208 Q58,-184 54,-146 L56,-102 L-56,-102 L-54,-146 Q-58,-184 -46,-208Z";
    torso = (
      <g>
        <Plate d={jacket} fill={suit} w={w} off={off} />
        <path d="M24,-208 L46,-208 Q58,-184 54,-146 L56,-102 L30,-102Z" fill="url(#ht-navy)" opacity={tint === "navy2" ? 0.9 : 0.5} />
        <Plate d="M-22,-210 L22,-210 L25,-116 Q0,-108 -25,-116Z" fill={vest} w={w * 0.8} off={off * 0.6} />
        <path d="M-14,-210 L14,-210 L0,-180Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
        <path d="M-4,-204 L4,-204 L6,-188 L0,-180 L-6,-188Z" fill={tint === "navy2" ? ink.brick : ink.navy} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinejoin="round" />
        {!lod && [-168, -152, -136].map((by) => <circle key={by} cx={0} cy={by} r={2.8} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.35} />)}
        {!lod && <path d="M-19,-150 Q-9,-139 0,-146" stroke={ink.mustard} strokeWidth={2.6} fill="none" />}
        <path d="M-22,-210 L-31,-200 L-20,-160 M22,-210 L31,-200 L20,-160" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M-22,-210 L-26,-104 M22,-210 L26,-104" stroke={ink.outline} strokeWidth={w * 0.7} fill="none" strokeLinecap="round" />
      </g>
    );
  } else {
    const jacket = "M-44,-196 L44,-196 Q76,-174 74,-136 Q72,-106 52,-96 L-52,-96 Q-72,-106 -74,-136 Q-76,-174 -44,-196Z";
    torso = (
      <g>
        <defs>
          <clipPath id={`${id}-jk`}>
            <path d={jacket} />
          </clipPath>
        </defs>
        <Plate d={jacket} fill={ink.khaki} w={w} off={off} />
        {!lod && (
          <g clipPath={`url(#${id}-jk)`} stroke={ink.navy} strokeWidth={1.8} opacity={0.45}>
            {Array.from({ length: 11 }).map((_, i) => (
              <path key={`v${i}`} d={`M${-75 + i * 15},-200 L${-75 + i * 15},-90`} />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <path key={`h${i}`} d={`M-80,${-190 + i * 14} L80,${-190 + i * 14}`} />
            ))}
          </g>
        )}
        <path d="M30,-196 L44,-196 Q76,-174 74,-136 Q72,-106 52,-96 L34,-96Z" fill="url(#ht-navy)" opacity={0.55} />
        <Plate d="M-22,-198 L22,-198 Q52,-162 44,-110 Q0,-98 -44,-110 Q-52,-162 -22,-198Z" fill={ink.mustard} w={w * 0.85} off={off * 0.6} />
        <path d="M-13,-198 L13,-198 L0,-180Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
        {[-166, -148, -130, -114].map((by) => (
          <circle key={by} cx={0} cy={by} r={3.2} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.4} />
        ))}
        {!lod && <path d="M-7,-148 L-12,-150 M7,-148 L12,-150 M-7,-130 L-12,-128 M7,-130 L12,-128" stroke={ink.outline} strokeWidth={w * 0.35} strokeLinecap="round" />}
        {!lod && <path d="M-30,-146 Q-14,-132 0,-140" stroke={ink.outline} strokeWidth={4.6} fill="none" />}
        {!lod && <path d="M-30,-146 Q-14,-132 0,-140" stroke={ink.mustard} strokeWidth={2.2} fill="none" />}
        <path d="M-22,-198 L-30,-188 L-24,-150 M22,-198 L30,-188 L24,-150" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {/* bow tie */}
        <path d="M0,-197 L-17,-207 L-17,-187Z M0,-197 L17,-207 L17,-187Z" fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.55} strokeLinejoin="round" />
        <circle cx={0} cy={-197} r={4.5} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} />
      </g>
    );
  }

  // ---- head ----
  const hatState = sp.hat;
  const hx = hatXform(hatState, b, tilt);
  const hat = (
    <g transform={`translate(${fmt(hx.t[0])},${fmt(hx.t[1])}) rotate(${hx.r}) scale(${fmt(hx.k)})`}>
      {lustig ? <Fedora w={w / hx.k} off={off / hx.k} lod={lod} /> : <Bowler w={w / hx.k} off={off / hx.k} lod={lod} />}
    </g>
  );
  const hairColor = variant === "dealer" && tint === "khaki" ? ink.brick : ink.outline;
  const head = (
    <g transform={headT}>
      <Plate d={ell(-b.rx - 2, 4, 6.5, 9.5)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
      <Plate d={ell(b.rx + 2, 4, 6.5, 9.5)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
      <Plate d={ell(0, 2, b.rx, b.ry)} fill={ink.skin} w={w} off={off} />
      {/* hair */}
      {lustig && (
        <g>
          <path d={`M${-b.rx + 1},-4 Q${-b.rx - 1},${-b.ry - 3} 0,${-b.ry - 2} Q${b.rx + 1},${-b.ry - 3} ${b.rx - 1},-4 Q${b.rx - 4},-24 6,-27 Q-14,-28 ${-b.rx + 1},-4Z`} fill={ink.outline} />
          {!lod && <path d={`M-10,${-b.ry + 2} Q4,${-b.ry - 1} 18,${-b.ry + 6}`} stroke={ink.paper} strokeWidth={2.5} fill="none" opacity={0.5} strokeLinecap="round" />}
          <path d={`M${-b.rx + 1},-12 L${-b.rx + 3},8 L${-b.rx + 8},-12Z M${b.rx - 1},-12 L${b.rx - 3},8 L${b.rx - 8},-12Z`} fill={ink.outline} />
        </g>
      )}
      {variant === "poisson" && (
        <g>
          <path d={`M${-b.rx + 1},-2 Q${-b.rx + 4},-20 -28,-24 L-24,-8Z M${b.rx - 1},-2 Q${b.rx - 4},-20 28,-24 L24,-8Z`} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
          {!lod && <path d={`M-14,${-b.ry + 6} Q0,${-b.ry + 1} 14,${-b.ry + 6}`} stroke={ink.paper} strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" />}
        </g>
      )}
      {variant === "dealer" && (
        <path d={`M${-b.rx + 1},-6 L${-b.rx + 4},-22 L${-b.rx + 12},-20 L${-b.rx + 9},-4Z M${b.rx - 1},-6 L${b.rx - 4},-22 L${b.rx - 12},-20 L${b.rx - 9},-4Z`} fill={hairColor} stroke={ink.outline} strokeWidth={w * 0.4} strokeLinejoin="round" />
      )}
      <Face ex={expression} v={variant} tint={tint} w={w} lod={lod} b={b} />
      {expression === "wink" && <Sparkle x={(lustig ? 4 : 0) + 34} y={-24} r={lod ? 12 : 9} w={w} />}
      {(sp.sweat || expression === "embarrassed") && (
        <path d={`M${b.rx + 10},-26 Q${b.rx + 16},-42 ${b.rx + 22},-26 Q${b.rx + 16},-18 ${b.rx + 10},-26Z`} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.6} />
      )}
      {hatState !== "tip" && hat}
    </g>
  );

  // hat carried in the hand (tip) rides on the head transform, drawn above the arm
  const tipHat = hatState === "tip" ? <g transform={headT}>{hat}</g> : null;

  // ---- cane ----
  const caneNode = (() => {
    if (!withCane) return null;
    const hand = sp.cane === "F" ? sp.armF.hand : sp.armB.hand;
    const s = sp.cane === "F" ? 1 : -1;
    const top: Pt = [hand[0], hand[1] - 16];
    const bot: Pt = [hand[0] + s * 14, -sp.drop];
    return (
      <g>
        <path d={`M${fmt(top[0])},${fmt(top[1])} L${fmt(bot[0])},${fmt(bot[1])}`} stroke={ink.outline} strokeWidth={7 + w} strokeLinecap="round" />
        <path d={`M${fmt(top[0])},${fmt(top[1])} L${fmt(bot[0])},${fmt(bot[1] - 8)}`} stroke={ink.navy2} strokeWidth={4} strokeLinecap="round" opacity={0.9} />
        <path d={`M${fmt(bot[0] - s * 0.7)},${fmt(bot[1] - 10)} L${fmt(bot[0])},${fmt(bot[1] - 1)}`} stroke={ink.paper} strokeWidth={4} strokeLinecap="round" />
        <circle cx={top[0]} cy={top[1] - 2} r={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.8} />
        {!lod && <circle cx={top[0] - 2.5} cy={top[1] - 4.5} r={2.2} fill={ink.paper} opacity={0.7} />}
      </g>
    );
  })();

  // ---- newspaper ----
  const paperNode = (() => {
    if (!sp.paper) return null;
    const top = H[1] + 9;
    const bot = top + 168;
    const d = `M-104,${top + 6} Q-52,${top - 2} 0,${top + 4} Q52,${top - 2} 104,${top + 6} L102,${bot} Q52,${bot - 6} 0,${bot} Q-52,${bot - 6} -102,${bot} Z`;
    // Headline: one or two lines of Anton across both pages, sized to fit.
    let lines: string[] = [];
    if (headline) {
      const words = headline.split(/\s+/);
      if (headline.length <= 12 || words.length < 2) lines = [headline];
      else {
        let best = 1;
        let bestMax = Infinity;
        for (let i = 1; i < words.length; i++) {
          const m = Math.max(words.slice(0, i).join(" ").length, words.slice(i).join(" ").length);
          if (m < bestMax) {
            bestMax = m;
            best = i;
          }
        }
        lines = [words.slice(0, best).join(" "), words.slice(best).join(" ")];
      }
    }
    const maxLen = Math.max(1, ...lines.map((l) => l.length));
    const fs = Math.min(30, 170 / (maxLen * 0.47));
    const colTop = top + (lines.length === 2 ? 34 + fs * 2.1 : 64);
    const cols: string[] = [];
    if (!lod) {
      for (const cx of [-90, -46, 12, 56]) {
        for (let yy = colTop; yy < bot - 10; yy += 11) {
          cols.push(`M${cx},${fmt(yy)} L${cx + 32 - (Math.round(yy) % 3) * 5},${fmt(yy)}`);
        }
      }
    }
    return (
      <g>
        <Plate d={d} fill={ink.paper} w={w} off={off} />
        <path d={`M0,${top + 4} L0,${bot}`} stroke={ink.outline} strokeWidth={w * 0.5} />
        <path d={`M0,${top + 4} L-8,${top + 6} L-8,${bot - 1} L0,${bot}Z`} fill="url(#ht-khaki)" opacity={0.7} />
        <path d={`M-92,${top + 14} L-8,${top + 14} L-8,${top + 24} L-92,${top + 24}Z M8,${top + 14} L92,${top + 14} L92,${top + 24} L8,${top + 24}Z`} fill={ink.outline} opacity={0.85} />
        {lines.length ? (
          <g transform={dir < 0 ? `scale(-1,1)` : undefined}>
            {lines.map((l, i) => (
              <text key={i} x={0} y={fmt(top + 30 + fs * (i + 1) * 1.02)} textAnchor="middle" fontFamily={titleFont} fontSize={fmt(fs)} fill={ink.brick}>
                {l}
              </text>
            ))}
          </g>
        ) : (
          <path d={`M-92,${top + 34} L-8,${top + 34} L-8,${top + 52} L-92,${top + 52}Z M8,${top + 34} L92,${top + 34} L92,${top + 52} L8,${top + 52}Z`} fill={ink.brick} />
        )}
        <g stroke={ink.outline} strokeWidth={2.4} opacity={0.45} strokeLinecap="round">
          {cols.map((c, i) => (
            <path key={i} d={c} />
          ))}
        </g>
        {!lod && lines.length < 2 && <rect x={44} y={top + 62} width={48} height={40} fill="url(#ht-navy)" stroke={ink.outline} strokeWidth={w * 0.4} opacity={0.8} />}
      </g>
    );
  })();

  // ---- chair (side-on bentwood café chair, behind the sitter) ----
  const chairNode =
    sp.chair && chair ? (
      <g>
        <Limb d={`M-40,${SEAT_Y} L-46,0`} width={9} color={ink.navy} w={w * 0.8} off={off * 0.5} />
        <Limb d={`M46,${SEAT_Y} L52,0`} width={9} color={ink.navy} w={w * 0.8} off={off * 0.5} />
        <Limb d={`M-40,${SEAT_Y} Q-50,-170 -44,-236 Q-36,-262 -22,-236`} width={10} color={ink.navy} w={w * 0.8} off={off * 0.5} />
        <path d={`M-38,-40 Q0,-28 48,-40`} stroke={ink.outline} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
        <Plate d={`M-50,${SEAT_Y - 4} L56,${SEAT_Y - 4} L54,${SEAT_Y + 10} L-48,${SEAT_Y + 10}Z`} fill={ink.navy2} w={w * 0.8} off={off * 0.5} />
      </g>
    ) : null;

  const arm = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={b.armW} color={suit} w={w} off={off} ht={suitHt} />;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {sp.run && (
        <g>
          <Motion d="M-104,-236 L-146,-236 M-100,-196 L-156,-196 M-108,-156 L-138,-156" w={w} />
        </g>
      )}
      {chairNode}
      <Leg l={sp.legB} width={b.legW} color={trousers} w={w} off={off} shoe={shoe} ht={lustig ? undefined : "ht-navy"} stripes={lustig && !lod} />
      <Leg l={sp.legF} width={b.legW} color={trousers} w={w} off={off} shoe={shoe} ht={lustig ? undefined : "ht-navy"} stripes={lustig && !lod} />
      <g transform={upper}>
        {sp.cane === "B" && caneNode}
        {!sp.armBTop && arm(SB, sp.armB)}
        <Plate d={`M-11,${H[1] + b.ry - 14} L11,${H[1] + b.ry - 14} L11,${b.shY - 2} L-11,${b.shY - 2}Z`} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
        {torso}
        {sp.cane === "F" && caneNode}
        {!sp.armFTop && arm(SF, sp.armF)}
        {head}
        {paperNode}
        {sp.paper && (
          <>
            <Hand at={sp.armB.hand} deg={-90} shape="grip" w={w} off={off} />
            <Hand at={sp.armF.hand} deg={-90} shape="grip" w={w} off={off} />
          </>
        )}
        {sp.armBTop && arm(SB, sp.armB)}
        {sp.armFTop && arm(SF, sp.armF)}
        {tipHat}
        {pose === "whisper" && (
          <g transform={headT} stroke={ink.outline} strokeWidth={w * 0.55} fill="none" strokeLinecap="round">
            <path d="M62,18 q6,4 0,8 M72,14 q8,6 0,14 M82,10 q10,8 0,20" />
          </g>
        )}
        {sp.wave && (
          <g>
            <Motion d={`M${SF[0] + 86},${SF[1] - 116} Q${SF[0] + 100},${SF[1] - 92} ${SF[0] + 88},${SF[1] - 66}`} w={w} />
            <Motion d={`M${SF[0] + 24},${SF[1] - 120} Q${SF[0] + 12},${SF[1] - 96} ${SF[0] + 22},${SF[1] - 70}`} w={w} />
          </g>
        )}
      </g>
    </g>
  );
};
