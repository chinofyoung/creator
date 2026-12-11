import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt } from "../timeline";
import { Bloom, clampCam, GardenBackdrop, HillsBack, LAND_BOUNDS, MemoryCard, NightSky, Stage, Vignette } from "./common";

// Beat 1, the promise (1.1-1.4). Same starry hill as the cold open, Pip on his rock.
// 1.1 "Hey, remember the very first garden? God made a promise there!": a paper memory card of the Ep02 garden pops up
// beside him. 1.2 (narrator) "Long ago, God promised...": a soft warm light comes from above INTO the card's garden
// (God only as light), Pip listens. 1.3 "People waited a long, long time": the card folds away, the stars wheel slowly
// (the camera drifts across the sky); "...in a little town called Bethlehem, God kept His promise": the camera pushes
// toward Bethlehem's lights on the far hill, which glow warmer. 1.4 "Ooh! Tell me, tell me!": back to Pip, hopping.

const END = beatSpan("1").duration;
// segment starts (beat-relative): 1.1 0, 1.2 146, 1.3 419, 1.4 729
// words: 1.1 garden@60 God@89 promise@113; 1.2 Long@196 God@232 promised@244 child@310 right@396;
// 1.3 waited@433 then@541 Bethlehem@609 God@649 kept@664 promise@681; 1.4 Ooh@729 Tell@751
const CARD = 52;
const GODL = 228;
const CARD_OUT = 440;
const TOWN_PUSH = 530;
const BETH = 605;
const S14 = 729;
const SPOT: [number, number] = [980, 890];
const TOWN: [number, number] = [330, 560];

export const B1Promise: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  const card = popScale(f, CARD) * (1 - ramp(f, CARD_OUT, CARD_OUT + 18));
  const light = ramp(f, GODL - 4, GODL + 40);
  const townGlow = ramp(f, BETH - 10, BETH + 40);

  // Pip
  let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let wingL = 14 + wave(f, 50, 3);
  let wingR = 14 + wave(f, 50, 3, 1);
  let headTilt = 6 + wave(f, 80, 3);
  let hop = 0;
  if (f < 146) {
    expr = f >= 86 ? "happy" : "thinking";
    if (f >= CARD - 6 && f < 140) wingR = keys(f, [CARD - 6, CARD + 6, 130, 140], [14, 80, 80, 14]); // points at the card
  } else if (f < S14) {
    expr = f >= BETH ? "amazed" : "neutral";
    headTilt = f < CARD_OUT ? -8 + wave(f, 90, 2) : 4 + wave(f, 90, 2);
  } else {
    expr = "amazed";
    wingL = keys(f, [S14, S14 + 8], [14, 125]) + wave(f, 9, 8);
    wingR = keys(f, [S14, S14 + 8], [14, 125]) + wave(f, 9, 8, 1);
    hop = -Math.abs(Math.sin(((f - S14) * Math.PI) / 13)) * 26;
    headTilt = wave(f, 26, 6);
  }
  const pip = (
    <Pip
      x={SPOT[0]}
      y={SPOT[1] + wave(f, 70, 2.5) + hop}
      scale={1.1}
      view="front"
      expr={expr}
      mouth={mouth}
      headTilt={headTilt}
      wingL={wingL}
      wingR={wingR}
      blink={blinkAt(f, 97, 12)}
      scarfAngle={8 + wave(f, 45, 4)}
    />
  );

  const zoom = keys(f, [0, 60, CARD_OUT, TOWN_PUSH, BETH + 40, S14 - 10, S14 + 10, END], [1.3, 1.24, 1.2, 1.1, 1.5, 1.5, 1.3, 1.32]);
  const cx = keys(f, [0, CARD_OUT, TOWN_PUSH, BETH + 40, S14 - 10, S14 + 10, END], [980, 1040, 900, TOWN[0] + 80, TOWN[0] + 80, 980, 990]);
  const cy = keys(f, [0, CARD_OUT, TOWN_PUSH, BETH + 40, S14 - 10, S14 + 10, END], [650, 600, 520, TOWN[1], TOWN[1], 650, 650]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <NightSky f={f} />
        <HillsBack />
        <Bloom x={TOWN[0]} y={TOWN[1] + 8} r={190 + wave(f, 100, 8) + 70 * townGlow} squashY={0.4} opacity={0.2 + 0.45 * townGlow} inner="255,226,160" outer="255,196,120" />
        <WorldPiece name="shepherds/hillside" />
        <WorldPiece name="shepherds/rock-a" x={980} y={990} scale={1.6} />
        <WorldPiece name="shepherds/rock-b" x={1500} y={1010} scale={1.2} />
        <WorldPiece name="shepherds/sheep-resting" x={1580} y={990} scale={0.7} scaleY={1 + 0.015 * Math.sin(f / 16)} />
        <WorldPiece name="land/contact-shadow" x={SPOT[0]} y={SPOT[1] + 4} scale={0.6} opacity={0.4} />
        {pip}
      </Camera>
      <MemoryCard cx={1380} cy={360} s={0.34} k={card} tilt={3 + wave(f, 120, 0.8)}>
        <Stage>
          <GardenBackdrop />
          {/* God only as light: a soft warm light from above, no hot spot */}
          <WorldPiece name="light/ray-fan" x={960} y={-260} scale={0.9 + wave(f, 150, 0.02)} opacity={0.5 * light} rotate={wave(f, 260, 1.2)} />
          <Bloom x={960} y={120} r={700} opacity={0.55 * light} />
        </Stage>
      </MemoryCard>
      <Vignette />
    </AbsoluteFill>
  );
};
