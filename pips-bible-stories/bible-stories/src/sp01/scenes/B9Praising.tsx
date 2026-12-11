import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import type { CastArm } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lerp, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, HillsBack, HillsideField, LAND_BOUNDS, NightSky, Vignette } from "./common";
import { FadeIn, Folk, walkT } from "./lateKit";

// Beat 9, "Praising God" (9.1-9.2), Luke 2:20.
// 9.1 "The shepherds returned, praising God for all the things that they had heard and seen...": the hillside at first
//      light (the night sky warming into shepherds/dawn-sky, the stars fading); the shepherds walk back in from the
//      left (from Bethlehem) and, on "praising God", turn to us with their arms raised, swaying gently. No light
//      figure: just the dawn.
// 9.2 Pip hops by the sheep: "They were so happy! And I'm happy too!"

const S0 = segById("9.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("9").duration;

const PRAISE_L = (f: number, ph: number): CastArm => ({ shoulder: 150 + wave(f, 40, 8, ph), elbow: 10, hand: "open" });
const PRAISE_R = (f: number, ph: number): CastArm => ({ shoulder: -150 + wave(f, 40, 8, ph + 1), elbow: -10, hand: "open" });

type Sh = { who: "shepherd-elder" | "shepherd-young" | "shepherd-boy"; x: number; y: number; s: number; at: number; ph: number };
const SHEP: Sh[] = [
  { who: "shepherd-young", x: 1010, y: 990, s: 0.72, at: 0, ph: 1 },
  { who: "shepherd-elder", x: 610, y: 965, s: 0.72, at: 16, ph: 0 },
  { who: "shepherd-boy", x: 430, y: 1012, s: 0.58, at: 8, ph: 2 },
];

export const B9Praising: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("9.2");
  const dawn = ramp(f, 0, 200);
  const praiseAt = 58; // "praising God" (@52-80)

  // Pip: hops beside the sheep on "so happy" / "happy too"
  const hop = (at: number) => (f >= at && f < at + 16 ? -Math.sin((Math.PI * (f - at)) / 16) * 40 : 0);
  const pipY = 900 + hop(b2 + 28) + hop(b2 + 72) + hop(b2 + 88);
  const pipTalk = f >= b2;

  const zoom = keys(f, [0, END], [1.0, 1.07]);
  const cam = clampCam(zoom, keys(f, [0, END], [900, 980]), keys(f, [0, END], [540, 580]), LAND_BOUNDS);
  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <NightSky f={f} />
        <WorldPiece name="shepherds/dawn-sky" opacity={dawn} />
        <HillsBack />
        <HillsideField f={f} fire={1 - 0.6 * dawn} />
        {SHEP.map((m) => {
          const t = walkT(f, m.at, 70);
          const praising = f >= praiseAt + m.ph * 4;
          return (
            <Folk
              key={m.who}
              who={m.who}
              f={f}
              x={lerp(m.x - 900, m.x, t)}
              y={m.y}
              scale={m.s}
              view={praising ? "front" : "3q"}
              expr={praising ? "happy" : "calm"}
              armL={praising ? PRAISE_L(f, m.ph) : m.who === "shepherd-elder" ? { shoulder: -30, elbow: -60, hand: "grip" } : undefined}
              armR={praising ? PRAISE_R(f, m.ph) : undefined}
              crook={!praising && m.who === "shepherd-elder" ? "crook" : undefined}
              headTilt={praising ? wave(f, 50, 4, m.ph) : undefined}
              walk={t < 1 ? 1 : 0}
              phase={m.ph}
            />
          );
        })}
        <WorldPiece name="land/contact-shadow" x={1280} y={904} scale={0.5} opacity={0.4} />
        <Pip
          x={1280}
          y={pipY + wave(f, 70, 1.5)}
          scale={0.5}
          view="3q"
          flipX
          expr={pipTalk ? (f >= b2 + 60 ? "giggling" : "happy") : "curious"}
          mouth={mouth}
          headTilt={wave(f, 40, 5)}
          wingL={pipTalk ? 60 + wave(f, 14, 25) : 14 + wave(f, 50, 3)}
          wingR={pipTalk ? 55 + wave(f, 14, 25, 1) : 14 + wave(f, 50, 3, 1)}
          blink={blinkAt(f, 90, 21)}
          scarfAngle={8 + wave(f, 30, 5)}
        />
      </Camera>
      <FadeIn t={f} />
      <Vignette />
    </AbsoluteFill>
  );
};
