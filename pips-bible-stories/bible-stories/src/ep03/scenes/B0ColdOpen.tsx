import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, popScale, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById, sinceSeg } from "../timeline";
import { clampCam, DryLand, FieldNear, LAND_BOUNDS, PopPiece, Vignette } from "./common";

// Beat 0, cold open (0.1, 0.2). The dry plain under a clear sky. Pip flutters in, lands and whispers the hook
// (0.1 "Psst! Hey! Have you ever seen a really, really big boat?": a wing to the beak, then wings wide on "big boat").
// 0.2 "Today, God asks a man named Noah to build one. A giant one!": on "Noah" Noah's house pops up behind; on "build"
// a paper plank pops up beside Pip, on "giant one!" the plank stack, the saw and more planks, and Pip throws his wings up.

const B = (id: string) => segById(id).startFrame - segById("0.1").startFrame;
const END = beatSpan("0").duration;
const SPOT: [number, number] = [860, 930];
const LAND = 34;
const B2 = B("0.2");
// word frames (beat-relative): 0.1 Psst@8 Hey@28 really@83,104 big@119 boat@132; 0.2 Today@154 God@181 Noah@224
// build@248 giant@286 one@303
const NOAH = 222;
const BUILD = 248;
const GIANT = 284;

const POPS: [string, number, number, number, number, number][] = [
  ["ark/plank", 1160, 985, 1.15, BUILD, -4],
  ["ark/plank-stack", 1580, 1010, 0.95, GIANT, 0],
  ["ark/plank", 470, 1005, 1.0, GIANT + 6, 5],
  ["ark/saw", 1360, 1040, 0.8, GIANT + 12, -8],
  ["dryland/log-pile", 300, 960, 0.9, GIANT + 18, 0],
];

export const B0ColdOpen: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const g2 = sinceSeg(seg, frame, "0.2");

  let pip: React.ReactNode;
  if (f < LAND) {
    const t = ramp(f, -4, LAND, (x) => 1 - Math.pow(1 - x, 2));
    const [px, py] = qbez(t, [-200, 420], [450, 340], SPOT);
    pip = (
      <Pip x={px} y={py} scale={1.15} view="side" expr="happy" mouth={mouth} wingL={flap(f, 7, 25, 135)} wingR={flap(f, 7, 25, 135, 0.6)} feet="tuck" scarfAngle={60 + wave(f, 6, 12)} />
    );
  } else {
    const settle = (1 - sp(f, LAND, 8, 180)) * -14;
    const bob = wave(f, 70, 2.5);
    let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
    let headTilt: number | undefined;
    let wingL = 12 + wave(f, 50, 3);
    let wingR = 12 + wave(f, 50, 3, 1);
    // "Psst!" a wing to the beak (whisper)
    if (f < 56) wingR = keys(f, [LAND, LAND + 6, 46, 56], [12, 105, 105, 12]);
    if (f >= 60 && f < 115) headTilt = 9 + wave(f, 60, 2);
    // "really, really big boat?": wings stretch wide
    if (f >= 112 && f < B2) {
      expr = "amazed";
      wingL = keys(f, [112, 124, 150, B2], [12, 120, 120, 40]);
      wingR = wingL;
    }
    let hop = 0;
    if (g2 >= 0) {
      expr = f >= GIANT ? "amazed" : "happy";
      headTilt = wave(g2, 50, 5);
      if (f >= BUILD - 4 && f < GIANT) wingL = keys(f, [BUILD - 4, BUILD + 6, GIANT - 4, GIANT], [12, 80, 80, 40]); // points at the plank
      if (f >= GIANT) {
        wingL = keys(f, [GIANT, GIANT + 8], [40, 135]) + wave(f, 10, 6);
        wingR = keys(f, [GIANT, GIANT + 8], [12, 135]) + wave(f, 10, 6, 1);
        hop = -Math.abs(Math.sin(((f - GIANT) * Math.PI) / 12)) * 22 * (1 - ramp(f, GIANT + 36, GIANT + 48));
      }
    }
    pip = (
      <Pip
        x={SPOT[0]}
        y={SPOT[1] + settle + bob + hop}
        scale={1.2}
        view="front"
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

  const houseS = popScale(f, NOAH);
  const zoom = keys(f, [0, 30, 125, B2 + 10, B2 + 60, END], [1.04, 1.08, 1.32, 1.3, 1.06, 1.02]);
  const cx = keys(f, [0, 125, B2 + 60, END], [880, 870, 940, 970]);
  const cy = keys(f, [0, 30, 125, B2 + 60, END], [560, 620, 720, 600, 580]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryLand />
        <WorldPiece name="dryland/cypress-a" x={1500} y={830} scale={0.75} rotate={wave(f, 160, 0.8)} />
        <WorldPiece name="dryland/cypress-b" x={1565} y={840} scale={0.75} rotate={wave(f, 170, 0.8, 1)} />
        {houseS > 0.01 ? <PopPiece name="dryland/house-noah" x={1270} y={815} s={0.62 * houseS} /> : null}
        {POPS.map(([n, x, y, s, at, r], i) => (
          <PopPiece key={i} name={n} x={x} y={y} s={s * popScale(f, at)} rotate={r + wave(f, 120 + i * 7, 1.2, i)} />
        ))}
        {f >= LAND - 4 ? <WorldPiece name="land/contact-shadow" x={SPOT[0]} y={SPOT[1] + 4} scale={0.85} opacity={0.5} /> : null}
        {pip}
        <FieldNear />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
