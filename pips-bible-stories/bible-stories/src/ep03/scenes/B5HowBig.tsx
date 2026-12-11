import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import type { CastArm } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { UNIT } from "../../kit/pieces";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lerp, popScale, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, CUBIT_ARM, DryLand, elbowOf, Fam, FieldNear, LAND_BOUNDS, Vignette } from "./common";

// Beat 5, how big? (5.1-5.7). No on-screen numbers or labels anywhere.
// Shot A (5.1-5.4), one cubit (Ep03KeyCubit staging): 5.1 Noah spreads his arms wide on "three hundred cubits".
//   5.2 Pip on the plank stack: "Cubits? What's a cubit?" (thinking). 5.3 Noah lifts his forearm on "arm"; the red
//   bracket grows from his elbow ("elbow") to his fingertip ("middle finger"), and the paper ruler settles above it.
//   5.4 "My wing is only this long!": the same ruler lies by Pip, he stretches his little wing along it and giggles.
// Shot B (5.5-5.6), one and a half football fields (Ep03KeyField): the ark outline drops in on "three hundred cubits",
//   a field unrolls under it on "one", the half field on "and a half"; Noah, tiny beside it, looks up. 5.6 "Whoa!":
//   Pip hops, wings up, and the camera eases back.
// Shot C (5.7), the cut-away ark: it pops up, then the roof, the side door and the lower, second and third levels
//   light up softly one by one on their words. Pip watches, his head following.

const B = (id: string) => segById(id).startFrame - segById("5.1").startFrame;
const END = beatSpan("5").duration;
// word frames (beat-relative): 5.1 three@142 cubits@168; 5.2 @215; 5.3 cubit@301 arm@368 elbow@409 tip@440 finger@469;
// 5.4 wing@522 this@548 long@558; 5.5 three@606 one@690 half@704 football@716 fields@733; 5.6 Whoa@781 enormous@828;
// 5.7 roof@907 door@933 side@952 lower@981 second@1007 third@1027 levels@1036
const WIDE = 138;
const B52 = B("5.2");
const B53 = B("5.3");
const ARM = 364;
const ELBOW = 406;
const FINGER = 470;
const B54 = B("5.4");
const WING = 520;
const B55 = B("5.5");
const ONE = 688;
const HALF = 712;
const B56 = B("5.6");
const B57 = B("5.7");
const HL: [number, number, number, number, number, number][] = [
  // [frame, x, y, w, h, radius] stage px (cut-away at (860, 900), scale 1.15)
  [905, 345, 300, 1040, 108, 10], // roof
  [931, 585, 598, 160, 240, 70], // side door
  [979, 345, 735, 1090, 100, 24], // lower level
  [1005, 245, 625, 1230, 100, 20], // second level
  [1025, 205, 535, 1310, 88, 20], // third level
];

// ---------------------------------------------------------------- shot A
const NOAH: [number, number] = [700, 1150];
const NOAH_S = 1.55;
const RULER_PIP: [number, number] = [1420, 752];
const PIP_A: [number, number] = [1400, 826];
const WIDE_L: CastArm = { shoulder: 105, elbow: 15, hand: "open" };
const WIDE_R: CastArm = { shoulder: -105, elbow: -15, hand: "open" };

/** the cubit bracket (growing elbow -> fingertip, k 0..1) and the ruler (r 0..1) along Noah's forearm */
const CubitGrow: React.FC<{ k: number; r: number }> = ({ k, r }) => {
  const [ex, ey] = elbowOf("front", "R", NOAH[0], NOAH[1], NOAH_S, CUBIT_ARM);
  const rot = CUBIT_ARM.shoulder + CUBIT_ARM.elbow + (CUBIT_ARM.wrist ?? 0) + 90;
  const nx = Math.sin((rot * Math.PI) / 180);
  const ny = -Math.cos((rot * Math.PI) / 180);
  const off = 14 * UNIT * NOAH_S;
  return (
    <>
      {r > 0.01 ? (
        <WorldPiece name="measure/cubit-ruler" x={ex + nx * off * 2.2} y={ey + ny * off * 2.2 - (1 - r) * 40} scale={NOAH_S} rotate={rot} opacity={Math.min(1, r)} />
      ) : null}
      {k > 0.01 ? <WorldPiece name="measure/cubit-bracket" x={ex + nx * off} y={ey + ny * off} scale={NOAH_S} scaleX={k} rotate={rot} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- shot B
const FX = 330;
const FS = 1.2;
const NOAH_B: [number, number] = [1330, 900];
const PIP_B: [number, number] = [1560, 960];

export const B5HowBig: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  if (f < B55) {
    const wide = ramp(f, WIDE - 8, WIDE + 10) * (1 - ramp(f, B52 + 10, B52 + 30));
    const cubit = ramp(f, ARM - 6, ARM + 18);
    let armL: CastArm | undefined;
    let armR: CastArm | undefined;
    if (wide > 0) {
      armL = { shoulder: lerp(7, WIDE_L.shoulder, wide), elbow: lerp(-9, WIDE_L.elbow, wide), hand: wide > 0.4 ? "open" : "rest" };
      armR = { shoulder: lerp(-7, WIDE_R.shoulder, wide), elbow: lerp(9, WIDE_R.elbow, wide), hand: wide > 0.4 ? "open" : "rest" };
    }
    if (cubit > 0) {
      armR = { shoulder: lerp(-7, CUBIT_ARM.shoulder, cubit), elbow: lerp(9, CUBIT_ARM.elbow, cubit), hand: cubit > 0.5 ? "open" : "rest" };
    }
    const bracket = ramp(f, ELBOW, FINGER, (x) => x);
    const ruler = sp(f, FINGER + 4, 12, 120);
    const pipS = sp(f, B52 - 10, 12, 140);
    const rulerPip = sp(f, B54 - 6, 12, 120);
    const wing = ramp(f, WING, WING + 16);
    const zoom = keys(f, [0, WIDE, B52, B53, ELBOW, FINGER + 20, B54, END], [1.0, 1.04, 1.06, 1.06, 1.18, 1.18, 1.22, 1.26]);
    const cx = keys(f, [0, B52 - 10, B52 + 20, B53 + 10, ELBOW, FINGER + 20, B54 + 6, B55], [880, 880, 1080, 900, 840, 860, 1300, 1330]);
    const cy = keys(f, [0, B52, ELBOW, B54 + 6, B55], [560, 600, 700, 720, 720]);
    const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);
    const giggle = f >= B54 + 40;
    return (
      <AbsoluteFill style={{ background: "#9CC3E0" }}>
        <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
          <DryLand />
          <WorldPiece name="dryland/cypress-a" x={1780} y={830} scale={0.8} rotate={wave(f, 160, 0.8)} />
          <WorldPiece name="ark/plank-stack" x={1520} y={1000} scale={1} />
          <Fam
            f={f}
            who="noah"
            x={NOAH[0]}
            y={NOAH[1]}
            scale={NOAH_S}
            view="front"
            expr={f < WIDE ? "talk" : f < B53 ? "happy" : f < FINGER + 10 ? "talk" : "happy"}
            armL={armL}
            armR={armR}
          />
          <CubitGrow k={bracket} r={ruler} />
          {rulerPip > 0.01 ? <WorldPiece name="measure/cubit-ruler" x={RULER_PIP[0]} y={RULER_PIP[1] - (1 - rulerPip) * 40} scale={1.55} opacity={Math.min(1, rulerPip)} /> : null}
          {pipS > 0.01 ? (
            <Pip
              x={PIP_A[0]}
              y={PIP_A[1] + (1 - pipS) * 50 + wave(f, 70, 1.5) - (giggle ? Math.abs(Math.sin(((f - B54 - 40) * Math.PI) / 10)) * 8 : 0)}
              scale={0.7 * lerp(0.6, 1, pipS)}
              view="front"
              expr={f >= B54 ? (giggle ? "giggling" : "happy") : f >= B53 ? "curious" : "thinking"}
              mouth={mouth}
              headTilt={f < B53 ? 10 + wave(f, 60, 2) : wave(f, 70, 3)}
              wingL={f < B54 && f >= B52 ? keys(f, [B52, B52 + 12, B53 - 10, B53], [12, 60, 60, 12]) : 15}
              wingR={lerp(15, 100, wing) + (wing > 0.9 ? wave(f, 16, 4) : 0)}
              blink={blinkAt(f, 90, 70)}
            />
          ) : null}
        </Camera>
        <Vignette />
      </AbsoluteFill>
    );
  }

  if (f < B57) {
    // ---------------------------------------------------------------- shot B: the fields
    const outline = sp(f, B55 + 2, 13, 110);
    const full = ramp(f, ONE - 4, HALF - 2, (x) => x);
    const half = ramp(f, HALF, HALF + 22, (x) => x);
    const whoa = f >= B56;
    const hop = whoa ? -Math.abs(Math.sin(((f - B56) * Math.PI) / 13)) * 26 * (1 - ramp(f, B56 + 52, B56 + 64)) : 0;
    const zoom = keys(f, [B55, ONE, B56, END], [1.08, 1.04, 1.04, 1.0]);
    const cx = keys(f, [B55, ONE, B56, END], [860, 900, 980, 960]);
    const cy = keys(f, [B55, B56, END], [600, 580, 540]);
    const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);
    return (
      <AbsoluteFill style={{ background: "#9CC3E0" }}>
        <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
          <DryLand />
          {outline > 0.01 ? <WorldPiece name="measure/ark-outline" x={FX} y={700 + (1 - outline) * -500} scale={FS} opacity={Math.min(1, outline * 1.5)} /> : null}
          {full > 0 ? (
            <div style={{ position: "absolute", left: FX - 30, top: 880 - 160 * FS, width: 30 + 480 * FS * full, height: 200 * FS, overflow: "hidden" }}>
              <WorldPiece name="measure/field" x={30} y={160 * FS} scale={FS} />
            </div>
          ) : null}
          {half > 0 ? (
            <div style={{ position: "absolute", left: FX + 480 * FS, top: 880 - 140 * FS, width: 240 * FS * half, height: 160 * FS, overflow: "hidden" }}>
              <WorldPiece name="measure/field" x={0} y={140 * FS} scale={FS} />
            </div>
          ) : null}
          <WorldPiece name="land/contact-shadow" x={NOAH_B[0]} y={NOAH_B[1] + 4} scale={0.5} opacity={0.4} />
          <Fam f={f} who="noah" x={NOAH_B[0]} y={NOAH_B[1]} scale={0.45} view="3q" flipX expr={f >= ONE ? "awe" : "happy"} headTilt={-6} />
          <WorldPiece name="land/contact-shadow" x={PIP_B[0]} y={PIP_B[1] + 4} scale={0.45} opacity={0.4} />
          <Pip
            x={PIP_B[0]}
            y={PIP_B[1] + hop + wave(f, 70, 1.5)}
            scale={0.48}
            view="3q"
            flipX
            expr={whoa || f >= ONE ? "amazed" : "curious"}
            mouth={mouth}
            wingL={whoa ? 130 + wave(f, 10, 8) : f >= ONE ? 60 : 15}
            wingR={whoa ? 130 + wave(f, 10, 8, 1) : f >= ONE ? 55 : 15}
            blink={blinkAt(f, 90, 15)}
          />
          <FieldNear />
        </Camera>
        <Vignette />
      </AbsoluteFill>
    );
  }

  // ---------------------------------------------------------------- shot C: the cut-away
  const cut = sp(f, B57 - 4, 13, 120);
  const zoom = keys(f, [B57, END], [1.02, 1.07]);
  const cx = keys(f, [B57, END], [940, 900]);
  const cam = clampCam(zoom, cx, 560, LAND_BOUNDS);
  const look = keys(f, [B57, 905, 931, 979, 1025, END], [0, -10, 4, 10, -6, 0]);
  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryLand />
        <WorldPiece name="ark/shadow" x={860} y={900} scale={1.15 * Math.min(1, cut)} />
        <WorldPiece name="ark/cutaway" x={860} y={900 + (1 - cut) * 60} scale={1.15 * lerp(0.85, 1, cut)} opacity={Math.min(1, cut * 1.4)} />
        {HL.map(([at, x, y, w, h, r], i) => {
          const k = ramp(f, at - 2, at + 8) * (1 - 0.55 * ramp(f, at + 18, at + 40));
          return k > 0.01 ? (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x - w * 0.12,
                top: y - h * 0.3,
                width: w * 1.24,
                height: h * 1.6,
                borderRadius: r,
                background: "radial-gradient(closest-side, rgba(255,246,220,0.95) 0%, rgba(255,240,205,0.6) 55%, rgba(255,236,196,0) 100%)",
                opacity: 0.75 * k,
                mixBlendMode: "screen",
              }}
            />
          ) : null;
        })}
        <WorldPiece name="land/contact-shadow" x={1700} y={934} scale={0.45} opacity={0.4} />
        <Pip
          x={1700}
          y={930 + wave(f, 70, 1.5)}
          scale={0.5}
          view="3q"
          flipX
          expr={f >= 1040 ? "happy" : "curious"}
          mouth={mouth}
          headTilt={look}
          wingL={15}
          wingR={15}
          blink={blinkAt(f, 90, 25)}
        />
        <FieldNear />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
