import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { BeatProps, sfxLocal } from "../timeline";
import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles, SilDefs, Skyline } from "./parts/Town";
import { ImpactTicks, RedShoe } from "./parts/Props";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (t: number) => t * t * (3 - 2 * t);
const HORIZON = 1040;
const SHOE = { x: 310, y: 1250, scale: 8 };
const SHOE_CX = SHOE.x + 164; // visual centre of the shoe

/** Dusk bands from the top down: [y0, colour]. */
const BANDS: [number, string][] = [
  [0, ink.navy],
  [520, ink.navy2],
  [740, ink.brick],
  [900, ink.mustard],
];
const STARS: [number, number][] = [
  [140, 300], [330, 420], [520, 260], [700, 380], [880, 280], [230, 540], [800, 520], [610, 470],
];

/**
 * Beat 11: dusk in the empty square, five hundred years on. Silhouette houses and the single
 * spire against a striped sunset; one brick-red shoe sits alone on the cobbles while the camera
 * creeps in. On the tap sfx it lifts its toe and taps once, all by itself.
 */
export const Beat11Mystery: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const tapAt = sfxLocal(11, "tap", 164);
  // the toe rises over 7 frames, then snaps down on the tap
  const lift = f < tapAt - 7 ? 0 : f < tapAt ? 18 * ease((f - (tapAt - 7)) / 7) : interpolate(f, [tapAt, tapAt + 1, tapAt + 4], [18, -2, 0], clamp);
  const zoom = 1 + 0.22 * ease(interpolate(f, [0, durationInFrames], [0, 1], clamp));
  const shake = jolt(f, tapAt, 5, 6);
  const toe: [number, number] = [SHOE.x + 43 * SHOE.scale, SHOE.y - 1 * SHOE.scale];
  return (
    <Paper>
      <Layer>
        <HalftoneDefs />
        <SkyDefs />
        <SilDefs />
        <g transform={`translate(${shake[0]},${shake[1]}) translate(${SHOE_CX},${SHOE.y}) scale(${zoom}) translate(${-SHOE_CX},${-SHOE.y})`}>
          {BANDS.map(([y0, c], i) => (
            <rect key={i} x={-300} y={y0 - (i === 0 ? 300 : 0)} width={1680} height={(BANDS[i + 1]?.[0] ?? HORIZON) - y0 + (i === 0 ? 300 : 0)} fill={c} />
          ))}
          <rect x={-300} y={520} width={1680} height={220} fill="url(#ht-navy)" opacity={0.5} />
          <rect x={-300} y={740} width={1680} height={160} fill="url(#ht-mustard)" opacity={0.5} />
          {/* the sun going down behind the roofs */}
          <circle cx={300} cy={HORIZON - 20} r={130} fill={ink.paper} stroke={ink.outline} strokeWidth={8} />
          <circle cx={300} cy={HORIZON - 20} r={130} fill="url(#ht-mustard)" opacity={0.6} />
          {STARS.map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={5} fill={ink.paper} opacity={0.5 + 0.4 * Math.sin(f / 9 + i)} />
          ))}
          <g filter="url(#sil-navy)">
            <Skyline
              y={HORIZON}
              cathedral={{ x: 760, scale: 0.4 }}
              houses={[
                { x: 70, scale: 0.28, variant: 0 },
                { x: 200, scale: 0.24, variant: 2, flip: true },
                { x: 470, scale: 0.27, variant: 1 },
                { x: 590, scale: 0.23, variant: 0, flip: true },
                { x: 1010, scale: 0.27, variant: 2 },
              ]}
            />
          </g>
          <Cobbles y={HORIZON} seed={51} />
          <rect x={-300} y={HORIZON} width={1680} height={1200} fill={ink.navy} opacity={0.42} />
          {/* a long dusk shadow behind the shoe */}
          <ellipse cx={SHOE_CX + 120} cy={SHOE.y + 6} rx={260} ry={26} fill={ink.navy} opacity={0.55} />
          <RedShoe x={SHOE.x} y={SHOE.y} scale={SHOE.scale} lift={lift} />
          <ImpactTicks x={toe[0]} y={toe[1]} f={f - tapAt} r={70} />
        </g>
      </Layer>
    </Paper>
  );
};
