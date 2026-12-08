import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Plate, useFigureId } from "../../../kit/figures/shared";
import { rnd } from "../../figures/lfShared";
import { Telescope1835 } from "../../figures/MoonPlaces";
import { SunPage } from "../../figures/NewsProps";
import { Tag } from "../../kit/Tag";
import { BeatProps, wordAt } from "../timeline";
import { CamKey, camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { Callout, Desk, Iris, IRIS_MAX } from "../parts/article";

/** The end of the series: 2.17 the telescope; 2.18 the lens burns a hole; 2.19 the smoke clears and the last page folds shut. */

// Telescope at (TX, TY) × TS (lens R = 150): lens centre (TX, TY - 405), focus on the hut roof ≈ (TX - 360, TY - 292).
const TX = 1100;
const TY = 940;
const TS = 1.5;
const LENS: [number, number] = [TX, TY - 270 * TS];
const LENS_R = 150 * TS;
const HOLE: [number, number] = [TX - 360, TY - 250];
const SUN: [number, number] = [1800, 165];

type Burn = { sun: number; beam: number; flame: number; hole: number; ring: number; smoke: number; smokeT: number; clear: number };
const NONE: Burn = { sun: 0, beam: 0, flame: 0, hole: 0, ring: 0, smoke: 0, smokeT: 0, clear: 0 };

/** The daylit observatory yard, with every stage of the burn driven by `b`. */
const Yard: React.FC<{ f: number; b: Burn }> = ({ f, b }) => {
  const clip = useFigureId("hut-hole");
  const sx = SUN[0] + (1 - b.sun) * 300;
  const sy = SUN[1] - (1 - b.sun) * 260;
  return (
    <g>
      {/* day sky and ground */}
      <rect x={-400} y={-400} width={2720} height={1340} fill={ink.paper} />
      <rect x={-400} y={-400} width={2720} height={1340} fill="url(#ht-khaki)" opacity={0.15} />
      {[
        [300, 220, 1],
        [880, 140, 0.8],
        [1420, 300, 0.9],
      ].map(([cx, cy, s], i) => (
        <g key={i} transform={`translate(${cx + ((f * 0.4 + i * 200) % 400) - 200},${cy}) scale(${s})`} opacity={0.75}>
          <Plate d="M-120,20 Q-130,-20 -80,-24 Q-60,-60 -10,-50 Q30,-80 70,-44 Q130,-46 124,4 Q130,24 100,24Z" fill={ink.paper} w={4} off={0} ht="ht-khaki" htOpacity={0.25} />
        </g>
      ))}
      <rect x={-400} y={TY} width={2720} height={600} fill={ink.khaki} />
      <rect x={-400} y={TY} width={2720} height={600} fill="url(#ht-brick)" opacity={0.25} />
      <path d={`M-400,${TY} L2320,${TY}`} stroke={ink.outline} strokeWidth={6} />
      {/* the Sun */}
      {b.sun > 0 && (
        <g transform={`translate(${sx},${sy})`}>
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2 + f / 60;
            return <path key={i} d={`M${Math.cos(a) * 82},${Math.sin(a) * 82} L${Math.cos(a) * 118},${Math.sin(a) * 118}`} stroke={ink.mustard} strokeWidth={12} strokeLinecap="round" />;
          })}
          <circle r={68} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
          <circle r={68} fill="url(#ht-brick)" opacity={0.25} />
        </g>
      )}
      {/* incoming sunlight onto the lens */}
      {b.beam > 0 && (
        <g opacity={b.beam}>
          <path d={`M${sx - 40},${sy - 40} L${sx + 40},${sy + 50} L${LENS[0] + 30},${LENS[1] + LENS_R} L${LENS[0] - 10},${LENS[1] - LENS_R}Z`} fill={ink.mustard} opacity={0.35} />
        </g>
      )}
      <Telescope1835 x={TX} y={TY} scale={TS} />
      {/* focused cone from the lens to the roof */}
      {b.beam > 0 && (
        <g opacity={b.beam * (1 - b.hole * 0.6)}>
          <path d={`M${LENS[0]},${LENS[1] - LENS_R * 0.85} L${HOLE[0]},${HOLE[1] - 4} L${LENS[0]},${LENS[1] + LENS_R * 0.85}Z`} fill={ink.mustard} opacity={0.5} />
          <circle cx={HOLE[0]} cy={HOLE[1] - 4} r={10 + b.beam * 12} fill={ink.paper} stroke={ink.mustard} strokeWidth={6} />
        </g>
      )}
      {/* the burned hole: charred, ember-ringed */}
      {b.hole > 0 && (
        <g transform={`translate(${HOLE[0]},${HOLE[1]}) scale(${b.hole})`}>
          <defs>
            <clipPath id={clip}>
              <rect x={-200} y={-200} width={400} height={400} />
            </clipPath>
          </defs>
          <path d="M-58,-6 Q-62,-38 -30,-44 Q-10,-62 16,-46 Q52,-50 56,-14 Q70,14 40,30 Q14,48 -16,36 Q-56,34 -58,-6Z" fill={ink.mustard} stroke={ink.brick} strokeWidth={10} />
          <path d="M-44,-4 Q-46,-28 -22,-32 Q-6,-46 14,-34 Q40,-36 42,-10 Q52,10 30,22 Q10,34 -12,26 Q-42,24 -44,-4Z" fill={ink.outline} />
        </g>
      )}
      {b.flame > 0 && (
        <g transform={`translate(${HOLE[0]},${HOLE[1] + 10}) scale(${b.flame * (0.9 + Math.sin(f / 2.5) * 0.08)})`}>
          <path d="M-70,10 Q-90,-60 -30,-100 Q-36,-50 0,-66 Q-8,-130 40,-170 Q40,-100 70,-76 Q100,-26 70,10Z" fill={ink.brick} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-40,10 Q-48,-20 -12,-50 Q-6,-20 16,-34 Q18,-70 40,-96 Q44,-50 54,-26 Q62,4 46,10Z" fill={ink.mustard} />
        </g>
      )}
      {b.ring > 0 && (
        <g opacity={b.ring}>
          <ellipse cx={HOLE[0]} cy={HOLE[1]} rx={96} ry={78} fill="none" stroke={ink.brick} strokeWidth={6} strokeDasharray="14 12" />
          <Callout x={HOLE[0] - 120} y={HOLE[1] + 4} size={70} text="15 FT" anchor="end" fill={ink.paper} />
          <Callout x={HOLE[0] - 120} y={HOLE[1] + 50} size={36} text="AROUND" anchor="end" fill={ink.paper} />
        </g>
      )}
      {/* smoke rolling up from the hole and drifting across the telescope */}
      {b.smoke > 0 && (
        <g opacity={b.smoke * (1 - b.clear)}>
          {Array.from({ length: 16 }, (_, i) => {
            const u = (b.smokeT / 110 + i / 16) % 1;
            const px = HOLE[0] + u * 620 + Math.sin(u * 5 + i) * 30 + b.clear * 500;
            const py = HOLE[1] - 40 - u * 380 - rnd(i, 7) * 40;
            const r = 26 + u * 70;
            return <circle key={i} cx={px} cy={py} r={r} fill={i % 3 ? ink.paper : ink.khaki} stroke={ink.outline} strokeWidth={4} opacity={0.9 * (1 - u * 0.6)} />;
          })}
        </g>
      )}
    </g>
  );
};

/** 2.17 "And there was one more convenient detail." Hold on the telescope. */
export const B217Detail: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const cam = camAt(
    [
      [0, { x: 1000, y: 620, scale: 1.0 }],
      [98, { x: 990, y: 600, scale: 1.08 }],
    ],
    f,
    Easing.inOut(Easing.sin),
  );
  return (
    <Stage cam={cam}>
      <Yard f={f} b={NONE} />
    </Stage>
  );
};

const FIRE_END: CamKey = [318, { x: 800, y: 600, scale: 1.75 }];

const burnAt = (f: number, w: { left: number; focused: number; burned: number; hole: number; fifteen: number }): Burn => ({
  sun: ramp(f, w.left - 12, 26, Easing.out(Easing.cubic)),
  beam: ramp(f, w.focused - 4, 22),
  flame: Math.min(ramp(f, w.burned - 4, 12, Easing.out(Easing.back(1.6))), 1 - ramp(f, w.hole + 34, 40) * 0.85),
  hole: ramp(f, w.hole - 6, 14),
  ring: ramp(f, w.fifteen - 4, 10),
  smoke: ramp(f, w.burned + 6, 30),
  smokeT: Math.max(0, f - w.burned),
  clear: 0,
});

/** 2.18 "At one point, the paper said, the great lens had been left facing the Sun. It focused the sunlight, and burned a hole fifteen feet around in the observatory." */
export const B218Burn: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const w = {
    left: wordAt("2.18", "left"),
    focused: wordAt("2.18", "focused"),
    burned: wordAt("2.18", "burned"),
    hole: wordAt("2.18", "hole"),
    fifteen: wordAt("2.18", "fifteen"),
  };
  const cam = camAt(
    [
      [0, { x: 990, y: 600, scale: 1.08 }],
      [w.left - 10, { x: 1000, y: 590, scale: 1.08 }],
      [w.left + 30, { x: 1080, y: 520, scale: 1.0 }],
      [w.focused + 26, { x: 1060, y: 540, scale: 1.02 }],
      [w.burned + 20, { x: 770, y: 640, scale: 1.85 }],
      FIRE_END,
    ],
    f,
  );
  return (
    <Stage cam={cam}>
      <Yard f={f} b={burnAt(f, w)} />
    </Stage>
  );
};

/** A candle in a brass stick, flame flickering (ground at y). */
const Candle: React.FC<{ x: number; y: number; scale: number; t: number }> = ({ x, y, scale, t }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <circle cx={0} cy={-190} r={120} fill={ink.mustard} opacity={0.22} />
    <Plate d="M-70,0 L70,0 Q60,-24 20,-28 L20,-40 L-20,-40 L-20,-28 Q-60,-24 -70,0Z" fill={ink.mustard} w={5} off={3} ht="ht-brick" htOpacity={0.3} />
    <Plate d="M-18,-40 L18,-40 L18,-170 L-18,-170Z" fill={ink.paper} w={5} off={3} />
    <path d={`M0,-172 Q${-14 + Math.sin(t / 3) * 3},-196 0,-${228 + Math.sin(t / 2) * 6} Q14,-196 0,-172Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
  </g>
);

/** A page folding shut along its middle: `fold` 0 open → 1 the top half lies face-down over the bottom. */
const FoldingPage: React.FC<{ x: number; y: number; scale: number; fold: number; day: number }> = ({ x, y, scale, fold, day }) => {
  const top = useFigureId("fold-top");
  const bot = useFigureId("fold-bot");
  const c = Math.cos(fold * Math.PI);
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <clipPath id={top}>
          <rect x={-320} y={-440} width={640} height={440} />
        </clipPath>
        <clipPath id={bot}>
          <rect x={-320} y={0} width={640} height={440} />
        </clipPath>
      </defs>
      {/* the top half (masthead) stays; the bottom half folds away behind it */}
      {c > 0 && (
        <g transform={`scale(1,${c})`} clipPath={`url(#${bot})`}>
          <SunPage x={0} y={0} day={day} />
        </g>
      )}
      <g clipPath={`url(#${top})`}>
        <SunPage x={0} y={0} day={day} />
      </g>
      {fold > 0.5 && <rect x={-300} y={-6} width={600} height={10} fill={ink.outline} opacity={0.35} />}
      <path d="M-300,0 L300,0" stroke={ink.outline} strokeWidth={4} opacity={0.5} />
    </g>
  );
};

/** 2.19 "Then the articles simply stopped. And from New York, there was no way to check any of it." */
export const B219Stopped: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const stopped = wordAt("2.19", "stopped");
  const york = wordAt("2.19", "York");
  const no = wordAt("2.19", "no");
  const closeAt = 8;
  const closeEnd = stopped - 8;
  const r = lerpF(f, [closeAt, closeEnd], [IRIS_MAX + 10, 0], Easing.in(Easing.cubic));
  const fold = lerpF(f, [stopped - 4, stopped + 12], [0, 1], Easing.inOut(Easing.cubic));
  const thump = pop(f, stopped + 10, 8);
  const lamp = pop(f, york - 10, 14);
  const deskCam = camAt(
    [
      [closeAt, { x: 1000, y: 760, scale: 1.2 }],
      [stopped + 14, { x: 1000, y: 650, scale: 1.25 }],
      [no - 4, { x: 940, y: 620, scale: 1.0 }],
      [203, { x: 945, y: 620, scale: 1.04 }],
    ],
    f,
  );
  const clear = ramp(f, 0, closeEnd, Easing.inOut(Easing.sin));
  const b: Burn = { sun: 1, beam: 1 - clear, flame: 0.15 * (1 - clear), hole: 1, ring: 1 - clear, smoke: 1, smokeT: 318 + f, clear };
  return (
    <AbsoluteFill>
      <Stage cam={deskCam} overlay={<Tag text="NO WAY TO CHECK" x={1020} y={150} enterFrame={no - 4} />}>
        <Desk w={1920} h={1080} lx={900} ly={600} />
        {lamp > 0 && <Candle x={420} y={860} scale={1.3 * lamp} t={f} />}
        <g transform={`translate(0,${(1 - thump) * -4})`}>
          <FoldingPage x={1000} y={820} scale={1.15} fold={fold} day={6} />
        </g>
      </Stage>
      {r > 0 && (
        <Iris r={r}>
          <Stage cam={FIRE_END[1]}>
            <Yard f={318 + f} b={b} />
          </Stage>
        </Iris>
      )}
    </AbsoluteFill>
  );
};
