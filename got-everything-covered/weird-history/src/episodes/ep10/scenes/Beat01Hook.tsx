import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Gentleman1858 } from "../../../kit/figures/Victorian";
import { VictorianSkyline } from "../../../kit/figures/StinkProps";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { HookTitle, StinkTrio } from "./parts/Stink";

const SKY = 1150;
const STREET = 1330;

/**
 * Beat 1, the hook: over a slowly turning mustard sunburst, a brick ribbon "LONDON, 1858" slams in and "THE GREAT" /
 * "STINK" punch in under it. Below, the 1858 skyline sprouts trios of stink ribbons out of its rooftops, and a
 * top-hatted gentleman in the street pinches his nose. On "London smelled so bad" a ribbon trio rises right beside him
 * and he shudders; on "it changed history" the rooftop ribbons surge.
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const slam = sfxLocal(1, "slam", 2);
  const soBad = segLocal(1, 1); // "London smelled so bad,"
  const history = segLocal(1, 2); // "it changed history."
  const shake = jolt(f, slam + 11, 16, 12);
  const rise = interpolate(enter(f, 0, 14, 110), [0, 1], [300, 0]);
  const surge = 1 + 0.25 * smooth(ramp(f, history, history + 14));
  const near = smooth(ramp(f, soBad - 6, soBad + 20));
  const shudder = f >= soBad + 8 && f < soBad + 26 ? Math.sin((f - soBad) * 2.4) * 5 : 0;
  const gentIn = interpolate(enter(f, 8, 13, 150), [0, 1], [1300, 760]);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={475} cy={SKY - 40} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
          <g transform={`translate(0,${rise})`}>
            <VictorianSkyline x={475} y={SKY} width={1300} />
            {/* rooftop stink, rising out of the city */}
            {[
              { x: 130, y: SKY - 110, at: 18, s: 0.9, len: 300 },
              { x: 420, y: SKY - 130, at: 26, s: 0.95, len: 320 },
              { x: 960, y: SKY - 120, at: 34, s: 0.85, len: 280 },
            ].map((r, i) => (
              <StinkTrio key={i} x={r.x} y={r.y} f={f} scale={r.s * surge} length={r.len} grow={smooth(ramp(f, r.at, r.at + 30))} seed={i} fade={90} />
            ))}
            <rect x={-20} y={SKY} width={1120} height={800} fill={ink.khaki} stroke={ink.outline} strokeWidth={8} />
            <rect x={-20} y={SKY} width={1120} height={800} fill="url(#ht-navy)" opacity={0.3} />
            <path d={`M-20,${STREET + 4} L1100,${STREET + 4}`} stroke={ink.outline} strokeWidth={6} opacity={0.6} />
            <g transform={`translate(${shudder},0)`}>
              <Gentleman1858 x={gentIn} y={STREET} scale={1.6} facing="left" pose="pinch" />
            </g>
            {/* the trio that finds his nose: a floating wisp (base faded out) drifting in front of him up to his face */}
            <StinkTrio x={540} y={1150} f={f} scale={0.85} length={300} spread={44} rotate={30} grow={near} seed={5} fade={110} />
          </g>
        </Layer>
      </PushIn>
      <Layer>
        <HookTitle f={f} at={slam} y={260} />
      </Layer>
    </Paper>
  );
};
