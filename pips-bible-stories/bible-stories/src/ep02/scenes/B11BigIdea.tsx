import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lerp, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, Tree, Vignette } from "./common";
import { PaperHeart } from "./late";

// Beat 11, the big idea (11.1-11.4), Ep01's big-idea page: a quiet warm page (the dawn sky, the faceless sun, the
// meadow, two garden trees), Pip close to us, a little left of centre.
// 11.1 "Adam and Eve chose wrong. But God still came looking for them, and still took care of them.": Pip listens;
//      a little sad on "chose wrong", happy again on "still took care of them".
// 11.2 "Even when we choose wrong, God still comes looking for us. And that includes you.": a soft warm glow of
//      light reaches out toward the viewer (God only as light; the glow is beside Pip, not around him); Pip looks at us.
// 11.3 Pip, shy, a wing on his chest, looking down: "...Even when I mess up?"
// 11.4 "Even then, Pip.": Pip smiles and hugs himself; a small paper heart rises gently from him.

const B = (id: string) => segById(id).startFrame - segById("11.1").startFrame;
const END = beatSpan("11").duration;

const SPOT: [number, number] = [800, 960]; // Pip's ground point (left of centre, away from the glow and the sun)
const PIP_S = 1.9;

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
  // 11.1: "chose wrong" (@31-60) a little sad; "still came looking" (@96) brightening; "took care" (@178) happy
  if (f >= 30 && f < 96) {
    expr = "worried";
    headTilt = 8 + wave(f, 80, 2);
  }
  if (f >= 150 && f < b2) expr = "happy";
  // 11.2: "Even when we choose wrong" listening, "And that includes you" (@137-168) looking straight at us
  if (f >= b2 && f < b3 - 6) {
    expr = f >= b2 + 130 ? "neutral" : "curious";
    headTilt = f >= b2 + 130 ? keys(f, [b2 + 130, b2 + 142], [6, 0]) : 6 + wave(f, 80, 2);
  }
  // 11.3 "...Even when I mess up?": shy, looking down, a wing on his chest
  if (f >= b3 - 6 && f < b4 + 14) {
    expr = "worried";
    headTilt = 12;
    wingL = keys(f, [b3 - 6, b3 + 6], [12, -38]);
  }
  // 11.4 "Even then, Pip.": a happy self-hug
  if (f >= b4 + 14) {
    expr = "happy";
    headTilt = -6 + wave(f, 60, 3);
    const hug = ramp(f, b4 + 14, b4 + 26);
    wingL = lerp(-38, -30, hug);
    wingR = lerp(12, -30, hug);
  }

  // ---- the warm glow toward the viewer on "And that includes you" (11.2 @137-168), staying soft after
  const glow = keys(f, [b2 + 128, b2 + 170, b3, b4 + 20, END], [0, 1, 0.7, 0.85, 0.85]);

  // ---- the heart rises from Pip on "Even then, Pip" (11.4 "Pip" @31)
  const hAt = b4 + 26;
  const hs = popScale(f, hAt) * (1 + 0.05 * Math.sin((f - hAt) / 6));
  const rise = ramp(f, hAt + 6, END - 6);
  const hx = lerp(SPOT[0], SPOT[0] + 240, rise);
  const hy = lerp(SPOT[1] - 190, SPOT[1] - 540, rise) + wave(f, 50, 4);

  const cam = clampCam(keys(f, [0, END], [1.0, 1.12]), keys(f, [0, END], [960, 900]), keys(f, [0, END], [540, 610]));

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <WorldPiece name="sky/dawn" />
        <Bloom x={1500} y={270} r={460} opacity={0.8} inner="255,242,206" outer="255,212,140" />
        <WorldPiece name="sun/rays" x={1500} y={270} scale={0.7} rotate={wave(f, 240, 3)} />
        <WorldPiece name="sun/petals" x={1500} y={270} scale={0.7} rotate={f * 0.06} />
        <WorldPiece name="sun/disc" x={1500} y={270} scale={0.7} />
        <WorldPiece name="sky/cloud-a" x={lerp(-40, 30, f / END)} y={-40} />
        <WorldPiece name="sky/cloud-d" x={lerp(-260, -200, f / END)} y={30} />
        <WorldPiece name="land/meadow" />
        <Tree kind="tree-life" x={180} y={800} scale={0.5} f={f} phase={1} />
        <Tree kind="fruit-tree-a" x={1760} y={810} scale={0.5} f={f} phase={4} />
        <WorldPiece name="plants/flower-pink" x={1280} y={930} rotate={wave(f, 90, 3)} />
        <WorldPiece name="plants/flower-white" x={1420} y={960} rotate={wave(f, 100, 3, 1)} />
        <WorldPiece name="plants/flower-yellow" x={420} y={950} rotate={wave(f, 96, 3, 2)} />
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
        <PaperHeart x={hx} y={hy} s={0.9 * hs} id="bigidea2" rotate={wave(f, 80, 6)} />
      </Camera>
      {/* warm light toward the viewer (God is only light): a soft screen-fixed glow, beside Pip, not around him */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Bloom x={1260} y={600} r={1000} squashY={0.7} opacity={0.32 * glow} inner="255,236,200" outer="255,214,160" />
      </AbsoluteFill>
      <Vignette />
    </AbsoluteFill>
  );
};
