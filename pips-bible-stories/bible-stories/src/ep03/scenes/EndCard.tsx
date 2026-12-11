import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, dropY, keys, lerp, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, Vignette } from "./common";
import { ARK_DONE, ArkBuild, Bird, DryBackdrop } from "./lateKit";

// Beat E, the end card (E.1 + the end hold), Ep01/Ep02's end card on the clear dry field: the end plate drops in with
// the channel name, and the tease "Next time: safe inside the ark!" (ui/end-tease-ep04) settles onto it as Pip says
// it. On "ark!" the finished ark pops up small at the bottom right (door open, nobody going in) with a pair of doves
// over it: a hint of the next story. Pip waves goodbye beside the plate through the end hold.

const B = (id: string) => segById(id).startFrame - segById("E.1").startFrame;
const END = beatSpan("E").duration;

const PLATE: [number, number] = [1100, 468];
const PLATE_S = 0.82;
const PIP_AT: [number, number] = [330, 975];
const ARK_AT: [number, number, number] = [1560, 1000, 0.3];
const SUN: [number, number] = [1760, 150];

export const EndCard: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const bEnd = B("E"); // the end hold (no VO)

  // E.1 word frames: "Next time:" @0-30, "safe inside the ark!" @38-89
  const plateY = PLATE[1] + dropY(f, 0, -780);
  const chan = popScale(f, 14);
  const tease = popScale(f, 34);
  const arkAt = 72;
  const arkS = f >= arkAt ? popScale(f, arkAt) : 0;
  const doveT = ramp(f, arkAt + 10, arkAt + 70, (x) => 1 - Math.pow(1 - x, 2));

  // Pip: happy, talking; waves goodbye through the end hold, the wave slowing at the very end
  const waveAmt = keys(f, [0, 14, Math.max(15, Math.min(bEnd + 90, END - 11)), Math.max(16, END - 10)], [0, 1, 1, 0.4]);
  const wingL = 40 + waveAmt * (60 + Math.max(0, wave(f, 16, 40)));
  const bob = wave(f, 60, 2.5);

  const cam = clampCam(keys(f, [0, END], [1.0, 1.05]), 960, keys(f, [0, END], [540, 552]));

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryBackdrop />
        <Bloom x={SUN[0]} y={SUN[1]} r={300} opacity={0.7} inner="255,242,206" outer="255,212,140" />
        <WorldPiece name="sun/rays" x={SUN[0]} y={SUN[1]} scale={0.5} rotate={wave(f, 240, 3)} />
        <WorldPiece name="sun/petals" x={SUN[0]} y={SUN[1]} scale={0.5} rotate={f * 0.06} />
        <WorldPiece name="sun/disc" x={SUN[0]} y={SUN[1]} scale={0.5} />
        <WorldPiece name="dryland/cypress-a" x={110} y={790} scale={0.66} rotate={wave(f, 160, 1)} />
        <WorldPiece name="ui/end-plate" x={PLATE[0]} y={plateY} scale={PLATE_S} rotate={(1 - ramp(f, 0, 28)) * 3} />
        <WorldPiece name="ui/title-channel" x={PLATE[0]} y={plateY - 170} scale={0.62 * chan} />
        <WorldPiece name="ui/end-tease-ep04" x={PLATE[0]} y={plateY + 40} scale={0.88 * tease} />
        {arkS > 0.01 ? <ArkBuild x={ARK_AT[0]} y={ARK_AT[1]} scale={ARK_AT[2] * arkS} parts={ARK_DONE} /> : null}
        {doveT > 0
          ? ([-30, 30] as const).map((ox, j) => (
              <Bird
                key={j}
                kind="dove"
                x={lerp(2100, ARK_AT[0] + ox, doveT) + wave(f, 60, 6, j)}
                y={lerp(640, 820 + j * -14, doveT) + wave(f, 44, 6, j)}
                f={f}
                s={0.6}
                flipX
                phase={j * 3}
                rate={doveT < 1 ? 4 : 6}
                rotate={wave(f, 50, 4, j)}
              />
            ))
          : null}
        <WorldPiece name="land/contact-shadow" x={PIP_AT[0]} y={PIP_AT[1] + 4} scale={1.0} opacity={0.55} />
        <Pip
          x={PIP_AT[0]}
          y={PIP_AT[1] + bob}
          scale={1.25}
          view="front"
          expr="happy"
          mouth={mouth}
          headTilt={-8 + wave(f, 50, 4)}
          wingL={wingL}
          wingR={14 + wave(f, 50, 3)}
          blink={blinkAt(f, 88, 30)}
          scarfAngle={8 + wave(f, 40, 5)}
        />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
