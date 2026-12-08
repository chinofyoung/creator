import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Stamp } from "../../../kit/Stamp";
import { ink } from "../../../kit/palette";
import { Dancer } from "../../../kit/figures/Dancer";
import { BeatProps, dancePhase, segLocal, sfxLocal } from "../timeline";
import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles, DaySky, Skyline } from "./parts/Town";
import { crowdRow, CrowdDancer } from "./parts/Crowd";

const SQUARE = 990;
const TROFFEA = { x: 475, y: 1346, scale: 0.98 };
/** Front row ground: high enough (with the push-in) that its feet clear the caption plate. */
const FRONT_Y = 1318;
const DOZENS = { x: 380, y: 250 };
const HUNDREDS = { x: 430, y: 392 };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Beat 4: the cathedral square fills with dancers, row by row, nearest first. "DOZENS" stamps in
 * on "dozens had joined her"; on the stamp sfx "HUNDREDS?" slams over it and strikes it out
 * (the question mark is the hedge), as the back rows pack in.
 */
export const Beat04Crowd: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const dozensAt = segLocal(4, 1); // "dozens had joined her."
  const august = segLocal(4, 2); // "By August,"
  const hundredsAt = sfxLocal(4, "stamp", 97);
  const shake = jolt(f, hundredsAt, 12, 10);
  const strike = interpolate(f, [hundredsAt + 2, hundredsAt + 7], [0, 1], clamp);
  // back to front, so nearer rows overlap farther ones
  const rows = React.useMemo(
    () => [
      ...crowdRow({ y: SQUARE + 12, x0: 50, x1: 1030, n: 16, scale: 0.24, at: hundredsAt + 14, gap: 2, seed: 41 }),
      ...crowdRow({ y: SQUARE + 70, x0: 70, x1: 1010, n: 12, scale: 0.32, at: august, gap: 2, seed: 42 }),
      ...crowdRow({ y: SQUARE + 160, x0: 80, x1: 960, n: 9, scale: 0.42, at: dozensAt + 18, gap: 3, seed: 43 }),
      ...crowdRow({ y: SQUARE + 262, x0: 90, x1: 900, n: 7, scale: 0.55, at: dozensAt, gap: 3, seed: 44 }),
      ...crowdRow({ y: FRONT_Y, x0: 100, x1: 860, n: 5, scale: 0.68, at: 6, gap: 7, seed: 45, skip: [340, 610] }),
    ],
    [dozensAt, august, hundredsAt],
  );
  const front = rows.filter((m) => m.y > FRONT_Y - 20);
  const behind = rows.filter((m) => m.y <= FRONT_Y - 20);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <DaySky horizon={SQUARE} />
          <Skyline
            y={SQUARE}
            cathedral={{ x: 820, scale: 0.5 }}
            houses={[
              { x: 70, scale: 0.42, variant: 0 },
              { x: 270, scale: 0.36, variant: 2, flip: true },
              { x: 470, scale: 0.4, variant: 1 },
              { x: 1050, scale: 0.4, variant: 2, flip: true },
            ]}
          />
          <Cobbles y={SQUARE} seed={21} />
          {behind.map((m, i) => (
            <CrowdDancer key={`b${i}`} m={m} f={f} />
          ))}
          <Dancer
            x={TROFFEA.x}
            y={TROFFEA.y}
            scale={TROFFEA.scale}
            variant="troffea"
            pose="dance"
            phase={dancePhase(f, 3, 22)}
            expression="weary"
          />
          {front.map((m, i) => (
            <CrowdDancer key={`f${i}`} m={m} f={f} />
          ))}
        </Layer>
      </PushIn>
      <Stamp text="DOZENS" color={ink.navy} x={DOZENS.x} y={DOZENS.y} rotateDeg={-6} enterFrame={dozensAt} fontSize={80} />
      <Layer>
        {/* "DOZENS" struck through once "HUNDREDS?" lands */}
        {strike > 0 && (
          <g transform={`rotate(-6 ${DOZENS.x} ${DOZENS.y})`}>
            <path
              d={`M${DOZENS.x - 190},${DOZENS.y + 8} L${DOZENS.x - 190 + 380 * strike},${DOZENS.y - 8}`}
              stroke={ink.outline}
              strokeWidth={16}
              strokeLinecap="round"
            />
          </g>
        )}
      </Layer>
      <Stamp text="HUNDREDS?" color={ink.brick} x={HUNDREDS.x} y={HUNDREDS.y} rotateDeg={4} enterFrame={hundredsAt} fontSize={92} />
    </Paper>
  );
};
