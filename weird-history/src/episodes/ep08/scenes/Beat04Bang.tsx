import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Pig, PIG_TAIL_ROOT } from "../../../kit/figures/Pig";
import { Farmer } from "../../../kit/figures/Settler";
import { Fence, PotatoPatch } from "../../../kit/figures/PigWarProps";
import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, PushIn, SkyBands, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
import { Flash } from "../../ep04/scenes/parts/Boston";
import { Treeline } from "../../ep06/scenes/parts/Meadow";
import { BangCard, Ground, SilhouetteDefs } from "./parts/Island";

const GROUND = 1400;
const PATCH_Y = 1400;
const PATCH_S = 3.2;
/** The hidden pig, placed so only its tail (clipped) curls up just above the front row of leaves. */
const TAIL_PIG = { x: 846, y: 1215, s: 3.4 } as const;

/**
 * Beat 4, "So he shot it." Kept gentle: the farmer is seen ONLY as a solid ink silhouette against a big
 * poster sun, rifle raised (no pig in that shot). On the bang a brick "BANG!" card slams in; under it the
 * picture cuts to the potato patch, whose leaves rustle hard while a curly tail pokes out from behind the
 * plants, wiggles once more, and goes still. Nothing else of the pig is ever seen; no blood, no wound.
 */
export const Beat04Bang: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const bang = sfxLocal(4, "bang", 16);
  const cut = bang + 8; // hidden behind the BANG card
  const cardOut = smooth(ramp(f, bang + 13, bang + 20));
  const stillAt = cut + 18;
  const shake = jolt(f, bang, 22, 12);
  const flash = interpolate(f, [bang, bang + 1, bang + 6], [0, 0.85, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // the silhouette rises into frame as the rifle comes up
  const rise = interpolate(smooth(ramp(f, 0, 12)), [0, 1], [60, 0]);
  // after the cut: leaves shake hard, then settle
  const tc = f - cut;
  const rustle = tc < 0 ? 0 : Math.max(0, 1 - tc / 22) * 0.95 + 0.05;
  const tailStill = f >= stillAt;
  // tail clip, in screen units (stand pose, facing right: the tail curls up and back from its root)
  const [trx, try_] = PIG_TAIL_ROOT.stand;
  const tcx = TAIL_PIG.x + (trx - 24) * TAIL_PIG.s;
  const tcy = TAIL_PIG.y + (try_ - 22) * TAIL_PIG.s;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
        {f < cut ? (
          <Layer>
            <HalftoneDefs />
            <SkyDefs />
            <SilhouetteDefs id="b4-sil" />
            <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
            <SkyBands y0={160} y1={GROUND} opacity={0.6} />
            <Sun cx={600} cy={880} r={360} />
            <g transform={`translate(0,${rise})`} filter="url(#b4-sil)">
              <Treeline y={GROUND - 10} seed={4} size={70} x0={-120} x1={1220} />
              <Fence x={700} y={GROUND + 10} scale={1.2} width={900} />
              <Ground y={GROUND} />
              <Farmer x={250} y={GROUND + 30} scale={2.2} facing="right" pose="aim" />
            </g>
          </Layer>
        ) : (
          <Layer>
            <HalftoneDefs />
            <SkyDefs />
            <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
            <SkyBands y0={160} y1={900} opacity={0.5} />
            <Sun cx={790} cy={470} r={110} />
            <Treeline y={910} seed={5} size={80} x0={-160} x1={1240} />
            <Ground y={900} />
            <PotatoPatch x={300} y={1060} scale={2.2} rustle={rustle * 0.6} phase={(f / 9) % 1} />
            <PotatoPatch x={960} y={1050} scale={2.2} rustle={rustle * 0.6} phase={(f / 9 + 0.3) % 1} />
            <defs>
              <clipPath id="b4-tail">
                <circle cx={tcx} cy={tcy} r={26 * TAIL_PIG.s} />
              </clipPath>
            </defs>
            <g clipPath="url(#b4-tail)">
              <Pig x={TAIL_PIG.x} y={TAIL_PIG.y} scale={TAIL_PIG.s} facing="right" pose="stand" phase={(f / 10) % 1} tailStill={tailStill} />
            </g>
            <PotatoPatch x={475} y={PATCH_Y} scale={PATCH_S} rustle={rustle} phase={(f / 8) % 1} />
          </Layer>
        )}
      </PushIn>
      <Flash opacity={flash} />
      <Layer>
        <g opacity={1 - cardOut} transform={`translate(475,880) scale(${1 - 0.25 * cardOut}) translate(-475,-880)`}>
          <BangCard f={f} at={bang} x={475} y={880} />
        </g>
      </Layer>
    </Paper>
  );
};
