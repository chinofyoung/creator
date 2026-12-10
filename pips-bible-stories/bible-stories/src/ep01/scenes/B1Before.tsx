import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lerp, lin, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, Vignette } from "./common";

// Beat 1, Before (1.1-1.4). "The earth was formless and empty... dark... very, very quiet."
// A calm deep-blue paper void over still dark water. Nothing in the sky (no stars, sun or moon before Day 4).
// 1.3: God's Spirit hovering over the waters is shown ONLY as a soft shimmer of light gliding on the water.
// 1.4: Pip flutters in small, far from the shimmer: curious and hushed, not scared.

const B = (id: string) => segById(id).startFrame - segById("1.1").startFrame;
const END = beatSpan("1").duration;

/** Shared with Day 1 (the same void, same water, Pip hovering where he settles here). */
export const BEFORE_PIP: [number, number] = [680, 630];

/** The void: deep blue page and the still dark water, with a slow drift of the water slivers. */
export const Void: React.FC<{ f: number; waterY?: number }> = ({ f, waterY = 0 }) => (
  <>
    <WorldPiece name="sky/night-void" />
    <WorldPiece name="water/deep" x={wave(f, 600, 30)} y={waterY + wave(f, 210, 3)} />
  </>
);

/** The Spirit: a soft shimmer of light moving on the surface of the water (never a shape, never a figure). */
const Shimmer: React.FC<{ t: number; o: number; f: number }> = ({ t, o, f }) => {
  if (o <= 0) return null;
  const x = lerp(520, 1560, t);
  const y = 728;
  return (
    <>
      <Bloom x={x} y={y} r={360} squashY={0.15} opacity={0.85 * o} inner="232,240,255" outer="200,214,255" />
      <Bloom x={x + 40} y={y + 22} r={160} squashY={0.12} opacity={0.6 * o} inner="255,248,226" outer="236,230,255" />
      {/* glints on the ripples just around it */}
      {[-150, -70, 10, 90, 170].map((dx, i) => {
        const a = o * (0.45 + 0.35 * Math.sin(f / 7 + i * 1.7));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + dx - 34,
              top: y + 8 + (i % 2) * 16,
              width: 68 - (i % 3) * 14,
              height: 3,
              borderRadius: 2,
              background: "rgba(246,244,255,0.9)",
              opacity: Math.max(0, a) * (1 - Math.abs(dx) / 260),
              filter: "blur(1.2px)",
            }}
          />
        );
      })}
    </>
  );
};

export const B1Before: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  // the page settles: the water slides up into place on the rustle (1.1)
  const waterY = (1 - sp(f, 0, 16, 60)) * 260;

  // the shimmer glides left to right during 1.3, fading in and out
  const s0 = B("1.3") - 10;
  const s1 = B("1.4") + 10;
  const shT = lin(f, s0, s1);
  const shO = ramp(f, s0, s0 + 35) * (1 - ramp(f, s1 - 40, s1));

  // Pip arrives from the left at 1.4, small, hushed: slow wing beats, curious head tilts, looks around
  const p0 = B("1.4") - 6;
  let pip: React.ReactNode = null;
  if (f >= p0) {
    const t = ramp(f, p0, p0 + 40, (x) => 1 - Math.pow(1 - x, 2));
    const [px, py] = qbez(t, [-200, 440], [300, 680], BEFORE_PIP);
    const k = f - p0;
    pip = (
      <Pip
        x={px}
        y={py + wave(k, 40, 6)}
        scale={0.9}
        view="3q"
        expr="curious"
        mouth={mouth}
        headTilt={keys(k, [0, 40, 70, 100, 130], [4, 10, -6, -8, 6])}
        wingL={flap(k, 15, 50, 135)}
        wingR={flap(k, 15, 60, 135, 0.4)}
        feet="tuck"
        blink={blinkAt(k, 64, 30)}
        scarfAngle={18 + wave(k, 15, 8)}
      />
    );
  }

  // camera: a very slow push toward the water, drifting a little left as Pip arrives
  const cam = clampCam(keys(f, [0, 500, END], [1.0, 1.08, 1.1]), keys(f, [0, 480, END], [960, 1000, 880]), 600);

  return (
    <AbsoluteFill style={{ background: "#1E2547" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <Void f={f} waterY={waterY} />
        <Shimmer t={shT} o={shO} f={f} />
        {pip}
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
