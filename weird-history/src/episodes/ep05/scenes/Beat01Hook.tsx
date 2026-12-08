import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { TitleCard } from "../../../kit/TitleCard";
import { ink } from "../../../kit/palette";
import { Bucket, BUCKET_HANDLE_TOP } from "../../../kit/figures/Bucket";
import { Ghirlandina, TwoTowers } from "../../../kit/figures/ItalianCities";
import { BeatProps, ramp, segLocal, sfxLocal } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { CreakTicks, Hills, Plain } from "./parts/Italy";

const GROUND = 1310;
const PIVOT: [number, number] = [490, -80];
const BASE_Y = 1215; // bucket base at rest
const B_S = 1.25;

/**
 * Beat 1, the hook: "TWO CITIES WENT TO WAR OVER... / A BUCKET" slams in over a navy sunburst.
 * Below, Modena's Ghirlandina and Bologna's Two Towers stand at either edge of the plain, and a
 * wooden bucket swings between them on a long rope from above. On the creak it lurches into a
 * bigger swing; on "Over a bucket." it pops.
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const slam = sfxLocal(1, "slam", 2);
  const creak = sfxLocal(1, "creak", 100);
  const over = segLocal(1, 2); // "Over a bucket."
  const shake = jolt(f, slam + 9, 16, 12);
  const rise = interpolate(enter(f, 0, 14, 110), [0, 1], [320, 0]);
  // pendulum: a gentle swing, kicked into a bigger one on the creak, decaying after
  const kick = f >= creak ? Math.exp(-(f - creak) / 50) : 0;
  const amp = 0.2 + 0.32 * kick;
  const swing = amp * Math.sin((f - 4) / 13);
  const pop = 1 + 0.1 * Math.max(0, Math.sin(Math.min(1, ramp(f, over - 2, over + 10)) * Math.PI));
  const s = B_S * pop;
  // rope from the pivot down to the handle apex (local units of the bucket)
  const ropeLocal = (BASE_Y - PIVOT[1]) / s - BUCKET_HANDLE_TOP;
  // the bucket's base, for a rope whose top stays fixed at PIVOT
  const baseY = PIVOT[1] + (ropeLocal + BUCKET_HANDLE_TOP) * s;
  const angle = (swing * 24 * Math.PI) / 180;
  const apexDist = ropeLocal * s;
  const apex: [number, number] = [PIVOT[0] - Math.sin(angle) * apexDist, PIVOT[1] + Math.cos(angle) * apexDist];
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[490, 1000]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={490} cy={1010} rays={28} color={ink.navy2} altColor={ink.paper} rotateDeg={raysDeg(f)} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-paper)" opacity={0.2} />
          <g transform={`translate(0,${rise})`}>
            <Hills y={GROUND} seed={5} amp={40} />
            <Ghirlandina x={120} y={GROUND + 10} scale={0.66} />
            <TwoTowers x={905} y={GROUND + 10} scale={0.62} facing="left" />
            <Plain y={GROUND} seed={8} />
          </g>
          <Bucket x={PIVOT[0]} y={baseY} scale={s} ropeLength={ropeLocal} swing={swing} />
          <CreakTicks x={apex[0]} y={apex[1] + 40} t={ramp(f, creak, creak + 22)} r={90} />
        </Layer>
      </PushIn>
      <TitleCard ribbon="TWO CITIES WENT TO WAR OVER..." big="A BUCKET" enterFrame={slam} y={290} />
    </Paper>
  );
};
