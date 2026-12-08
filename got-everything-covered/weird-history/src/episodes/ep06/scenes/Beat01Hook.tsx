import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { TitleCard } from "../../../kit/TitleCard";
import { ink } from "../../../kit/palette";
import { Napoleon } from "../../../kit/figures/Napoleon";
import { Rabbit } from "../../../kit/figures/Rabbit";
import { BeatProps, ramp, segLocal, sfxLocal } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Tufts } from "./parts/Meadow";

const GROUND = 1330;
const NAP_X = 430;
const NAP_S = 1.95;

/**
 * Beat 1, the hook: "NAPOLEON WAS ATTACKED BY..." / "RABBITS" slams in over a navy sunburst.
 * Below, Napoleon's silhouette stands hand-in-coat against a big mustard sun, and one small
 * paper rabbit sits at his boot. On "By rabbits." the rabbit hops up beside the boot and turns smug.
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const slam = sfxLocal(1, "slam", 2);
  const byRabbits = segLocal(1, 2); // "By rabbits."
  const shake = jolt(f, slam + 9, 16, 12);
  const rise = interpolate(enter(f, 0, 14, 110), [0, 1], [380, 0]);
  // the rabbit: sits with twitching ears, then one hop toward the boot and a smug look
  const hopT = ramp(f, byRabbits - 6, byRabbits + 8);
  const hopping = hopT > 0 && hopT < 1;
  const rx = interpolate(hopT, [0, 1], [720, 600]);
  const pose = hopping ? "hop" : hopT >= 1 ? "smug" : "sit";
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={NAP_X} cy={1000} rays={28} color={ink.navy} altColor={ink.paper} rotateDeg={raysDeg(f)} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-paper)" opacity={0.18} />
          <g transform={`translate(0,${rise})`}>
            {/* the big poster sun behind him */}
            <circle cx={NAP_X + 10} cy={1000} r={300} fill={ink.outline} transform="translate(10,10)" />
            <circle cx={NAP_X + 10} cy={1000} r={300} fill={ink.mustard} stroke={ink.outline} strokeWidth={8} />
            <circle cx={NAP_X + 10} cy={1000} r={300} fill="url(#ht-brick)" opacity={0.28} />
            <circle cx={NAP_X + 10} cy={1000} r={250} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.5} />
            {/* a low grassy rise */}
            <path d={`M-40,${GROUND + 20} Q300,${GROUND - 40} 540,${GROUND - 20} Q800,${GROUND - 4} 1120,${GROUND + 10} L1120,1960 L-40,1960Z`} fill={ink.khaki} stroke={ink.outline} strokeWidth={7} />
            <path d={`M-40,${GROUND + 20} Q300,${GROUND - 40} 540,${GROUND - 20} Q800,${GROUND - 4} 1120,${GROUND + 10} L1120,1960 L-40,1960Z`} fill="url(#ht-navy)" opacity={0.2} />
            <Tufts y0={GROUND + 10} y1={1560} n={26} seed={4} />
            <g filter="url(#silhouette)">
              <Napoleon x={NAP_X} y={GROUND - 22} scale={NAP_S} pose="handInCoat" facing="right" />
            </g>
            <Rabbit
              x={rx}
              y={GROUND - 16 - Math.sin(hopT * Math.PI) * 30}
              scale={1.2}
              facing="left"
              pose={pose}
              phase={hopping ? hopT : (f / 34) % 1}
              tint="paper"
            />
          </g>
        </Layer>
      </PushIn>
      <TitleCard ribbon="NAPOLEON WAS ATTACKED BY..." big="RABBITS" enterFrame={slam} y={250} />
    </Paper>
  );
};
