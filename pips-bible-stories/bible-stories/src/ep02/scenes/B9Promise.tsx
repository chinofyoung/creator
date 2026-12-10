import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { PersonExpr } from "../../kit/ShouldersUpPerson";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lerp, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, Garden, Hedge, LAND_BOUNDS, Person, Serpent, Vignette } from "./common";
import { CoolTint, LightFromAbove, PAIR, PairBackdrop } from "./late";

// Beat 9, consequences and a promise (9.1-9.5, Gen 3:14-19). Calm and quiet, nothing scary.
// 9.1 "God told the serpent that from now on, it would go on its belly, in the dust": a low shot of the garden
//     floor; the serpent, long and low (the slink pose), head tilted down, slides slowly away into the bushes,
//     leaving little puffs of dust.
// 9.2 "And God made a promise. One day, a child of the woman would bruise the serpent's head.": the two-shot;
//     a soft warm light comes from above (God only as light) and they look up. Nothing of the words is shown.
// 9.3 "Now thorns and thistles would grow": two small thorn sprigs grow up in front of the bushes ("thorns" @14);
//     "and work would be hard": Adam looks down at them.
// 9.4 "And one day, people would return to the dust": both sad, then calm; a slow pull back.
// 9.5 Pip (fluttered in at the right during 9.4), sad: "Oh... that's sad."
// Modesty: the fig-leaf coverings (prop) cover both cut lines; the bushes (lowered as at the end of beat 7) hide
// the coverings' lower edge.

const B = (id: string) => segById(id).startFrame - segById("9.1").startFrame;
const END = beatSpan("9").duration;
const B2 = B("9.2");
const B3 = B("9.3");
const B4 = B("9.4");
const B5 = B("9.5");

const PIP_AT: [number, number] = [1490, 420];
const SPRIGS: [number, number, number, number][] = [
  // x, y (base), scale, delay after "thorns"
  [560, 1012, 0.95, 0],
  [1440, 1020, 0.85, 7],
  [1010, 1050, 0.7, 13],
];
const SINK = -130; // fig leaves on: they cover the cut (to neck +251), the sunk band (top ~neck +175) hides their hem

/** 9.1: the garden floor; the serpent slinks away low in the dust (segment-relative frame `g` within 9.1). */
const SerpentAway: React.FC<{ f: number; g: number; dur: number }> = ({ f, g, dur }) => {
  const t = ramp(g, 8, dur + 20, (x) => x);
  const x = lerp(820, 1720, t);
  const y = 905 + wave(g, 40, 2);
  const o = 1 - ramp(g, dur - 30, dur);
  // little dust puffs left behind, each fading
  const puffs = [0.18, 0.38, 0.58, 0.78].map((at, i) => {
    const age = t - at;
    if (age <= 0) return null;
    const a = Math.max(0, 1 - age * 4);
    if (a <= 0) return null;
    return (
      <Bloom key={i} x={lerp(820, 1720, at) - 330} y={945 - age * 60} r={40 + age * 140} opacity={0.5 * a} inner="236,220,186" outer="214,196,160" blend="normal" />
    );
  });
  const cam = clampCam(1.35, lerp(1060, 1260, t), 700, LAND_BOUNDS);
  return (
    <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
      <Garden f={f + 6900} flow={0}>
        {puffs}
        <Serpent x={x} y={y} f={f} body="slink" tilt={10} opacity={o} />
      </Garden>
    </Camera>
  );
};

export const B9Promise: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  if (f < B2) {
    return (
      <AbsoluteFill style={{ background: "#9CC3E0" }}>
        <SerpentAway f={f} g={f} dur={B2} />
        <CoolTint k={0.75} />
        <Vignette />
      </AbsoluteFill>
    );
  }

  // ---- the promise: a soft warm light from above ("God" @9, "promise" @41), held, fading early in 9.3
  const light = keys(f, [B2 + 5, B2 + 45, B2 + 200, B3 + 40], [0, 1, 1, 0]);

  // ---- expressions: sad (9.2 start), look up into the light on "promise", sad again for 9.3-9.4, calm at the end
  let adamExpr: PersonExpr = "sad";
  let eveExpr: PersonExpr = "sad";
  if (f >= B2 + 40 && f < B3) {
    adamExpr = "calm";
    eveExpr = "wonder";
  }
  if (f >= B4 + 70) {
    adamExpr = "calm";
    eveExpr = "calm";
  }
  const adamTilt = keys(f, [B2, B2 + 40, B3, B3 + 80, B3 + 100], [6, -3, -3, -3, 9]) + wave(f, 140, 1.5);
  const eveTilt = keys(f, [B2, B2 + 40, B3, B3 + 30], [-6, 3, 3, -5]) + wave(f, 150, 1.5, 1);

  // ---- the thorn sprigs grow on "thorns" (9.3 @14)
  const sprigs = SPRIGS.map(([x, y, s, d], i) => {
    const g = sp(f, B3 + 12 + d, 12, 90, 0.9);
    if (g <= 0.01) return null;
    return <WorldPiece key={i} name="garden/thorn-sprig" x={x} y={y} scale={s} scaleY={g} rotate={wave(f, 110 + i * 9, 2, i)} />;
  });

  // ---- Pip: flutters in at the right during 9.4, hovers, sad (9.5); slow, low wing beats
  let pip: React.ReactNode = null;
  if (f >= B4 + 40) {
    const t = ramp(f, B4 + 40, B4 + 72, (x) => 1 - Math.pow(1 - x, 2));
    const [px, py] = qbez(t, [2150, 300], [1850, 380], PIP_AT);
    const hover = t >= 1;
    const sad = f >= B5 - 4;
    pip = (
      <Pip
        x={px}
        y={py + (hover ? wave(f, 64, 5) : 0)}
        scale={0.75}
        view={hover ? "3q" : "side"}
        flipX
        expr="worried"
        mouth={mouth}
        headTilt={hover ? (sad ? 12 : 6) + wave(f, 100, 2) : undefined}
        wingL={hover ? flap(f, sad ? 30 : 18, sad ? 20 : 40, sad ? 70 : 110) : flap(f, 7, 40, 140)}
        wingR={hover ? flap(f, sad ? 30 : 18, sad ? 26 : 50, sad ? 76 : 110, 0.5) : flap(f, 7, 50, 140, 0.5)}
        feet="tuck"
        blink={hover && blinkAt(f, 90, 30)}
        scarfAngle={14 + wave(f, 12, 8)}
      />
    );
  }

  // ---- camera (cut to the two-shot at 9.2): a slow push in the light (9.2), to the sprigs (9.3), a pull back
  // (9.4), over to Pip (9.5). Zoom <= 1.25.
  const k = [B2, B3 - 10, B3 + 30, B4, B4 + 60, B5 - 10, B5 + 20, END];
  const zoom = keys(f, k, [1.16, 1.22, 1.26, 1.24, 1.16, 1.16, 1.2, 1.2]);
  const cx = keys(f, k, [985, 985, 1000, 1000, 1040, 1100, 1240, 1250]);
  const cy = keys(f, k, [620, 640, 668, 660, 630, 620, 610, 610]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  const { adam, eve } = PAIR;
  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <PairBackdrop f={f + 7100} />
        <Person who="adam" x={adam.x} y={adam.y} view="3q" expr={adamExpr} headTilt={adamTilt} blink={blinkAt(f, 110, 10)} figLeaves />
        <Person who="eve" x={eve.x} y={eve.y} view="3q" flipX expr={eveExpr} headTilt={eveTilt} blink={blinkAt(f, 124, 60)} figLeaves />
        <Hedge x={adam.x} y={adam.y} f={f} lift={SINK} />
        <Hedge x={eve.x} y={eve.y} f={f} flip phase={2} lift={SINK} />
        {sprigs}
        {pip}
      </Camera>
      <CoolTint k={0.75 - 0.15 * light} />
      <LightFromAbove f={f} k={light} x={985} />
      <Vignette />
    </AbsoluteFill>
  );
};
