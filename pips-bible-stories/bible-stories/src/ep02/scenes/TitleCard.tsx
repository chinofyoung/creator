import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { WorldPiece } from "../../kit/WorldPiece";
import { dropY, lerp, lin, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { clampCam, PopPiece, Vignette } from "./common";

// Beat T, the title card (150 frames, gentle sting, no VO): Ep01's meadow page and plate; the plate drops in on a
// spring, then "Pip's Bible Stories" and "The Very First Garden" settle onto it, and a few garden flowers pop up
// along the meadow. Clouds drift; a slow push-in.

const FLOWERS: [string, number, number, number, number][] = [
  ["plants/flower-pink", 330, 930, 1.0, 44],
  ["plants/flower-white", 560, 975, 1.1, 50],
  ["plants/flower-yellow", 1380, 960, 1.0, 56],
  ["plants/flower-coral", 1600, 935, 1.05, 62],
  ["plants/flower-white", 1760, 990, 0.95, 68],
];

export const TitleCard: SceneComponent = ({ frame: f }) => {
  const cam = clampCam(lerp(1.0, 1.05, lin(f, 0, 150)), 960, 540);
  const plateY = 450 + dropY(f, 2, -760);
  const ch = popScale(f, 18);
  const ti = popScale(f, 30);
  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <WorldPiece name="sky/day" />
        <WorldPiece name="light/glow-disc" x={960} y={420} scale={0.9} opacity={0.6} />
        <WorldPiece name="sky/cloud-a" x={lin(f, 0, 150) * 40} y={wave(f, 140, 3)} />
        <WorldPiece name="sky/cloud-b" x={-lin(f, 0, 150) * 30} />
        <WorldPiece name="sky/cloud-d" x={lin(f, 0, 150) * 25 - 260} y={40} />
        <WorldPiece name="land/meadow" />
        {FLOWERS.map(([n, x, y, s, at], i) => (
          <PopPiece key={i} name={n} x={x} y={y} s={s * popScale(f, at)} rotate={wave(f, 90 + i * 7, 3, i)} />
        ))}
        <WorldPiece name="ui/title-plate" x={960} y={plateY} rotate={(1 - ramp(f, 2, 30)) * -3} />
        <WorldPiece name="ui/title-channel" x={960} y={plateY - 110} scale={ch} />
        <WorldPiece name="ui/title-ep02" x={960} y={plateY + 70} scale={ti} />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
