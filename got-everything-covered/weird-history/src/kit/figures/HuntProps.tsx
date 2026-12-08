import React from "react";
import { ink } from "../palette";
import { bodyFont, titleFont } from "../fonts";
import { ell, fmt, offFor, ParentScale, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { useLn } from "./human";
import { HeadShape, HoseLeg, Neck } from "./medieval";
import { dirOf, Facing, Sleeve } from "./napoleonic";
import { Rabbit } from "./Rabbit";

/** Ep 6 props: the rabbit crate, the Treaty of Tilsit, Thiébault's memoirs, and the farmer who sold the (tame) rabbits. */

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ---------------------------------------------------------------------------------------------------------------------
// Rabbit crate

export type RabbitCrateProps = {
  /** Base centre on the ground. */
  x: number;
  y: number;
  /** 1 ≈ 200 px wide, 170 px tall. */
  scale?: number;
  /** 0 = slatted door shut, 1 = dropped open as a ramp to the ground. */
  open?: number;
  /** Shut: rabbit ears poke up through the lid; open: a rabbit peeks from the doorway. Default true. */
  rabbits?: boolean;
};

export const RabbitCrate: React.FC<RabbitCrateProps> = ({ x, y, scale = 1, open = 0, rabbits = true }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.4;
  const k = ink.outline;
  const id = useFigureId("crate");
  const o = clamp01(open);
  const front = "M-90,0 L90,0 L90,-140 L-90,-140Z";
  const lid = "M-90,-140 L90,-140 L112,-164 L-68,-164Z";
  const side = "M90,0 L112,-24 L112,-164 L90,-140Z";
  const DO = { x0: -58, x1: 58, top: -120, bot: -20 };
  // door hinged at its bottom edge, falling toward the viewer into a ramp
  const topY = DO.top + (18 - DO.top) * o;
  const half = 58 + 26 * o;
  const door = `M${DO.x0},${DO.bot} L${DO.x1},${DO.bot} L${fmt(half)},${fmt(topY)} L${fmt(-half)},${fmt(topY)}Z`;
  const earPair = (cx: number, tint: string, tilt: number) => (
    <g transform={`translate(${cx},-150) rotate(${tilt})`}>
      <Plate d="M-12,0 Q-20,-30 -10,-52 Q0,-30 -2,0Z" fill={tint} w={w * 0.85} off={off * 0.4} />
      <Plate d="M2,0 Q4,-32 16,-50 Q20,-26 12,0Z" fill={tint} w={w * 0.85} off={off * 0.4} />
      <path d="M-9,-6 Q-12,-26 -9,-40 M7,-6 Q10,-26 14,-38" stroke={ink.brick} strokeWidth={4} opacity={0.38} strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <ParentScale.Provider value={screen}>
        {/* ears behind the lid's front edge, poking through the slots */}
        {rabbits && o < 0.5 && (
          <g>
            {earPair(-44, ink.khaki, -10)}
            {earPair(28, ink.paper, 8)}
            {earPair(78, ink.khaki, 14)}
          </g>
        )}
        <Plate d={side} fill={ink.khaki} w={w} off={off} />
        <path d={side} fill={k} opacity={0.25} />
        <Plate d={lid} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.4} />
        {!lod && <path d="M-60,-152 L100,-152" stroke={k} strokeWidth={w * 0.9} strokeLinecap="round" />}
        <Plate d={front} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.45} />
        {/* planks and the corner battens */}
        {!lod && [-105, -70, -35].map((py) => <path key={py} d={`M-90,${py} L90,${py}`} stroke={k} strokeWidth={w * 0.4} opacity={0.6} />)}
        <path d="M-90,-140 L-78,-140 L-78,0 L-90,0Z M90,-140 L78,-140 L78,0 L90,0Z" fill={k} opacity={0.35} />
        {/* the doorway: dark inside, with a rabbit peeking out once the door drops */}
        <defs>
          <clipPath id={`${id}-in`}>
            <path d={`M${DO.x0},${DO.top} L${DO.x1},${DO.top} L${DO.x1},${DO.bot} L${DO.x0},${DO.bot}Z`} />
          </clipPath>
        </defs>
        <Plate d={`M${DO.x0},${DO.top} L${DO.x1},${DO.top} L${DO.x1},${DO.bot} L${DO.x0},${DO.bot}Z`} fill={k} w={w * 0.8} off={0} />
        {rabbits && o > 0.2 && (
          <g clipPath={`url(#${id}-in)`}>
            <Rabbit x={-14} y={DO.bot + 2} scale={0.78} pose="sit" tint="paper" />
          </g>
        )}
        {/* the door: a frame with vertical slats; past halfway you see its inner face lying as a ramp */}
        <Plate d={door} fill={ink.khaki} w={w} off={off * 0.6} />
        {[-0.6, -0.2, 0.2, 0.6].map((t) => (
          <path key={t} d={`M${fmt(t * 58)},${DO.bot} L${fmt(t * half)},${fmt(topY)}`} stroke={k} strokeWidth={w * (o < 0.5 ? 0.9 : 0.4)} opacity={o < 0.5 ? 1 : 0.6} />
        ))}
        {o < 0.5 && <path d={`M${DO.x0 + 4},${fmt((DO.bot + topY) / 2)} L${DO.x1 - 4},${fmt((DO.bot + topY) / 2)}`} stroke={k} strokeWidth={w * 0.6} />}
        {/* latch */}
        {o < 0.1 && <Plate d="M-8,-128 L8,-128 L8,-112 L-8,-112Z" fill={ink.mustard} w={w * 0.6} off={0} />}
      </ParentScale.Provider>
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// Treaty scroll

export type TreatyScrollProps = {
  /** Bottom centre (the lower roller's middle). */
  x: number;
  y: number;
  /** 1 ≈ 270 px wide, 320 px tall. */
  scale?: number;
  /** 0..1 how much of Napoleon's signature is written. Default 1. */
  signed?: number;
};

export const TreatyScroll: React.FC<TreatyScrollProps> = ({ x, y, scale = 1, signed = 1 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.4;
  const k = ink.outline;
  const sheet = "M-110,-300 L110,-300 L114,-20 L-114,-20Z";
  const roller = (cy: number) => (
    <g>
      <Plate d={`M-132,${cy - 10} L132,${cy - 10} L132,${cy + 10} L-132,${cy + 10}Z`} fill={ink.mustard} w={w * 0.85} off={off * 0.5} />
      <Plate d={ell(-136, cy, 7, 13)} fill={ink.khaki} w={w * 0.7} off={0} />
      <Plate d={ell(136, cy, 7, 13)} fill={ink.khaki} w={w * 0.7} off={0} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <Plate d={sheet} fill={ink.paper} w={w} off={off} />
      <path d={sheet} fill="url(#ht-khaki)" opacity={0.15} />
      <text x={0} y={-238} textAnchor="middle" fontFamily={titleFont} fontSize={40} fill={ink.navy} letterSpacing={2}>
        TREATY
      </text>
      <text x={0} y={-204} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={24} fill={ink.navy} letterSpacing={3}>
        OF TILSIT
      </text>
      <path d="M-70,-190 L70,-190" stroke={ink.brick} strokeWidth={3} />
      {!lod &&
        [-170, -154, -138, -122, -106, -90].map((ly, i) => (
          <path key={ly} d={`M-84,${ly} L${i === 5 ? 20 : 84},${ly}`} stroke={k} strokeWidth={w * 0.35} opacity={0.55} />
        ))}
      {/* Napoleon's signature: a big looping "N" flourish */}
      <path
        d="M-84,-50 L-74,-78 L-60,-50 L-50,-78 Q-30,-90 -20,-60 Q-10,-40 10,-64 Q24,-80 30,-56 Q36,-40 56,-60"
        stroke={ink.navy}
        strokeWidth={Math.max(3, w * 0.5)}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={`${fmt(clamp01(signed))} 2`}
      />
      {/* wax seal with ribbon tails */}
      <path d="M72,-40 L62,6 L76,-2 L84,10 L86,-38Z" fill={ink.brick} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
      <Plate d={ell(82, -48, 20, 20)} fill={ink.brick} w={w * 0.8} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
      {!lod && <path d="M76,-40 L76,-56 L88,-40 L88,-56" stroke={ink.paper} strokeWidth={3} fill="none" opacity={0.7} />}
      {roller(-304)}
      {roller(-16)}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// Memoir book

export type MemoirBookProps = {
  /** Base centre (bottom of the book, centred on the closed book or on the open spread). */
  x: number;
  y: number;
  /** 1 ≈ 210 × 270 px shut, 420 px wide open. */
  scale?: number;
  /** 0 = shut (cover with the title), 1 = lying open on the rabbit-sketch page. */
  open?: number;
};

export const MemoirBook: React.FC<MemoirBookProps> = ({ x, y, scale = 1, open = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.4;
  const k = ink.outline;
  const o = clamp01(open);
  const th = o * Math.PI;
  const c = Math.cos(th);
  const H = 266;
  const SP = -100; // spine x (closed book local)
  const W = 200;
  const tx = 100 * o;
  const pageLines = (x0: number, x1: number, ys: number[]) =>
    !lod && ys.map((ly) => <path key={ly} d={`M${x0},${ly} L${x1},${ly}`} stroke={k} strokeWidth={w * 0.3} opacity={0.5} />);
  // the cover's free edge: right of the spine while shut-ish, left of it once past 90°
  const ex = SP + W * c;
  const coverD = `M${SP},${-H} L${fmt(ex)},${fmt(-H - 10 * Math.sin(th))} L${fmt(ex)},${fmt(10 * Math.sin(th))} L${SP},0Z`;
  const showFront = c > 0;
  return (
    <g transform={`translate(${x + tx * scale},${y}) scale(${scale})`}>
      <ParentScale.Provider value={screen}>
        {/* back cover and page block */}
        <Plate d={`M${SP},${-H} L${SP + W + 6},${-H} L${SP + W + 6},6 L${SP},6Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
        <Plate d={`M${SP},${-H + 8} L${SP + W - 4},${-H + 8} L${SP + W - 4},-4 L${SP},-4Z`} fill={ink.paper} w={w * 0.7} off={0} />
        {/* first page: lines and a little rabbit sketch */}
        {o > 0.02 && (
          <g>
            {pageLines(SP + 20, SP + W - 24, [-236, -222, -208, -194])}
            <g opacity={0.9}>
              <Rabbit x={SP + 96} y={-74} scale={0.85} pose="sit" tint="paper" lite />
            </g>
            {pageLines(SP + 20, SP + W - 24, [-50, -36])}
          </g>
        )}
        {/* the cover */}
        {showFront ? (
          <g>
            <path d={coverD} fill={ink.brick} stroke={k} strokeWidth={w} strokeLinejoin="round" />
            <path d={coverD} fill="url(#ht-brick)" opacity={0.4} />
            {c > 0.35 && (
              <g transform={`translate(${SP},0) scale(${fmt(c)},1) translate(${-SP},0)`}>
                <path d={`M${SP + 18},${-H + 18} L${SP + W - 18},${-H + 18} L${SP + W - 18},-18 L${SP + 18},-18Z`} fill="none" stroke={ink.mustard} strokeWidth={4} />
                <text x={SP + W / 2} y={-170} textAnchor="middle" fontFamily={titleFont} fontSize={38} fill={ink.mustard} letterSpacing={1}>
                  MEMOIRS
                </text>
                <path d={`M${SP + 50},-156 L${SP + W - 50},-156`} stroke={ink.mustard} strokeWidth={3} />
                <text x={SP + W / 2} y={-122} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={19} fill={ink.mustard} letterSpacing={1.5}>
                  GEN. THIÉBAULT
                </text>
                {!lod && <Plate d={ell(SP + W / 2, -74, 16, 16)} fill={ink.mustard} w={w * 0.6} off={0} />}
              </g>
            )}
          </g>
        ) : (
          <g>
            {/* inside of the cover with the facing page on it */}
            <path d={coverD} fill={ink.brick} stroke={k} strokeWidth={w} strokeLinejoin="round" />
            <path
              d={`M${SP},${-H + 8} L${fmt(SP + (W - 6) * c)},${fmt(-H + 8 - 8 * Math.sin(th))} L${fmt(SP + (W - 6) * c)},${fmt(-4 + 8 * Math.sin(th))} L${SP},-4Z`}
              fill={ink.paper}
              stroke={k}
              strokeWidth={w * 0.7}
              strokeLinejoin="round"
            />
            {-c > 0.5 && (
              <g transform={`translate(${SP},0) scale(${fmt(-c)},1)`}>
                {pageLines(-W + 24, -20, [-236, -222, -208, -194, -180, -166, -152, -138, -124, -110, -96, -82, -68, -54, -40])}
              </g>
            )}
          </g>
        )}
        {/* spine gutter / bands */}
        <path d={`M${SP},${-H} L${SP},6`} stroke={k} strokeWidth={w} />
      </ParentScale.Provider>
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// Farmer

export type FarmerProps = {
  /** Foot centre. */
  x: number;
  y: number;
  /** 1 ≈ 290 px to the hat crown. */
  scale?: number;
  facing?: Facing;
  /** Holding out a small crate of rabbits (beat 9 hand-off). Default false: thumbs in his belt. */
  carrying?: boolean;
};

export const Farmer: React.FC<FarmerProps> = ({ x, y, scale = 1, facing = "right", carrying = false }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = dirOf(facing);
  const ln = useLn(w);
  const k = ink.outline;
  const HEAD: Pt = [0, -238];
  const shB: Pt = [-30, -196];
  const shF: Pt = [30, -196];
  const smock = "M-34,-202 L34,-202 Q50,-150 54,-90 Q0,-80 -54,-90 Q-50,-150 -34,-202Z";
  const crateAt: Pt = [80, -112];
  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <ParentScale.Provider value={screen}>
        <HoseLeg hip={[-13, -100]} knee={[-15, -56]} ankle={[-18, -12]} toe={-1} width={20} color={ink.khaki} shoe={ink.khaki} w={w} off={off} ht="ht-khaki" />
        <HoseLeg hip={[13, -100]} knee={[15, -56]} ankle={[20, -12]} toe={1} width={20} color={ink.khaki} shoe={ink.khaki} w={w} off={off} ht="ht-khaki" />
        {carrying ? (
          null
        ) : (
          <Sleeve sh={shB} elbow={[-50, -150]} hand={[-34, -112]} shape="fist" width={20} color={ink.paper} ht="ht-khaki" htOpacity={0.3} w={w} off={off} handR={10} />
        )}
        {/* smock with gathered yoke, a brick neckerchief */}
        <Plate d={smock} fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.3} />
        {!lod && <path d="M-20,-188 L-22,-150 M-8,-190 L-8,-150 M8,-190 L8,-150 M20,-188 L22,-150" stroke={k} strokeWidth={w * 0.35} opacity={0.6} />}
        <Neck headY={HEAD[1]} ry={32} collarY={-204} hw={10} w={w} off={off} />
        <Plate d="M-22,-210 Q0,-196 22,-210 L14,-196 L4,-176 L-2,-194 Q-14,-196 -22,-210Z" fill={ink.brick} w={w * 0.8} off={off * 0.4} ht="ht-brick" htOpacity={0.35} />
        <g transform={`translate(${HEAD[0]},${HEAD[1]})`}>
          <HeadShape rx={29} ry={32} w={w} off={off} />
          {!lod && <path d={ell(0, 20, 20, 12)} fill="url(#ht-navy)" opacity={0.12} />}
          {!lod && <circle cx={-18} cy={12} r={6} fill="url(#ht-brick)" />}
          {!lod && <circle cx={20} cy={12} r={6} fill="url(#ht-brick)" />}
          {/* cheerful squint and a wide grin */}
          {ln("M-16,0 Q-9,-6 -2,0 M7,0 Q14,-6 21,0", 0.95)}
          {ln("M0,4 Q6,12 4,15", 0.6)}
          <path d="M-10,19 Q4,32 18,19 Q4,24 -10,19Z" fill={k} stroke={k} strokeWidth={w * 0.6} strokeLinejoin="round" />
          {/* wide straw hat */}
          <Plate d="M-60,-12 Q0,-30 60,-12 Q64,-2 52,-2 Q0,-16 -52,-2 Q-64,-2 -60,-12Z" fill={ink.mustard} w={w * 0.9} off={off * 0.5} ht="ht-mustard" htOpacity={0.4} />
          <Plate d="M-30,-18 Q-30,-56 0,-58 Q30,-56 30,-18 Q0,-26 -30,-18Z" fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.4} />
          <Plate d="M-30,-20 Q0,-28 30,-20 L30,-28 Q0,-36 -30,-28Z" fill={ink.brick} w={w * 0.6} off={off * 0.3} />
        </g>
        {carrying && (
          <Sleeve sh={shB} elbow={[-14, -136]} hand={[crateAt[0] - 46, crateAt[1] + 2]} shape="grip" handDeg={-20} width={20} color={ink.paper} ht="ht-khaki" htOpacity={0.3} w={w} off={off} handR={10} />
        )}
        {carrying && <RabbitCrate x={crateAt[0]} y={crateAt[1]} scale={0.52} />}
        {carrying ? (
          <Sleeve sh={shF} elbow={[60, -140]} hand={[crateAt[0] + 50, crateAt[1] + 2]} shape="grip" handDeg={-160} width={20} color={ink.paper} ht="ht-khaki" htOpacity={0.3} w={w} off={off} handR={10} />
        ) : (
          <Sleeve sh={shF} elbow={[50, -150]} hand={[34, -112]} shape="fist" width={20} color={ink.paper} ht="ht-khaki" htOpacity={0.3} w={w} off={off} handR={10} />
        )}
      </ParentScale.Provider>
    </g>
  );
};

/** Re-export for scenes that want the hand-off geometry. */
export const FARMER_CRATE_AT: Pt = [80, -112];
