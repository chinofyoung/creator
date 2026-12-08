import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { TitleCard } from "../../../kit/TitleCard";
import { ink } from "../../../kit/palette";
import { Onoda, Rifle } from "../../../kit/figures/Onoda";
import { JungleLayer } from "../../../kit/figures/JungleProps";
import { BeatProps, sfxLocal } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { swayOf } from "./parts/Jungle";

/** Ground and sun sit 30 px lower than the other beats so the cap clears the "Y" even at the end of the push-in. */
const GROUND = 1330;
const SUN = { x: 475, y: 1010, r: 320 } as const;
const ONODA = { x: 470, s: 2.05 } as const;

/**
 * Beat 1, the hook: "HE KEPT FIGHTING FOR" / "29 YEARS" slams in over a slow navy sunburst. Below it, against
 * a big poster sun, Onoda stands as a solid ink silhouette among jungle fronds, rifle slung on his shoulder.
 * Still and dignified: only the fronds rock and the camera pushes in slowly.
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const slam = sfxLocal(1, "slam", 2);
  const shake = jolt(f, slam + 9, 10, 12);
  const rise = interpolate(enter(f, 0, 16, 90), [0, 1], [260, 0]);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={SUN.x} cy={SUN.y} rays={28} color={ink.navy} altColor={ink.paper} rotateDeg={raysDeg(f) * 0.5} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
          <g transform={`translate(0,${rise})`}>
            {/* the poster sun the silhouette stands against */}
            <circle cx={SUN.x + 10} cy={SUN.y + 10} r={SUN.r} fill={ink.outline} />
            <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill={ink.brick} />
            <circle cx={SUN.x} cy={SUN.y} r={SUN.r * 0.8} fill={ink.mustard} />
            <circle cx={SUN.x} cy={SUN.y} r={SUN.r * 0.8} fill="url(#ht-brick)" opacity={0.25} />
            <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="none" stroke={ink.outline} strokeWidth={8} />
            {/* everything in front of the sun is one solid ink silhouette */}
            <g filter="url(#silhouette)">
              <JungleLayer x={110} y={GROUND + 10} width={400 / 0.75} depth={0.2} scale={0.75} seed={8} sway={swayOf(f)} />
              <JungleLayer x={880} y={GROUND + 10} width={420 / 0.8} depth={0.2} scale={0.8} seed={19} sway={swayOf(f, 0.5)} />
              <rect x={-200} y={GROUND} width={1480} height={700} />
              <g transform={`translate(${ONODA.x},${GROUND}) scale(${ONODA.s})`}>
                {/* slung lower and shorter than the kit's slung rifle so the muzzle clears the bottom of "29" even at the end of the push-in */}
                <Rifle butt={[-44, -60]} muzzle={[-70, -278]} w={4} off={0} lod={false} />
              </g>
              <Onoda x={ONODA.x} y={GROUND} scale={ONODA.s} facing="right" pose="stand" rifle={false} />
            </g>
          </g>
        </Layer>
      </PushIn>
      <TitleCard ribbon="HE KEPT FIGHTING FOR" big="29 YEARS" enterFrame={slam} y={300} />
    </Paper>
  );
};
