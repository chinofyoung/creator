import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";

export type SoldierPose = "stand" | "salute" | "panic" | "gunner" | "slump" | "spin";
export type SoldierExpression = "neutral" | "proud" | "shocked" | "gritted" | "glum";

export type SoldierProps = {
  /** Foot centre (ground point between the boots), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = hero size, about 340 px tall. */
  scale?: number;
  /** Which way the action points (gunner arms, salute arm, pinned brim). Default "right". */
  facing?: "left" | "right";
  pose?: SoldierPose;
  expression?: SoldierExpression;
  /** "slouch" = digger slouch hat; "peaked" = staff officer's peaked cap (the Major). */
  hat?: "slouch" | "peaked";
};

// Figure-local layout, feet at y=0. Front-facing, drawn for facing="right".
const HIP: Pt = [0, -136];
const SH_L: Pt = [-46, -212]; // viewer's left shoulder
const SH_R: Pt = [46, -212];
const HEAD: Pt = [0, -262];

type LegSpec = { hip: Pt; knee: Pt; foot: Pt };
type ArmSpec = { elbow: Pt; hand: Pt };
type Spec = {
  lean: number;
  drop: number; // upper body drop (slump)
  legL: LegSpec;
  legR: LegSpec;
  armL: ArmSpec; // viewer's left arm
  armR: ArmSpec;
  headRot: number;
  headDy: number;
  saluteOnTop?: boolean;
  sweat?: boolean;
  swirl?: boolean;
};

const leg = (hx: number, kx: number, fx: number, fy = 0, ky = -72): LegSpec => ({
  hip: [hx, -138],
  knee: [kx, ky],
  foot: [fx, fy],
});

const spec = (pose: SoldierPose): Spec => {
  switch (pose) {
    case "salute":
      return {
        lean: 0,
        drop: 0,
        legL: leg(-18, -18, -14),
        legR: leg(18, 18, 14),
        armL: { elbow: [-108, -258], hand: [-50, -300] },
        armR: { elbow: [58, -168], hand: [54, -128] },
        headRot: -3,
        headDy: 0,
        saluteOnTop: true,
      };
    case "panic":
      return {
        lean: -3,
        drop: 0,
        legL: leg(-20, -48, -60),
        legR: leg(20, 44, 66, -14, -78),
        armL: { elbow: [-98, -262], hand: [-104, -328] },
        armR: { elbow: [100, -262], hand: [110, -326] },
        headRot: 4,
        headDy: 0,
        sweat: true,
      };
    case "gunner":
      return {
        lean: 6,
        drop: 8,
        legL: leg(-20, -38, -52),
        legR: leg(20, 46, 50, 0, -66),
        armL: { elbow: [-10, -150], hand: [70, -170] },
        armR: { elbow: [84, -200], hand: [118, -178] },
        headRot: 4,
        headDy: 4,
      };
    case "slump":
      return {
        lean: 5,
        drop: 18,
        legL: leg(-18, -26, -20, 0, -66),
        legR: leg(18, 26, 22, 0, -66),
        armL: { elbow: [-46, -156], hand: [-34, -106] },
        armR: { elbow: [46, -156], hand: [34, -106] },
        headRot: 12,
        headDy: 26,
      };
    case "spin":
      return {
        lean: -10,
        drop: 0,
        legL: leg(-18, -24, -12),
        legR: leg(18, 64, 30, -60, -96),
        armL: { elbow: [-96, -240], hand: [-128, -282] },
        armR: { elbow: [92, -186], hand: [126, -154] },
        headRot: -14,
        headDy: 0,
        swirl: true,
      };
    case "stand":
    default:
      return {
        lean: 0,
        drop: 0,
        legL: leg(-18, -20, -18),
        legR: leg(18, 20, 18),
        armL: { elbow: [-58, -168], hand: [-56, -126] },
        armR: { elbow: [58, -168], hand: [56, -126] },
        headRot: 0,
        headDy: 0,
      };
  }
};

// ---- face (head-local, centre at origin, radius 38) ------------------------
const Face: React.FC<{ expression: SoldierExpression; w: number; mo: boolean; lod: boolean }> = ({ expression, w, mo, lod }) => {
  const k = ink.outline;
  const ln = (d: string, ww = 1) => (
    <path d={d} stroke={k} strokeWidth={w * ww} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  );
  return (
    <g>
      {!lod && (
        <>
          <circle cx={-23} cy={12} r={7} fill="url(#ht-brick)" />
          <circle cx={23} cy={12} r={7} fill="url(#ht-brick)" />
        </>
      )}
      {expression === "neutral" && (
        <>
          <circle cx={-13} cy={-4} r={4.6} fill={k} />
          <circle cx={13} cy={-4} r={4.6} fill={k} />
          {ln("M-21,-15 L-6,-15 M6,-15 L21,-15", 0.9)}
          {!mo && ln("M-8,19 L8,19", 0.8)}
        </>
      )}
      {expression === "proud" && (
        <>
          {ln("M-20,-2 Q-13,-11 -6,-2 M6,-2 Q13,-11 20,-2", 0.9)}
          {ln("M-22,-17 Q-14,-22 -5,-18 M5,-18 Q14,-22 22,-17", 0.8)}
          <path d="M-13,15 Q0,30 13,15Z" fill={ink.outline} />
          <path d="M-9,17 Q0,21 9,17" stroke={ink.paper} strokeWidth={3} fill="none" />
        </>
      )}
      {expression === "shocked" && (
        <>
          <circle cx={-13} cy={-5} r={10.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.75} />
          <circle cx={13} cy={-5} r={10.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.75} />
          <circle cx={-13} cy={-5} r={3.4} fill={k} />
          <circle cx={13} cy={-5} r={3.4} fill={k} />
          {ln("M-24,-24 Q-14,-32 -4,-24 M4,-24 Q14,-32 24,-24", 0.9)}
          <path d={ell(0, 22, 9, 11)} fill={k} />
          <path d="M-5,28 Q0,22 5,28 Q0,32 -5,28Z" fill={ink.brick} />
        </>
      )}
      {expression === "gritted" && (
        <>
          <path d="M-20,-5 L-6,-5 Q-8,3 -14,3 Q-19,2 -20,-5Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
          <path d="M6,-5 L20,-5 Q19,2 14,3 Q8,3 6,-5Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
          <circle cx={-12} cy={-2} r={2.6} fill={k} />
          <circle cx={12} cy={-2} r={2.6} fill={k} />
          {ln("M-23,-16 L-5,-8 M5,-8 L23,-16", 1.1)}
          <rect x={-14} y={13} width={28} height={11} rx={2} fill={ink.paper} stroke={k} strokeWidth={w * 0.7} />
          {ln("M-14,18.5 L14,18.5 M-7,13 L-7,24 M0,13 L0,24 M7,13 L7,24", 0.4)}
        </>
      )}
      {expression === "glum" && (
        <>
          <path d="M-20,-4 A7,7 0 0,0 -6,-4Z" fill={k} />
          <path d="M6,-4 A7,7 0 0,0 20,-4Z" fill={k} />
          {ln("M-21,-4 L-5,-4 M5,-4 L21,-4", 0.8)}
          {ln("M-21,-12 L-6,-18 M6,-18 L21,-12", 0.9)}
          {!mo && ln("M-9,22 Q0,14 9,22", 0.8)}
        </>
      )}
      {/* nose */}
      {ln("M-3,4 Q1,11 5,5", 0.7)}
      {/* the Major's moustache */}
      {mo && (
        <path
          d="M0,12 Q-10,8 -20,14 Q-24,20 -16,19 Q-8,18 0,16 Q8,18 16,19 Q24,20 20,14 Q10,8 0,12Z"
          fill={ink.navy}
          stroke={k}
          strokeWidth={w * 0.6}
        />
      )}
      {mo && expression === "glum" && ln("M-7,25 Q0,21 7,25", 0.7)}
    </g>
  );
};

// ---- hats (head-local) --------------------------------------------------------
const SlouchHat: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
  <g>
    {/* crown */}
    <Plate d="M-36,-22 Q-42,-70 -2,-74 Q38,-72 34,-22 Q0,-30 -36,-22Z" fill={ink.khaki} w={w} off={off} />
    <path d="M-6,-72 Q-2,-56 -4,-34" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" />
    <path d="M10,-70 Q34,-64 32,-26 Q18,-30 8,-30Z" fill="url(#ht-navy)" opacity={0.6} />
    {/* puggaree band with folds */}
    <Plate d="M-38,-40 Q0,-50 36,-40 L35,-24 Q0,-34 -37,-24Z" fill={ink.brick} w={w * 0.8} off={off * 0.6} />
    {!lod && <path d="M-36,-34 Q0,-43 35,-34" stroke={ink.paper} strokeWidth={2.5} fill="none" opacity={0.75} />}
    {/* wide brim, flat on the near side */}
    <Plate d="M-82,-16 Q-74,-30 -30,-24 L30,-24 Q40,-24 46,-18 Q50,-6 20,-6 L-50,-6 Q-90,-4 -82,-16Z" fill={ink.khaki} w={w} off={off} />
    <path d="M-80,-12 Q-40,-14 30,-12" stroke="url(#ht-navy)" strokeWidth={6} fill="none" opacity={0.6} />
    {/* the other side pinned up against the crown */}
    <Plate d="M20,-20 L48,-22 Q58,-24 58,-36 L58,-66 Q50,-76 38,-70 Q34,-46 20,-20Z" fill={ink.khaki} ht="ht-navy" htOpacity={0.35} w={w} off={off} />
    <path d="M30,-25 L50,-27 Q52,-46 52,-64" stroke={ink.outline} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />
    <circle cx={46} cy={-46} r={8.5} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.7} />
    {!lod && (
      <path d="M46,-52 L46,-56 M51,-50 L54,-53 M41,-50 L38,-53" stroke={ink.outline} strokeWidth={w * 0.35} strokeLinecap="round" />
    )}
  </g>
);

const PeakedCap: React.FC<{ w: number; off: number }> = ({ w, off }) => (
  <g>
    <Plate d="M-46,-50 Q-50,-74 0,-76 Q50,-74 46,-50 L38,-30 L-38,-30Z" fill={ink.khaki} w={w} off={off} />
    <path d="M12,-74 Q46,-70 42,-46 L36,-32 L18,-32Z" fill="url(#ht-navy)" opacity={0.55} />
    <Plate d="M-38,-44 L38,-44 L37,-26 L-37,-26Z" fill={ink.brick} w={w * 0.8} off={off * 0.6} />
    <Plate d="M-40,-28 L40,-28 Q46,-14 0,-10 Q-46,-14 -40,-28Z" fill={ink.outline} w={w * 0.6} off={0} />
    <path d="M-26,-22 Q0,-18 24,-22" stroke={ink.paper} strokeWidth={2.5} fill="none" opacity={0.5} />
    <circle cx={0} cy={-36} r={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.7} />
  </g>
);

/** A 1932 Australian soldier: slouch hat (or the Major's peaked cap), four-pocket tunic, puttees. */
export const Soldier: React.FC<SoldierProps> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  pose = "stand",
  expression = "neutral",
  hat = "slouch",
}) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const sp = spec(pose);
  const dir = facing === "left" ? -1 : 1;
  const major = hat === "peaked";

  const drawLeg = (l: LegSpec, key: string) => {
    const [hx, hy] = l.hip;
    const [kx, ky] = l.knee;
    const [fx, fy] = l.foot;
    const side = hx < 0 ? -1 : 1;
    // breeches: flared jodhpur thigh
    const thigh = `M${hx - 20},${hy} L${hx + 20},${hy} Q${kx + 22 + side * 10},${(hy + ky) / 2} ${kx + 13},${ky} L${kx - 13},${ky} Q${kx - 22 + side * 10},${(hy + ky) / 2} ${hx - 20},${hy}Z`;
    const ax = fx;
    const ay = fy - 16;
    const putt = `M${fmt(kx)},${fmt(ky)} L${fmt(ax)},${fmt(ay)}`;
    const bands = [0.2, 0.4, 0.6, 0.8].map((t) => {
      const px = kx + (ax - kx) * t;
      const py = ky + (ay - ky) * t;
      return `M${fmt(px - 10)},${fmt(py + 4)} L${fmt(px + 10)},${fmt(py - 4)}`;
    });
    const boot = `M${fx - 14},${fy - 20} L${fx + 12},${fy - 20} Q${fx + 14 + side * 12},${fy - 12} ${fx + side * 22},${fy - 6} L${fx + side * 22},${fy} L${fx - side * 16},${fy} Z`;
    return (
      <g key={key}>
        <Limb d={putt} width={24} color={ink.khaki} w={w} off={off} />
        {!lod && <path d={bands.join(" ")} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round" />}
        <Plate d={boot} fill={ink.outline} w={w * 0.8} off={0} />
        <Plate d={thigh} fill={ink.khaki} w={w} off={off} />
      </g>
    );
  };

  const drawArm = (sh: Pt, a: ArmSpec, key: string) => {
    const d = `M${sh[0]},${sh[1]} L${a.elbow[0]},${a.elbow[1]} L${a.hand[0]},${a.hand[1]}`;
    return (
      <g key={key}>
        <Limb d={d} width={26} color={ink.khaki} w={w} off={off} />
        <circle cx={a.hand[0]} cy={a.hand[1]} r={14} fill={ink.skin} stroke={ink.outline} strokeWidth={w} />
      </g>
    );
  };

  const torso = "M-44,-216 L44,-216 Q58,-196 54,-150 L58,-112 L-58,-112 L-54,-150 Q-58,-196 -44,-216Z";
  const upper = `translate(0,${sp.drop}) rotate(${sp.lean} ${HIP[0]} ${HIP[1]})`;
  const headT = `translate(${HEAD[0]},${HEAD[1] + sp.headDy}) rotate(${sp.headRot})`;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {drawLeg(sp.legL, "ll")}
      {drawLeg(sp.legR, "lr")}
      <g transform={upper}>
        {/* tunic */}
        <Plate d={torso} fill={ink.khaki} w={w} off={off} />
        <path d="M24,-212 Q50,-196 50,-150 L56,-114 L30,-114Z" fill="url(#ht-navy)" opacity={0.45} />
        {/* four pockets with flaps */}
        <g stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" fill="none">
          <path d="M-36,-190 L-10,-190 L-10,-166 L-36,-166Z M10,-190 L36,-190 L36,-166 L10,-166Z" />
          <path d="M-38,-142 L-8,-142 L-8,-116 L-38,-116Z M8,-142 L38,-142 L38,-116 L8,-116Z" />
        </g>
        <path d="M-37,-190 L-9,-190 L-23,-182Z M9,-190 L37,-190 L23,-182Z M-39,-142 L-7,-142 L-23,-134Z M7,-142 L39,-142 L23,-134Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
        {/* belt + buckle */}
        <Plate d="M-56,-158 L56,-158 L56,-146 L-56,-146Z" fill={major ? ink.brick : ink.khaki} ht={major ? undefined : "ht-navy"} htOpacity={0.6} w={w * 0.8} off={off * 0.5} />
        <rect x={-8} y={-160} width={16} height={16} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
        {/* buttons */}
        {!lod && [-200, -178, -132].map((by) => <circle key={by} cx={0} cy={by} r={3} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.35} />)}
        {/* the Major's Sam Browne strap */}
        {major && <path d="M40,-214 L-50,-152" stroke={ink.outline} strokeWidth={w * 1.2} strokeLinecap="round" />}
        {/* collar */}
        <Plate d="M-24,-218 L0,-198 L24,-218 L18,-228 L-18,-228Z" fill={ink.khaki} w={w * 0.8} off={off * 0.5} />
        <circle cx={-14} cy={-214} r={3.6} fill={ink.mustard} />
        <circle cx={14} cy={-214} r={3.6} fill={ink.mustard} />
        {/* arms (salute arm drawn over the head) */}
        {!sp.saluteOnTop && drawArm(SH_L, sp.armL, "al")}
        {drawArm(SH_R, sp.armR, "ar")}
        {/* head */}
        <g transform={headT}>
          <Plate d={ell(-37, 4, 7, 10)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
          <Plate d={ell(37, 4, 7, 10)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
          <Plate d={ell(0, 2, 38, 40)} fill={ink.skin} w={w} off={off} />
          <Face expression={expression} w={w} mo={major} lod={lod} />
          <g transform="translate(0,-6)">{major ? <PeakedCap w={w} off={off} /> : <SlouchHat w={w} off={off} lod={lod} />}</g>
          {sp.sweat && (
            <path
              d="M54,-4 Q60,-20 66,-4 Q60,4 54,-4Z M-60,8 Q-54,-8 -48,8 Q-54,16 -60,8Z"
              fill={ink.navy2}
              stroke={ink.outline}
              strokeWidth={w * 0.6}
            />
          )}
        </g>
        {sp.saluteOnTop && drawArm(SH_L, sp.armL, "al")}
        {sp.swirl && (
          <g stroke={ink.outline} strokeWidth={w * 0.8} fill="none" strokeLinecap="round">
            <path d="M-70,-368 A76,18 0 0,1 76,-362" />
            <path d="M84,-366 l12,-8 M-78,-366 l-10,6" />
          </g>
        )}
      </g>
    </g>
  );
};
