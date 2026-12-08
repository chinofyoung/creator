import React from "react";
import { interpolate, spring } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Napoleon } from "../../../kit/figures/Napoleon";
import { Rabbit } from "../../../kit/figures/Rabbit";
import { BeatProps, ramp, segLocal, sfxLocal } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, rng, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
import { HAT_RABBIT_K, hatSeat, hatTilt } from "./parts/HatSeat";

const NX = 470;
const TOP = 1160; // plinth top, where he stands
const NS = 2.0;
/** The hat rabbit, drawn on its own at the victory-pose seat (not the kit's hatRabbit: its outlines blob at this scale). */
const SEAT = hatSeat("victory");
const HAT_S = HAT_RABBIT_K * NS;
const TILT = hatTilt("victory");
const seatAt: [number, number] = [NX + SEAT[0] * NS, TOP + SEAT[1] * NS];

/** The crowd that gathers round the plinth on "Defeated...": [x, ground y, scale, tint, facing, arrive offset]. */
const CROWD: [number, number, number, "khaki" | "paper", "left" | "right", number][] = (() => {
  const r = rng(1111);
  // up on the plinth top beside his boots, then on the grass in front (kept above the caption band)
  const spots: [number, number][] = [
    [282, TOP + 4], [612, TOP + 2], [352, TOP + 6], [670, TOP + 4],
    [80, TOP + 128], [170, TOP + 150], [262, TOP + 138], [350, TOP + 156], [580, TOP + 152], [668, TOP + 136], [770, TOP + 150], [860, TOP + 130], [960, TOP + 146],
  ];
  return spots.map(([x, y], i) => [x, y, (y > TOP + 40 ? 1.25 : 1.0) * (0.9 + r() * 0.2), r() < 0.65 ? "khaki" : "paper", x < NX ? "right" : "left", i * 2.4]);
})();

/** A brick ribbon banner with an Anton line, sliding in from the left at `at`. */
const Banner: React.FC<{ f: number; at: number; text: string; y: number }> = ({ f, at, text, y }) => {
  const t = f - at;
  if (t < 0) return null;
  const p = spring({ frame: t, fps: 30, config: { damping: 11, stiffness: 190, mass: 0.7 } });
  const d = `M60,${y - 58} L960,${y - 72} L942,${y} L960,${y + 72} L60,${y + 58} L78,${y}Z`;
  return (
    <g transform={`translate(${interpolate(p, [0, 1], [-1100, 0])},0) rotate(-2 505 ${y})`}>
      <path d={d} fill={ink.outline} transform="translate(8,9)" />
      <path d={d} fill={ink.brick} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M110,${y - 46} L910,${y - 58} M110,${y + 46} L910,${y + 58}`} stroke={ink.paper} strokeWidth={3} opacity={0.8} />
      <text x={505} y={y + 26} textAnchor="middle" fontFamily={titleFont} fontSize={74} textLength={760} lengthAdjust="spacingAndGlyphs" fill={ink.paper} stroke={ink.outline} strokeWidth={8} paintOrder="stroke" strokeLinejoin="round">
        {text}
      </text>
    </g>
  );
};

/** The heroic plinth: an inked stone block under his boots. */
const Plinth: React.FC = () => (
  <g>
    <path d={`M${NX - 250},${TOP + 160} L${NX + 250},${TOP + 160} L${NX + 220},${TOP} L${NX - 220},${TOP}Z`} fill={ink.outline} transform="translate(10,10)" />
    <path d={`M${NX - 250},${TOP + 160} L${NX + 250},${TOP + 160} L${NX + 220},${TOP} L${NX - 220},${TOP}Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
    <path d={`M${NX - 250},${TOP + 160} L${NX + 250},${TOP + 160} L${NX + 220},${TOP} L${NX - 220},${TOP}Z`} fill="url(#ht-khaki)" opacity={0.55} />
    <path d={`M${NX - 228},${TOP + 34} L${NX + 228},${TOP + 34}`} stroke={ink.outline} strokeWidth={5} />
    <path d={`M${NX - 140},${TOP + 70} L${NX - 120},${TOP + 110} M${NX + 150},${TOP + 60} L${NX + 166},${TOP + 96}`} stroke={ink.outline} strokeWidth={4} opacity={0.6} />
  </g>
);

/**
 * Beat 11: "Europe's greatest general." Napoleon on a plinth in the poster victory pose, arm raised,
 * over a sunburst, under a banner. "Defeated..." His face falls, and rabbits gather round the plinth.
 * "...by bunnies." One bounds up onto his bicorne and sits there, smugly. The DEFEATED stamp lands on
 * the wah-wah. He holds the pose to the end: dignified, mostly.
 */
export const Beat11Defeated: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const defeated = segLocal(11, 1); // "Defeated..."
  const bunnies = segLocal(11, 2); // "by bunnies."
  const stampAt = sfxLocal(11, "stamp", 135);
  const rise = interpolate(enter(f, 0, 14, 120), [0, 1], [260, 0]);
  const glum = f >= defeated + 4;
  const leapAt = bunnies - 4;
  const leapT = ramp(f, leapAt, leapAt + 12);
  const onHat = f >= leapAt + 12;
  const from: [number, number] = [NX + 260, TOP + 6];
  const shake = jolt(f, stampAt, 12, 10);
  const droop = f >= stampAt + 3 ? Math.sin((f - stampAt) * 1.6) * 2 * Math.max(0, 1 - (f - stampAt) / 30) : 0;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[NX, 900]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={NX} cy={800} rays={28} color={ink.navy} altColor={ink.paper} rotateDeg={raysDeg(f)} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-paper)" opacity={0.18} />
          <g transform={`translate(0,${rise})`}>
            {/* the big poster sun behind him */}
            <circle cx={NX + 10} cy={830} r={300} fill={ink.outline} transform="translate(10,10)" />
            <circle cx={NX + 10} cy={830} r={300} fill={ink.mustard} stroke={ink.outline} strokeWidth={8} />
            <circle cx={NX + 10} cy={830} r={300} fill="url(#ht-brick)" opacity={0.28} />
            <circle cx={NX + 10} cy={830} r={250} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.5} />
            {/* ground */}
            <path d={`M-40,${TOP + 110} Q540,${TOP + 70} 1120,${TOP + 100} L1120,1960 L-40,1960Z`} fill={ink.khaki} stroke={ink.outline} strokeWidth={7} />
            <path d={`M-40,${TOP + 110} Q540,${TOP + 70} 1120,${TOP + 100} L1120,1960 L-40,1960Z`} fill="url(#ht-navy)" opacity={0.2} />
            <Plinth />
            {/* the crowd behind the plinth's front edge (the ones up on the plinth top) */}
            {CROWD.filter(([, y]) => y < TOP + 40).map(([x, y, s, tint, facing, off], i) => {
              const t = ramp(f, defeated + off, defeated + off + 10);
              if (t <= 0) return null;
              return <Rabbit key={`b${i}`} x={x} y={y - Math.sin(t * Math.PI) * 50} scale={s} facing={facing} pose={t < 1 ? "hop" : "sit"} phase={t < 1 ? 0.2 + t * 0.6 : ((f + off * 7) / 26) % 1} tint={tint} />;
            })}
            <Napoleon x={NX + droop} y={TOP} scale={NS} facing="right" pose="victory" expression={glum ? "glum" : "proud"} />
            {/* the hat rabbit: a bound from the plinth to the crown, then it sits there, smug */}
            {leapT > 0 && !onHat && (
              <Rabbit
                x={from[0] + (seatAt[0] - from[0]) * leapT}
                y={from[1] + (seatAt[1] - from[1]) * leapT - Math.sin(leapT * Math.PI) * 160}
                scale={HAT_S}
                facing="left"
                pose="hop"
                phase={0.2 + leapT * 0.6}
                tint="paper"
              />
            )}
            {onHat && (
              <g transform={`translate(${droop},0) rotate(${TILT} ${seatAt[0]} ${seatAt[1]})`}>
                <Rabbit x={seatAt[0]} y={seatAt[1]} scale={HAT_S} facing="right" pose="smug" phase={(f - leapAt) / 30} tint="paper" />
              </g>
            )}
            {/* the crowd in front, on the grass */}
            {CROWD.filter(([, y]) => y >= TOP + 40).map(([x, y, s, tint, facing, off], i) => {
              const t = ramp(f, defeated + off, defeated + off + 10);
              if (t <= 0) return null;
              const x0 = x < NX ? -80 : 1160;
              return (
                <Rabbit key={`f${i}`} x={x0 + (x - x0) * t} y={y - Math.sin(t * Math.PI) * 40} scale={s} facing={facing} pose={t < 1 ? "hop" : "sit"} phase={t < 1 ? (t * 3) % 1 : ((f + off * 7) / 26) % 1} tint={tint} />
              );
            })}
          </g>
        </Layer>
      </PushIn>
      <Layer>
        <Banner f={f} at={4} text="EUROPE'S GREATEST GENERAL" y={210} />
        <InkedStamp f={f} at={stampAt} text="DEFEATED" x={510} y={960} color={ink.brick} size={140} rotateDeg={-12} plate />
      </Layer>
    </Paper>
  );
};
