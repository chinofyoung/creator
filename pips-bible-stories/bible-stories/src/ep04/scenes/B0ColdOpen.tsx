import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { blinkAt, flap, keys, popScale, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { ArkOnLand, clampCam, FieldNear, LAND_BOUNDS, RainSky, Vignette } from "./common";

// Beat 0, cold open (0.1, 0.2). A soft overcast day over the dry field (no rain yet). Pip flutters in and lands,
// whispers "Psst! Hey!" (a wing to his beak); on "Noah's" the finished ark (door open, ramp down) pops up beside him,
// and on "really, really big boat?" his wings go wide. 0.2: "Today, we get to go inside!" he points a wing at the open
// door; "Come on, the rain is coming!": the soft grey-blue cloud bank drifts in over the top and he looks up, then
// hops toward the ark. The clouds stay light (never dark); no rain falls until beat 3.

const B = (id: string) => segById(id).startFrame - segById("0.1").startFrame;
const END = beatSpan("0").duration;
const B2 = B("0.2");
// word frames (beat-relative): 0.1 Psst@9 Hey@28 Remember@53 Noah's@62 really@78,98 big@110 boat@119;
// 0.2 Today@143 go@183 inside@188 Come@222 on@231 rain@248 coming@263
const NOAH = 60;
const BIG = 108;
const INSIDE = 184;
const COME = 220;
const RAIN = 246;

const SPOT: [number, number] = [700, 948];
const LAND = 34;
const ARK: [number, number, number] = [1330, 905, 0.6];

export const B0ColdOpen: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  // ---- Pip
  let pip: React.ReactNode;
  if (f < LAND) {
    const t = ramp(f, -4, LAND, (x) => 1 - Math.pow(1 - x, 2));
    const [px, py] = qbez(t, [-200, 380], [380, 330], SPOT);
    pip = <Pip x={px} y={py} scale={1.05} view="side" expr="happy" mouth={mouth} wingL={flap(f, 7, 25, 135)} wingR={flap(f, 7, 25, 135, 0.6)} feet="tuck" scarfAngle={60 + wave(f, 6, 12)} />;
  } else {
    const settle = (1 - sp(f, LAND, 8, 180)) * -14;
    const bob = wave(f, 70, 2.5);
    let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
    let headTilt: number | undefined;
    let wingL = 12 + wave(f, 50, 3);
    let wingR = 12 + wave(f, 50, 3, 1);
    let view: "front" | "3q" = "front";
    let flip = false;
    // "Psst!" a wing to the beak (a whisper)
    if (f < 56) wingR = keys(f, [LAND, LAND + 6, 46, 56], [12, 105, 105, 12]);
    if (f >= 56 && f < BIG) headTilt = 8 + wave(f, 60, 2);
    // "really, really big boat?": wings stretch wide
    if (f >= BIG && f < B2) {
      expr = "amazed";
      wingL = keys(f, [BIG, BIG + 12, 136, B2], [12, 120, 120, 40]);
      wingR = wingL;
    }
    let hop = 0;
    let dx = 0;
    if (f >= B2) {
      expr = "happy";
      view = "3q";
      headTilt = wave(f - B2, 50, 4);
      // "go inside!": points a wing at the open door (right)
      if (f >= INSIDE - 6 && f < COME) wingR = keys(f, [INSIDE - 6, INSIDE + 6, COME - 8, COME], [12, 95, 95, 20]);
      // "Come on,": a little hop toward the ark
      if (f >= COME) {
        hop = -Math.abs(Math.sin(((f - COME) * Math.PI) / 13)) * 18 * (1 - ramp(f, COME + 26, COME + 30));
        dx = keys(f, [COME, COME + 26], [0, 60]);
      }
      // "the rain is coming!": looks up at the clouds drifting in
      if (f >= RAIN) {
        expr = "amazed";
        headTilt = keys(f, [RAIN, RAIN + 10], [0, -14]);
        wingL = keys(f, [RAIN, RAIN + 10], [12, 70]) + wave(f, 12, 5);
        wingR = wingL;
      }
    }
    pip = (
      <Pip
        x={SPOT[0] + dx}
        y={SPOT[1] + settle + bob + hop}
        scale={1.1}
        view={view}
        flipX={flip}
        expr={expr}
        mouth={mouth}
        headTilt={headTilt}
        wingL={wingL}
        wingR={wingR}
        blink={blinkAt(f, 97, 40)}
        scarfAngle={8 + wave(f, 45, 4)}
      />
    );
  }

  const arkS = popScale(f, NOAH);
  const cover = keys(f, [0, RAIN - 10, RAIN + 40], [0, 0.05, 0.42]);
  // camera: close on Pip for the whisper, easing back as the ark pops up, then a slow drift toward the ark
  const zoom = keys(f, [0, 30, 56, 96, B2, END], [1.08, 1.22, 1.22, 1.04, 1.06, 1.1]);
  const cx = keys(f, [0, 56, 96, B2, END], [760, 720, 1000, 1000, 1060]);
  const cy = keys(f, [0, 30, 56, 96, END], [600, 700, 700, 560, 580]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#B9C6D6" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <RainSky f={f} rain={0} cover={cover} />
        <WorldPiece name="dryland/hills-far" />
        <WorldPiece name="dryland/field" />
        {arkS > 0.01 ? (
          <Frame x={ARK[0]} y={ARK[1]} scale={arkS}>
            <ArkOnLand x={0} y={0} scale={ARK[2]} />
          </Frame>
        ) : null}
        {f >= LAND - 4 ? <WorldPiece name="land/contact-shadow" x={SPOT[0]} y={SPOT[1] + 4} scale={0.8} opacity={0.45} /> : null}
        {pip}
        <FieldNear />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
