import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
import { Ghirlandina } from "../../../kit/figures/ItalianCities";
import { BeatProps, ramp, smooth } from "../timeline";
import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { DaySky } from "../../ep03/scenes/parts/Town";
import { Hills, Plain, SpearForest } from "./parts/Italy";

const HORIZON = 840;
const GROUND = 1300;
const S = 0.74;
/** The thin Modena line: [x, pose, variant, tremble phase]. The bucket goes up in the middle like a standard. */
const LINE: [number, "stand" | "carryBucket", 0 | 1 | 2, number][] = [
  [110, "stand", 1, 0.0],
  [285, "stand", 2, 1.3],
  [470, "carryBucket", 0, 2.1],
  [655, "stand", 1, 0.7],
];

/**
 * Beat 6: a much smaller Modena line, four nervous soldiers in mustard and navy, one holding the
 * stolen bucket aloft like a standard. Behind them the Ghirlandina; across the plain, on the far
 * horizon at right, Bologna's endless host glitters. Their knees knock. The camera eases back to
 * show how few they are.
 */
export const Beat06Few: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const pull = smooth(ramp(f, 0, durationInFrames));
  const s = interpolate(pull, [0, 1], [1.26, 1.12]);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1200]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <g transform={`translate(420,1290) scale(${s}) translate(-420,-1290)`}>
            <DaySky horizon={HORIZON + 10} />
            <Ghirlandina x={150} y={HORIZON + 8} scale={0.52} />
            <Hills y={HORIZON} seed={33} amp={26} />
            <Plain y={HORIZON} seed={19} />
            {/* the far Bologna host on the right horizon */}
            <g transform={`translate(0,${HORIZON}) scale(2) translate(0,${-HORIZON})`}>
              <SpearForest y={HORIZON + 4} x0={300} x1={600} rows={4} scroll={f * 0.3} seed={11} />
            </g>
            {LINE.map(([x, pose, variant, ph], i) => {
              const tremble = Math.sin(f * 2.6 + ph * 3) * 3;
              return (
                <ItalianSoldier
                  key={i}
                  x={x + tremble}
                  y={GROUND + (i % 2) * 14}
                  scale={S}
                  city="modena"
                  pose={pose}
                  phase={pose === "carryBucket" ? 0.25 : 0}
                  facing="right"
                  expression="nervous"
                  variant={variant}
                  banner={i === 0}
                />
              );
            })}
          </g>
        </Layer>
      </PushIn>
    </Paper>
  );
};
