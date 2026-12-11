import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, sinceSeg } from "../timeline";
import { Bloom, clampCam, HillsBack, LAND_BOUNDS, NightSky, Vignette } from "./common";

// Beat 0, cold open (0.1, 0.2). A quiet starry night over the hills outside Bethlehem (the far hill carries the town's
// tiny lights). Pip flutters in and lands on a rock, whispers the hook (0.1 "Psst! Do you know the best present ever
// given?": a wing to the beak, then wings open on "present"). 0.2 "It wasn't wrapped in shiny paper, and it didn't
// have a bow.": a slow head shake; "Come on, let's find out together!": he beckons and turns toward the town, and the
// camera drifts over to Bethlehem's lights, which glow a little warmer. No star of Bethlehem: ordinary stars only.

const END = beatSpan("0").duration;
const SPOT: [number, number] = [980, 890];
const LAND = 36;
// word frames (beat-relative): 0.1 Psst@8 know@44 best@61 present@68 given@97; 0.2 (+122) wrapped@142 shiny@153
// bow@228 Come@250 find@283 together@294
const PRESENT = 66;
const NO = 138;
const COME = 248;
const TOWN: [number, number] = [330, 560];

export const B0ColdOpen: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const g2 = sinceSeg(seg, frame, "0.2");

  let pip: React.ReactNode;
  if (f < LAND) {
    const t = ramp(f, -4, LAND, (x) => 1 - Math.pow(1 - x, 2));
    const [px, py] = qbez(t, [2150, 380], [1500, 300], SPOT);
    pip = (
      <Pip x={px} y={py} scale={1.05} view="side" flipX expr="happy" mouth={mouth} wingL={flap(f, 7, 25, 135)} wingR={flap(f, 7, 25, 135, 0.6)} feet="tuck" scarfAngle={60 + wave(f, 6, 12)} />
    );
  } else {
    const settle = (1 - sp(f, LAND, 8, 180)) * -14;
    const bob = wave(f, 70, 2.5);
    let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
    let headTilt: number | undefined = 6 + wave(f, 80, 2);
    let wingL = 12 + wave(f, 50, 3);
    let wingR = 12 + wave(f, 50, 3, 1);
    // "Psst!" a wing to the beak (whisper)
    if (f < 58) wingR = keys(f, [LAND, LAND + 6, 48, 58], [12, 105, 105, 12]);
    // "present": wings open a little, eyes wide
    if (f >= PRESENT - 4 && f < 122) {
      expr = "amazed";
      wingL = keys(f, [PRESENT - 4, PRESENT + 8, 110, 122], [12, 70, 70, 20]);
      wingR = wingL;
    }
    let view: "front" | "3q" = "front";
    let flipX = false;
    if (g2 >= 0) {
      expr = "thinking";
      // "not wrapped ... no bow": a slow head shake
      headTilt = f < COME ? wave(f - NO, 26, 9) * ramp(f, NO, NO + 8) * (1 - ramp(f, COME - 14, COME)) : 4;
      if (f >= COME) {
        expr = "happy";
        view = "3q";
        flipX = true; // turns toward the town (viewer-left)
        // beckon: the near wing sweeps twice
        wingL = 20 + Math.max(0, wave(f - COME, 18, 55)) * (1 - ramp(f, COME + 40, COME + 50));
        wingR = 18 + wave(f, 40, 4);
      }
    }
    pip = (
      <Pip
        x={SPOT[0]}
        y={SPOT[1] + settle + bob}
        scale={1.1}
        view={view}
        flipX={flipX}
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

  const townGlow = ramp(f, COME + 20, END);
  const zoom = keys(f, [0, 40, 120, COME, END], [1.08, 1.22, 1.32, 1.3, 1.36]);
  const cx = keys(f, [0, COME, END], [1020, 980, 600]);
  const cy = keys(f, [0, 40, COME, END], [600, 650, 650, 600]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <NightSky f={f} />
        <HillsBack />
        <Bloom x={TOWN[0]} y={TOWN[1] + 8} r={190 + wave(f, 100, 8)} squashY={0.4} opacity={0.2 + 0.35 * townGlow} inner="255,226,160" outer="255,196,120" />
        <WorldPiece name="shepherds/hillside" />
        <WorldPiece name="shepherds/rock-a" x={980} y={990} scale={1.6} />
        <WorldPiece name="shepherds/rock-b" x={1500} y={1010} scale={1.2} />
        <WorldPiece name="shepherds/sheep-resting" x={1580} y={990} scale={0.7} scaleY={1 + 0.015 * Math.sin(f / 16)} />
        {f >= LAND - 4 ? <WorldPiece name="land/contact-shadow" x={SPOT[0]} y={SPOT[1] + 4} scale={0.6} opacity={0.4} /> : null}
        {pip}
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
