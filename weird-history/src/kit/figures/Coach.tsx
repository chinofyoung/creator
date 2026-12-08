import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, ParentScale, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { useLn } from "./human";
import { HeadShape, P } from "./medieval";
import { Bicorne, BootLeg, dirOf, Facing, Sleeve } from "./napoleonic";

/**
 * Ep 6 beat 8: Napoleon's travelling carriage, a carriage horse, and the coachman on his box seat.
 * All side views facing +x (forward). The coachman's whip only ever cracks in the air above him.
 */

// ---------------------------------------------------------------------------------------------------------------------
// Carriage

/** Carriage-local (facing right, scale 1) point where the Coachman sits (pass it as his x,y after transforming). */
export const CARRIAGE_BOX_SEAT: Pt = [128, -204];
/** Carriage-local tip of the draught pole: put the horse's harness about here (horse x ≈ pole tip x + 70). */
export const CARRIAGE_POLE_TIP: Pt = [300, -96];
/** Carriage-local step below the door (rabbits hop onto it). */
export const CARRIAGE_STEP: Pt = [-64, -92];

export type CarriageProps = {
  /** Ground point midway between the wheels. */
  x: number;
  y: number;
  /** 1 ≈ 500 px long (body + box seat), 280 px tall. */
  scale?: number;
  facing?: Facing;
  /** 0 = shut, 1 = swung wide open toward the viewer (hinged on its front edge). */
  door?: number;
  /** Wheel turns (free-running; 1 = one full turn of the big rear wheel). */
  wheelPhase?: number;
  /** Napoleon's bicorne and face in the window / doorway. */
  passenger?: boolean;
  /** Draw the draught pole. Default true. */
  pole?: boolean;
};

const Wheel: React.FC<{ cx: number; cy: number; r: number; turn: number; w: number; off: number; lod: boolean }> = ({ cx, cy, r, turn, w, off, lod }) => {
  const n = lod ? 8 : 12;
  return (
    <g transform={`translate(${cx},${cy})`}>
      <g transform={`rotate(${fmt(turn * 360)})`}>
        {Array.from({ length: n }).map((_, i) => {
          const a = (i / n) * Math.PI * 2;
          return <Limb key={i} d={`M0,0 L${fmt(Math.cos(a) * (r - 6))},${fmt(Math.sin(a) * (r - 6))}`} width={5} color={ink.brick} w={w * 0.5} off={0} />;
        })}
      </g>
      <circle r={r} fill="none" stroke={ink.outline} strokeWidth={w * 0.8 + 12} />
      <circle r={r} fill="none" stroke={ink.brick} strokeWidth={9} transform={`translate(${off * 0.5},${off * 0.35})`} />
      <circle r={r - 7} fill="none" stroke={ink.outline} strokeWidth={w * 0.4} opacity={0.6} />
      <Plate d={ell(0, 0, r * 0.2, r * 0.2)} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
      <circle r={r * 0.07} fill={ink.outline} />
    </g>
  );
};

/** Napoleon glimpsed inside: face and bicorne, about head-size 0.62. */
const Passenger: React.FC<{ at: Pt; w: number; off: number; lod: boolean }> = ({ at, w, off, lod }) => (
  <g transform={`translate(${at[0]},${at[1]}) scale(0.62)`}>
    <Plate d={ell(0, 2, 30, 33)} fill={ink.skin} w={w / 0.62} off={off} />
    <circle cx={-6} cy={2} r={4.4} fill={ink.outline} />
    <circle cx={16} cy={2} r={4.4} fill={ink.outline} />
    <path d="M-14,-10 L0,-6 M10,-6 L24,-10" stroke={ink.outline} strokeWidth={(w / 0.62) * 0.9} strokeLinecap="round" />
    <path d="M-2,26 Q6,20 14,26" stroke={ink.outline} strokeWidth={(w / 0.62) * 0.8} fill="none" strokeLinecap="round" />
    <Bicorne w={w / 0.62} off={off} lod={lod} />
  </g>
);

export const Carriage: React.FC<CarriageProps> = ({ x, y, scale = 1, facing = "right", door = 0, wheelPhase = 0, passenger, pole = true }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.4;
  const dir = dirOf(facing);
  const k = ink.outline;
  const id = useFigureId("carriage");

  const RW: Pt = [-122, -74];
  const FW: Pt = [112, -56];
  const body = "M-196,-252 L40,-252 Q62,-252 66,-232 L76,-150 Q72,-110 40,-104 L-172,-104 Q-204,-110 -208,-150 L-204,-232 Q-202,-252 -196,-252Z";

  // the door: hinge on its front edge, swinging out toward the viewer
  const D = { x0: -112, x1: -20, top: -244, bot: -112 };
  const DW = D.x1 - D.x0;
  const th = (Math.max(0, Math.min(1, door)) * 105 * Math.PI) / 180;
  const c = Math.cos(th);
  const sn = Math.sin(th);
  const dp = (u: number, v: number): Pt => {
    const px = D.x1 - u * DW * c;
    const t = D.top - 16 * sn * u;
    const b = D.bot + 16 * sn * u;
    return [px, t + (b - t) * v];
  };
  const quad = (u0: number, u1: number, v0: number, v1: number) => `M${P(dp(u0, v0))} L${P(dp(u1, v0))} L${P(dp(u1, v1))} L${P(dp(u0, v1))}Z`;
  const inner = c < 0;
  const doorFill = inner ? ink.paper : ink.navy;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <ParentScale.Provider value={screen}>
        {/* draught pole and undercarriage perch */}
        {pole && <Limb d={`M${FW[0]},${FW[1]} L${CARRIAGE_POLE_TIP[0]},${CARRIAGE_POLE_TIP[1]}`} width={8} color={ink.khaki} w={w * 0.8} off={off * 0.5} />}
        <Limb d={`M${RW[0] - 30},${RW[1] - 6} L${FW[0] + 20},${FW[1] - 14}`} width={10} color={ink.outline} w={w * 0.5} off={0} />
        {/* far wheels, peeking */}
        <g opacity={0.55}>
          <circle cx={RW[0] + 18} cy={RW[1]} r={72} fill="none" stroke={k} strokeWidth={10} />
          <circle cx={FW[0] + 14} cy={FW[1]} r={54} fill="none" stroke={k} strokeWidth={9} />
        </g>
        {/* C-springs */}
        <path d={`M-196,-116 Q-232,-112 -226,-80 Q-220,-64 ${RW[0] - 40},${RW[1] - 6}`} stroke={k} strokeWidth={w + 6} fill="none" strokeLinecap="round" />
        <path d={`M60,-112 Q96,-112 ${FW[0] - 6},${FW[1] - 16}`} stroke={k} strokeWidth={w + 6} fill="none" strokeLinecap="round" />

        {/* box-seat bracket, footboard and cushion */}
        <Limb d={`M70,-150 L104,-186 L150,-186 M120,-186 L${FW[0]},${FW[1] - 20}`} width={7} color={ink.outline} w={w * 0.5} off={0} />
        <Plate d="M146,-190 L196,-140 L188,-132 L138,-180Z" fill={ink.khaki} w={w * 0.8} off={off * 0.5} />
        <Plate d="M98,-212 L160,-212 Q166,-198 158,-190 L100,-190 Q94,-200 98,-212Z" fill={ink.brick} w={w * 0.85} off={off * 0.5} ht="ht-brick" htOpacity={0.35} />

        {/* body */}
        <Plate d={body} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
        <Plate d="M-206,-176 L72,-176 L73,-166 L-207,-166Z" fill={ink.mustard} w={w * 0.6} off={off * 0.4} />
        {/* roof with a luggage rail */}
        <Plate d="M-212,-252 L46,-252 Q60,-252 60,-262 L-200,-262 Q-212,-262 -212,-252Z" fill={ink.outline} w={w * 0.7} off={0} />
        <path d="M-196,-262 L-196,-276 L30,-276 L30,-262 M-150,-262 L-150,-276 M-100,-262 L-100,-276 M-50,-262 L-50,-276 M0,-262 L0,-276" stroke={k} strokeWidth={w * 0.6} fill="none" />
        {/* rear window and front glass */}
        <Plate d="M-190,-238 L-140,-238 L-140,-190 L-188,-190Z" fill={ink.outline} w={w * 0.7} off={0} />
        {!lod && <path d="M-180,-232 L-168,-200" stroke={ink.paper} strokeWidth={3} opacity={0.5} />}
        <Plate d="M20,-238 L50,-238 L56,-190 L22,-190Z" fill={ink.outline} w={w * 0.7} off={0} />
        {/* coach lamp */}
        <Limb d="M70,-214 L84,-214" width={4} color={k} w={w * 0.4} off={0} />
        <Plate d="M78,-246 L96,-246 L94,-214 L80,-214Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
        <Plate d="M74,-252 L100,-252 L96,-246 L78,-246Z" fill={ink.outline} w={w * 0.5} off={0} />

        {/* doorway: dark interior, a brick bench, the passenger */}
        <Plate d={`M${D.x0},${D.top} L${D.x1},${D.top} L${D.x1},${D.bot} L${D.x0},${D.bot}Z`} fill={ink.outline} w={w * 0.8} off={0} />
        <path d={`M${D.x0 + 4},-150 L${D.x1 - 4},-150 L${D.x1 - 4},-126 L${D.x0 + 4},-126Z`} fill={ink.brick} opacity={0.85} />
        {passenger && <Passenger at={[(D.x0 + D.x1) / 2 + 4, -192]} w={w} off={off} lod={lod} />}
        {/* the step */}
        <Plate d={`M${CARRIAGE_STEP[0] - 24},${CARRIAGE_STEP[1]} L${CARRIAGE_STEP[0] + 24},${CARRIAGE_STEP[1]} L${CARRIAGE_STEP[0] + 20},${CARRIAGE_STEP[1] + 8} L${CARRIAGE_STEP[0] - 20},${CARRIAGE_STEP[1] + 8}Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.4} />
        <path d={`M${CARRIAGE_STEP[0]},-104 L${CARRIAGE_STEP[0]},${CARRIAGE_STEP[1]}`} stroke={k} strokeWidth={w * 0.6} />

        {/* the door panel, with a glass window you can see through */}
        <defs>
          <clipPath id={`${id}-win`}>
            <path d={quad(0.14, 0.86, 0.08, 0.44)} />
          </clipPath>
        </defs>
        <g>
          <path
            d={`${quad(0, 1, 0, 1)} ${quad(0.14, 0.86, 0.08, 0.44)}`}
            fillRule="evenodd"
            fill={doorFill}
            stroke={k}
            strokeWidth={w}
            strokeLinejoin="round"
          />
          {!inner && <path d={`${quad(0, 1, 0, 1)} ${quad(0.14, 0.86, 0.08, 0.44)}`} fillRule="evenodd" fill="url(#ht-navy)" opacity={0.35} />}
          <path d={quad(0.14, 0.86, 0.08, 0.44)} fill="none" stroke={k} strokeWidth={w * 0.8} />
          {!lod && Math.abs(c) > 0.3 && (
            <path d={`M${P(dp(0.3, 0.14))} L${P(dp(0.45, 0.38))}`} stroke={ink.paper} strokeWidth={3} opacity={0.5} clipPath={`url(#${id}-win)`} />
          )}
          {/* imperial N in a laurel ring on the lower panel (outside face only) */}
          {!inner && Math.abs(c) > 0.25 && (
            <g transform={`translate(${P(dp(0.5, 0.72))}) scale(${fmt(c)},1)`}>
              <circle r={22} fill="none" stroke={ink.mustard} strokeWidth={5} />
              {!lod && <circle r={22} fill="none" stroke={k} strokeWidth={w * 0.3} strokeDasharray="4 5" />}
              <path d="M-9,12 L-9,-12 L9,12 L9,-12" stroke={ink.mustard} strokeWidth={6} fill="none" strokeLinejoin="miter" />
            </g>
          )}
          {/* handle */}
          <circle cx={fmt(dp(0.86, 0.56)[0])} cy={fmt(dp(0.86, 0.56)[1])} r={4.5} fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} />
        </g>

        {/* near wheels */}
        <Wheel cx={RW[0]} cy={RW[1]} r={72} turn={wheelPhase} w={w} off={off} lod={lod} />
        <Wheel cx={FW[0]} cy={FW[1]} r={54} turn={(wheelPhase * 72) / 54} w={w} off={off} lod={lod} />
      </ParentScale.Provider>
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// Horse

export type HorseProps = {
  /** Ground point under the middle of the horse. */
  x: number;
  y: number;
  /** 1 ≈ 300 px nose to tail, 280 px to the ear tips. */
  scale?: number;
  facing?: Facing;
  /** 0..1 trot/gallop cycle, e.g. (f/16)%1. */
  phase?: number;
  /** Draw the harness (collar, saddle pad, traces, bridle). Default true. */
  harness?: boolean;
};

export const Horse: React.FC<HorseProps> = ({ x, y, scale = 1, facing = "right", phase = 0, harness = true }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.4;
  const dir = dirOf(facing);
  const k = ink.outline;
  const a = Math.PI * 2 * phase;
  const bob = -Math.abs(Math.sin(a)) * 6;
  const hide = ink.paper;

  const leg = (top: Pt, o: number, front: boolean, far: boolean) => {
    const aa = a + o;
    const hoof: Pt = [top[0] + 30 * Math.cos(aa), -Math.max(0, Math.sin(aa)) * 34 - 10];
    const mid: Pt = [(top[0] + hoof[0]) / 2 + (front ? -10 : 12) * (0.4 + Math.max(0, Math.sin(aa))), (top[1] + hoof[1]) / 2];
    return (
      <g key={`${top[0]}${far}`}>
        <Limb d={`M${P(top)} L${P(mid)} L${P(hoof)}`} width={15} color={far ? ink.khaki : hide} w={w} off={off * 0.5} ht={far ? undefined : "ht-khaki"} htOpacity={0.3} />
        <Plate d={`M${fmt(hoof[0] - 10)},${fmt(hoof[1] - 4)} L${fmt(hoof[0] + 10)},${fmt(hoof[1] - 4)} L${fmt(hoof[0] + 12)},${fmt(hoof[1] + 10)} L${fmt(hoof[0] - 10)},${fmt(hoof[1] + 10)}Z`} fill={k} w={w * 0.6} off={0} />
      </g>
    );
  };

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <path d={ell(0, 0, 110, 8)} fill={k} opacity={0.15} />
      <g transform={`translate(0,${fmt(bob)})`}>
        {/* far legs */}
        {leg([-56, -136], Math.PI, false, true)}
        {leg([66, -136], 0, true, true)}
        {/* tail */}
        <path d="M-96,-176 Q-132,-160 -128,-110 Q-124,-84 -112,-76 Q-118,-110 -100,-140Z" fill={k} stroke={k} strokeWidth={w * 0.6} strokeLinejoin="round" />
        {/* body and neck */}
        <Plate d="M-100,-150 Q-104,-196 -50,-198 L40,-198 Q78,-206 96,-240 L118,-268 Q156,-258 150,-226 L124,-156 Q106,-116 60,-114 L-60,-114 Q-98,-116 -100,-150Z" fill={hide} w={w} off={off} ht="ht-khaki" htOpacity={0.4} />
        {/* head */}
        <Plate d="M108,-266 Q130,-286 154,-264 L194,-208 Q202,-188 184,-178 Q166,-174 150,-190 Q132,-206 114,-226 Q100,-246 108,-266Z" fill={hide} w={w} off={off} ht="ht-khaki" htOpacity={0.3} />
        <Plate d="M112,-272 L118,-298 L128,-270Z" fill={hide} w={w * 0.8} off={off * 0.4} />
        {/* mane */}
        <path d="M110,-270 Q92,-252 84,-226 Q70,-214 52,-204 Q72,-206 82,-216 Q96,-232 116,-256Z" fill={k} stroke={k} strokeWidth={w * 0.6} strokeLinejoin="round" />
        <circle cx={150} cy={-246} r={4.6} fill={k} />
        {!lod && <circle cx={151.5} cy={-247.5} r={1.4} fill={ink.paper} />}
        <circle cx={186} cy={-194} r={3.4} fill={k} />
        {!lod && <path d="M170,-182 Q178,-178 186,-181" stroke={k} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />}
        {harness && (
          <g>
            {/* bridle, collar, saddle pad, trace */}
            <path d="M128,-264 L184,-196 M118,-232 L170,-218" stroke={ink.brick} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
            <Plate d="M-30,-200 L10,-200 L14,-160 L-34,-160Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.35} />
            {!lod && <path d="M-28,-168 L12,-168" stroke={ink.mustard} strokeWidth={3} />}
            <Plate d="M84,-232 Q104,-220 112,-178 L100,-170 Q92,-210 74,-222Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} />
            <path d="M100,-176 L-96,-160" stroke={ink.outline} strokeWidth={w * 0.8} />
            {/* a little plume on the brow band */}
            <Plate d="M124,-282 Q114,-312 130,-320 Q132,-296 130,-280Z" fill={ink.brick} w={w * 0.6} off={off * 0.3} />
          </g>
        )}
        {/* near legs */}
        {leg([-44, -128], 0, false, false)}
        {leg([78, -128], Math.PI, true, false)}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// Coachman

export type CoachmanPose = "whip" | "sit";

export type CoachmanProps = {
  /** The point on the seat where he sits (use CARRIAGE_BOX_SEAT through the carriage's transform). */
  x: number;
  y: number;
  /** 1 ≈ 210 px from seat to hat top. */
  scale?: number;
  facing?: Facing;
  /** "whip": whip raised, the lash cracking in the AIR above him. "sit": both hands on the reins. */
  pose?: CoachmanPose;
  /** 0..1 whip cycle: the lash loops back, then snaps; the crack burst shows around 0.6–0.9. Default 0.72. */
  phase?: number;
  /** Where the reins run to, coachman-local (facing right, scale 1). Default [180, 30]. */
  reinsTo?: Pt;
};

export const Coachman: React.FC<CoachmanProps> = ({ x, y, scale = 1, facing = "right", pose = "sit", phase = 0.72, reinsTo = [180, 30] }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.4;
  const dir = dirOf(facing);
  const ln = useLn(w);
  const k = ink.outline;
  const HEAD: Pt = [4, -132];
  const shB: Pt = [-20, -94];
  const shF: Pt = [26, -94];
  const whip = pose === "whip";
  const reinHand: Pt = [68, -46];
  const whipHand: Pt = [56, -178];
  // whip: the stick rises up and back from the hand; the lash trails behind (loop) then snaps forward and up
  const p = ((phase % 1) + 1) % 1;
  const snap = Math.max(0, Math.min(1, (p - 0.35) / 0.3));
  const stickTip: Pt = [whipHand[0] - 30 + 40 * snap, whipHand[1] - 120];
  const lashMid: Pt = [stickTip[0] - 70 + 120 * snap, stickTip[1] + 20 - 70 * snap];
  const lashEnd: Pt = [stickTip[0] - 40 + 170 * snap, stickTip[1] + 60 - 150 * snap];
  const crack = p > 0.55 && p < 0.92;
  const burst = crack ? Math.sin(((p - 0.55) / 0.37) * Math.PI) : 0;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {/* legs: thighs along the seat, shins down to the footboard */}
      <BootLeg hip={[-6, -8]} knee={[46, -6]} ankle={[58, 44]} toe={1} width={18} breeches={ink.khaki} w={w} off={off} />
      <BootLeg hip={[6, -6]} knee={[56, -4]} ankle={[70, 46]} toe={1} width={18} breeches={ink.khaki} w={w} off={off} />
      {/* back arm on the reins */}
      <Sleeve sh={shB} elbow={[-6, -40]} hand={reinHand} shape="grip" handDeg={0} width={20} color={ink.brick} ht="ht-brick" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} glove={ink.outline} />
      {/* many-caped box coat */}
      <Plate d="M-34,-98 L34,-98 Q44,-60 46,-20 L60,6 L-40,6 Q-46,-50 -34,-98Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
      <Plate d="M-44,-60 Q0,-48 46,-60 Q42,-86 34,-100 L-34,-100 Q-44,-84 -44,-60Z" fill={ink.brick} w={w * 0.9} off={off * 0.6} />
      <Plate d="M-40,-78 Q2,-66 42,-78 Q38,-94 30,-104 L-30,-104 Q-40,-94 -40,-78Z" fill={ink.brick} w={w * 0.9} off={off * 0.6} />
      {!lod && <path d="M-42,-62 Q0,-50 44,-62 M-38,-80 Q2,-68 40,-80" stroke={ink.mustard} strokeWidth={3} fill="none" />}
      {/* high collar and muffler */}
      <Plate d="M-22,-114 L24,-114 L28,-98 L-24,-98Z" fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
      {/* head: round, red nose, bushy side whiskers */}
      <g transform={`translate(${HEAD[0]},${HEAD[1]})`}>
        <HeadShape rx={27} ry={28} w={w} off={off} />
        <path d="M-27,-4 Q-34,14 -20,24 L-16,8Z M27,-4 Q34,14 20,24 L16,8Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
        <circle cx={-6} cy={-2} r={3.6} fill={k} />
        <circle cx={14} cy={-2} r={3.6} fill={k} />
        {ln("M-13,-12 L1,-10 M8,-10 L21,-12", 0.85)}
        <Plate d={ell(6, 8, 7, 6)} fill={ink.brick} w={w * 0.6} off={0} />
        {ln(whip ? "M-4,18 Q6,24 16,16" : "M-2,19 L12,19", 0.75)}
        {/* top hat */}
        <g transform="rotate(-6)">
          <Plate d="M-40,-18 Q0,-28 40,-18 Q42,-10 34,-10 Q0,-18 -34,-10 Q-42,-10 -40,-18Z" fill={ink.navy} w={w * 0.9} off={off * 0.5} />
          <Plate d="M-24,-20 L-28,-76 Q0,-82 28,-76 L24,-20 Q0,-26 -24,-20Z" fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
          <Plate d="M-25,-22 Q0,-28 25,-22 L25,-32 Q0,-38 -25,-32Z" fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
        </g>
      </g>
      {/* reins */}
      <path d={`M${P(reinHand)} Q${fmt((reinHand[0] + reinsTo[0]) / 2)},${fmt(Math.max(reinHand[1], reinsTo[1]) + 16)} ${P(reinsTo)}`} stroke={k} strokeWidth={w * 0.5} fill="none" />
      {/* front arm: whip up in the air, or on the reins too */}
      {whip ? (
        <g>
          <Limb d={`M${P(whipHand)} L${P(stickTip)}`} width={4} color={ink.khaki} w={w * 0.5} off={0} />
          <path d={`M${P(stickTip)} Q${P(lashMid)} ${P(lashEnd)}`} stroke={k} strokeWidth={w * 0.55} fill="none" strokeLinecap="round" />
          {crack && (
            <g transform={`translate(${P(lashEnd)}) scale(${fmt(0.5 + burst * 0.7)})`}>
              <path d="M0,-24 L6,-7 L24,-10 L10,2 L20,18 L2,9 L-8,24 L-7,6 L-24,2 L-8,-6Z" fill={ink.mustard} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
              {!lod && <path d="M-34,-20 L-44,-28 M34,-20 L44,-30 M-30,26 L-42,34 M32,24 L44,32" stroke={k} strokeWidth={w * 0.6} strokeLinecap="round" />}
            </g>
          )}
          <Sleeve sh={shF} elbow={[52, -116]} hand={whipHand} shape="grip" handDeg={-100} width={20} color={ink.brick} ht="ht-brick" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} glove={ink.outline} />
        </g>
      ) : (
        <Sleeve sh={shF} elbow={[44, -46]} hand={[76, -52]} shape="grip" handDeg={0} width={20} color={ink.brick} ht="ht-brick" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} glove={ink.outline} />
      )}
    </g>
  );
};
