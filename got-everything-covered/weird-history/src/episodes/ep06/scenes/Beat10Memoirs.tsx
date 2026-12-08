import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { MemoirBook } from "../../../kit/figures/HuntProps";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, Layer, rng, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { NameTag } from "./parts/Meadow";

const BOOK_X = 540;
const BOOK_Y = 1250;
const BOOK_S = 2.0;
/** Screen point of the rabbit sketch on the open book's right page (MemoirBook draws it at local (-4, -74) + the open shift). */
const SKETCH: [number, number] = [BOOK_X + (96 + 0) * BOOK_S, BOOK_Y - 74 * BOOK_S];

/** Top-down writing desk: khaki planks with grain, and a pool of lamplight. */
const Desk: React.FC = () => {
  const r = rng(1010);
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={ink.khaki} />
      <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-navy)" opacity={0.28} />
      {Array.from({ length: 7 }, (_, i) => {
        const x = i * 170 - 30;
        return (
          <g key={i}>
            <path d={`M${x},0 L${x},1920`} stroke={ink.outline} strokeWidth={6} opacity={0.7} />
            {Array.from({ length: 5 }, (_, j) => {
              const gy = r() * 1920;
              const gx = x + 30 + r() * 110;
              return <path key={j} d={`M${gx},${gy} q${12 + r() * 10},${60} 0,${130 + r() * 80}`} stroke={ink.outline} strokeWidth={3} fill="none" opacity={0.3} />;
            })}
          </g>
        );
      })}
      {/* the lamplight */}
      <circle cx={540} cy={900} r={760} fill="url(#ht-mustard)" opacity={0.5} />
      <circle cx={540} cy={900} r={520} fill={ink.mustard} opacity={0.18} />
    </g>
  );
};

/** An ink pot with a quill standing in it. Base centre (x, y). */
const InkPot: React.FC<{ x: number; y: number; wiggle: number }> = ({ x, y, wiggle }) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={8} cy={6} rx={70} ry={22} fill={ink.outline} opacity={0.35} />
    <path d="M-56,0 Q-62,-70 -30,-86 L30,-86 Q62,-70 56,0Z" fill={ink.outline} transform="translate(7,7)" />
    <path d="M-56,0 Q-62,-70 -30,-86 L30,-86 Q62,-70 56,0Z" fill={ink.navy} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-40,-20 Q-44,-60 -24,-72" stroke={ink.paper} strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />
    <rect x={-30} y={-104} width={60} height={20} rx={4} fill={ink.outline} />
    <g transform={`rotate(${18 + wiggle} 0 -96)`}>
      <path d="M0,-96 Q-30,-200 10,-300 Q30,-210 6,-96Z" fill={ink.paper} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
      <path d="M3,-100 Q-4,-200 10,-290" stroke={ink.outline} strokeWidth={4} fill="none" />
    </g>
  </g>
);

/** Round wire spectacles, folded. Centre (x, y). */
const Spectacles: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y}) rotate(-14)`} fill="none" stroke={ink.outline} strokeLinecap="round">
    <circle cx={-44} cy={0} r={36} strokeWidth={8} fill={ink.paper} fillOpacity={0.35} />
    <circle cx={44} cy={0} r={36} strokeWidth={8} fill={ink.paper} fillOpacity={0.35} />
    <path d="M-10,-4 Q0,-14 10,-4" strokeWidth={7} />
    <path d="M-80,-4 L-130,22 M80,-4 L120,30" strokeWidth={6} />
    <path d="M-58,-14 L-40,-22" stroke={ink.paper} strokeWidth={5} opacity={0.8} />
  </g>
);

/**
 * Beat 10: "At least..." An old leather book whooshes onto a lamplit desk: "MEMOIRS · GEN.
 * THIÉBAULT". On "that's how one general told it in his memoirs" it falls open on a page with a
 * little rabbit sketch, and the camera eases in on it. One man's story, told in his own book.
 */
export const Beat10Memoirs: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const whoosh = sfxLocal(10, "whoosh", 3);
  const told = segLocal(10, 1); // "that's how one general told it in his memoirs."
  const slide = interpolate(enter(f, whoosh - 2, 13, 150), [0, 1], [1100, 0]);
  const open = smooth(ramp(f, told + 4, told + 30));
  // camera: hold on the cover, then push in toward the rabbit sketch once the book is open
  const push = smooth(ramp(f, told + 26, durationInFrames));
  const zoom = 1 + push * 0.32;
  const origin = SKETCH;
  return (
    <Paper>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: `${origin[0]}px ${origin[1] - 120}px` }}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Desk />
          <Spectacles x={230} y={560} />
          <InkPot x={860} y={640} wiggle={Math.sin(f / 10) * 2} />
          <g transform={`translate(0,${slide}) rotate(${-3 * (1 - open)} ${BOOK_X} ${BOOK_Y})`}>
            <ellipse cx={BOOK_X + 20} cy={BOOK_Y + 16} rx={220 + open * 240} ry={30} fill={ink.outline} opacity={0.35} />
            <MemoirBook x={BOOK_X} y={BOOK_Y} scale={BOOK_S} open={open} />
          </g>
        </Layer>
      </div>
      <Layer>
        <NameTag f={f} at={told} x={330} y={330} title="THIÉBAULT" sub="ONE GENERAL'S MEMOIRS" rotateDeg={-3} />
      </Layer>
    </Paper>
  );
};
