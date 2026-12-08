import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Farmer, FARMER_NOTE_AT, HbcMan } from "../../../kit/figures/Settler";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, rng, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
import { Banknote, Ground, SideTag, SplitSunburst } from "./parts/Island";

const MID = 475;
const GROUND = 1300;
const FARMER = { x: 180, s: 1.8 } as const;
const GRIFFIN = { x: 770, s: 1.8 } as const;

/** A few mustard coins that hop out of the farmer's hand and spin back down, from `at` (beat-local). */
const Coins: React.FC<{ x: number; y: number; f: number; at: number }> = ({ x, y, f, at }) => {
  const t = f - at;
  if (t < 0 || t > 30) return null;
  const r = rng(17);
  return (
    <g>
      {Array.from({ length: 4 }, (_, i) => {
        const vx = (r() - 0.3) * 120;
        const h = 90 + r() * 80;
        const k = Math.min(1, t / 22);
        const px = x + vx * k;
        const py = y - h * 4 * k * (1 - k) + 40 * k;
        const sq = Math.abs(Math.cos(t * 0.5 + i));
        return (
          <g key={i} transform={`translate(${px},${py}) scale(${0.25 + 0.75 * sq},1)`} opacity={t > 24 ? (30 - t) / 6 : 1}>
            <circle r={19} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
            <circle r={10} fill="none" stroke={ink.outline} strokeWidth={2.5} opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Beat 5: the haggle as a split poster. Left, on navy rays, Cutlar holds out his "$10" (a big note pops up
 * on the coins and the coins hop). Right, on brick rays, Griffin of the Hudson's Bay Company stands with
 * arms crossed; on "wanted a hundred" a brick "$100" stamp slams down above him and the $10 note wilts.
 */
export const Beat05Offer: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const coins = sfxLocal(5, "coins", 18);
  const stamp = sfxLocal(5, "stamp", 86);
  const owner = segLocal(5, 1); // "The pig's owner wanted a hundred."
  const inL = enter(f, 0, 14, 150);
  const inR = enter(f, 6, 14, 150);
  const note = enter(f, coins - 2, 9, 220);
  const wilt = smooth(ramp(f, stamp + 4, stamp + 18));
  const shake = jolt(f, stamp, 14, 12);
  const [nx, ny] = [FARMER.x + FARMER_NOTE_AT[0] * FARMER.s, GROUND + FARMER_NOTE_AT[1] * FARMER.s];
  // a small nod-in of Griffin as his half of the line starts
  const huff = f >= owner ? Math.sin(smooth(ramp(f, owner, owner + 12)) * Math.PI) * 14 : 0;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[MID, 1100]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <SplitSunburst id="offer-sun" cx={MID} cy={980} rotateDeg={raysDeg(f)} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.06} />
          <Ground y={GROUND} />
          <g transform={`translate(${interpolate(inL, [0, 1], [-420, 0])},0)`}>
            <Farmer x={FARMER.x} y={GROUND + 4} scale={FARMER.s} facing="right" pose="offer" />
            {note > 0.02 && (
              <Banknote
                x={nx + 70}
                y={ny - 150 + 60 * wilt}
                text="$10"
                scale={1.15 * note * (1 - 0.25 * wilt)}
                rotateDeg={-8 + 26 * wilt}
              />
            )}
            <Coins x={nx + 10} y={ny - 10} f={f} at={coins} />
          </g>
          <g transform={`translate(${interpolate(inR, [0, 1], [460, 0])},${-huff})`}>
            <HbcMan x={GRIFFIN.x} y={GROUND + 4 + huff} scale={GRIFFIN.s} facing="left" pose="armsCrossed" />
          </g>
          <SideTag x={230} y={300} text="CUTLAR" color={ink.navy} opacity={smooth(ramp(f, 4, 12))} />
          <SideTag x={740} y={300} text="GRIFFIN" color={ink.brick} opacity={smooth(ramp(f, owner - 6, owner + 2))} />
          <InkedStamp f={f} at={stamp} text="$100" x={680} y={450} color={ink.brick} size={92} rotateDeg={8} plate />
        </Layer>
      </PushIn>
    </Paper>
  );
};
