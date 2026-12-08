import React from "react";
import { Easing, interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Emu } from "../../../kit/figures/Emu";
import { Soldier } from "../../../kit/figures/Soldier";
import { Truck, TRUCK_BED } from "../../../kit/figures/Truck";
import { BeatProps, segLocal } from "../timeline";
import { Dust, enter, Field, Layer, PanelFrame, PushIn, raysDeg, Ridge, SkyBands, SkyDefs, Sun } from "./parts/Backdrop";
import { CAMPAIGN_DAYS, FlipCalendar } from "./parts/Calendar";

const HORIZON = 1010;
const SUN = { x: 230, y: 990, r: 190 };

/** The emus that stay behind to watch them go. */
const WATCHERS = [
  { x: 655, y: 1325, s: 0.6, phase: 0.1 },
  { x: 770, y: 1345, s: 0.72, phase: 0.5 },
  { x: 870, y: 1315, s: 0.56, phase: 0.8 },
];

/**
 * Beat 8: "After about a month, the army packed up and went home." The truck trundles
 * away to the left, small, its crew slumped, while the emus watch smugly. A corner
 * calendar flips from 2 Nov to 10 Dec 1932 through "After about a month,".
 */
export const Beat08Retreat: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const wentHome = segLocal(8, 1); // "the army packed up and went home."
  const pCal = enter(f, 0, 13, 150);
  const flip = interpolate(f, [6, wentHome + 6], [0, CAMPAIGN_DAYS.length - 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  // away to the left and into the distance
  const u = f / durationInFrames;
  const truckX = interpolate(u, [0, 1], [470, 110]);
  const truckY = interpolate(u, [0, 1], [1215, 1150]);
  const truckS = interpolate(u, [0, 1], [0.56, 0.42]);
  const bounce = Math.abs(Math.sin(f / 4)) * 0.35;
  const tailX = truckX + 340 * truckS;
  const calX = interpolate(pCal, [0, 1], [-400, 78]);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[400, 1100]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          {/* dusk: brick and mustard rays, the sun going down where they're headed */}
          <Sunburst cx={SUN.x} cy={SUN.y} rays={26} color={ink.brick} altColor={ink.mustard} rotateDeg={raysDeg(f, -1)} />
          <rect x={0} y={0} width={1080} height={HORIZON} fill="url(#ht-brick)" opacity={0.3} />
          <SkyBands y0={700} y1={HORIZON} opacity={0.75} />
          <Sun cx={SUN.x} cy={SUN.y} r={SUN.r} />
          <Ridge y={HORIZON} seed={21} amp={38} />
          <Field horizon={HORIZON + 10} stalks={240} color={ink.khaki} />
          {/* dust trail stretching back along the road */}
          {[0, 1, 2, 3].map((i) => {
            const age = ((f + i * 5) % 20) / 20;
            return <Dust key={i} x={tailX + 10 + age * 140 * truckS * 2} y={truckY - 6 - age * 22} r={(16 + age * 22) * truckS * 2} opacity={1 - age} />;
          })}
          <Truck
            x={truckX}
            y={truckY}
            scale={truckS}
            facing="left"
            bounce={bounce}
            wheelPhase={(f / 12) % 1}
            crew={
              <g>
                <Soldier x={TRUCK_BED.x0 + 70} y={TRUCK_BED.floorY} scale={0.62} facing="left" pose="slump" expression="glum" hat="slouch" />
                <Soldier x={TRUCK_BED.gunnerX - 40} y={TRUCK_BED.floorY} scale={0.62} facing="left" pose="slump" expression="glum" hat="slouch" />
              </g>
            }
          />
          {WATCHERS.map((e, i) => (
            <Emu key={i} x={e.x} y={e.y - Math.max(0, Math.sin(f / 7 + i * 2)) * 6} scale={e.s} facing="left" pose="stand" expression="smug" cycle={(f / 30 + e.phase) % 1} />
          ))}
        </Layer>
      </PushIn>
      {/* corner panel: the calendar flipping through the campaign */}
      <Layer style={{ transform: `translateX(${calX - 78}px) rotate(-3deg)`, transformOrigin: "220px 330px" }}>
        <HalftoneDefs />
        <PanelFrame x={60} y={176} w={330} h={350} fill={ink.navy} />
        <rect x={60} y={176} width={330} height={350} fill="url(#ht-khaki)" opacity={0.25} />
        <FlipCalendar x={95} y={226} index={flip} w={260} h={270} />
      </Layer>
    </Paper>
  );
};
