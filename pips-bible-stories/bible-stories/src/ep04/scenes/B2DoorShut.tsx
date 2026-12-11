import React, { useContext } from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { ARK1 } from "./B1IntoTheArk";
import { ArkOnLand, capCam, clampCam, FieldNear, GodLight, LAND_BOUNDS, RainSky, ShortZoomCap, Vignette } from "./common";

// Beat 2, "The door is shut" (2.1-2.4), Gen 7:16. Beat 1's ark on the field; everyone is inside, nobody is outside.
// 2.1 "Everyone was inside. Then Yahweh shut him in.": on "Then" the ramp lifts away; soft light from ABOVE (ray fan
//      with its hub off the top of the frame + a glow) comes down over the door, and on "shut" the door swings shut BY
//      ITSELF (no hand, no figure), landing on the door-close thud; a warm, soft glow runs along its edges (door-seam).
// 2.2 Pip (on the roof's right end, beside the light, never in it): "God shut the door Himself?"
// 2.3 "Yes, Pip. God closed the door, and Noah's family and the animals were safe inside.": the windows glow warm on
//      "safe inside"; the light from above stays soft.
// 2.4 Pip: "Safe inside the ark!": a happy hop, wings up; the light eases.
// ShortZoomCap-aware (S1 montage / S2 reuse the door).

const S0 = segById("2.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("2").duration;
// 2.1 words: Everyone@0 inside@35 Then@62 Yahweh@79 shut@98 in@115; door thud SFX @127
const THEN = 60;
const SHUT = 98;
const THUD = 126;

const toStage = ([x, y]: [number, number]): [number, number] => [ARK1[0] + x * ARK1[2], ARK1[1] + y * ARK1[2]];
const HUB_X = toStage([-166, 0])[0] - 40;

export const B2DoorShut: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const abs = seg.startFrame + frame;
  const mouth = mouthAt(seg, frame);
  const cap = useContext(ShortZoomCap);
  const b2 = B("2.2");
  const b3 = B("2.3");
  const b4 = B("2.4");

  const rampUp = ramp(f, THEN, THEN + 32);
  const door = ramp(f, SHUT, THUD, (x) => x * x * (3 - 2 * x));
  const seam = keys(f, [SHUT, THUD + 4, THUD + 60, END], [0, 1, 0.7, 0.6]);
  const light = keys(f, [0, THEN + 6, SHUT + 4, b3 + 120, b4 + 40, END], [0, 0, 1, 0.85, 0.6, 0.5]);
  const lit = keys(f, [b3 + 150, b3 + 190], [0, 0.55]);

  // Pip on the roof's right end (beside the light; the hub is ~500 px to his left, off frame above)
  const [px, py] = toStage([310, -548]);
  let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let tilt: number | undefined = -6 + wave(f, 70, 3);
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  let hop = 0;
  if (f >= SHUT) {
    expr = "amazed";
    tilt = 4;
  }
  if (f >= b2 && f < b3) {
    wingL = keys(f, [b2, b2 + 10], [12, 60]) + wave(f, 14, 5);
    wingR = wingL;
  }
  if (f >= b3) {
    expr = "happy";
    tilt = wave(f, 60, 5);
  }
  if (f >= b4) {
    expr = "giggling";
    wingL = keys(f, [b4, b4 + 10], [12, 125]) + wave(f, 10, 8);
    wingR = keys(f, [b4, b4 + 10], [12, 125]) + wave(f, 10, 8, 1);
    hop = -Math.abs(Math.sin(((f - b4) * Math.PI) / 13)) * 16 * (1 - ramp(f, b4 + 60, b4 + 70));
  }

  // camera: from the whole ark, easing in toward the door as it shuts, then over to include Pip, then easing out
  const zoom0 = keys(f, [0, THEN, SHUT + 30, b2, b3 + 60, b4, END], [1.04, 1.08, 1.22, 1.24, 1.18, 1.16, 1.1]);
  const cx0 = keys(f, [0, THEN, SHUT + 30, b2 + 20, b3 + 60, END], [1080, 1120, 1160, 1300, 1260, 1240]);
  const cy0 = keys(f, [0, SHUT + 30, b2 + 20, END], [620, 640, 560, 580]);
  const c = capCam(cap, zoom0, cx0);
  const cam = clampCam(c.zoom, c.x, cy0, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#B9C6D6" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <RainSky f={abs} rain={0} cover={keys(f, [0, END], [0.55, 0.68])} />
        <WorldPiece name="dryland/hills-far" />
        <WorldPiece name="dryland/field" />
        <GodLight f={f} k={light} x={HUB_X} y={-170} scale={0.8} />
        <ArkOnLand x={ARK1[0]} y={ARK1[1]} scale={ARK1[2]} rampUp={rampUp} door={door} seam={seam} lit={lit} />
        <Pip
          x={px}
          y={py + hop + wave(f, 70, 2)}
          scale={0.5}
          view="3q"
          flipX
          expr={expr}
          mouth={mouth}
          headTilt={tilt}
          wingL={wingL}
          wingR={wingR}
          blink={blinkAt(f, 97, 33)}
          scarfAngle={8 + wave(f, 45, 4)}
        />
        <FieldNear />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
