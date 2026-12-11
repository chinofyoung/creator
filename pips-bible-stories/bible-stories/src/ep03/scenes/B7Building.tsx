import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Person } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { Bloom, clampCam, Vignette } from "../../episode/stage";
import { blinkAt, keys, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { ArkBuild, DryBackdrop, hammerPose, hammerT, partAt } from "./lateKit";

// Beat 7, "Thus Noah did" (7.1-7.4), Gen 6:22. Only Noah builds (no neighbours, no sons building); Pip cheers from a
// plank stack. One building site on the dry field, the camera easing in; the ark grows in paper pops:
// 7.1 "So what did Noah do?": the empty building blocks, the plank stack; Noah looks at them, hammer in hand.
// 7.2 "Thus Noah did. He did all that God commanded him.": a soft warm light from above (God only as light); the
//      frame (ribs) rises out of the ground on "did" / "did all".
// 7.3 "Noah worked, and worked, and the ship grew bigger, and bigger.": a hammer tap on each "worked" brings the
//      lower then the upper planks; "grew bigger" drops the cabin, "and bigger" the roof. In the 1.2 s gap the
//      wood-taps SFX plays (5884) and Noah's hammer lands on each of its four taps; the pitch coat soaks in.
// 7.4 Pip bounces on the plank stack: "Tap, tap, tap!" (Noah's hammer lands on each word), "Go, Noah, go!" wings up.
//      After the line the wood taps play again (6019) and the door goes on with the last tap.

const S0 = segById("7.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("7").duration;

// the wood-taps SFX: taps at +7, +13, +20, +27 frames into the file (measured onsets 0.22/0.44/0.67/0.91 s)
const TAP_OFFS = [7, 13, 20, 27];

const ARK: [number, number, number] = [1240, 860, 0.82];
const NOAH: [number, number] = [905, 960];
const NOAH_S = 0.74;
const STACK: [number, number] = [520, 985];
const PIP_ON_STACK: [number, number] = [520, 852];

export const B7Building: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("7.2");
  const b3 = B("7.3");
  const b4 = B("7.4");
  const gapTaps = TAP_OFFS.map((o) => 5884 - S0 + o);
  const endTaps = TAP_OFFS.map((o) => 6019 - S0 + o);

  // ---- hammer taps: one per "worked" / "bigger" in 7.3 (silent, on the words), the SFX taps, Pip's "Tap, tap, tap!"
  const wordTaps = [b3 + 19, b3 + 50, b3 + 110, b3 + 144];
  const pipTaps = [b4 + 3, b4 + 16, b4 + 26];
  const taps = [...wordTaps, ...gapTaps, ...pipTaps, ...endTaps];
  const swing = hammerT(f, taps);
  // idle: the hammer rests a little lower before he starts (7.1-7.2), lifted ready from 7.3
  const ready = ramp(f, b3 - 30, b3 - 4);
  const idle = hammerPose(0);
  const hp = hammerPose(swing);
  const arm = ready < 1 && swing === 0 ? { ...idle.arm, shoulder: idle.arm.shoulder + (1 - ready) * 70 } : hp.arm;
  const tilt = ready < 1 && swing === 0 ? idle.tilt + (1 - ready) * 30 : hp.tilt;

  // ---- the ark parts
  const parts = {
    ribs: partAt(f, b2 + 28),
    low: partAt(f, wordTaps[0]),
    high: partAt(f, wordTaps[1]),
    cabin: partAt(f, wordTaps[2] - 4),
    roof: partAt(f, wordTaps[3] - 4),
    pitch: 0.75 * ramp(f, gapTaps[0] - 6, b4),
    door: partAt(f, endTaps[3]),
    ramp: 0,
    open: false,
  };

  // ---- the light in 7.2 (God only as light): soft, from above, over the site; gone again by 7.3
  const light = keys(f, [b2, b2 + 24, b3 - 20, b3 + 20], [0, 1, 1, 0]);

  // ---- Noah: looks at the blocks (7.1), up into the light (7.2), working happily from 7.3
  let noahExpr: React.ComponentProps<typeof Person>["expr"] = "calm";
  let head = wave(f, 90, 2);
  if (f >= b2 - 4 && f < b3 - 10) {
    noahExpr = "awe";
    head = -8 + wave(f, 90, 1.5);
  }
  if (f >= b3 - 10) {
    noahExpr = "happy";
    head = 4 + wave(f, 60, 2) + 3 * swing;
  }

  // ---- Pip: sits on the stack watching; bounces on the taps in 7.4 and cheers "Go, Noah, go!"
  let pExpr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  let bounce = 0;
  let pTilt = 8 + wave(f, 70, 3);
  if (f >= b2 - 4) pExpr = "happy";
  if (f >= b3 + 100 && f < b4) pExpr = "amazed";
  if (f >= b4 - 4) {
    pExpr = "giggling";
    const hops = [b4 + 1, b4 + 14, b4 + 24, b4 + 44, b4 + 54, b4 + 74];
    for (const h of hops) if (f >= h && f < h + 10) bounce = -Math.sin((Math.PI * (f - h)) / 10) * 26;
    const cheer = ramp(f, b4 + 40, b4 + 48);
    wingL = 14 + 80 * cheer + wave(f, 12, 10 * cheer);
    wingR = 14 + 80 * cheer + wave(f, 12, 10 * cheer, 1);
    pTilt = -6 + wave(f, 30, 6);
    if (f >= b4 + 92) pExpr = "happy";
  }

  // ---- camera: the wide site, easing in toward Noah and Pip as the ark grows
  const zoom = keys(f, [0, b2, b3, b3 + 160, b4, END], [1.0, 1.02, 1.06, 1.1, 1.16, 1.2]);
  const cx = keys(f, [0, b3, b4, END], [960, 990, 900, 880]);
  const cy = keys(f, [0, b3, b4, END], [540, 560, 590, 600]);
  const cam = clampCam(zoom, cx, cy);

  const hammerHit = taps.some((t) => f >= t && f < t + 3);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryBackdrop />
        <Bloom x={ARK[0] - 120} y={-60} r={820} squashY={0.75} opacity={0.65 * light} inner="255,242,206" outer="255,214,150" />
        <WorldPiece name="light/ray-fan" x={ARK[0] - 120} y={-200} scale={0.85} rotate={wave(f, 300, 3)} opacity={0.42 * light} />
        <WorldPiece name="dryland/cypress-a" x={140} y={800} scale={0.8} rotate={wave(f, 160, 1)} />
        <WorldPiece name="dryland/cypress-b" x={225} y={812} scale={0.8} rotate={wave(f, 170, 1, 1)} />
        <WorldPiece name="dryland/stump" x={330} y={880} scale={0.9} />
        <ArkBuild x={ARK[0]} y={ARK[1]} scale={ARK[2]} parts={parts} />
        <WorldPiece name="ark/ladder" x={1560} y={872} scale={0.9} rotate={12} opacity={ramp(f, b3 + 40, b3 + 60)} />
        <WorldPiece name="ark/pitch-pot" x={1700} y={990} scale={0.7} />
        <WorldPiece name="ark/pitch-brush" x={1740} y={960} scale={0.6} rotate={20} />
        <WorldPiece name="ark/plank-stack" x={STACK[0]} y={STACK[1]} scale={0.8} />
        <WorldPiece name="dryland/log-pile" x={300} y={1020} scale={0.8} />
        <WorldPiece name="ark/saw" x={720} y={1030} scale={0.7} rotate={-8} />
        <Person
          who="noah"
          x={NOAH[0]}
          y={NOAH[1] + (hammerHit ? 2 : 0)}
          scale={NOAH_S}
          view="3q"
          expr={noahExpr}
          headTilt={head}
          armR={arm}
          held={{ name: "family/hammer", tilt }}
          blink={blinkAt(f, 96, 11)}
        />
        <WorldPiece name="land/contact-shadow" x={PIP_ON_STACK[0]} y={PIP_ON_STACK[1] + 3} scale={0.46} opacity={bounce < -6 ? 0.25 : 0.5} />
        <Pip
          x={PIP_ON_STACK[0]}
          y={PIP_ON_STACK[1] + bounce + (bounce === 0 ? wave(f, 70, 1.5) : 0)}
          scale={0.46}
          view="front"
          expr={pExpr}
          mouth={mouth}
          headTilt={pTilt}
          wingL={wingL}
          wingR={wingR}
          blink={blinkAt(f, 90, 40)}
          scarfAngle={8 + wave(f, 40, 5)}
        />
      </Camera>
      <WorldPiece name="dryland/field-near" />
      <Vignette />
    </AbsoluteFill>
  );
};
