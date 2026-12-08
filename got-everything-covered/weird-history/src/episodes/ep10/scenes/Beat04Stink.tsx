import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Gentleman1858, MP } from "../../../kit/figures/Victorian";
import { Bridge, BRIDGE_DECK, Thames, VictorianSkyline } from "../../../kit/figures/StinkProps";
import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { StinkCard, StinkTrio } from "./parts/Stink";

const RIVER = 1190;
const DECK = RIVER - BRIDGE_DECK;

/**
 * Beat 4, "People called it the Great Stink." Passers-by on a stone bridge over the cooking Thames: one gentleman
 * reels, hankie up and hat flying; another pinches his nose; an MP coughs. Stink ribbons climb up between them. On
 * "Stink" (stamp sfx) a big brick "THE GREAT STINK" card thumps down over the sky, the camera jolts, and the second
 * gentleman's nerve breaks too (pinch → reel) while the MP flaps his order paper.
 */
export const Beat04Stink: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(4, "stamp", 50);
  const hit = f >= stampAt;
  const shake = jolt(f, stampAt, 16, 12);
  const grow = smooth(ramp(f, 0, 24));
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={480} cy={430} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
          <rect x={0} y={0} width={1080} height={RIVER} fill="url(#ht-ink)" opacity={0.05} />
          <VictorianSkyline x={540} y={RIVER - 40} width={1200} />
          <Thames x={540} y={RIVER} width={1240} height={1920 - RIVER} murk={1} bubble={0.6} phase={f / 30} />
          <Bridge x={540} y={RIVER + 30} width={1300} />
          <Gentleman1858 x={190} y={DECK + 30} scale={1.3} facing="right" pose="reel" />
          <Gentleman1858 x={500} y={DECK + 30} scale={1.3} facing={hit ? "right" : "left"} pose={hit ? "reel" : "pinch"} />
          <MP x={820} y={DECK + 30} scale={1.3} facing="left" pose={hit ? "fan" : "cough"} variant={1} phase={(f / 8) % 1} />
          <StinkTrio x={345} y={DECK + 26} f={f} scale={0.85} length={550} grow={grow} seed={2} fade={70} puffs />
          <StinkTrio x={665} y={DECK + 26} f={f} scale={0.85} length={560} grow={smooth(ramp(f, 6, 30))} seed={4} fade={70} puffs />
        </Layer>
      </PushIn>
      <Layer>
        <StinkCard f={f} at={stampAt} x={480} y={400} />
      </Layer>
    </Paper>
  );
};
