import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { MP } from "../../../kit/figures/Victorian";
import { Chamber } from "../../../kit/figures/Westminster";
import { BeatProps, ramp, segEndLocal, smooth } from "../timeline";
import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { StinkTrio } from "./parts/Stink";
import { EvacMap, MAP_CITY } from "./parts/Props";

const FLOOR = 1330;
const MAP = { x: 150, y: 330, w: 700, h: 520 } as const;
/** The gesturing MP and the pointing hand (MP rig: gesture hand at local [104, -258]). */
const GM = { x: 165, s: 1.3 } as const;
const HAND: [number, number] = [GM.x + 104 * GM.s, FLOOR - 258 * GM.s];

/**
 * Beat 7. "Some even talked about moving Parliament out of London." In the Commons, a map is pinned up over the
 * Speaker's chair. A stern MP taps London on it with a long pointer, and a brick dotted arrow draws itself out of the
 * smoky city to a "?" flag in the countryside. The two MPs opposite, fists clamped to their noses, nod along hopefully.
 * Stink keeps seeping up off the floor between them. This beat has no sfx.
 */
export const Beat07Move: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const end = segEndLocal(7, 0);
  const mapIn = enter(f, 0, 13, 150);
  const route = smooth(ramp(f, 30, end - 12));
  // the pointer taps London, then follows the arrow out
  const tip0: [number, number] = [MAP.x + MAP.w * MAP_CITY[0] + 62, MAP.y + MAP.h * MAP_CITY[1] - 14];
  const tip1: [number, number] = [MAP.x + MAP.w * 0.8, MAP.y + MAP.h * 0.34];
  const tap = f < 30 ? Math.abs(Math.sin((f / 30) * Math.PI * 3)) * 18 : 0;
  const tip: [number, number] = [tip0[0] + (tip1[0] - tip0[0]) * route, tip0[1] + (tip1[1] - tip0[1]) * route - tap];
  // the others nod hopefully: little bows about their feet, out of step
  const nod = (k: number) => (f > 24 ? Math.max(0, Math.sin(((f - 24) / 11) * Math.PI + k)) * 4 : 0);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 900]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={1920} fill={ink.navy} />
          <Chamber x={540} y={FLOOR} width={1080} />
          <rect x={0} y={FLOOR} width={1080} height={620} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} />
          <rect x={0} y={FLOOR} width={1080} height={620} fill="url(#ht-navy)" opacity={0.5} />
          <g transform={`translate(0,${interpolate(mapIn, [0, 1], [-700, 0])})`}>
            {/* hanging cords */}
            <path d={`M${MAP.x + 90},${MAP.y} L${MAP.x + MAP.w / 2},${MAP.y - 120} L${MAP.x + MAP.w - 90},${MAP.y}`} stroke={ink.outline} strokeWidth={6} fill="none" />
            <EvacMap x={MAP.x} y={MAP.y} w={MAP.w} h={MAP.h} progress={route} f={f} />
          </g>
          <StinkTrio x={520} y={FLOOR + 30} f={f} scale={0.85} length={360} spread={46} grow={smooth(ramp(f, 4, 30))} seed={3} fade={70} puffs />
          <MP x={GM.x} y={FLOOR} scale={GM.s} facing="right" pose="gesture" variant={2} />
          {/* the long pointer, hand to map */}
          <path d={`M${HAND[0]},${HAND[1]} L${tip[0]},${tip[1]}`} stroke={ink.outline} strokeWidth={16} strokeLinecap="round" />
          <path d={`M${HAND[0]},${HAND[1]} L${tip[0]},${tip[1]}`} stroke={ink.khaki} strokeWidth={7} strokeLinecap="round" />
          <circle cx={tip[0]} cy={tip[1]} r={8} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
          <g transform={`rotate(${-nod(0)} 690 ${FLOOR})`}>
            <MP x={690} y={FLOOR} scale={1.25} facing="left" pose="cough" variant={0} />
          </g>
          <g transform={`rotate(${-nod(1.6)} 900 ${FLOOR})`}>
            <MP x={900} y={FLOOR} scale={1.25} facing="left" pose="cough" variant={1} />
          </g>
        </Layer>
      </PushIn>
    </Paper>
  );
};
