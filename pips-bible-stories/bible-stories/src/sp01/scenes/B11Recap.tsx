import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { clampCam, Vignette } from "../../episode/stage";
import { blinkAt, dropY, flap, keys, lerp, popScale, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, FPS, mouthAt, segById } from "../timeline";
import { Angel, NightSky } from "./common";
import { FadeIn, Folk, StableCard } from "./lateKit";

// Beat 11, recap and memory verse (11.1-11.5), the Ep02/Ep03 recap page on the starry hillside.
// 11.1 Pip asks us "Can you remember who came to see baby Jesus that night?", then waits for the kids (the 3 s
//      answer gap: thinking, still gently moving).
// 11.2 "The shepherds!": Pip flutters to the corner; the three shepherds pop up with a lamb; "An angel told them the
//      good news": the big faceless winged angel (beat 5's shape) fades in LOW at the right edge, standing on the
//      field beside them (never a small glow up in the sky: that would read as a star); they look toward it; it
//      fades before "they hurried to Bethlehem", when they step off to the right.
// 11.3 Pip flutters back to the middle: "And where was the baby lying?" and waits again (3 s).
// 11.4 "In a manger!": a framed picture of the stable (StableCard) pops up with the baby in the manger, Mary and
//      Joseph popping in inside it, as Pip goes back to the corner (the family is never shown out in the field).
// 11.5 The manger goes; the Luke 2:11 memory-verse card drops in before "For", with a soft pulse on "Luke, chapter
//      two, verse eleven". Pip watches from the corner.

const B = (id: string) => segById(id).startFrame - segById("11.1").startFrame;
const END = beatSpan("11").duration;
const voEnd = (id: string) => {
  const s = segById(id);
  return (s.voStartFrame ?? 0) - segById("11.1").startFrame + Math.ceil((s.voDurationSec ?? 0) * FPS);
};

const PIP_ASK: [number, number] = [960, 990];
const PIP_CORNER: [number, number] = [230, 1004];

export const B11Recap: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("11.2");
  const b3 = B("11.3");
  const b4 = B("11.4");
  const b5 = B("11.5");
  const q1End = voEnd("11.1");
  const q2End = voEnd("11.3");

  // ---- Pip's moves: middle (asks) -> corner (11.2) -> middle (11.3) -> corner (11.4 on)
  const ease = (x: number) => 1 - Math.pow(1 - x, 2);
  const out1 = ramp(f, b2 - 4, b2 + 24, ease);
  const back = ramp(f, b3 - 10, b3 + 16, ease);
  const out2 = ramp(f, b4 - 4, b4 + 24, ease);
  let px: number, py: number, hop: number;
  if (f < b3 - 10) {
    hop = out1;
    [px, py] = hop <= 0 ? PIP_ASK : hop >= 1 ? PIP_CORNER : qbez(hop, PIP_ASK, [560, 640], PIP_CORNER);
  } else if (f < b4 - 4) {
    hop = back;
    [px, py] = hop >= 1 ? PIP_ASK : qbez(hop, PIP_CORNER, [560, 640], PIP_ASK);
  } else {
    hop = out2;
    [px, py] = hop <= 0 ? PIP_ASK : hop >= 1 ? PIP_CORNER : qbez(hop, PIP_ASK, [560, 640], PIP_CORNER);
  }
  const inMiddle = f < b3 - 10 ? 1 - out1 : f < b4 - 4 ? back : 1 - out2;
  const pScale = lerp(1.0, 1.6, inMiddle);
  const flying = hop > 0 && hop < 1;
  let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  let headTilt: number | undefined = 8 + wave(f, 60, 3);
  const thinking = (f >= q1End && f < b2) || (f >= q2End && f < b4);
  if (thinking) {
    const t0 = f < b2 ? q1End : q2End;
    expr = "thinking";
    wingR = keys(f, [t0, t0 + 12], [12, 110]);
    headTilt = -6 + wave(f, 70, 4);
  }
  if ((f >= b2 && f < b3 - 10) || f >= b4) {
    expr = "happy";
    headTilt = wave(f, 60, 4);
  }
  if (flying) {
    wingL = flap(f, 8, 20, 130);
    wingR = flap(f, 8, 20, 130, 0.6);
  }

  // ---- 11.2: the shepherds pop up on "shepherds" (@9); the host glow on "angel" (@55); they step right on "hurried"
  const away = (from: number, i: number) => ramp(f, from + i * 4, from + 28 + i * 4, (x) => x * x) * 760;
  const shK = (i: number) => (f >= b2 + 8 + i * 5 ? popScale(f, b2 + 8 + i * 5) : 0);
  const angelK = ramp(f, b2 + 50, b2 + 72) * (1 - ramp(f, b2 + 116, b2 + 136));
  const lookUp = f >= b2 + 60;
  const hurry = ramp(f, b2 + 138, b2 + 180);
  const shDrop = away(b3 - 10, 0);
  const hurryStep = hurry > 0 && hurry < 1 ? -Math.abs(Math.sin((f - b2) / 3.5)) * 8 : 0;

  // ---- 11.4: the manger on "manger" (@14), Mary and Joseph after; all go at 11.5's start
  const mK = f >= b4 + 12 ? popScale(f, b4 + 12) : 0;
  const maryK = f >= b4 + 26 ? popScale(f, b4 + 26) : 0;
  const josK = f >= b4 + 34 ? popScale(f, b4 + 34) : 0;
  const mDrop = away(b5, 0);

  // ---- 11.5: the verse card lands before "For" (@70); pulse on "Luke, chapter two, verse eleven" (@286-360)
  const verseAt = b5 + 34;
  const verseY = 470 + dropY(f, verseAt, -760);
  const versePulse = 1 + 0.035 * Math.sin(Math.PI * ramp(f, b5 + 286, b5 + 330, (x) => x));

  const zoom = keys(f, [0, b2 - 20, b2 + 30, b3, b3 + 30, b4, b4 + 30, b5, b5 + 40, END], [1.0, 1.08, 1.0, 1.02, 1.08, 1.08, 1.0, 1.02, 1.0, 1.04]);
  const cy = keys(f, [0, b2 - 20, b2 + 30, b5, b5 + 40, END], [560, 600, 540, 540, 540, 530]);
  const cam = clampCam(zoom, 960, cy);

  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <NightSky f={f} />
        <WorldPiece name="shepherds/hills-far" />
        <WorldPiece name="shepherds/hills-mid" />
        <WorldPiece name="shepherds/hillside" />
        {/* 11.2 the shepherds + a lamb; the host glow high on the right, apart from them */}
        <Angel x={1590} y={1000} s={0.52} f={f} k={angelK} />
        {f >= b2 && f < b3 + 30 ? (
          <>
            {shK(3) > 0.01 ? <WorldPiece name="shepherds/sheep-resting" x={1390 + hurry * 120} y={985 + shDrop} scale={0.8 * shK(3)} /> : null}
            {shK(0) > 0.01 ? (
              <Folk
                who="shepherd-elder"
                f={f}
                x={760 + hurry * 140}
                y={975 + shDrop + hurryStep}
                scale={0.66 * shK(0)}
                view="3q"
                expr={lookUp ? "awe" : "happy"}
                headTilt={lookUp && hurry < 0.5 ? -8 : undefined}
                armL={{ shoulder: -30, elbow: -60, hand: "grip" }}
                crook="crook"
                phase={0}
              />
            ) : null}
            {shK(2) > 0.01 ? (
              <Folk who="shepherd-young" f={f} x={1160 + hurry * 140} y={985 + shDrop + hurryStep} scale={0.66 * shK(2)} view="3q" expr={lookUp ? "awe" : "happy"} headTilt={lookUp && hurry < 0.5 ? -8 : undefined} phase={1} />
            ) : null}
            {shK(1) > 0.01 ? (
              <Folk who="shepherd-boy" f={f} x={960 + hurry * 140} y={1005 + shDrop + hurryStep} scale={0.54 * shK(1)} view="3q" expr={lookUp ? "awe" : "happy"} headTilt={lookUp && hurry < 0.5 ? -10 : undefined} phase={2} />
            ) : null}
          </>
        ) : null}
        {f >= verseAt ? (
          <WorldPiece name="ui/verse-card-sp01" x={960} y={verseY} scale={0.92 * versePulse} rotate={(1 - ramp(f, verseAt, verseAt + 26)) * -3} />
        ) : null}
        <WorldPiece name="land/contact-shadow" x={px} y={py + 4} scale={0.8 * pScale} opacity={flying ? 0 : 0.5} />
        <Pip
          x={px}
          y={py + (flying ? 0 : wave(f, 70, 2))}
          scale={pScale}
          view="front"
          expr={expr}
          mouth={mouth}
          headTilt={headTilt}
          wingL={wingL}
          wingR={wingR}
          feet={flying ? "tuck" : "stand"}
          blink={blinkAt(f, 94, 20)}
          scarfAngle={8 + wave(f, 45, 4)}
        />
      </Camera>
      {/* 11.4 the stable picture: the baby in the manger, Mary and Joseph (no glow on the baby); drops away at 11.5 */}
      {mK > 0.01 && f < b5 + 40 ? <StableCard f={f} cx={1010} cy={500 + mDrop} s={0.5} k={mK} maryK={maryK} josephK={josK} /> : null}
      <FadeIn t={f} />
      <Vignette />
    </AbsoluteFill>
  );
};
