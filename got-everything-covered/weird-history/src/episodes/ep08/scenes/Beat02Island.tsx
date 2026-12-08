import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { FlagPin, IslandMap, MAP_ISLAND } from "../../../kit/figures/PigWarProps";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { ImpactTicks } from "../../ep03/scenes/parts/Props";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";

const MAP = { x: 475, y: 930, s: 1.3 } as const;
const ISLE: [number, number] = [MAP.x + MAP_ISLAND[0] * MAP.s, MAP.y + MAP_ISLAND[1] * MAP.s];

/**
 * Beat 2: "1859 · SAN JUAN ISLAND". A poster map of the island between Vancouver Island and the
 * Washington coast; the brick dotted border keeps wobbling back and forth as if being redrawn. On
 * "both countries claimed the land" a US flag pin and then a British flag pin stab down into the island.
 */
export const Beat02Island: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(2, "stamp", 12);
  const claimed = segLocal(2, 2); // "both countries claimed the land."
  const mapIn = enter(f, 0, 13, 120);
  const mapY = interpolate(mapIn, [0, 1], [1300, MAP.y]);
  const mapRot = interpolate(mapIn, [0, 1], [8, -1.5]);
  // the border swings Rosario ↔ Haro and back, never settling
  const border = 0.5 + 0.5 * Math.sin((f / 30) * 2.4 - 1.2);
  // pins drop from above and stab in
  const pinUS = claimed - 4;
  const pinGB = claimed + 12;
  const drop = (at: number) => smooth(ramp(f, at - 8, at));
  const shake = [jolt(f, pinUS, 10, 10), jolt(f, pinGB, 10, 10)].reduce<[number, number]>((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 950]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={475} cy={950} rays={30} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
          <g transform={`translate(${MAP.x},${mapY}) rotate(${mapRot}) translate(${-MAP.x},${-MAP.y})`}>
            <rect x={MAP.x - 330 * MAP.s} y={MAP.y - 280 * MAP.s} width={660 * MAP.s} height={560 * MAP.s} fill={ink.outline} transform="translate(14,16)" />
            <IslandMap x={MAP.x} y={MAP.y} scale={MAP.s} border={border} />
            {f >= pinUS - 8 && (
              <g transform={`translate(0,${interpolate(drop(pinUS), [0, 1], [-700, 0])})`}>
                <FlagPin x={ISLE[0] - 20} y={ISLE[1] + 4} scale={1.35} side="us" wave={(f / 40) % 1} />
              </g>
            )}
            {f >= pinGB - 8 && (
              <g transform={`translate(0,${interpolate(drop(pinGB), [0, 1], [-700, 0])})`}>
                <FlagPin x={ISLE[0] + 26} y={ISLE[1] + 14} scale={1.35} side="british" wave={(f / 40 + 0.4) % 1} />
              </g>
            )}
            <ImpactTicks x={ISLE[0] - 20} y={ISLE[1]} f={f - pinUS} r={70} />
            <ImpactTicks x={ISLE[0] + 26} y={ISLE[1] + 10} f={f - pinGB} r={70} />
          </g>
        </Layer>
      </PushIn>
      <Layer>
        <InkedStamp f={f} at={stampAt} text="1859 · SAN JUAN ISLAND" x={475} y={290} color={ink.brick} size={52} rotateDeg={-3} plate />
      </Layer>
    </Paper>
  );
};
