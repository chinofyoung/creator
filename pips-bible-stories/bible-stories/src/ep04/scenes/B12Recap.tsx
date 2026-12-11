import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { CastArm, Person } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, dropY, flap, keys, lerp, popScale, qbez, ramp, wave } from "../../episode/anim";
import { clampCam, Vignette } from "../../episode/stage";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, FPS, mouthAt, segById } from "../timeline";
import { SunnyGround } from "./B11BigIdea";
import { Flyer, handPt } from "./lateKit";

// Beat 12, recap and memory verse (12.1-12.3), the recap page on the sunny dry ground.
// 12.1 Pip asks us "Can you remember which bird brought Noah a leaf?", then waits for the kids to answer (the 3 s
//      pause: thinking, a wing to his chin, still gently moving).
// 12.2 "The dove!": the white dove with her olive leaf pops in, flying, on "dove!" (the paper-pop cue) and Pip
//      flutters to the corner; "And God remembered Noah the whole time.": Noah pops up beside her on "remembered
//      Noah", his hand out, and she lands on it (the window picture again).
// 12.3 the dove and Noah go; the Genesis 8:1 memory-verse card (ui/verse-card-ep04) drops in and lands before "God";
//      a soft pulse on "Genesis, chapter eight, verse one". Pip watches from the corner.

const B = (id: string) => segById(id).startFrame - segById("12.1").startFrame;
const END = beatSpan("12").duration;

const PIP_ASK: [number, number] = [960, 990];
const PIP_CORNER: [number, number] = [215, 1004];
const NOAH_AT: [number, number, number] = [1500, 1000, 0.78];
const ARM_HAND: CastArm = { shoulder: 80, elbow: 10, hand: "open" };

export const B12Recap: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("12.2");
  const b3 = B("12.3");

  // ---- 12.3: the dove and Noah sweep down and away at its start
  const away = (i: number) => ramp(f, b3 + i * 4, b3 + 28 + i * 4, (x) => x * x);

  // ---- "The dove!" (@203, paper-pop @203): the dove pops in flying with the leaf
  const doveAt = b2 + 8;
  const doveS = f >= doveAt ? popScale(f, doveAt) : 0;
  // ---- "remembered Noah" (@251-272): Noah pops up, hand out; she flies onto it
  const noahAt = b2 + 56;
  const noahS = f >= noahAt ? popScale(f, noahAt) : 0;
  const armT = ramp(f, noahAt + 6, noahAt + 22);
  const arm: CastArm = { shoulder: lerp(18, ARM_HAND.shoulder, armT), elbow: lerp(-14, ARM_HAND.elbow, armT), hand: armT > 0.3 ? "open" : "rest" };
  const hand = handPt(NOAH_AT[0], NOAH_AT[1], NOAH_AT[2], "3q", ARM_HAND);
  const perch: [number, number] = [hand[0] + 4, hand[1] - 34];
  const DOVE_AIR: [number, number] = [1120, 430];
  const toHand = ramp(f, noahAt + 18, noahAt + 50, (x) => 1 - Math.pow(1 - x, 2));
  const dp = toHand <= 0 ? DOVE_AIR : qbez(toHand, DOVE_AIR, [1300, 420], perch);
  const perched = toHand >= 1;
  const dAway = away(0);
  const nAway = away(1);

  // ---- the memory-verse card drops in during "Here is our memory verse" (lands before "God" @421)
  const verseAt = b3 + 34;
  const verseY = 470 + dropY(f, verseAt, -780);
  const versePulse = 1 + 0.035 * Math.sin(Math.PI * ramp(f, b3 + 262, b3 + 330, (x) => x));
  const verseS = 0.92 * versePulse;

  // ---- Pip: asks in the middle (12.1), thinks while the kids answer, then flutters to the corner on "The dove!"
  const hop = ramp(f, b2 - 2, b2 + 26, (x) => 1 - Math.pow(1 - x, 2));
  const [px, py] = hop <= 0 ? PIP_ASK : hop >= 1 ? PIP_CORNER : qbez(hop, PIP_ASK, [560, 640], PIP_CORNER);
  const pScale = lerp(1.6, 1.0, hop);
  const s1 = segById("12.1");
  const voEnd = (s1.voStartFrame ?? 0) - s1.startFrame + Math.ceil((s1.voDurationSec ?? 0) * FPS);
  let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  let headTilt: number | undefined = 8 + wave(f, 60, 3);
  if (f >= voEnd && f < b2) {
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

  // ---- camera: in on Pip as he asks; out for the dove and Noah; settle for the verse
  const zoom = keys(f, [0, b2 - 20, b2 + 30, b3, b3 + 40, END], [1.0, 1.08, 1.0, 1.03, 1.0, 1.04]);
  const cy = keys(f, [0, b2 - 20, b2 + 30, b3, b3 + 40, END], [560, 600, 540, 530, 540, 530]);
  const cam = clampCam(zoom, 960, cy);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <SunnyGround f={f} family={false} ark={[1660, 790, 0.26]} />
        {noahS > 0.01 && nAway < 1 ? (
          <Person
            who="noah"
            x={NOAH_AT[0]}
            y={NOAH_AT[1] + nAway * 700}
            scale={NOAH_AT[2] * noahS}
            view="3q"
            expr={perched ? "tender" : "happy"}
            headTilt={perched ? 8 + wave(f, 60, 2) : wave(f, 60, 3)}
            armL={arm}
            blink={blinkAt(f, 96, 7)}
          />
        ) : null}
        {doveS > 0.01 && dAway < 1 ? (
          <Flyer
            kind="dove"
            x={dp[0]}
            y={dp[1] + dAway * 700 + (perched ? 0 : wave(f, 26, 8))}
            f={f}
            s={0.75 * doveS}
            perch={perched}
            leaf
            rate={perched ? 6 : 5}
            rotate={perched ? 0 : wave(f, 40, 4)}
          />
        ) : null}
        {f >= verseAt ? (
          <WorldPiece name="ui/verse-card-ep04" x={960} y={verseY} scale={verseS} rotate={(1 - ramp(f, verseAt, verseAt + 26)) * -3} />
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
