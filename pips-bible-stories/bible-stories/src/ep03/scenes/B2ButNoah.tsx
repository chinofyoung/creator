import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import type { CastArm, CastWho } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lerp, popScale, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, DryLand, Fam, FieldNear, GodLight, LAND_BOUNDS, SoftDim, stepBob, Vignette } from "./common";

// Beat 2, but Noah (2.1-2.6).
// Shot A (2.1-2.4): the plain with its little houses; the warmth comes back at once (the beat-1 dim lifts) and a small
//   warm glow settles over one house on "Noah" (6:8). 2.2: Noah steps out of his house on "Noah did what was right";
//   on "walked with God" he strolls along the field with the light from above going along with him. 2.3: Pip pops up
//   at the left (outside the light): "Walked with God?". 2.4: Noah stops, looks up and listens ("listened to Him").
// Shot B (2.5-2.6): the family in front of Noah's house. Noah, then his wife pops in on "wife", the three sons on
//   "Shem", "Ham", "Japheth". 2.6 Pip names them and on "Hi, everybody!" they all wave back.

const B = (id: string) => segById(id).startFrame - segById("2.1").startFrame;
const END = beatSpan("2").duration;
// word frames (beat-relative): 2.1 Noah@10; 2.2 Noah@106 right@147 walked@192; 2.3 @248; 2.4 stayed@376 listened@447;
// 2.5 @499 wife@523 sons@607 Shem@638 Ham@662 Japheth@686; 2.6 Shem@731 Ham@750 Japheth@769 Hi@798
const B22 = B("2.2");
const WALK = 190;
const B23 = B("2.3");
const B24 = B("2.4");
const STOP = B24 + 30;
const LISTEN = 445;
const B25 = B("2.5");
const HI = 796;

const HOUSE: [number, number] = [1290, 850];
const NOAH_FROM = 1200;
const NOAH_TO = 860;
const NOAH_Y = 930;
const PIP_A: [number, number] = [430, 960];

// shot B line-up: [who, x, pop frame, expr]
const LINE: [CastWho, number, number][] = [
  ["noah", 640, -100],
  ["noah-wife", 830, 521],
  ["shem", 1030, 636],
  ["ham", 1210, 660],
  ["japheth", 1390, 684],
];
const LINE_Y = 1000;
const LINE_S = 0.74;
const PIP_B: [number, number] = [330, 990];

const waveArm = (f: number, k: number): CastArm => ({
  shoulder: lerp(7, 150, k),
  elbow: lerp(-9, 10 + wave(f, 14, 18), k),
  hand: k > 0.5 ? "wave" : "rest",
});

export const B2ButNoah: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  if (f < B25) {
    // ---------------------------------------------------------------- shot A
    const dim = 1 - ramp(f, 0, 40);
    const houseGlow = ramp(f, 8, 40) * (1 - ramp(f, WALK - 10, WALK + 30) * 0.6);
    const out = ramp(f, B22 + 6, B22 + 30);
    const walkT = ramp(f, WALK - 6, STOP, (x) => x);
    const nx = lerp(NOAH_FROM, NOAH_TO, walkT);
    const walking = f > WALK - 6 && f < STOP;
    const ny = NOAH_Y + (walking ? stepBob(f - WALK, 13, 5) : 0);
    const light = ramp(f, WALK - 20, WALK + 20) * (f >= LISTEN - 6 ? 1 : 0.8);
    const listening = f >= STOP;
    const pipS = sp(f, B23 - 6, 12, 140);
    const zoom = keys(f, [0, B22, WALK, STOP, B25], [1.04, 1.14, 1.12, 1.18, 1.22]);
    const cx = keys(f, [0, B22, WALK, STOP, B25], [1050, 1180, 1100, 800, 760]);
    const cy = keys(f, [0, B22, B25], [580, 640, 660]);
    const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);
    return (
      <AbsoluteFill style={{ background: "#9CC3E0" }}>
        <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
          <DryLand houses />
          <WorldPiece name="light/glow-disc" x={HOUSE[0]} y={600} scale={0.42 + wave(f, 120, 0.02)} opacity={0.8 * houseGlow} />
          <GodLight f={f} k={light} x={nx} pool={[nx, NOAH_Y - 160]} poolScale={0.3} />
          <WorldPiece name="dryland/cypress-a" x={1000} y={830} scale={0.8} rotate={wave(f, 160, 0.8)} />
          <WorldPiece name="dryland/cypress-b" x={1060} y={840} scale={0.8} rotate={wave(f, 170, 0.8, 1)} />
          <WorldPiece name="dryland/house-noah" x={HOUSE[0]} y={HOUSE[1]} scale={0.9} />
          <WorldPiece name="dryland/tent" x={1640} y={860} scale={0.7} />
          <WorldPiece name="food/jar" x={1480} y={870} scale={0.6} />
          {out > 0.01 ? (
            <>
              <WorldPiece name="land/contact-shadow" x={nx} y={NOAH_Y + 4} scale={0.7} opacity={0.4 * out} />
              <Fam
                f={f}
                who="noah"
                x={nx}
                y={ny}
                scale={0.58}
                view="3q"
                flipX
                opacity={out}
                expr={listening ? (f >= LISTEN ? "peaceful" : "awe") : "happy"}
                headTilt={listening ? -8 + wave(f, 100, 1.5) : undefined}
                armR={listening ? { shoulder: -30, elbow: -60, hand: "open" } : undefined}
              />
            </>
          ) : null}
          {pipS > 0.01 ? (
            <>
              <WorldPiece name="land/contact-shadow" x={PIP_A[0]} y={PIP_A[1] + 4} scale={0.5} opacity={0.4 * pipS} />
              <Pip
                x={PIP_A[0]}
                y={PIP_A[1] + (1 - pipS) * 50 + wave(f, 70, 1.5)}
                scale={0.62 * lerp(0.6, 1, pipS)}
                view="3q"
                expr={f < B24 ? "curious" : "happy"}
                mouth={mouth}
                headTilt={f < B24 ? 10 + wave(f, 60, 2) : wave(f, 70, 3)}
                wingL={12 + wave(f, 50, 3)}
                wingR={f < B24 ? keys(f, [B23, B23 + 10, B23 + 60, B23 + 75], [12, 70, 70, 12]) : 12}
                blink={blinkAt(f, 90, 30)}
              />
            </>
          ) : null}
          <FieldNear />
        </Camera>
        <SoftDim k={dim} />
        <Vignette />
      </AbsoluteFill>
    );
  }

  // ---------------------------------------------------------------- shot B: the family
  const g = f - B25;
  const zoom = keys(f, [B25, HI, END], [1.05, 1.1, 1.13]);
  const cx = keys(f, [B25, HI, END], [900, 880, 860]);
  const cam = clampCam(zoom, cx, 620, LAND_BOUNDS);
  const waveK = (i: number) => ramp(f, HI + i * 3, HI + 10 + i * 3) * (1 - ramp(f, END - 20, END - 6));
  // Pip: hops in at the left, wing points at each son as he names them, waves on "Hi, everybody!"
  const pipS = sp(f, B25 + 4, 12, 140);
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  if (f >= 728 && f < HI) wingR = 75 + wave(f, 20, 8);
  if (f >= HI) {
    wingL = 120 + wave(f, 12, 18);
    wingR = 40 + wave(f, 50, 4);
  }
  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryLand />
        <WorldPiece name="light/glow-disc" x={1440} y={600} scale={0.4 + wave(f, 120, 0.02)} opacity={0.35} />
        <WorldPiece name="dryland/cypress-a" x={170} y={830} scale={0.85} rotate={wave(f, 160, 0.8)} />
        <WorldPiece name="dryland/house-noah" x={1440} y={830} scale={0.85} />
        <WorldPiece name="dryland/tent" x={1820} y={850} scale={0.6} />
        <WorldPiece name="food/jar-tall" x={1660} y={860} scale={0.55} />
        {LINE.map(([who, x, at], i) => {
          const k = g < 0 ? 0 : popScale(f, at);
          if (k <= 0.01) return null;
          return (
            <React.Fragment key={who}>
              <WorldPiece name="land/contact-shadow" x={x} y={LINE_Y + 4} scale={0.6} opacity={0.4} />
              <Fam
                f={f}
                phase={i}
                who={who}
                x={x}
                y={LINE_Y}
                scale={LINE_S * k}
                view="front"
                expr={f >= HI ? "happy" : i % 2 ? "happy" : "calm"}
                armL={waveK(i) > 0 ? waveArm(f + i * 4, waveK(i)) : undefined}
              />
            </React.Fragment>
          );
        })}
        {pipS > 0.01 ? (
          <>
            <WorldPiece name="land/contact-shadow" x={PIP_B[0]} y={PIP_B[1] + 4} scale={0.6} opacity={0.4 * pipS} />
            <Pip
              x={PIP_B[0]}
              y={PIP_B[1] + (1 - pipS) * 60 + (f >= HI ? -Math.abs(Math.sin(((f - HI) * Math.PI) / 14)) * 14 : 0)}
              scale={0.8 * lerp(0.6, 1, pipS)}
              view="3q"
              expr={f >= 728 ? "happy" : "curious"}
              mouth={mouth}
              headTilt={wave(f, 60, 4)}
              wingL={wingL}
              wingR={wingR}
              blink={blinkAt(f, 90, 50)}
            />
          </>
        ) : null}
        <FieldNear />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
