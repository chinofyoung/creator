import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Gentleman1858 } from "../../../kit/figures/Victorian";
import { Thames, Thermometer, VictorianSkyline } from "../../../kit/figures/StinkProps";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Embankment, GlaringSun, HeatShimmer, PaperSky } from "./parts/London";
import { StinkTrio } from "./parts/Stink";

const RIVER = 1120;
const BANK_X1 = 290;
const SUN = { x: 450, y: 470, r: 185 } as const;

/**
 * Beat 3. "Then came a scorching hot summer": a huge glaring poster sun drops into the sky, heat rays pulsing, while a
 * thermometer on the right climbs into the red and flares. "And the river started to cook": the murky Thames bubbles
 * hard (bubble sfx), the stink ribbons rising off it thicken and climb, and the gentleman on the embankment goes from
 * pinching his nose to reeling back, hankie up, hat flying.
 */
export const Beat03Heat: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const cook = segLocal(3, 1); // "And the river started to cook."
  const bubbleAt = sfxLocal(3, "bubble", 105);
  const sunIn = enter(f, 0, 13, 120);
  const sunY = interpolate(sunIn, [0, 1], [-260, SUN.y]);
  const heat = smooth(ramp(f, 6, cook - 6));
  const level = 0.3 + 0.72 * heat;
  const boil = 0.15 + 0.85 * smooth(ramp(f, cook - 4, bubbleAt + 6));
  const thick = smooth(ramp(f, cook, bubbleAt + 14));
  const reel = f >= bubbleAt;
  const shake = jolt(f, bubbleAt, 8, 10);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <PaperSky y1={RIVER} opacity={0.35 + 0.35 * heat} />
          <rect x={0} y={150} width={1080} height={RIVER - 150} fill={ink.mustard} opacity={0.18 * heat} />
          <GlaringSun cx={SUN.x} cy={sunY} r={SUN.r} heat={heat} t={f} />
          <VictorianSkyline x={640} y={RIVER} width={1100} />
          <HeatShimmer x0={320} x1={1040} y={RIVER - 170} t={f} amount={heat} />
          <Thermometer x={870} y={880} scale={1.0} level={level} />
          <Thames x={560} y={RIVER} width={1200} height={1920 - RIVER} murk={1} bubble={boil} phase={f / 30} />
          {/* the stink coming off the river: two trios that thicken once it "cooks" */}
          <StinkTrio x={480} y={RIVER + 14} fade={80} puffs f={f} scale={0.82 + 0.3 * thick} length={220 + 220 * thick} grow={smooth(ramp(f, 4, 30))} seed={1} speed={1 + thick} />
          <StinkTrio x={760} y={RIVER + 14} fade={80} puffs f={f} scale={0.8 + 0.28 * thick} length={180 + 200 * thick} grow={smooth(ramp(f, 14, 40))} seed={3} speed={1 + thick} />
          <Embankment x0={-30} x1={BANK_X1} top={RIVER - 10} bottom={1940} />
          <Gentleman1858 x={reel ? 165 : 150} y={RIVER - 34} scale={1.3} facing="right" pose={reel ? "reel" : "pinch"} />
        </Layer>
      </PushIn>
    </Paper>
  );
};
