import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { IslandMap, MAP_ISLAND } from "../../../kit/figures/PigWarProps";
import { Kaiser, KAISER_TAP_AT } from "../../../kit/figures/Kaiser";
import { BeatProps, ramp, segEndLocal, segLocal, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { ImpactTicks } from "../../ep03/scenes/parts/Props";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
import { SideTag } from "./parts/Island";

const MAP = { x: 480, y: 760, s: 1.1 } as const;
const ISLE: [number, number] = [MAP.x + MAP_ISLAND[0] * MAP.s, MAP.y + MAP_ISLAND[1] * MAP.s];
const KS = 1.9;
/**
 * The Kaiser stands on the EAST side, facing left, so his tapping fingertip lands on San Juan Island while the
 * Vancouver Is. label and the western (Haro Strait) channel the border swings to stay clear; his spike stays
 * below the stamp.
 */
const KAISER = { x: ISLE[0] + KAISER_TAP_AT[0] * KS, y: ISLE[1] - KAISER_TAP_AT[1] * KS } as const;
const FLOOR = KAISER.y;
const TAP_LEN = 14;

/**
 * Beat 10. A study wall with the island map pinned up, its border still wobbling. Kaiser Wilhelm I (spiked
 * helmet, white mutton-chops) steps up on "the German Kaiser settled it" and taps the island: the border swings
 * to the western channel and holds. On "The islands went to America" the island turns navy, and on the stamp
 * sfx "SETTLED · 1872" slams down above the map.
 */
export const Beat10Kaiser: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const settled = segLocal(10, 1); // "the German Kaiser settled it."
  const settledEnd = segEndLocal(10, 1);
  const america = segLocal(10, 2); // "The islands went to America."
  const stamp = sfxLocal(10, "stamp", 111);
  // taps: a pair on "settled it", one more on "went to America"
  const taps = [settled + 6, settled + 6 + TAP_LEN, america + 2];
  const tapping = taps.find((t) => f >= t && f < t + TAP_LEN);
  const phase = tapping === undefined ? 0 : (f - tapping) / TAP_LEN;
  const pose = f >= settled - 2 ? "tap" : "stand";
  // the border wobbles until the Kaiser's taps, then swings to Haro Strait (the US claim) and holds
  const wobble = 0.5 + 0.5 * Math.sin((f / 30) * 2.4 - 1.2);
  const settle = smooth(ramp(f, taps[1], settledEnd + 4));
  const border = interpolate(settle, [0, 1], [wobble, 1]);
  const navy = smooth(ramp(f, america + 4, america + 12));
  const shake = jolt(f, stamp, 14, 12);
  const inK = smooth(ramp(f, settled - 14, settled - 2));
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[ISLE[0], ISLE[1]]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          {/* study wall and floor */}
          <rect x={-200} y={-200} width={1480} height={FLOOR + 200} fill={ink.paper} />
          <rect x={-200} y={-200} width={1480} height={FLOOR + 200} fill="url(#ht-khaki)" opacity={0.25} />
          {Array.from({ length: 12 }, (_, i) => -100 + i * 110).map((x) => (
            <path key={x} d={`M${x},0 L${x},${FLOOR}`} stroke={ink.khaki} strokeWidth={6} opacity={0.35} />
          ))}
          <rect x={-200} y={FLOOR} width={1480} height={1000} fill={ink.navy} />
          <rect x={-200} y={FLOOR} width={1480} height={1000} fill="url(#ht-ink)" opacity={0.25} />
          <path d={`M-200,${FLOOR} L1280,${FLOOR}`} stroke={ink.outline} strokeWidth={8} />
          <rect x={MAP.x - 320 * MAP.s} y={MAP.y - 270 * MAP.s} width={640 * MAP.s} height={540 * MAP.s} fill={ink.outline} transform="translate(14,16)" />
          <IslandMap x={MAP.x} y={MAP.y} scale={MAP.s} border={border} />
          {navy > 0.01 && (
            <g opacity={navy}>
              <IslandMap x={MAP.x} y={MAP.y} scale={MAP.s} border={border} owner="us" />
            </g>
          )}
          {taps.map((t) => (
            <ImpactTicks key={t} x={ISLE[0]} y={ISLE[1]} f={f - t - TAP_LEN / 2} r={70} />
          ))}
          <g transform={`translate(${interpolate(inK, [0, 1], [420, 0])},0)`}>
            <Kaiser x={KAISER.x} y={KAISER.y} scale={KS} facing="left" pose={pose} phase={phase} />
          </g>
        </Layer>
      </PushIn>
      <Layer>
        <SideTag x={KAISER.x - 40} y={FLOOR + 70} text="KAISER WILHELM I" color={ink.navy} opacity={smooth(ramp(f, settled, settled + 8))} />
        <InkedStamp f={f} at={stamp} text="SETTLED · 1872" x={420} y={240} color={ink.navy} size={64} rotateDeg={-4} plate />
      </Layer>
    </Paper>
  );
};
