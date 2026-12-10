import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lerp, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { DaySky } from "./B3Day2";
import { Day3Land, PERCH, PERCH_SCALE } from "./B4Day3";
import { Bloom, clampCam, DayCard, LAND_BOUNDS, Layer, PopPiece, Vignette } from "./common";

// Beat 5, Day 4 (5.1-5.5). The first lights in the sky: the paper sun (no face) rises for the day, the crescent
// moon (no face) for the night, then the stars twinkle on. 5.3 the lights mark days and seasons; 5.4 Pip, on his
// twig, watches day and night cycle ("Daytime... nighttime..."); 5.5 evening and morning, "a fourth day".
// The world is the finished Day 3 land.

const B = (id: string) => segById(id).startFrame - segById("5.1").startFrame;
const END = beatSpan("5").duration;

const SUN_X = 860;
const MOON_X = 520;
const STARS: [number, number, number][] = [
  [180, 120, 0.9],
  [420, 300, 0.6],
  [760, 90, 0.75],
  [1060, 230, 0.55],
  [1240, 110, 0.8],
  [1500, 200, 0.6],
  [1760, 90, 0.85],
  [300, 420, 0.5],
];

export const B5Day4: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b52 = B("5.2");
  const b53 = B("5.3");
  const b54 = B("5.4");
  const b55 = B("5.5");

  // ---- night amount 0 (day) .. 1 (night), keyed to the words
  const n = keys(
    f,
    [
      0, 160, 215, // 5.1: day, then "the moon to rule the night"
      b53 + 55, b53 + 105, // 5.3: "give light on the earth" - morning
      b53 + 122, b53 + 140, b53 + 160, // a soft dip for "days, and years"
      b54 - 2, b54 + 32, b54 + 44, b54 + 70, b54 + 82, b54 + 99, b54 + 111, b54 + 130, b54 + 144, // 5.4 cycle
      b55 + 14, b55 + 40, b55 + 56, b55 + 84, // 5.5 evening and morning
    ],
    [0, 0, 1, 1, 0, 0, 0.55, 0, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0.6, 0.6, 0],
  );
  // sun: rises on "He made the sun" (@110), then sets / rises with the cycle
  const sunUp = ramp(f, 70, 140, (t) => 1 - Math.pow(1 - t, 2)) * (1 - n);
  const sunY = lerp(860, 300, sunUp);
  // moon: rises with the night, after it is made (@173)
  const moonOn = ramp(f, 165, 200);
  const moonY = lerp(860, 250, n * moonOn);
  // stars: made on 5.2 "He also made the stars" (@38)
  const starsOn = ramp(f, b52 + 20, b52 + 50);
  const starO = starsOn * n;

  // ---- Pip on his twig, facing the sky over the left; looks between sun and moon
  let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let headTilt = -8 + wave(f, 80, 4);
  let wings = 10 + wave(f, 60, 2);
  if (f >= 100 && f < b52) expr = "amazed";
  if (f >= b52 && f < b54) expr = "happy";
  if (f >= b54) {
    expr = "happy";
    headTilt = -14 + 10 * n; // looks up to the sun, over to the moon
  }
  if (f >= b54 + 128 && f < b55) {
    wings = keys(f, [b54 + 128, b54 + 138, b55 - 10, b55], [10, 120, 120, 10]); // "I love it!"
  }

  const camZoom = keys(f, [0, 150, b53, b54 - 10, b54 + 20, b55 + 20, END], [1.0, 1.05, 1.06, 1.08, 1.4, 1.38, 1.06]);
  const camX = keys(f, [0, 150, b53, b54 - 10, b54 + 20, b55 + 20, END], [960, 900, 960, 960, 1180, 1180, 960]);
  const camY = keys(f, [0, 150, b54 + 20, b55 + 20, END], [540, 524, 470, 470, 532]);
  const cam = clampCam(camZoom, camX, camY, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DaySky f={f + beatSpan("3").duration + beatSpan("4").duration} />
        {/* the night sky over the day sky */}
        <WorldPiece name="sky/night-void" opacity={n} />
        {starO > 0 ? (
          <>
            <WorldPiece name="sky/stars" opacity={0.9 * starO} />
            {STARS.map(([x, y, s], i) => (
              <PopPiece
                key={i}
                name="sky/star-small"
                x={x}
                y={y}
                s={s * (0.85 + 0.15 * Math.sin(f / 9 + i * 2.1))}
                opacity={starO * (0.7 + 0.3 * Math.sin(f / 13 + i))}
              />
            ))}
          </>
        ) : null}
        {/* the moon, a soft cool halo behind it */}
        {moonOn > 0 ? (
          <>
            <WorldPiece name="moon/glow" x={MOON_X} y={moonY} opacity={0.8 * n} />
            <WorldPiece name="moon/crescent" x={MOON_X} y={moonY} rotate={wave(f, 200, 3)} />
          </>
        ) : null}
        {/* the sun (faceless), with a soft warm bloom (CSS, no banding) */}
        <Bloom x={SUN_X} y={sunY} r={560} opacity={1.0 * sunUp} inner="255,242,206" outer="255,212,140" />
        <WorldPiece name="sun/rays" x={SUN_X} y={sunY} rotate={wave(f, 240, 3)} />
        <WorldPiece name="sun/petals" x={SUN_X} y={sunY} rotate={f * 0.08} />
        <WorldPiece name="sun/disc" x={SUN_X} y={sunY} />
        {/* the land, dimmed for the night */}
        <Layer style={{ filter: n > 0.01 ? `brightness(${1 - 0.5 * n}) saturate(${1 - 0.3 * n})` : undefined }}>
          <Day3Land t={2000} f={f + beatSpan("4").duration} sapling={1} />
          <Pip
            x={PERCH[0]}
            y={PERCH[1]}
            scale={PERCH_SCALE}
            view="3q"
            flipX
            expr={expr}
            mouth={mouth}
            headTilt={headTilt}
            wingL={wings}
            wingR={wings + 4}
            feet="perch"
            blink={blinkAt(f, 96, 20)}
            scarfAngle={10 + wave(f, 50, 4)}
          />
        </Layer>
      </Camera>
      <Vignette />
      <DayCard n={4} f={f} windows={[[10, 150], [b55 + 77, END]]} />
    </AbsoluteFill>
  );
};
