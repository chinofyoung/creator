import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, dropY, keys, lerp, popScale, ramp, wave } from "../../episode/anim";
import { clampCam, Vignette } from "../../episode/stage";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, segById, mouthAt } from "../timeline";
import { SunnyGround } from "./B11BigIdea";
import { Flyer } from "./lateKit";

// Beat E, the end card (E.1 + the end hold), Ep01-Ep03's end card on the sunny dry ground: the end plate drops in with
// the channel name, and the tease "Next time: a rainbow promise!" (ui/end-tease-ep05) settles onto it as Pip starts
// saying it. On "rainbow" a small soft paper rainbow (ui/rainbow-pop) pops at the plate's top right: the only rainbow
// in the episode, a hint of the next story (nothing from Gen 8:20 on is in the story). The dove flies across, happy.
// Pip waves goodbye beside the plate through the end hold.

const B = (id: string) => segById(id).startFrame - segById("E.1").startFrame;
const END = beatSpan("E").duration;

const PLATE: [number, number] = [1100, 468];
const PLATE_S = 0.82;
const PIP_AT: [number, number] = [330, 975];

export const EndCard: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const bEnd = B("E"); // the end hold (no VO)

  // E.1 word frames: "Next time:" @0-30, "a" @36, "rainbow" @43, "promise!" @60
  const plateY = PLATE[1] + dropY(f, 0, -780);
  const chan = popScale(f, 12);
  const tease = popScale(f, 6);
  const rbAt = 44;
  const rb = f >= rbAt ? popScale(f, rbAt) : 0;
  const doveT = ramp(f, 70, 200, (x) => x);

  // Pip: happy, talking; waves goodbye through the end hold, the wave slowing at the very end
  const waveAmt = keys(f, [0, 14, Math.max(15, Math.min(bEnd + 90, END - 11)), Math.max(16, END - 10)], [0, 1, 1, 0.4]);
  const wingL = 40 + waveAmt * (60 + Math.max(0, wave(f, 16, 40)));

  const cam = clampCam(keys(f, [0, END], [1.0, 1.05]), 960, keys(f, [0, END], [540, 552]));

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <SunnyGround f={f} family={false} ark={[1680, 800, 0.26]} />
        {doveT > 0 && doveT < 1 ? (
          <Flyer kind="dove" x={lerp(-120, 2080, doveT)} y={lerp(860, 700, doveT) + wave(f, 40, 14)} f={f} s={0.5} rate={5} rotate={wave(f, 50, 4)} />
        ) : null}
        <WorldPiece name="ui/end-plate" x={PLATE[0]} y={plateY} scale={PLATE_S} rotate={(1 - ramp(f, 0, 28)) * 3} />
        <WorldPiece name="ui/title-channel" x={PLATE[0]} y={plateY - 170} scale={0.62 * chan} />
        <WorldPiece name="ui/end-tease-ep05" x={PLATE[0]} y={plateY + 40} scale={0.88 * tease} />
        {rb > 0.01 ? (
          <WorldPiece name="ui/rainbow-pop" x={PLATE[0] + 600 * PLATE_S} y={plateY - 330 * PLATE_S} scale={0.6 * rb} rotate={wave(f, 90, 2)} />
        ) : null}
        <WorldPiece name="land/contact-shadow" x={PIP_AT[0]} y={PIP_AT[1] + 4} scale={1.0} opacity={0.55} />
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
      <Vignette />
    </AbsoluteFill>
  );
};
