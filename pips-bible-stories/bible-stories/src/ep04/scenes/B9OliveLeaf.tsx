import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { CastArm } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, popScale, ramp, wave } from "../../episode/anim";
import { clampCam, Vignette } from "../../episode/stage";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { doveOnHand, RestingArk, WindowCloseup } from "./B8Window";
import { NightLayer } from "./common";
import { ArkAt, Evening, Flyer, nightAt, pathAt, pathLeft, RIG, rigPt } from "./lateKit";

// Beat 9, the olive leaf (9.1-9.6), Gen 8:10-12. The ark on its mountain top, the water lower; a far green hill with
// an olive tree comes up above the horizon during the first night.
// 9.1 "Noah waited seven more days, and he sent the dove out again.": a soft day -> night -> day (plain deep blue, no
//      stars, no moon); the dove hops onto the sill on "sent the dove" and flies off (wing-flutter cue).
// 9.2 "The dove came back in the evening, and in her mouth was a freshly plucked olive leaf.": the sky turns golden on
//      "evening"; she flies back and hovers by the window, the green leaf in her beak, on "olive leaf"; then lands.
// 9.3 Pip, delighted: "A leaf! A green leaf! That means trees are growing again!" (a big olive leaf pops on "leaf!").
// 9.4 "Then Noah knew that the water was going away.": the window close-up in the golden light: the dove on Noah's
//      hand with the leaf; Noah looks at it and nods on "knew", smiling.
// 9.5 "He waited another seven days, and sent out the dove again. This time, she didn't return.": another soft night;
//      she flies off on "sent out" over the water to the far hill and lands in the olive tree (flutter cue).
// 9.6 Pip waves: "She found a dry place to live! Bye-bye, little dove!" She is happy in her tree (coo cue): never lost
//      or sad.

const S0 = segById("9.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("9").duration;

export const ARK9: ArkAt = [720, 650, 0.55];
const HILL: [number, number, number] = [1640, 700, 0.9];
/** where the dove sits in the olive tree (tree top ~ hill origin + (20, -210) x scale; she sits ~40 fpx above it) */
const TREE_PERCH: [number, number] = [HILL[0] + 20 * HILL[2], HILL[1] - 210 * HILL[2] - 14];
const PIP_S = 0.75;

export const B9OliveLeaf: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("9.2");
  const b3 = B("9.3");
  const b4 = B("9.4");
  const b5 = B("9.5");
  const b6 = B("9.6");

  // ---------------------------------------------------------------- 9.4: the window close-up, golden evening
  if (f >= b4 && f < b5) {
    const arm: CastArm = { shoulder: 64, elbow: -18, hand: "open" };
    const d = doveOnHand(arm);
    const nod = f >= b4 + 22 && f < b4 + 50 ? Math.sin(((f - (b4 + 22)) / 28) * Math.PI * 2) * 5 : 0;
    return (
      <AbsoluteFill style={{ background: "#7A4E33" }}>
        <Camera {...clampCam(keys(f, [b4, b5], [1.04, 1.12]), keys(f, [b4, b5], [940, 900]), 520)}>
          <WindowCloseup
            f={f}
            arm={arm}
            noahExpr="happy"
            noahTilt={-6 + nod + wave(f, 80, 1.5)}
            dove={{ x: d[0], y: d[1], perch: true, leaf: true, inside: true, rotate: wave(f, 60, 3) }}
            golden={1}
          />
        </Camera>
        <Vignette />
      </AbsoluteFill>
    );
  }

  // ---------------------------------------------------------------- the wide: the ark on its mountain
  const night1 = nightAt(f, 46, 22, 8);
  const night2 = nightAt(f, b5 + 38, 22, 8);
  const night = Math.max(night1, night2);
  const golden = f < b5 ? ramp(f, b2 + 24, b2 + 70) : keys(f, [b5, b5 + 30], [1, 0]);
  const down = keys(f, [0, END], [90, 150]);
  const hillUp = keys(f, [30, 62], [220, 0]); // rises above the horizon during the first night

  const win = rigPt(ARK9, RIG.window);
  const sill: [number, number] = [win[0] + 4, win[1] + 18];

  // ---- the dove
  // 9.1: onto the sill on "sent the dove" (@86-98), off at the flutter (@139)
  const OUT1: [number, number, number][] = [
    [134, sill[0], sill[1]],
    [168, 1480, 320],
    [200, 2160, 250],
  ];
  // 9.2: back in the evening ("came back" @187), hovering by the window on "olive leaf" (@314-324), then the sill
  const BACK: [number, number, number][] = [
    [b2 + 16, 2160, 300],
    [b2 + 70, 1540, 360],
    [b2 + 112, 1150, 370],
    [b2 + 150, 1110, 360],
    [b2 + 176, sill[0], sill[1]],
  ];
  // 9.5: off on "sent out" (@709-719) to the far hill; in the olive tree before the flutter (@841)
  const OUT2: [number, number, number][] = [
    [b5 + 86, sill[0], sill[1]],
    [b5 + 130, 1260, 360],
    [b5 + 175, 1560, 380],
    [b5 + 200, TREE_PERCH[0], TREE_PERCH[1]],
  ];
  let dove: { x: number; y: number; perch: boolean; leaf: boolean; flipX: boolean; on: boolean; hover: boolean } = {
    x: 0,
    y: 0,
    perch: true,
    leaf: false,
    flipX: false,
    on: false,
    hover: false,
  };
  if (f >= 84 && f < 134) dove = { x: sill[0], y: sill[1], perch: true, leaf: false, flipX: false, on: true, hover: false };
  else if (f >= 134 && f < 200) {
    const p = pathAt(f, OUT1);
    dove = { x: p[0], y: p[1], perch: false, leaf: false, flipX: false, on: true, hover: false };
  } else if (f >= b2 + 16 && f < b2 + 176) {
    const p = pathAt(f, BACK);
    dove = { x: p[0], y: p[1], perch: false, leaf: true, flipX: true, on: true, hover: f >= b2 + 112 };
  } else if (f >= b2 + 176 && f < b5 + 86) {
    dove = { x: sill[0], y: sill[1], perch: true, leaf: f < b4, flipX: true, on: true, hover: false };
  } else if (f >= b5 + 86 && f < b5 + 200) {
    const p = pathAt(f, OUT2);
    dove = { x: p[0], y: p[1], perch: false, leaf: false, flipX: pathLeft(f, OUT2), on: true, hover: false };
  } else if (f >= b5 + 200) {
    const hop = (at: number) => (f >= at && f < at + 12 ? -Math.sin(((f - at) / 12) * Math.PI) * 9 : 0);
    dove = { x: TREE_PERCH[0], y: TREE_PERCH[1] + hop(b5 + 200) + hop(b6 + 112) + hop(b6 + 126), perch: true, leaf: false, flipX: f >= b5 + 214, on: true, hover: false };
  }
  // in the close-up (9.4) she sat on Noah's hand; back on the sill after it, without the leaf (Noah kept it)

  // ---- the big leaf pop on Pip's "A leaf!" (@381), gone as the close-up cuts in
  const leafS = f >= b3 + 3 ? popScale(f, b3 + 3) : 0;

  // ---- Pip on the bow
  const pipAt = rigPt(ARK9, RIG.bow);
  let pExpr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let pView: "front" | "3q" = "3q";
  let pFlip = false;
  let tilt = wave(f, 70, 3);
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  if (night1 > 0.5 || night2 > 0.5) {
    pExpr = "neutral";
    tilt = 10;
  }
  if (f >= b2 + 70 && f < b3) pExpr = "amazed";
  if (f >= b3 - 2 && f < b4) {
    // "A leaf!" (@381) amazed; "green leaf!" (@407-424) wings up; "growing again!" (@480) happy, wings out
    pView = "front";
    pExpr = f < b3 + 60 ? "amazed" : "happy";
    wingL = keys(f, [b3, b3 + 10, b3 + 90, b3 + 104], [12, 80, 80, 110]) + wave(f, 18, 8);
    wingR = keys(f, [b3, b3 + 10, b3 + 90, b3 + 104], [12, 80, 80, 110]) + wave(f, 18, 8, 1);
    tilt = wave(f, 36, 6);
  }
  if (f >= b5 && f < b6) {
    pExpr = f >= b5 + 86 ? "happy" : "curious";
    tilt = f >= b5 + 86 ? -8 + wave(f, 60, 3) : wave(f, 70, 3);
  }
  if (f >= b6) {
    // "She found a dry place to live!" happy, a wing toward the hill; "Bye-bye, little dove!" (@944) waving
    pExpr = "happy";
    pView = "3q";
    tilt = -10 + wave(f, 50, 4);
    wingR = keys(f, [b6, b6 + 10], [12, 70]);
    wingL = f >= b6 + 66 ? 60 + Math.max(0, wave(f, 14, 45)) : keys(f, [b6, b6 + 10], [12, 30]);
  }

  // ---- camera
  const zoom = keys(
    f,
    [0, 120, 150, b2 + 60, b2 + 100, b3 + 120, b4 - 6, b5, b5 + 70, b5 + 210, b5 + 236, b6 + 10, END],
    [1.0, 1.0, 1.0, 1.0, 1.22, 1.22, 1.22, 1.0, 1.0, 1.0, 1.1, 1.18, 1.2],
  );
  const cx = keys(f, [0, b2 + 60, b2 + 100, b3, b3 + 20, b5, b5 + 210, b5 + 236, b6 + 10], [960, 960, 1010, 1010, 760, 960, 960, 1160, 960]);
  const cy = keys(f, [0, b2 + 60, b2 + 100, b3, b3 + 20, b5, b5 + 210, b5 + 236, b6 + 10], [540, 540, 430, 430, 450, 540, 540, 520, 470]);
  const cam = clampCam(zoom, cx, cy);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <RestingArk
          f={f}
          ark={ARK9}
          down={down}
          night={night}
          window="open"
          sky={
            <>
              <WorldPiece name="sky/day" />
              {golden > 0.001 ? <WorldPiece name="dryland/sky-golden" opacity={golden} /> : null}
            </>
          }
          behind={<WorldPiece name="dryground/olive-hill" x={HILL[0]} y={HILL[1] + hillUp} scale={HILL[2]} />}
        >
          <Pip
            x={RIG.bow[0]}
            y={RIG.bow[1] + wave(f, 70, 1.5)}
            scale={PIP_S}
            view={pView}
            flipX={pFlip}
            expr={pExpr}
            mouth={mouth}
            headTilt={tilt}
            wingL={wingL}
            wingR={wingR}
            blink={night > 0.6 ? true : blinkAt(f, 92, 11)}
            scarfAngle={10 + wave(f, 40, 5)}
          />
        </RestingArk>
        <NightLayer k={night}>
        {leafS > 0.01 && f < b4 ? (
          <WorldPiece name="flight/olive-leaf" x={pipAt[0] + 230} y={pipAt[1] - 190 + wave(f, 40, 5)} scale={0.62 * leafS} rotate={-12 + wave(f, 50, 6)} />
        ) : null}
        {dove.on ? (
          <Flyer
            kind="dove"
            x={dove.x}
            y={dove.y + (dove.perch ? 0 : wave(f, 26, dove.hover ? 4 : 7))}
            f={f}
            s={0.4}
            perch={dove.perch}
            leaf={dove.leaf}
            flipX={dove.flipX}
            rate={dove.hover ? 7 : 4}
            rotate={dove.perch ? 0 : wave(f, 40, 4)}
          />
        ) : null}
        </NightLayer>
      </Camera>
      <Evening k={f < b5 ? golden : 0} />
      <Vignette />
    </AbsoluteFill>
  );
};

