import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Person } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, dropY, flap, keys, lerp, popScale, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, FPS, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, Vignette } from "./common";
import { ARK_DONE, ArkBuild, DryBackdrop, Glint, hammerPose, hammerT } from "./lateKit";

// Beat 12, recap and memory verse (12.1-12.3), Ep01/Ep02's recap page on the clear dry field, the sun small in the sky.
// 12.1 Pip asks us "Can you remember what God asked Noah to build?", then waits for the kids to answer (the 3 s
//      pause: thinking, still gently moving).
// 12.2 "A really big boat, the ark!": the finished ark pops up out of the field on "boat", a warm glint on "ark!";
//      "And Noah did everything God told him to do.": Noah pops up beside it, tapping his hammer on "did",
//      "everything", "told", "do" (no sound; the line carries it).
// 12.3 the ark and Noah go, and the Genesis 6:22 memory-verse card drops in before "Thus"; a soft pulse on
//      "Genesis, chapter six, verse twenty-two". Pip watches from the corner.

const B = (id: string) => segById(id).startFrame - segById("12.1").startFrame;
const END = beatSpan("12").duration;

const PIP_ASK: [number, number] = [960, 990];
const PIP_CORNER: [number, number] = [250, 1004];
const ARK_AT: [number, number, number] = [960, 860, 0.62];
const NOAH_AT: [number, number] = [1560, 1000];
const SUN: [number, number] = [1700, 180];

export const B12Recap: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("12.2");
  const b3 = B("12.3");

  // ---- 12.3: the ark and Noah sweep down and away at its start
  const away = (i: number) => ramp(f, b3 + i * 4, b3 + 28 + i * 4, (x) => x * x);

  // ---- "A really big boat" (@34-60): the ark pops up; "the ark!" (@67-90) a glint at the door
  const arkAt = b2 + 38;
  const arkS = f >= arkAt ? popScale(f, arkAt) : 0;
  const arkAway = away(0);
  // ---- "And Noah" (@109-125): Noah pops up; taps on "did" @125, "everything" @137, "told" @168, "do" @190
  const noahAt = b2 + 106;
  const noahS = f >= noahAt ? popScale(f, noahAt) : 0;
  const noahAway = away(1);
  const hp = hammerPose(hammerT(f, [b2 + 128, b2 + 140, b2 + 171, b2 + 193]));

  // ---- the memory-verse card drops in during "Here is our memory verse" (lands before "Thus" @70)
  const verseAt = b3 + 36;
  const verseY = 470 + dropY(f, verseAt, -760);
  const versePulse = 1 + 0.035 * Math.sin(Math.PI * ramp(f, b3 + 208, b3 + 250, (x) => x));
  const verseS = 0.92 * versePulse;

  // ---- Pip: asks in the middle (12.1), thinks while the kids answer, then flutters to the corner on "A really"
  const hop = ramp(f, b2 - 4, b2 + 24, (x) => 1 - Math.pow(1 - x, 2));
  const [px, py] = hop <= 0 ? PIP_ASK : hop >= 1 ? PIP_CORNER : qbez(hop, PIP_ASK, [560, 640], PIP_CORNER);
  const pScale = lerp(1.6, 1.0, hop);
  const voEnd = (segById("12.1").voStartFrame ?? 0) - segById("12.1").startFrame + Math.ceil((segById("12.1").voDurationSec ?? 0) * FPS);
  let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  let headTilt: number | undefined = 8 + wave(f, 60, 3);
  if (f >= voEnd && f < b2) {
    // the pause for the kids: thinking, a wing to his chin, looking up, a little sway
    expr = "thinking";
    wingR = keys(f, [voEnd, voEnd + 12], [12, 110]);
    headTilt = -6 + wave(f, 70, 4);
  }
  const flying = hop > 0 && hop < 1;
  if (flying) {
    wingL = flap(f, 8, 20, 130);
    wingR = flap(f, 8, 20, 130, 0.6);
  }
  if (f >= b2) {
    expr = "happy";
    headTilt = f < b3 ? wave(f - b2, 40, 6) : wave(f, 70, 3);
  }

  // ---- camera: in on Pip as he asks; out for the ark; settle for the verse
  const zoom = keys(f, [0, b2 - 20, b2 + 30, b3, b3 + 40, END], [1.0, 1.08, 1.0, 1.03, 1.0, 1.04]);
  const cy = keys(f, [0, b2 - 20, b2 + 30, b3, b3 + 40, END], [560, 600, 540, 530, 540, 530]);
  const cam = clampCam(zoom, 960, cy);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryBackdrop />
        <Bloom x={SUN[0]} y={SUN[1]} r={300} opacity={0.7} inner="255,242,206" outer="255,212,140" />
        <WorldPiece name="sun/rays" x={SUN[0]} y={SUN[1]} scale={0.55} rotate={wave(f, 240, 3)} />
        <WorldPiece name="sun/petals" x={SUN[0]} y={SUN[1]} scale={0.55} rotate={f * 0.06} />
        <WorldPiece name="sun/disc" x={SUN[0]} y={SUN[1]} scale={0.55} />
        <WorldPiece name="dryland/cypress-a" x={120} y={800} scale={0.7} rotate={wave(f, 160, 1)} />
        <WorldPiece name="dryland/cypress-b" x={1840} y={812} scale={0.66} rotate={wave(f, 170, 1, 1)} />
        {arkS > 0.01 && arkAway < 1 ? <ArkBuild x={ARK_AT[0]} y={ARK_AT[1] + arkAway * 700} scale={ARK_AT[2] * arkS} parts={ARK_DONE} /> : null}
        {f < b3 ? <Glint f={f} at={b2 + 66} x={ARK_AT[0] - 105} y={ARK_AT[1] - 105} r={150} len={24} /> : null}
        {noahS > 0.01 && noahAway < 1 ? (
          <Person
            who="noah"
            x={NOAH_AT[0]}
            y={NOAH_AT[1] + noahAway * 700}
            scale={0.66 * noahS}
            view="3q"
            flipX
            expr="happy"
            headTilt={wave(f, 60, 3)}
            armR={hp.arm}
            held={{ name: "family/hammer", tilt: hp.tilt }}
            blink={blinkAt(f, 96, 7)}
          />
        ) : null}
        {f >= verseAt ? (
          <WorldPiece name="ui/verse-card-ep03" x={960} y={verseY} scale={verseS} rotate={(1 - ramp(f, verseAt, verseAt + 26)) * -3} />
        ) : null}
        <WorldPiece name="land/contact-shadow" x={px} y={py + 4} scale={0.8 * pScale} opacity={flying ? 0 : 0.55} />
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
      <Vignette />
    </AbsoluteFill>
  );
};
