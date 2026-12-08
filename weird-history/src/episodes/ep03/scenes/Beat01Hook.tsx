import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { TitleCard } from "../../../kit/TitleCard";
import { ink } from "../../../kit/palette";
import { Dancer, DancerTint } from "../../../kit/figures/Dancer";
import { BeatProps, dancePhase, segLocal, sfxLocal } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { SilDefs, Skyline } from "./parts/Town";

const HORIZON = 1085;
const FOOT_Y = 1345;

/** The silhouetted revellers: [x, scale, variant, facing, loop offset, loop period]. */
const DANCERS: [number, number, "troffea" | "woman" | "man", "left" | "right", number, number][] = [
  [115, 0.76, "man", "right", 7, 21],
  [270, 0.84, "woman", "left", 15, 19],
  [440, 0.92, "troffea", "right", 0, 20],
  [610, 0.82, "man", "left", 11, 22],
  [760, 0.8, "woman", "right", 4, 18],
  [895, 0.72, "man", "left", 17, 21],
];

/**
 * Beat 1, the hook: "A WHOLE TOWN COULDN'T STOP... / DANCING" slams in over a rotating mustard
 * sunburst. Below, a navy half-timbered skyline with the cathedral's single spire, and a line
 * of inked dancers jigging in front of it. The dancers join in, left to right, on
 * "a whole town started dancing".
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const slam = sfxLocal(1, "slam", 2);
  const shake = jolt(f, slam + 9, 16, 12);
  const pRise = enter(f, 0, 14, 110);
  const riseY = interpolate(pRise, [0, 1], [300, 0]);
  const town = segLocal(1, 1); // "a whole town started dancing."
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <SilDefs />
          <Sunburst cx={475} cy={HORIZON} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
          <g transform={`translate(0,${riseY})`}>
            <g filter="url(#sil-navy)">
              <Skyline
                y={HORIZON}
                cathedral={{ x: 640, scale: 0.33 }}
                houses={[
                  { x: 90, scale: 0.34, variant: 0 },
                  { x: 250, scale: 0.4, variant: 1, flip: true },
                  { x: 410, scale: 0.31, variant: 2 },
                  { x: 870, scale: 0.38, variant: 0, flip: true },
                  { x: 1030, scale: 0.33, variant: 1 },
                ]}
              />
            </g>
            <rect x={0} y={HORIZON - 2} width={1080} height={800} fill={ink.brick} />
            <rect x={0} y={HORIZON - 2} width={1080} height={800} fill="url(#ht-ink)" opacity={0.3} />
            <path d={`M0,${HORIZON} L1080,${HORIZON}`} stroke={ink.outline} strokeWidth={6} />
            <g filter="url(#silhouette)">
              {DANCERS.map(([x, s, variant, facing, off, period], i) => {
                // the troffea figure dances from the start; the others join in on "a whole town"
                const join = variant === "troffea" ? 0 : town + 4 + i * 4;
                const dancing = f >= join;
                const tint: DancerTint = "khaki";
                return (
                  <Dancer
                    key={i}
                    x={x}
                    y={FOOT_Y}
                    scale={s}
                    variant={variant}
                    tint={tint}
                    facing={facing}
                    pose={dancing ? "dance" : "stand"}
                    phase={dancePhase(f, off, period)}
                  />
                );
              })}
            </g>
          </g>
        </Layer>
      </PushIn>
      <TitleCard ribbon="A WHOLE TOWN COULDN'T STOP..." big="DANCING" enterFrame={slam} y={300} />
    </Paper>
  );
};
