import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { WorldPiece } from "../../kit/WorldPiece";
import { dropY, lerp, lin, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { clampCam, NightSky, PopPiece, TownBack, Vignette } from "./common";

// Beat T, the title card (150 frames, gentle sting, no VO): Bethlehem at night under ordinary stars; the channel title
// plate drops in on a spring, then "Pip's Bible Stories" and "The Very First Christmas" settle onto it, and a few
// little houses, palms and a lantern pop up along the street. Slow push-in.

const POPS: [string, number, number, number, number, number][] = [
  // [piece, x, y, scale, pop frame, rotate]
  ["bethlehem/house-d", 230, 900, 0.75, 40, 0],
  ["bethlehem/palm", 420, 930, 0.7, 48, 0],
  ["bethlehem/house-a", 1660, 900, 0.65, 56, 0],
  ["bethlehem/palm", 1480, 935, 0.6, 64, 0],
];

export const TitleCard: SceneComponent = ({ frame: f }) => {
  const cam = clampCam(lerp(1.0, 1.05, lin(f, 0, 150)), 960, 540);
  const plateY = 450 + dropY(f, 2, -760);
  const ch = popScale(f, 18);
  const ti = popScale(f, 30);
  const lan = popScale(f, 72);
  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <NightSky f={f} />
        <TownBack />
        {POPS.map(([n, x, y, s, at, r], i) => (
          <PopPiece key={i} name={n} x={x} y={y} s={s * popScale(f, at)} rotate={r + wave(f, 110 + i * 9, 1.2, i)} />
        ))}
        {lan > 0.01 ? <WorldPiece name="bethlehem/lantern" x={1770} y={600} scale={lan} rotate={wave(f, 90, 5)} /> : null}
        <WorldPiece name="ui/title-plate" x={960} y={plateY} rotate={(1 - ramp(f, 2, 30)) * -3} />
        <WorldPiece name="ui/title-channel" x={960} y={plateY - 110} scale={ch} />
        <WorldPiece name="ui/title-sp01" x={960} y={plateY + 70} scale={ti} />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
