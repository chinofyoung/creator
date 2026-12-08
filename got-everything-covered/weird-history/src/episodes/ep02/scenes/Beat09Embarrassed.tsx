import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Gentleman } from "../../../kit/figures/Gentleman";
import { BeatProps } from "../timeline";
import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { CrumblingDeed, PolicePoster } from "./parts/Deed";

const FLOOR = 1240;
const FOOT_Y = 1320;
const POISSON_X = 330;

/** A gloomy room: navy wall with a faint spotlight on Poisson, paper skirting, brick floor. */
const GloomyRoom: React.FC<{ spot: number }> = ({ spot }) => (
  <g>
    <rect x={0} y={0} width={1080} height={FLOOR} fill={ink.navy} />
    <rect x={0} y={0} width={1080} height={FLOOR} fill="url(#ht-navy)" opacity={0.6} />
    {Array.from({ length: 8 }).map((_, i) => (
      <rect key={i} x={i * 140 + 30} y={0} width={8} height={FLOOR} fill={ink.navy2} opacity={0.7} />
    ))}
    <ellipse cx={POISSON_X} cy={FLOOR - 40} rx={330 * spot} ry={760 * spot} fill={ink.navy2} />
    <ellipse cx={POISSON_X} cy={FLOOR - 40} rx={330 * spot} ry={760 * spot} fill="url(#ht-paper)" opacity={0.12} />
    <rect x={0} y={FLOOR - 26} width={1080} height={26} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
    <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill={ink.brick} />
    <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill="url(#ht-ink)" opacity={0.3} />
    <ellipse cx={POISSON_X} cy={FOOT_Y + 4} rx={170 * spot} ry={26} fill={ink.mustard} opacity={0.5} />
  </g>
);

/**
 * Beat 9: Poisson alone with his "SOLD" title deed, which shivers and crumbles to scraps; he
 * hides his face under his hat, sweating. On the wall, a police notice stays completely blank.
 */
export const Beat09Embarrassed: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const crumbleAt = 24;
  const hideAt = 40;
  const pIn = enter(f, 0, 14, 160);
  const spot = interpolate(pIn, [0, 1], [0.6, 1]);
  const hiding = f >= hideAt;
  // a small shrink and tremble once he hides
  const shrink = hiding ? interpolate(f, [hideAt, hideAt + 12], [1, 0.95], { extrapolateRight: "clamp" }) : 1;
  const tremble = hiding ? Math.sin(f * 1.9) * 2.5 : 0;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[POISSON_X, 1000]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <GloomyRoom spot={spot} />
          <PolicePoster x={760} y={560} />
          <g transform={`translate(${tremble},0) translate(${POISSON_X},${FOOT_Y}) scale(${shrink}) translate(${-POISSON_X},${-FOOT_Y})`}>
            <Gentleman
              x={POISSON_X}
              y={FOOT_Y}
              scale={1.8}
              variant="poisson"
              pose={hiding ? "hideFace" : "stand"}
              expression={hiding ? "embarrassed" : f >= crumbleAt - 6 ? "shocked" : "eager"}
            />
          </g>
          <CrumblingDeed f={f} x={POISSON_X + 10} y={1112} scale={0.72} crumbleAt={crumbleAt} floor={FOOT_Y} />
        </Layer>
      </PushIn>
    </Paper>
  );
};
