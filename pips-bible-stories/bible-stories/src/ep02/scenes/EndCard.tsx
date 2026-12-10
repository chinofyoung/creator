import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Piece } from "../../kit/Piece";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, dropY, keys, lin, popScale, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, Vignette } from "./common";

// Beat E, the end card (E.1 + the end hold), Ep01's end card: the meadow page; the end plate drops in with the
// channel name, and the tease "Next time: a really big boat!" (ui/end-tease-ep03) settles onto it as Pip says it.
// On "boat" two lambs and two rabbits hop up along the meadow, in pairs (a small hint of the next story). Pip waves
// goodbye beside the plate through the end hold.

const B = (id: string) => segById(id).startFrame - segById("E.1").startFrame;
const END = beatSpan("E").duration;

const PLATE: [number, number] = [1100, 468];
const PLATE_S = 0.82;
const PIP_AT: [number, number] = [330, 975];

// the animals in pairs along the bottom: [piece, x, y, scale, flip, pop offset after "boat"]
const PAIRS: [string, number, number, number, boolean, number][] = [
  ["people-props/rabbit", 720, 1010, 0.85, false, 0],
  ["people-props/rabbit", 860, 1020, 0.8, true, 5],
  ["people-props/lamb", 1360, 1012, 0.85, false, 12],
  ["people-props/lamb", 1580, 1022, 0.8, true, 17],
];

export const EndCard: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const bEnd = B("E"); // the end hold (no VO)

  // E.1 word frames: "Next time:" @0-12, "a really big boat!" @36-77
  const plateY = PLATE[1] + dropY(f, 0, -780);
  const chan = popScale(f, 14);
  const tease = popScale(f, 34);
  const pairsAt = 76;

  // Pip: happy, talking; waves goodbye through the end hold, the wave slowing at the very end
  const waveAmt = keys(f, [0, 14, Math.max(15, Math.min(bEnd + 90, END - 11)), Math.max(16, END - 10)], [0, 1, 1, 0.4]);
  const wingL = 40 + waveAmt * (60 + Math.max(0, wave(f, 16, 40)));
  const bob = wave(f, 60, 2.5);

  const cam = clampCam(keys(f, [0, END], [1.0, 1.05]), 960, keys(f, [0, END], [540, 552]));

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <WorldPiece name="sky/day" />
        <Bloom x={1760} y={150} r={300} opacity={0.7} inner="255,242,206" outer="255,212,140" />
        <WorldPiece name="sun/rays" x={1760} y={150} scale={0.5} rotate={wave(f, 240, 3)} />
        <WorldPiece name="sun/petals" x={1760} y={150} scale={0.5} rotate={f * 0.06} />
        <WorldPiece name="sun/disc" x={1760} y={150} scale={0.5} />
        <WorldPiece name="sky/cloud-a" x={-120 + lin(f, 0, END) * 50} y={-80 + wave(f, 140, 3)} />
        <WorldPiece name="sky/cloud-c" x={-560 + lin(f, 0, END) * 40} y={-200} />
        <WorldPiece name="land/meadow" />
        <WorldPiece name="ui/end-plate" x={PLATE[0]} y={plateY} scale={PLATE_S} rotate={(1 - ramp(f, 0, 28)) * 3} />
        <WorldPiece name="ui/title-channel" x={PLATE[0]} y={plateY - 170} scale={0.62 * chan} />
        <WorldPiece name="ui/end-tease-ep03" x={PLATE[0]} y={plateY + 40} scale={0.95 * tease} />
        {PAIRS.map(([n, x, y, s, fl, d], i) => {
          const at = pairsAt + d;
          const k = popScale(f, at);
          if (k <= 0.01) return null;
          // a little hop in, then gentle hops in place now and then
          const hop = -Math.abs(Math.sin(Math.PI * Math.min(1, Math.max(0, (f - at) / 14)))) * 40 * (1 - sp(f, at + 14, 12, 120)) -
            Math.max(0, wave(f - at, 70, 10, i)) ;
          return <Piece key={i} name={n} x={x} y={y + hop} scale={s * k} flipX={fl} rotate={wave(f, 80 + i * 9, 2, i)} />;
        })}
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
