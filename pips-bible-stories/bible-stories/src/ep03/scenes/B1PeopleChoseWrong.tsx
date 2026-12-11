import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lerp, popScale, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, DryLand, FieldNear, GodLight, LAND_BOUNDS, PopPiece, SoftDim, Vignette } from "./common";

// Beat 1, people chose wrong (1.1-1.5). Only the land is shown: no people at all, nothing being done wrong.
// 1.1 "many years passed, and lots of families lived on the earth": the far houses fade in and little paper houses,
//   tents and trees pop up across the plain on "families", under a warm light from above. Slow pan left -> right.
// 1.2-1.3 the quote and "people kept choosing wrong ways": the same quiet land, the camera keeps drifting; the warm
//   light softens a little.
// 1.4 "God was sorry... It made His heart sad.": the light from above dims softly (lower light, a lilac veil; never a
//   grey storm palette), fully dim by "sad".
// 1.5 Pip pops up in the near field (left, away from the light's hub): "Oh... God was sad." quiet, a wing to his chest.

const B = (id: string) => segById(id).startFrame - segById("1.1").startFrame;
const END = beatSpan("1").duration;
// word frames (beat-relative): families@156 earth@189; 1.3 wrong@427; 1.4 God@529 sorry@551 sad@661; 1.5 Oh@706 sad@761
const FAMILIES = 150;
const B13 = B("1.3");
const B14 = B("1.4");
const SAD = 661;
const B15 = B("1.5");

// little homes on the plain: [piece, x, y, scale, pop]
const HOMES: [string, number, number, number, number][] = [
  ["dryland/house-noah", 260, 790, 0.24, FAMILIES],
  ["dryland/tent", 420, 800, 0.22, FAMILIES + 6],
  ["dryland/cypress-b", 540, 790, 0.32, FAMILIES + 10],
  ["dryland/house-noah", 760, 805, 0.26, FAMILIES + 14],
  ["dryland/house-noah", 1060, 790, 0.22, FAMILIES + 20],
  ["dryland/tent", 1230, 812, 0.24, FAMILIES + 24],
  ["dryland/cypress-a", 1380, 800, 0.3, FAMILIES + 28],
  ["dryland/house-noah", 1560, 800, 0.25, FAMILIES + 32],
  ["dryland/tent", 1760, 810, 0.22, FAMILIES + 36],
  ["dryland/house-noah", 600, 860, 0.3, FAMILIES + 40],
  ["dryland/house-noah", 1440, 870, 0.3, FAMILIES + 44],
];

const PIP: [number, number] = [560, 985];

export const B1PeopleChoseWrong: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  const houses = ramp(f, 40, FAMILIES + 20);
  // the light: full, softening a little on 1.3, dim by "sad"
  const light = keys(f, [0, B13, B13 + 120, B14 + 20, SAD, END], [1, 1, 0.8, 0.75, 0.18, 0.18]);
  const dim = ramp(f, B14 + 10, SAD + 10);

  // Pip on 1.5
  const pipS = sp(f, B15 - 8, 12, 140);
  const zoom = keys(f, [0, B14, B15 - 10, END], [1.1, 1.16, 1.18, 1.28]);
  const cx = keys(f, [0, B14, B15 - 10, END], [760, 1120, 1000, 760]);
  const cy = keys(f, [0, B15 - 10, END], [640, 660, 700]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryLand houses housesOpacity={houses} />
        <GodLight f={f} k={light} x={960} />
        {HOMES.map(([n, x, y, s, at], i) => (
          <PopPiece key={i} name={n} x={x} y={y} s={s * popScale(f, at)} rotate={n.includes("cypress") ? wave(f, 150 + i * 9, 0.8, i) : 0} />
        ))}
        <WorldPiece name="plants/grass-2" x={620} y={1000} scale={0.7} rotate={wave(f, 80, 2)} />
        {pipS > 0.01 ? (
          <>
            <WorldPiece name="land/contact-shadow" x={PIP[0]} y={PIP[1] + 4} scale={0.6} opacity={0.4 * pipS} />
            <Pip
              x={PIP[0]}
              y={PIP[1] + (1 - pipS) * 60 + wave(f, 80, 1.5)}
              scale={0.85 * lerp(0.6, 1, pipS)}
              view="3q"
              expr="worried"
              mouth={mouth}
              headTilt={6 + wave(f, 90, 2)}
              wingL={keys(f, [B15, B15 + 30, B15 + 50], [10, 10, 70])}
              wingR={10 + wave(f, 60, 2)}
              blink={blinkAt(f, 80, 20)}
            />
          </>
        ) : null}
        <FieldNear />
      </Camera>
      <SoftDim k={dim} />
      <Vignette />
    </AbsoluteFill>
  );
};
