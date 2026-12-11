import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { blinkAt, keys, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, Fam, Hold, INSIDE_FAMILY, INSIDE_BOUNDS, Vignette } from "./common";

// Beat 5, "Was Noah scared?" (5.1-5.3). Inside, on the middle level, by the left beam (the lamp is far right).
// 5.1 Pip on his beam right beside Noah, thinking: "Hmm... was Noah scared in the big storm?"
// 5.2 "That's a good question, Pip. The Bible doesn't tell us how Noah felt.": Noah sits calmly; he turns to Pip
//      with a quiet smile (no claim either way about his feelings: he is just calm and kind).
// 5.3 "But it does tell us something wonderful.": the camera eases back over the family; Pip perks up.

const S0 = segById("5.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("5").duration;

export const B5WasNoahScared: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const abs = seg.startFrame + frame;
  const mouth = mouthAt(seg, frame);
  const b2 = B("5.2");
  const b3 = B("5.3");

  const noahTurn = f >= b2 + 20 && f < b3 + 60;
  const perk = f >= b3 + 40; // "something wonderful" (@46-60)

  const zoom = keys(f, [0, b2, b2 + 120, b3 + 20, END], [1.4, 1.4, 1.36, 1.2, 1.14]);
  const cx = keys(f, [0, b2, b2 + 120, b3 + 20, END], [470, 520, 600, 760, 820]);
  const cy = keys(f, [0, b2, b3 + 20, END], [560, 580, 590, 600]);
  const cam = clampCam(zoom, cx, cy, INSIDE_BOUNDS);

  const family = (
    <>
      {INSIDE_FAMILY.map((p, i) => {
        const isNoah = p.who === "noah";
        return (
          <Fam
            key={p.who}
            who={p.who}
            f={abs}
            phase={i * 0.9}
            x={p.x}
            y={700}
            scale={p.s}
            view="3q"
            pose="kneel"
            expr={isNoah ? (noahTurn ? "tender" : "peaceful") : perk ? "happy" : p.expr}
            flipX={isNoah ? noahTurn : p.flip}
            headTilt={isNoah ? (noahTurn ? -8 + wave(f, 90, 1.5) : wave(f, 90, 1.5)) : undefined}
          />
        );
      })}
    </>
  );

  return (
    <AbsoluteFill style={{ background: "#7A5235" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <Hold f={abs} familyNode={family}>
          <Pip
            x={330}
            y={520}
            scale={0.42}
            view="3q"
            expr={perk ? "curious" : f < b2 ? "thinking" : "curious"}
            mouth={mouth}
            headTilt={perk ? -6 : f < b2 ? 10 + wave(f, 40, 3) : 4 + wave(f, 80, 2)}
            wingL={12 + wave(f, 50, 3)}
            wingR={f < b2 ? keys(f, [0, 10, b2 - 10, b2], [12, 95, 95, 12]) : perk ? 40 + wave(f, 16, 6) : 12 + wave(f, 50, 3, 1)}
            blink={blinkAt(f, 97, 30)}
            scarfAngle={8 + wave(f, 45, 4)}
          />
        </Hold>
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
