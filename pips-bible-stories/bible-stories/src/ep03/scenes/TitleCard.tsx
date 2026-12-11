import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { WorldPiece } from "../../kit/WorldPiece";
import { dropY, lerp, lin, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { clampCam, DryLand, FieldNear, PopPiece, Vignette } from "./common";

// Beat T, the title card (150 frames, gentle sting, no VO): the dry plain under a clear sky (no clouds); the channel
// title plate drops in on a spring, then "Pip's Bible Stories" and "Noah Builds a Boat" settle onto it, and a few
// paper planks, a log pile and two cypress trees (the gopher wood) pop up along the field. Slow push-in.

const POPS: [string, number, number, number, number, number][] = [
  // [piece, x, y, scale, pop frame, rotate]
  ["dryland/cypress-a", 250, 860, 0.7, 40, 0],
  ["dryland/cypress-b", 330, 875, 0.7, 46, 0],
  ["dryland/log-pile", 470, 990, 0.7, 54, 0],
  ["ark/plank-stack", 1480, 980, 0.7, 60, 0],
  ["ark/plank", 1700, 1010, 0.8, 66, -6],
  ["ark/saw", 1640, 940, 0.55, 72, 10],
];

export const TitleCard: SceneComponent = ({ frame: f }) => {
  const cam = clampCam(lerp(1.0, 1.05, lin(f, 0, 150)), 960, 540);
  const plateY = 450 + dropY(f, 2, -760);
  const ch = popScale(f, 18);
  const ti = popScale(f, 30);
  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryLand />
        <WorldPiece name="light/glow-disc" x={960} y={420} scale={0.9} opacity={0.5 + wave(f, 120, 0.05)} />
        {POPS.map(([n, x, y, s, at, r], i) => (
          <PopPiece key={i} name={n} x={x} y={y} s={s * popScale(f, at)} rotate={r + wave(f, 110 + i * 9, 1.5, i)} />
        ))}
        <WorldPiece name="ui/title-plate" x={960} y={plateY} rotate={(1 - ramp(f, 2, 30)) * -3} />
        <WorldPiece name="ui/title-channel" x={960} y={plateY - 110} scale={ch} />
        <WorldPiece name="ui/title-ep03" x={960} y={plateY + 70} scale={ti} />
        <FieldNear />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
