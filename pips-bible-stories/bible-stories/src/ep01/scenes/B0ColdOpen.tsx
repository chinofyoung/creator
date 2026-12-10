import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lerp, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById, sinceSeg } from "../timeline";
import { Bloom, clampCam, Layer, Vignette } from "./common";

// Beat 0, cold open (0.1, 0.2). A dark paper page, a tiny warm spotlight; Pip flutters in, lands in the
// pool of light and whispers to camera, then beckons and flies off up-right into the title.
// The page is the calm deep blue of the void, empty: no stars, no sun, no moon.

const SPOT: [number, number] = [960, 830]; // pool centre = Pip's ground point
const LAND = 30; // beat frame Pip touches down
const B = (id: string) => segById(id).startFrame - segById("0.1").startFrame;
const END = beatSpan("0").duration;
const TAKEOFF = B("0.2") + 128; // beat frame Pip lifts off (0.2 "together!")

export const B0ColdOpen: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const g2 = sinceSeg(seg, frame, "0.2"); // frames since 0.2 started (negative in 0.1)

  // ---- spotlight fades up first
  const spot = ramp(f, 0, 18);

  // ---- Pip: fly in (side view, from the right), land, whisper (front), beckon, fly off
  let pip: React.ReactNode;
  if (f < LAND) {
    const t = ramp(f, -6, LAND, (x) => 1 - Math.pow(1 - x, 2));
    const [px, py] = qbez(t, [2150, 420], [1300, 380], SPOT);
    pip = (
      <Pip
        x={px}
        y={py}
        scale={1.25}
        view="side"
        flipX
        expr="happy"
        mouth={mouth}
        wingL={flap(f, 7, 25, 135)}
        wingR={flap(f, 7, 25, 135, 0.6)}
        feet="tuck"
        scarfAngle={60 + wave(f, 6, 12)}
      />
    );
  } else if (f < TAKEOFF) {
    // landed: small settle squash via a spring on y, gentle breathing bob
    const settle = (1 - sp(f, LAND, 8, 180)) * -14;
    const bob = wave(f, 70, 2.5);
    // expression beats from the line (0.1: "everything" @85, "The sky" @130, "even you?" @196;
    // 0.2: "Come on" @83 -> beckon)
    let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
    let headTilt: number | undefined;
    let wingL = 12 + wave(f, 50, 3);
    let wingR = 12 + wave(f, 50, 3, 1);
    if (f >= 80 && f < 128) expr = "amazed";
    if (f >= 128 && f < B("0.2") - 34) {
      expr = "curious";
      headTilt = -10 + wave(f, 60, 2);
      wingR = keys(f, [128, 140, 185, 192], [12, 120, 120, 12]); // a wing up to the sky
    }
    if (f >= B("0.2") - 34 && f < B("0.2")) {
      expr = "happy";
      wingL = keys(f, [B("0.2") - 34, B("0.2") - 24, B("0.2") - 4, B("0.2") + 6], [12, 95, 95, 12]); // "even you?" - a wing out to the viewer
    }
    if (g2 >= 0) {
      expr = g2 < 80 ? "curious" : "happy";
      headTilt = g2 < 80 ? 8 : undefined;
      if (g2 >= 80) wingR = 40 + Math.max(0, wave(g2 - 80, 16, 70)); // beckon "Come on!"
    }
    pip = (
      <Pip
        x={SPOT[0]}
        y={SPOT[1] + settle + bob}
        scale={1.3}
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
  } else {
    const t = ramp(f, TAKEOFF, TAKEOFF + 32, (x) => x * x);
    const [px, py] = qbez(t, SPOT, [1200, 700], [2200, 260]);
    pip = (
      <Pip
        x={px}
        y={py}
        scale={1.3}
        view="side"
        expr="happy"
        mouth={mouth}
        wingL={flap(f, 7, 25, 140)}
        wingR={flap(f, 7, 25, 140, 0.6)}
        feet="tuck"
        scarfAngle={70 + wave(f, 6, 12)}
      />
    );
  }

  // ---- camera: a slow lean-in on the whisper, easing back as Pip beckons
  const zoom = keys(f, [0, 30, 220, 300, END], [1.0, 1.02, 1.28, 1.16, 1.12]);
  const cam = clampCam(zoom, 960, lerp(560, 700, ramp(f, 20, 200)));

  return (
    <AbsoluteFill style={{ background: "#1E2547" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <WorldPiece name="sky/night-void" />
        {/* the page is darker than the void: a soft dark multiply so the pool of light carries the frame */}
        <div
          style={{
            position: "absolute",
            left: -200,
            top: -200,
            width: 2320,
            height: 1480,
            background: "#141a38",
            mixBlendMode: "multiply",
            opacity: 0.55,
          }}
        />
        {/* the spotlight: a soft beam from above (blurred after clipping, so no hard edges) and a warm pool */}
        <Layer style={{ opacity: 0.2 * spot, filter: "blur(22px)" }}>
          <Layer
            style={{
              background:
                "linear-gradient(180deg, rgba(255,240,210,0) 0%, rgba(255,240,210,0.5) 55%, rgba(255,240,210,0.85) 92%, rgba(255,240,210,0) 100%)",
              clipPath: `polygon(${SPOT[0] - 60}px -40px, ${SPOT[0] + 60}px -40px, ${SPOT[0] + 280}px ${SPOT[1] + 40}px, ${SPOT[0] - 280}px ${SPOT[1] + 40}px)`,
            }}
          />
        </Layer>
        <Bloom x={SPOT[0]} y={SPOT[1]} r={330} squashY={0.28} opacity={0.85 * spot} inner="255,240,205" outer="255,222,170" />
        {/* contact shadow under Pip once landed */}
        {f >= LAND - 4 && f < TAKEOFF + 6 ? (
          <WorldPiece name="land/contact-shadow" x={SPOT[0]} y={SPOT[1] + 4} scale={0.9} opacity={0.6} />
        ) : null}
        {pip}
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
