import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { TitleCard } from "../../../kit/TitleCard";
import { ink } from "../../../kit/palette";
import { GeorgianHouse } from "../../../kit/figures/Georgian";
import { BeerWave } from "../../../kit/figures/BeerWave";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { PorterSheet } from "./parts/London";

const STREET = 1300;
const SUN = [475, 1000] as const;
/** A terrace of St Giles houses: [x, scale, variant]. */
const ROW: [number, number, 0 | 1 | 2][] = [
  [110, 1.18, 1],
  [330, 1.24, 0],
  [560, 1.3, 2],
  [780, 1.2, 0],
  [995, 1.24, 1],
];

/**
 * Beat 1, the hook: "LONDON, 1814: A FLOOD OF..." / "BEER" slams in over a mustard sunburst.
 * Below, a terrace of Georgian brick houses, and a foaming dark wave of porter rolling in from the
 * left and curling over the rooftops in poster style. No people anywhere in the frame.
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const slam = sfxLocal(1, "slam", 2);
  const shake = jolt(f, slam + 9, 16, 12);
  const riseY = interpolate(enter(f, 0, 14, 110), [0, 1], [300, 0]);
  const withBeer = segLocal(1, 2); // "With beer."
  // the wave slides in from the left and keeps rolling; it rears up on "With beer."
  const travel = smooth(ramp(f, 4, durationInFrames));
  const waveX = interpolate(travel, [0, 1], [20, 330]);
  const rear = smooth(ramp(f, withBeer - 10, withBeer + 26));
  const waveS = 1.02 + 0.12 * travel;
  const progress = 0.35 + 0.65 * smooth(ramp(f, 0, durationInFrames - 20));
  const height = 0.78 + 0.14 * rear;
  const tail = waveX + (-470 + 60) * waveS;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={SUN[0]} cy={SUN[1]} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-paper)" opacity={0.18} />
          <g transform={`translate(0,${riseY})`}>
            {ROW.map(([x, s, v]) => (
              <GeorgianHouse key={x} x={x} y={STREET} scale={s} variant={v} />
            ))}
            <Cobbles y={STREET} seed={17} />
            <PorterSheet x0={-20} x1={tail} y={STREET + 30} level={40} phase={f / 120} />
            <BeerWave x={waveX} y={STREET + 30} scale={waveS} progress={progress} height={height} />
          </g>
        </Layer>
      </PushIn>
      <TitleCard ribbon="LONDON, 1814: A FLOOD OF..." big="BEER" enterFrame={slam} y={300} />
    </Paper>
  );
};
