import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lin, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { BEFORE_PIP, Void } from "./B1Before";
import { Bloom, clampCam, DayCard, Layer, Vignette } from "./common";

// Beat 2, Day 1 (2.1-2.5). "Let there be light": a warm, diffuse light pours down from out of frame above centre
// and fills the whole page and the water (God is shown only as light: no disc, no face, no figure, no hot spot).
// Gentle, never blinding: a full-frame wash, a very wide off-frame bloom and faint blurred beams from the top.
// 2.2: the light is divided from the darkness (a golden half and a dark half). 2.3: day / night, evening and
// morning, "the first day". 2.4: Pip, amazed: "...before the sun?" 2.5: "That's right, Pip."
// Still nothing in the sky: no sun, moon or stars until Day 4.

const B = (id: string) => segById(id).startFrame - segById("2.1").startFrame;
/** where the (off-frame) light pours in from: above the top edge, centre */
export const LIGHT: [number, number] = [960, -420];

export const B2Day1: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b22 = B("2.2");
  const b23 = B("2.3");
  const b24 = B("2.4");
  const b25 = B("2.5");
  const END = beatSpan("2").duration;

  // ---- the light: blooms from the point on "Let there be light" (@46-70) and is full by "there was light" (@118)
  const grow = ramp(f, 50, 135, (t) => 1 - Math.pow(1 - t, 3));
  const breathe = 1 + 0.03 * Math.sin(f / 40);
  // divide (2.2 "He divided the light from the darkness" @120-168): the golden half sweeps in from the right
  const split = ramp(f, b22 + 105, b22 + 185);
  const boundary = 1980 - split * 1000; // stage x of the soft day / night edge
  // evening and morning (2.3 @130 / @170): the golden half dims, then glows back
  const eve = ramp(f, b23 + 118, b23 + 150) * (1 - ramp(f, b23 + 160, b23 + 196));
  const day = split * (1 - 0.55 * eve);

  // ---- Pip hovers where he arrived in the Before, turning to the light
  const px = keys(f, [0, b22, b22 + 120, b24, b24 + 40], [BEFORE_PIP[0], BEFORE_PIP[0], 700, 700, 720]);
  const py = keys(f, [0, b24, b24 + 40], [BEFORE_PIP[1], BEFORE_PIP[1], 600]);
  let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let view: React.ComponentProps<typeof Pip>["view"] = "3q";
  let wingHi = 135;
  let headTilt: number | undefined;
  if (f >= 60) expr = "amazed";
  if (f >= b22 + 20) expr = "happy";
  if (f >= b23) expr = "amazed"; // wonder (sheet expression), not worry
  if (f >= b24) {
    view = "front";
    expr = f < b24 + 80 ? "amazed" : "curious";
    if (f < b24 + 30) wingHi = 160;
    headTilt = f >= b24 + 80 ? 12 : undefined;
  }
  if (f >= b25) {
    expr = "happy";
    headTilt = wave(f - b25, 30, 6); // little nods
  }
  const pipScale = keys(f, [0, b24, b24 + 40], [0.9, 0.9, 1.05]);

  // ---- camera: slow push; pans to day then night on 2.3; pushes in on Pip for 2.4; eases out on 2.5
  const zoom = keys(
    f,
    [0, b22, b23, b23 + 200, b24, b24 + 40, b25 + 10, END],
    [1.1, 1.06, 1.12, 1.12, 1.12, 1.4, 1.38, 1.2],
  );
  const camX = keys(
    f,
    [0, b23, b23 + 30, b23 + 70, b23 + 100, b23 + 200, b24 + 40, b25 + 10, END],
    [880, 960, 1160, 1160, 760, 960, px, px, 900],
  );
  const camY = keys(f, [0, b24, b24 + 40, END], [600, 560, py - 120, 520]);
  const cam = clampCam(zoom, camX, camY);

  return (
    <AbsoluteFill style={{ background: "#1E2547" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <Void f={f + beatSpan("1").duration} />
        {/* the golden (day) half, soft-edged, over sky and water alike */}
        <Layer
          style={{
            left: -200,
            top: -100,
            width: 2320,
            height: 1300,
            opacity: 0.86 * day,
            background:
              "linear-gradient(180deg, #E9B860 0%, #F3CD7E 35%, #FBE2A8 62%, #E9DDB0 67%, #A9C3C4 76%, #7FA7C0 90%, #6E97B6 100%)",
            WebkitMaskImage: `linear-gradient(90deg, transparent ${boundary - 170 + 200}px, black ${boundary + 170 + 200}px)`,
            maskImage: `linear-gradient(90deg, transparent ${boundary - 170 + 200}px, black ${boundary + 170 + 200}px)`,
          }}
        />
        {/* the light: diffuse and everywhere. It pours down from out of frame above centre as a soft wash that
            fills the whole sky band and warms the water; no hot spot, nothing that sits like a sun or a moon. */}
        <Layer
          style={{
            left: -200,
            top: -100,
            width: 2320,
            height: 1300,
            opacity: 0.9 * grow * (1 - 0.6 * split),
            background:
              "linear-gradient(180deg, rgba(248,206,118,0.98) 0%, rgba(246,200,112,0.88) 30%, rgba(242,192,104,0.7) 58%, rgba(240,204,130,0.32) 64%, rgba(236,206,140,0.2) 80%, rgba(230,200,140,0.14) 100%)",
          }}
        />
        <Bloom x={960} y={-520} r={1700 * grow} squashY={0.7} opacity={0.5 * grow} inner="255,232,170" outer="255,196,110" />
        {/* soft beams falling from out of frame at the top (centre masked, blurred, warm, faint) */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1920,
            height: 1080,
            opacity: 0.14 * grow,
            mixBlendMode: "screen",
            filter: "sepia(1) saturate(2.2) hue-rotate(-12deg) blur(8px)",
            WebkitMaskImage: "linear-gradient(180deg, black 0%, black 45%, transparent 90%)",
            maskImage: "linear-gradient(180deg, black 0%, black 45%, transparent 90%)",
          }}
        >
          <WorldPiece name="light/ray-fan" x={LIGHT[0]} y={LIGHT[1]} scale={0.9} rotate={wave(f, 300, 3)} />
        </div>
        {/* the light lying across the water */}
        <Bloom x={960} y={740} r={1150 * grow} squashY={0.09} opacity={0.5 * grow * (1 - 0.4 * eve)} inner="255,222,150" outer="250,184,96" />
        <Pip
          x={px}
          y={py + wave(f, 40, 6)}
          scale={pipScale}
          view={view}
          expr={expr}
          mouth={mouth}
          headTilt={headTilt}
          wingL={flap(f, 15, 50, wingHi)}
          wingR={flap(f, 15, 60, wingHi, 0.4)}
          feet="tuck"
          blink={blinkAt(f, 88, 12)}
          scarfAngle={(view === "front" ? 8 : 18) + wave(f, 15, 8)}
        />
      </Camera>
      <Vignette opacity={1 - 0.35 * grow} />
      <DayCard n={1} f={f} windows={[[10, 150], [b23 + 186, b24]]} />
    </AbsoluteFill>
  );
};
