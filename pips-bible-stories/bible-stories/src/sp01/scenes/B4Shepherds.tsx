import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { blinkAt, keys, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt } from "../timeline";
import { clampCam, HillsBack, HillsideField, LAND_BOUNDS, NightSky, Vignette } from "./common";
import { PIP_ROCK, Shepherds } from "./fieldCast";

// Beat 4, the shepherds (4.1-4.3, Luke 2:8). A quiet night field: the sheep resting by the fold wall, the campfire.
// 4.1 "Out in the fields nearby, there were shepherds, keeping watch by night over their flock.": the camera drifts from
// the sheep across to the three shepherds by the fire (the elder with his crook, the young shepherd, the boy).
// 4.2 "All night long, they took care of their sheep, and kept them safe.": the boy kneels and strokes his lamb, the
// young shepherd looks over the flock. 4.3 Pip (on a rock at the left): "It's so quiet out here...": a whisper, close.

const END = beatSpan("4").duration;
// segment starts (beat-relative): 4.1 0, 4.2 183, 4.3 321
// words: 4.1 fields@17 shepherds@70 watch@108 night@127 flock@156; 4.2 care@237 sheep@255 safe@296; 4.3 quiet@343
const S42 = 183;
const S43 = 321;

export const B4Shepherds: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const kneel = f >= S42 + 20;
  const stroke = kneel ? { shoulder: -50 + wave(f, 40, 10), elbow: -30, hand: "open" as const } : undefined;

  const zoom = keys(f, [0, 70, S42, S42 + 40, S43 - 10, S43 + 25, END], [1.25, 1.15, 1.12, 1.3, 1.3, 1.5, 1.52]);
  const cx = keys(f, [0, 80, S42, S42 + 40, S43 - 10, S43 + 25, END], [1450, 800, 760, 520, 520, 380, 370]);
  const cy = keys(f, [0, 80, S42 + 40, S43 + 25, END], [760, 760, 800, 800, 800]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  const whisper = f >= S43 && f < S43 + 40;
  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <NightSky f={f} />
        <HillsBack />
        <HillsideField f={f} />
        <Shepherds
          f={f}
          p={{
            expr: "calm",
            boyKneel: kneel,
            boyArm: stroke,
            boyExpr: kneel ? "happy" : "calm",
            youngExpr: f >= S42 ? "happy" : "calm",
            youngArmL: f >= S42 + 30 ? { shoulder: 70 + wave(f, 60, 6), elbow: 20, hand: "point" } : undefined,
            youngToAngel: f >= S42 + 20,
          }}
        />
        <Pip
          x={PIP_ROCK[0]}
          y={PIP_ROCK[1] + wave(f, 70, 1.5)}
          scale={0.42}
          view="3q"
          expr={f >= S43 ? "neutral" : "curious"}
          mouth={mouth}
          headTilt={f >= S43 ? 8 + wave(f, 90, 3) : wave(f, 80, 4)}
          wingL={14 + wave(f, 50, 2)}
          wingR={whisper ? keys(f, [S43, S43 + 6, S43 + 30, S43 + 40], [14, 100, 100, 14]) : 14 + wave(f, 50, 2, 1)}
          blink={blinkAt(f, 97, 50)}
        />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
