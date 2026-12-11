import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import type { CastArm } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { blinkAt, keys, lerp, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt } from "../timeline";
import { Angel, clampCam, GloryLight, HillsBack, HillsideField, LAND_BOUNDS, Manger, MemoryCard, NightSky, ShelterBack, ShelterFront, Stage, Vignette } from "./common";
import { ANGEL, ANGEL_S, HUB_X, PIP_ROCK, Shepherds } from "./fieldCast";

// Beat 5, the angel (5.1-5.7, Luke 2:9-12). The same night field.
// 5.1 "Then an angel of the Lord stood by them": a faceless glowing paper angel fades in at the RIGHT, over the sheep
// (off-centre, apart from the light); "and the glory of the Lord shone around them": warm light floods down from above
// over the shepherds (the hub above them, off the top of the frame; God only as light). 5.2 "The shepherds were so
// afraid!": a startle (wide eyes, an arm up), never scary. 5.3 "Don't be afraid...": they ease at once to wonder.
// 5.4 "...a Savior, who is Christ the Lord.": the light breathes warmer, faces turn happy. 5.5 the sign: a memory card
// of the baby in the manger pops up. 5.6 Pip (on his rock, at the side): "A baby in a feeding trough? We just saw
// him! But... what's a Savior?". 5.7 "Someone who saves us, Pip...": back to the group, Pip smiles.

const END = beatSpan("5").duration;
// segment starts (beat-relative): 5.1 0, 5.2 194, 5.3 279, 5.4 576, 5.5 811, 5.6 1064, 5.7 1252
// words: 5.1 angel@22 stood@58 glory@108 shone@146; 5.2 afraid@244; 5.3 Don't@339 joy@490 people@553;
// 5.4 Savior@694 Christ@734; 5.5 sign@835 baby@902 trough@1017; 5.6 saw@1150 Savior@1222; 5.7 saves@1281 promised@1401
const ANGEL_IN = 22;
const GLORY = 100;
const STARTLE = 40;
const CALM = 342;
const SAVIOR = 690;
const CARD = 898;
const CARD_OUT = 1050;
const S56 = 1064;
const SAW = 1140;
const WHAT = 1200;
const S57 = 1252;

export const B5Angel: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  const angelK = ramp(f, ANGEL_IN, ANGEL_IN + 60);
  const glory = Math.min(1, 0.35 * ramp(f, ANGEL_IN + 10, ANGEL_IN + 60) + 0.65 * ramp(f, GLORY, GLORY + 60)) + 0.08 * ramp(f, SAVIOR, SAVIOR + 30) * (1 - ramp(f, SAVIOR + 120, SAVIOR + 200));
  const card = popScale(f, CARD) * (1 - ramp(f, CARD_OUT, CARD_OUT + 16));

  // shepherds: calm -> startled -> wonder -> happy
  const startled = f >= STARTLE && f < CALM + 10;
  const up = ramp(f, STARTLE, STARTLE + 10) * (1 - ramp(f, CALM, CALM + 40));
  const shield: CastArm = { shoulder: lerp(-8, 125, up), elbow: lerp(10, 30, up), hand: "open" };
  const expr = startled ? "startled" : f >= SAVIOR ? "happy" : f >= CALM + 10 ? "awe" : "calm";
  const lean = -10 * up;

  // Pip
  let pexpr: React.ComponentProps<typeof Pip>["expr"] = "amazed";
  let wingL = 30 + wave(f, 50, 3);
  let wingR = 30 + wave(f, 50, 3, 1);
  let headTilt = wave(f, 80, 3);
  if (f < STARTLE) {
    pexpr = "neutral";
    wingL = wingR = 14;
  } else if (f >= CALM && f < S56) {
    pexpr = f >= SAVIOR ? "happy" : "amazed";
    wingL = wingR = 18 + wave(f, 60, 3);
  } else if (f >= S56 && f < S57) {
    pexpr = f >= WHAT - 10 ? "thinking" : "amazed";
    if (f >= SAW - 6 && f < WHAT - 10) {
      wingL = keys(f, [SAW - 6, SAW + 4, WHAT - 20, WHAT - 10], [20, 110, 110, 20]);
      wingR = wingL;
    }
    headTilt = f >= WHAT - 10 ? 12 + wave(f, 50, 2) : wave(f, 40, 4);
  } else if (f >= S57) {
    pexpr = "happy";
    wingL = wingR = 20 + wave(f, 50, 3);
  }

  const zoom = keys(f, [0, ANGEL_IN, GLORY + 70, 270, CALM, 560, SAVIOR + 60, CARD - 20, CARD_OUT, S56 + 10, S57 - 10, S57 + 30, END], [
    1.15, 1.15, 1.0, 1.0, 1.06, 1.1, 1.04, 1.04, 1.04, 1.45, 1.45, 1.12, 1.15,
  ]);
  const cx = keys(f, [0, GLORY + 70, CALM, 560, CARD_OUT, S56 + 10, S57 - 10, S57 + 30, END], [880, 960, 860, 820, 960, 360, 360, 820, 860]);
  const cy = keys(f, [0, GLORY + 70, CALM, 560, CARD_OUT, S56 + 10, S57 - 10, S57 + 30, END], [700, 540, 620, 660, 560, 800, 800, 640, 640]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <NightSky f={f} />
        <HillsBack />
        <GloryLight f={f} k={glory} hubX={HUB_X} />
        <Angel x={ANGEL[0]} y={ANGEL[1]} s={ANGEL_S} f={f} k={angelK} />
        <HillsideField f={f} fire={1 - 0.5 * glory} />
        <Shepherds
          f={f}
          p={{
            expr,
            dy: 0,
            elderArm: shield,
            elderDy: lean * 0.3,
            boyArm: up > 0.01 ? { shoulder: lerp(7, 110, up), elbow: 20, hand: "open" } : undefined,
            youngToAngel: true,
            youngArmL: up > 0.01 ? { shoulder: lerp(7, 100, up), elbow: lerp(-9, 30, up), hand: "open" } : f >= SAVIOR + 20 ? { shoulder: 40, elbow: 30, hand: "open" } : undefined,
          }}
        />
        <Pip
          x={PIP_ROCK[0]}
          y={PIP_ROCK[1] + wave(f, 70, 1.5) + (startled && f < STARTLE + 12 ? -14 * Math.sin(((f - STARTLE) / 12) * Math.PI) : 0)}
          scale={0.42}
          view="3q"
          expr={pexpr}
          mouth={mouth}
          headTilt={headTilt}
          wingL={wingL}
          wingR={wingR}
          blink={blinkAt(f, 97, 50)}
        />
      </Camera>
      <MemoryCard cx={560} cy={290} s={0.3} k={card} tilt={-3 + wave(f, 100, 0.6)}>
        <Stage>
          {/* cropped in on the manger so the baby reads at card size */}
          <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "960px 840px", transform: "translateY(-270px) scale(1.9)" }}>
            <ShelterBack f={f} />
            <Manger f={f} baby="sleep" />
            <ShelterFront />
          </div>
        </Stage>
      </MemoryCard>
      <Vignette />
    </AbsoluteFill>
  );
};
