import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Person } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { Bloom, clampCam, Vignette } from "../../episode/stage";
import { blinkAt, flap, keys, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { ARK_ROOFED, ArkBuild, DryBackdrop, hammerPose } from "./lateKit";

// Beat 8, "A boat on dry land?" (8.1-8.4). The roofed ark (door on, no ramp yet) stands on the wide dry field under
// a clear sky: no water anywhere, no clouds.
// 8.1 Pip flutters in from the left and lands on the stump: "Wait…" He looks one way, then the other ("on dry
//      land?"); the camera drifts left over the dry field and the far hills; "There's no water here!" wings out.
// 8.2 "Good question, Pip! There was no flood yet. But God had told Noah it was coming.": back to the ark; Noah,
//      hammer lowered, listens; Pip nods.
// 8.3 "Noah could not see the water. But he trusted God, and he obeyed.": Noah looks up at the clear sky, calm and
//      peaceful; on "trusted God" a soft warm light from above (God only as light), Pip well beside it.
// 8.4 "He trusted God before he could even see it!": Pip, amazed then happy, a little hop; Noah smiles at him.

const S0 = segById("8.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("8").duration;

const ARK: [number, number, number] = [1400, 840, 0.64];
const NOAH: [number, number] = [1010, 965];
const STUMP: [number, number] = [600, 935];
const PIP_LAND: [number, number] = [600, 866];

export const B8DryLand: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("8.2");
  const b3 = B("8.3");
  const b4 = B("8.4");

  // ---- Pip flies in (0-26), lands on the stump
  const fly = ramp(f, -4, 26, (x) => 1 - Math.pow(1 - x, 2));
  const [px, py] = fly >= 1 ? PIP_LAND : qbez(fly, [-120, 420], [260, 520], PIP_LAND);
  const flying = fly < 1;
  // looking around: "why did Noah build a boat" (37-68) to the ark (right); "on dry land?" (79-100) to the left;
  // "There's no water here!" (115-150) to us, wings out
  let flip = false;
  let view: "front" | "3q" = "3q";
  let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  let tilt = 8 + wave(f, 60, 3);
  if (flying) {
    wingL = flap(f, 7, 20, 130);
    wingR = flap(f, 7, 20, 130, 0.6);
  }
  if (f >= 26 && f < 76) {
    expr = "thinking";
    tilt = 12;
  }
  if (f >= 76 && f < 112) {
    flip = true;
    expr = "curious";
    tilt = -6 + wave(f, 40, 3);
  }
  if (f >= 112 && f < b2 + 30) {
    view = "front";
    expr = "amazed";
    const out = ramp(f, 112, 124);
    wingL = 12 + 75 * out + wave(f, 30, 4);
    wingR = 12 + 75 * out + wave(f, 30, 4, 1);
    tilt = wave(f, 40, 4);
  }
  if (f >= b2 + 30 && f < b3) {
    expr = "happy";
    tilt = 6 + (f >= b2 + 118 && f < b2 + 150 ? wave(f, 16, 5) : wave(f, 60, 3)); // nods on "But God had told Noah"
  }
  if (f >= b3 && f < b4) {
    expr = "curious";
    tilt = -10 + wave(f, 70, 3); // looking up with Noah
  }
  let bounce = 0;
  if (f >= b4) {
    view = "front";
    expr = f < b4 + 40 ? "amazed" : "happy";
    const lift = ramp(f, b4 + 14, b4 + 24);
    wingL = 14 + 60 * lift + wave(f, 26, 5);
    wingR = 14 + 60 * lift + wave(f, 26, 5, 1);
    tilt = -4 + wave(f, 40, 4);
    for (const h of [b4 + 40, b4 + 60]) if (f >= h && f < h + 12) bounce = -Math.sin((Math.PI * (f - h)) / 12) * 22;
  }

  // ---- Noah: hammer lowered, listening; looks up into the clear sky in 8.3; smiles at Pip in 8.4
  const rest = hammerPose(0);
  const arm = { ...rest.arm, shoulder: rest.arm.shoulder + 75 };
  let nExpr: React.ComponentProps<typeof Person>["expr"] = "calm";
  let nHead = wave(f, 90, 2);
  if (f >= b2 && f < b3) nExpr = "tender";
  if (f >= b3 && f < b4 + 30) {
    nExpr = f >= b3 + 90 ? "peaceful" : "awe";
    nHead = keys(f, [b3, b3 + 20], [0, -10]) + wave(f, 90, 1.5);
  }
  if (f >= b4 + 30) {
    nExpr = "happy";
    nHead = keys(f, [b4 + 30, b4 + 44], [-10, 6]);
  }

  // ---- the light on "trusted God" (8.3 @94-120), softly, staying a little through 8.4
  const light = keys(f, [b3 + 80, b3 + 115, b4 + 40, END], [0, 1, 0.6, 0.4]);

  // ---- camera: wide; drifts left over the dry land on "dry land? There's no water here!", back to the ark for 8.2
  // 8.1 wide: the whole dry field from hill to hill; 8.2 in toward Noah and the ark; 8.3 on Noah looking up; 8.4 the two
  const zoom = keys(f, [0, 70, 150, b2 + 20, b2 + 90, b3 + 40, b4, END], [1.06, 1.03, 1.0, 1.0, 1.1, 1.16, 1.14, 1.16]);
  const cx = keys(f, [0, 70, 150, b2 + 20, b2 + 90, b3 + 40, b4, END], [900, 860, 960, 960, 1080, 1000, 860, 840]);
  const cy = keys(f, [0, 150, b2 + 20, b3 + 40, b4, END], [560, 540, 540, 560, 590, 600]);
  const cam = clampCam(zoom, cx, cy);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryBackdrop />
        <Bloom x={1150} y={-60} r={780} squashY={0.75} opacity={0.6 * light} inner="255,242,206" outer="255,214,150" />
        <WorldPiece name="light/ray-fan" x={1150} y={-200} scale={0.8} rotate={wave(f, 300, 3)} opacity={0.38 * light} />
        <WorldPiece name="dryland/cypress-a" x={120} y={810} scale={0.75} rotate={wave(f, 160, 1)} />
        <WorldPiece name="dryland/cypress-b" x={1880} y={820} scale={0.7} rotate={wave(f, 170, 1, 1)} />
        <WorldPiece name="dryland/log-pile" x={280} y={1000} scale={0.75} />
        <ArkBuild x={ARK[0]} y={ARK[1]} scale={ARK[2]} parts={ARK_ROOFED} />
        <WorldPiece name="ark/ladder" x={1665} y={852} scale={0.72} rotate={12} />
        <WorldPiece name="ark/plank" x={1180} y={1000} scale={0.7} rotate={-4} />
        <WorldPiece name="dryland/stump" x={STUMP[0]} y={STUMP[1]} scale={0.95} />
        <Person
          who="noah"
          x={NOAH[0]}
          y={NOAH[1]}
          scale={0.74}
          view="3q"
          expr={nExpr}
          headTilt={nHead}
          armR={arm}
          held={{ name: "family/hammer", tilt: 120 }}
          blink={blinkAt(f, 100, 23)}
        />
        {!flying ? <WorldPiece name="land/contact-shadow" x={px} y={py + 3} scale={0.5} opacity={bounce < -6 ? 0.25 : 0.5} /> : null}
        <Pip
          x={px}
          y={py + bounce + (flying ? 0 : wave(f, 70, 1.5))}
          scale={0.5}
          view={flying ? "3q" : view}
          flipX={flip}
          expr={expr}
          mouth={mouth}
          headTilt={tilt}
          wingL={wingL}
          wingR={wingR}
          feet={flying ? "tuck" : "stand"}
          blink={blinkAt(f, 92, 50)}
          scarfAngle={8 + wave(f, 40, 5)}
        />
      </Camera>
      <WorldPiece name="dryland/field-near" />
      <Vignette />
    </AbsoluteFill>
  );
};
