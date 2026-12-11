import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lerp, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { PaperHeart } from "../../ep02/scenes/late";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, Vignette } from "./common";
import { ARK_DONE, ArkBuild, DryBackdrop, ViewerGlow } from "./lateKit";

// Beat 11, the big idea (11.1-11.4), Ep01/Ep02's big-idea page: a quiet warm page (the clear golden sky, the faceless
// sun, the dry field with the finished ark small in the distance), Pip close to us, a little left of centre.
// 11.1 "Noah trusted God and obeyed, even when it seemed strange.": Pip listens, happy on "trusted God", a little
//      puzzled (thinking) on "seemed strange".
// 11.2 "You can trust God too, even when you don't understand everything.": a soft warm glow of light reaches out
//      toward the viewer (God only as light; beside Pip, not around him); Pip looks at us.
// 11.3 Pip, shy, a wing on his chest, looking down: "...Even when it seems strange?"
// 11.4 "Even then, Pip.": Pip smiles and hugs himself; a small paper heart rises gently from him.

const B = (id: string) => segById(id).startFrame - segById("11.1").startFrame;
const END = beatSpan("11").duration;

const SPOT: [number, number] = [800, 960];
const PIP_S = 1.9;
const SUN: [number, number] = [1560, 250];

export const B11BigIdea: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("11.2");
  const b3 = B("11.3");
  const b4 = B("11.4");

  // ---- Pip
  let expr: React.ComponentProps<typeof Pip>["expr"] = "neutral";
  let headTilt: number | undefined = wave(f, 80, 5);
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  // 11.1: "trusted God" (@17-48) happy; "even when it seemed strange" (@84-150) thinking, a wing to his chin
  if (f >= 14 && f < 84) expr = "happy";
  if (f >= 96 && f < b2) {
    expr = "thinking";
    headTilt = 10 + wave(f, 70, 2);
    wingR = keys(f, [96, 108], [12, 110]);
  }
  // 11.2: "You can trust God too" (@0-45) curious; "even when you don't understand everything" (@65-150) looking at us
  if (f >= b2 && f < b3 - 6) {
    expr = f >= b2 + 60 ? "neutral" : "curious";
    headTilt = f >= b2 + 60 ? keys(f, [b2 + 60, b2 + 72], [6, 0]) : 6 + wave(f, 80, 2);
    wingR = keys(f, [b2, b2 + 12], [110, 12]);
  }
  // 11.3 "...Even when it seems strange?": shy, looking down, a wing on his chest
  if (f >= b3 - 6 && f < b4 + 20) {
    expr = "worried";
    headTilt = 12;
    wingL = keys(f, [b3 - 6, b3 + 6], [12, -38]);
  }
  // 11.4 "Even then, Pip.": a happy self-hug
  if (f >= b4 + 20) {
    expr = "happy";
    headTilt = -6 + wave(f, 60, 3);
    const hug = ramp(f, b4 + 20, b4 + 32);
    wingL = lerp(-38, -30, hug);
    wingR = lerp(12, -30, hug);
  }

  // ---- the warm glow toward the viewer on "You can trust God too" (11.2 @10-45), staying soft after
  const glow = keys(f, [b2 + 4, b2 + 44, b3, b4 + 20, END], [0, 1, 0.7, 0.85, 0.85]);

  // ---- the heart rises from Pip on "Even then, Pip" (11.4 "Pip" @35)
  const hAt = b4 + 32;
  const hs = popScale(f, hAt) * (1 + 0.05 * Math.sin((f - hAt) / 6));
  const rise = ramp(f, hAt + 6, END - 6);
  const hx = lerp(SPOT[0], SPOT[0] + 240, rise);
  const hy = lerp(SPOT[1] - 190, SPOT[1] - 540, rise) + wave(f, 50, 4);

  const cam = clampCam(keys(f, [0, END], [1.0, 1.12]), keys(f, [0, END], [960, 900]), keys(f, [0, END], [540, 610]));

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryBackdrop golden={0.7} />
        <Bloom x={SUN[0]} y={SUN[1]} r={420} opacity={0.75} inner="255,242,206" outer="255,212,140" />
        <WorldPiece name="sun/rays" x={SUN[0]} y={SUN[1]} scale={0.6} rotate={wave(f, 240, 3)} />
        <WorldPiece name="sun/petals" x={SUN[0]} y={SUN[1]} scale={0.6} rotate={f * 0.06} />
        <WorldPiece name="sun/disc" x={SUN[0]} y={SUN[1]} scale={0.6} />
        <ArkBuild x={1500} y={760} scale={0.36} parts={ARK_DONE} />
        <WorldPiece name="dryland/cypress-a" x={1880} y={790} scale={0.62} rotate={wave(f, 160, 1)} />
        <WorldPiece name="dryland/cypress-b" x={230} y={800} scale={0.66} rotate={wave(f, 170, 1, 1)} />
        <WorldPiece name="plants/flower-yellow" x={420} y={950} rotate={wave(f, 96, 3, 2)} />
        <WorldPiece name="plants/flower-white" x={1340} y={970} rotate={wave(f, 100, 3, 1)} />
        <WorldPiece name="land/contact-shadow" x={SPOT[0]} y={SPOT[1] + 4} scale={1.1} opacity={0.55} />
        <Pip
          x={SPOT[0]}
          y={SPOT[1] + wave(f, 70, 2)}
          scale={PIP_S}
          view="front"
          expr={expr}
          mouth={mouth}
          headTilt={headTilt}
          wingL={wingL}
          wingR={wingR}
          blink={blinkAt(f, 90, 30)}
          scarfAngle={8 + wave(f, 45, 4)}
        />
        <PaperHeart x={hx} y={hy} s={0.9 * hs} id="bigidea3" rotate={wave(f, 80, 6)} />
      </Camera>
      <ViewerGlow k={glow} />
      <Vignette />
    </AbsoluteFill>
  );
};
