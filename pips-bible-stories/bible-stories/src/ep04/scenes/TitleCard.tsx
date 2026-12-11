import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { dropY, lerp, lin, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { ArkOnLand, clampCam, FieldNear, Lamb, RainSky, Vignette, Zebra } from "./common";

// Beat T, the title card (150 frames, gentle sting, no VO): the soft overcast field (light grey-blue clouds drifting,
// never dark, no rain). The channel title plate drops in on a spring, then "Pip's Bible Stories" and "Safe in the Ark"
// settle onto it; the finished ark (door open) pops up small on the right, a lamb pair and a zebra pair on the left.
// Slow push-in.

export const TitleCard: SceneComponent = ({ frame: f }) => {
  const cam = clampCam(lerp(1.0, 1.05, lin(f, 0, 150)), 960, 540);
  const plateY = 450 + dropY(f, 2, -760);
  const ch = popScale(f, 18);
  const ti = popScale(f, 30);
  const ark = popScale(f, 44);
  const lambs = popScale(f, 56);
  const zebras = popScale(f, 64);
  return (
    <AbsoluteFill style={{ background: "#B9C6D6" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <RainSky f={f + 300} rain={0} cover={0.25} />
        <WorldPiece name="dryland/hills-far" />
        <WorldPiece name="dryland/field" />
        {ark > 0.01 ? (
          <Frame x={1640} y={985} scale={ark}>
            <ArkOnLand x={0} y={0} scale={0.36} />
          </Frame>
        ) : null}
        {lambs > 0.01 ? (
          <Frame x={250} y={905} scale={lambs}>
            <Lamb x={0} y={0} s={0.6} f={f} />
            <Lamb x={110} y={14} s={0.57} f={f + 30} />
          </Frame>
        ) : null}
        {zebras > 0.01 ? (
          <Frame x={470} y={985} scale={zebras}>
            <Zebra x={0} y={0} s={0.55} f={f} />
            <Zebra x={120} y={14} s={0.52} f={f + 20} />
          </Frame>
        ) : null}
        <WorldPiece name="ui/title-plate" x={960} y={plateY} rotate={(1 - ramp(f, 2, 30)) * -3 + wave(f, 140, 0.4)} />
        <WorldPiece name="ui/title-channel" x={960} y={plateY - 110} scale={ch} />
        <WorldPiece name="ui/title-ep04" x={960} y={plateY + 70} scale={ti} />
        <FieldNear />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
