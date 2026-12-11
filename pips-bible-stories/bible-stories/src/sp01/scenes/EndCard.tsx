import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { clampCam, Vignette } from "../../episode/stage";
import { blinkAt, dropY, keys, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { ARK_DONE, ArkBuild } from "../../ep03/scenes/lateKit";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { NightSky } from "./common";
import { FadeIn } from "./lateKit";

// Beat E, the end card (E.1 + the end hold), Ep01-Ep03's end card on the starry night hillside: the end plate drops
// in with the channel name, and "Merry Christmas! / Next time: / a really big boat!" (ui/end-tease-sp01) settles
// onto it as Pip says it. On "boat!" Noah's finished ark (Ep03's rig: door open, nobody going in) pops up small at
// the bottom right, a hint of the next story. Pip waves goodbye beside the plate through the end hold.

const B = (id: string) => segById(id).startFrame - segById("E.1").startFrame;
const END = beatSpan("E").duration;

const PLATE: [number, number] = [1100, 468];
const PLATE_S = 0.82;
const PIP_AT: [number, number] = [330, 975];
const ARK_AT: [number, number, number] = [1610, 1010, 0.28];

export const EndCard: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const bEnd = B("E");

  // E.1 word frames: "Merry Christmas!" @0-50, "Next time:" @53-80, "a really big boat!" @86-145
  const plateY = PLATE[1] + dropY(f, 0, -780);
  const chan = popScale(f, 12);
  const tease = popScale(f, 6);
  const arkAt = 126; // "boat!" (@130)
  const arkS = f >= arkAt ? popScale(f, arkAt) : 0;

  const waveAmt = keys(f, [0, 14, Math.max(15, Math.min(bEnd + 90, END - 11)), Math.max(16, END - 10)], [0, 1, 1, 0.4]);
  const wingL = 40 + waveAmt * (60 + Math.max(0, wave(f, 16, 40)));
  const cam = clampCam(keys(f, [0, END], [1.0, 1.05]), 960, keys(f, [0, END], [540, 552]));

  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <NightSky f={f} />
        <WorldPiece name="shepherds/hills-far" />
        <WorldPiece name="shepherds/hills-mid" />
        <WorldPiece name="shepherds/hillside" />
        <WorldPiece name="ui/end-plate" x={PLATE[0]} y={plateY} scale={PLATE_S} rotate={(1 - ramp(f, 0, 28)) * 3} />
        <WorldPiece name="ui/title-channel" x={PLATE[0]} y={plateY - 222} scale={0.56 * chan} />
        <WorldPiece name="ui/end-tease-sp01" x={PLATE[0]} y={plateY + 72} scale={0.8 * tease} />
        {arkS > 0.01 ? <ArkBuild x={ARK_AT[0]} y={ARK_AT[1]} scale={ARK_AT[2] * arkS} parts={ARK_DONE} /> : null}
        <WorldPiece name="land/contact-shadow" x={PIP_AT[0]} y={PIP_AT[1] + 4} scale={1.0} opacity={0.5} />
        <Pip
          x={PIP_AT[0]}
          y={PIP_AT[1] + wave(f, 60, 2.5)}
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
      <FadeIn t={f} />
      <Vignette />
    </AbsoluteFill>
  );
};
