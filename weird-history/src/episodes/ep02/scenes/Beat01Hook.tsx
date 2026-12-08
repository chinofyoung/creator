import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { TitleCard } from "../../../kit/TitleCard";
import { ink } from "../../../kit/palette";
import { EiffelTower } from "../../../kit/figures/EiffelTower";
import { BeatProps, segLocal, sfxLocal } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
import { ParisSkyline } from "./parts/ParisSkyline";
import { SwingTag } from "./parts/Props";

const STREET = 1300;
const TOWER_X = 475;
const TOWER_SCALE = 0.5;

/**
 * Beat 1, the hook: "HE SOLD THE EIFFEL TOWER... / TWICE" slams in over a rotating navy
 * sunburst; the tower stands inked solid against a setting sun above a silhouetted Paris.
 * A "SOLD" tag swings onto it on "sold the Eiffel Tower", a second one on "sold it again".
 */
export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const slam = sfxLocal(1, "slam", 2);
  const shake = jolt(f, slam + 9, 16, 12);
  const pRise = enter(f, 0, 14, 110);
  const riseY = interpolate(pRise, [0, 1], [260, 0]);
  const sold1 = segLocal(1, 1) + 26; // "...sold the Eiffel Tower."
  const sold2 = segLocal(1, 2) + 14; // "Then he sold it again."
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[TOWER_X, 1100]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={TOWER_X} cy={1080} rays={26} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f)} />
          <Sun cx={TOWER_X} cy={1130 + riseY * 0.5} r={250} />
          <g transform={`translate(0,${riseY})`}>
            {/* the tower and a low city, inked solid against the sun: the episode's silhouette */}
            <g filter="url(#silhouette)">
              <ParisSkyline y={STREET} seed={4} near={[40, 90]} domeAt={800} clear={[TOWER_X - 150, TOWER_X + 150]} farRow={false} />
              <EiffelTower x={TOWER_X} y={STREET} scale={TOWER_SCALE} />
            </g>
            <rect x={0} y={STREET - 2} width={1080} height={700} fill={ink.outline} />
          </g>
          {/* tags hang from the first and second platforms */}
          <SwingTag f={f} at={sold1} x={TOWER_X - 62} y={STREET - 100} dx={-96} dy={-6} side="left" text="SOLD" tilt={8} />
          <SwingTag f={f} at={sold2} x={TOWER_X + 34} y={STREET - 198} dx={96} dy={-10} side="right" text="SOLD" tilt={-8} fill={ink.paper} />
        </Layer>
      </PushIn>
      <TitleCard ribbon="HE SOLD THE EIFFEL TOWER..." big="TWICE" enterFrame={slam} y={390} />
    </Paper>
  );
};
