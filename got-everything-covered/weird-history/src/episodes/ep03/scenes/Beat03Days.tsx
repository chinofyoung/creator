import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Stamp } from "../../../kit/Stamp";
import { ink } from "../../../kit/palette";
import { Dancer } from "../../../kit/figures/Dancer";
import { Sweat } from "../../../kit/figures/medieval";
import { BeatProps, segLocal, sfxLocal } from "../timeline";
import { Layer, PushIn, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles, SilDefs, Skyline } from "./parts/Town";

const STREET = 1180;
const WHEEL: [number, number] = [475, STREET + 40];
const WHEEL_R = 640;
const FOOT_Y = 1345;

/** Night-sky stars. */
const STARS: [number, number][] = [
  [120, 420], [260, 560], [380, 340], [610, 470], [720, 330], [880, 560], [180, 700], [540, 640], [820, 760], [90, 900],
];

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** A paper moon with khaki craters. */
const Moon: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => (
  <g>
    <circle cx={cx + 7} cy={cy + 6} r={r} fill={ink.outline} />
    <circle cx={cx} cy={cy} r={r} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
    <circle cx={cx - r * 0.3} cy={cy - r * 0.2} r={r * 0.2} fill={ink.khaki} opacity={0.7} />
    <circle cx={cx + r * 0.35} cy={cy + r * 0.25} r={r * 0.14} fill={ink.khaki} opacity={0.7} />
    <circle cx={cx + r * 0.1} cy={cy - r * 0.45} r={r * 0.1} fill={ink.khaki} opacity={0.7} />
  </g>
);

/**
 * Beat 3: Troffea keeps dancing while the sun and the moon wheel across the sky behind her and a
 * tag counts DAY 1 → DAY 2 → DAY 3 (the third lands on the stamp sfx). Then the sky settles at
 * noon and the camera pushes in on her weary, sweating face: "she didn't look like she was having fun".
 */
export const Beat03Days: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const day3 = sfxLocal(3, "stamp", 82);
  const dayLen = day3 / 2;
  const fun = segLocal(3, 2); // "And she didn't look like she was having fun."
  // days elapsed: 1 per dayLen until DAY 3, then ease to noon of day 3 and hold
  const days = f <= day3 ? f / dayLen : 2 + 0.25 * interpolate(f, [day3, day3 + 26], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) * (1 - t) });
  const ang = Math.PI * (1 + 2 * days); // sun angle: π = rising on the left, 1.5π = noon
  const sunX = WHEEL[0] + Math.cos(ang) * WHEEL_R;
  const sunY = WHEEL[1] + Math.sin(ang) * WHEEL_R * 0.95; // svg y down: sin(1.5π) = -1 = up
  const moonX = WHEEL[0] - Math.cos(ang) * WHEEL_R;
  const moonY = WHEEL[1] - Math.sin(ang) * WHEEL_R * 0.95;
  const sunH = -Math.sin(ang); // 1 at noon, -1 at midnight
  const night = interpolate(sunH, [-0.12, 0.08], [1, 0], clamp); // a quick dusk, so the sky is day or night, not grey
  const dayN = Math.min(3, Math.floor(days + 1e-6) + 1);
  const dayAt = [3, Math.round(dayLen), day3][dayN - 1];
  // the dance loop slows once the days pile up (continuous phase across the change)
  const loop = f <= day3 ? f / 20 : day3 / 20 + (f - day3) / 26;
  const phase = loop % 1;
  const pZoom = interpolate(f, [fun, fun + 30], [0, 1], { ...clamp, easing: (t) => t * t * (3 - 2 * t) });
  const zoom = 1 + 0.32 * pZoom;
  const lift = -230 * pZoom; // keeps her face high and her feet clear of the captions
  const head: [number, number] = [475, FOOT_Y - 1.3 * 250];
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <SilDefs />
          <rect x={0} y={0} width={1080} height={STREET} fill={ink.paper} />
          <rect x={0} y={STREET - 300} width={1080} height={300} fill="url(#ht-mustard)" opacity={0.4} />
          <rect x={0} y={0} width={1080} height={STREET} fill={ink.navy} opacity={night} />
          {STARS.map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={5} fill={ink.paper} opacity={night} />
          ))}
          {/* the sky wheel stays put (outside the push-in), so the sun never drifts into the DAY tag */}
          <Sun cx={sunX} cy={sunY} r={95} />
          <Moon cx={moonX} cy={moonY} r={78} />
          <g transform={`translate(0,${lift}) translate(475,${head[1]}) scale(${zoom}) translate(-475,${-head[1]})`}>
            <Skyline
              y={STREET}
              cathedral={{ x: 760, scale: 0.42 }}
              houses={[
                { x: 80, scale: 0.42, variant: 2 },
                { x: 290, scale: 0.36, variant: 0, flip: true },
                { x: 560, scale: 0.4, variant: 1 },
                { x: 990, scale: 0.44, variant: 0, flip: true },
              ]}
            />
            <Cobbles y={STREET} seed={13} />
            <rect x={0} y={STREET} width={1080} height={800} fill={ink.navy} opacity={night * 0.3} />
            <Dancer x={475} y={FOOT_Y} scale={1.3} variant="troffea" pose="dance" phase={phase} expression="weary" />
            {/* big sweat drops flicking off her, on her own beat */}
            {f >= segLocal(3, 1) &&
              [0, 1, 2].map((i) => {
                const t = ((f + i * 9) % 27) / 27;
                const side = i === 1 ? -1 : 1;
                const dx = side * (44 + t * 80);
                const dy = -12 - (i === 2 ? 22 : 0) - t * 60 + t * t * 120;
                return (
                  <g key={i} opacity={t < 0.8 ? 1 : (1 - t) * 5}>
                    <Sweat x={head[0] + dx} y={head[1] + dy} r={10} w={8} />
                  </g>
                );
              })}
          </g>
        </Layer>
      </PushIn>
      <Stamp key={dayN} text={`DAY ${dayN}`} color={night > 0.5 ? ink.mustard : ink.brick} x={475} y={250} rotateDeg={-5} enterFrame={dayAt} fontSize={84} />
    </Paper>
  );
};
