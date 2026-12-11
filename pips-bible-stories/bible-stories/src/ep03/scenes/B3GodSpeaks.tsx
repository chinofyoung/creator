import React, { useContext } from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import type { CastWho } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lerp, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt } from "../timeline";
import { clampCam, DryLand, Fam, FieldNear, GodLight, LAND_BOUNDS, LIGHT_AT, ShortZoomCap, Vignette } from "./common";

// Beat 3, God speaks to Noah (3.1-3.3). Ep03KeyLight staging: God only as light. 3.1 "One day, God spoke to Noah":
// warm rays come down from above on "God" and pool around Noah, who looks up and listens (awe, open hand). 3.2 (the
// flood is only said, nothing is shown; no water, clear sky): Noah listens, nodding gently. 3.3 "But God had a plan to
// keep Noah and his family safe": the family pops in by the house on "family" and a soft warm glow settles over them on
// "safe". Pip stands between, BESIDE the light (never in it), amazed, then happy on "safe".

const END = beatSpan("3").duration;
// word frames (beat-relative): 3.1 God@34 spoke@43 Noah@60; 3.2 flood@153; 3.3 plan@269 family@324 safe@341
const GOD = 32;
const FAMILY = 322;
const SAFE = 339;
const NOAH: [number, number] = [LIGHT_AT[0], 960];
const PIP: [number, number] = [1235, 935];

const FAMILY_AT: [CastWho, number, number, number][] = [
  // [who, x, y, pop offset]
  ["shem-wife", 1390, 900, 0],
  ["shem", 1480, 905, 3],
  ["ham-wife", 1700, 900, 6],
  ["ham", 1790, 905, 9],
  ["japheth", 1420, 975, 12],
  ["noah-wife", 1560, 985, 15],
  ["japheth-wife", 1700, 975, 18],
];

export const B3GodSpeaks: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const light = ramp(f, GOD - 6, GOD + 40);
  const famGlow = ramp(f, SAFE - 6, SAFE + 30);
  const listening = f >= GOD + 6;
  const zoom = keys(f, [0, GOD, 200, FAMILY - 20, END], [1.02, 1.04, 1.16, 1.14, 1.04]);
  const cx = keys(f, [0, 200, FAMILY - 20, END], [980, 920, 960, 1100]);
  const cy = keys(f, [0, 200, END], [520, 600, 560]);
  const zoomCap = useContext(ShortZoomCap);
  const cam = clampCam(Math.min(zoomCap, zoom), Number.isFinite(zoomCap) ? 960 : cx, cy, LAND_BOUNDS);
  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryLand />
        <WorldPiece name="dryland/house-noah" x={1600} y={850} scale={0.75} />
        <WorldPiece name="dryland/cypress-a" x={240} y={840} scale={0.9} rotate={wave(f, 160, 0.8)} />
        <WorldPiece name="dryland/cypress-b" x={330} y={850} scale={0.8} rotate={wave(f, 170, 0.8, 1)} />
        <WorldPiece name="ark/plank-stack" x={470} y={960} scale={0.6} />
        <GodLight f={f} k={light} x={LIGHT_AT[0]} y={LIGHT_AT[1]} pool={[NOAH[0], 790]} poolScale={0.42} />
        <WorldPiece name="light/glow-disc" x={1610} y={780} scale={0.38 + wave(f, 120, 0.02)} opacity={0.6 * famGlow} />
        {FAMILY_AT.map(([who, x, y, d], i) => {
          const k = popScale(f, FAMILY + d);
          return k > 0.01 ? <Fam key={who} f={f} phase={i} who={who} x={x} y={y} scale={0.46 * k} view="3q" flipX expr={f >= SAFE ? "happy" : "calm"} /> : null;
        })}
        <WorldPiece name="land/contact-shadow" x={NOAH[0]} y={NOAH[1] + 4} scale={0.85} opacity={0.4} />
        <Fam
          f={f}
          who="noah"
          x={NOAH[0]}
          y={NOAH[1]}
          scale={0.85}
          view="3q"
          expr={!listening ? "calm" : f >= SAFE ? "happy" : f > 120 ? "calm" : "awe"}
          headTilt={listening ? -8 + wave(f, 70, 2.5) : 0}
          armL={{ shoulder: lerp(7, -25, ramp(f, GOD, GOD + 24)), elbow: lerp(-9, -55, ramp(f, GOD, GOD + 24)), hand: listening ? "open" : "rest" }}
        />
        <WorldPiece name="land/contact-shadow" x={PIP[0]} y={PIP[1] + 4} scale={0.4} opacity={0.4} />
        <Pip
          x={PIP[0]}
          y={PIP[1] + wave(f, 70, 1.5)}
          scale={0.42}
          view="3q"
          flipX
          expr={f >= SAFE ? "happy" : f >= GOD ? "amazed" : "neutral"}
          mouth={mouth}
          headTilt={f >= GOD && f < SAFE ? -6 : wave(f, 60, 3)}
          wingL={f >= SAFE ? 60 + wave(f, 16, 8) : 18}
          wingR={f >= SAFE ? 60 + wave(f, 16, 8, 1) : 18}
          blink={blinkAt(f, 90, 10)}
        />
        <FieldNear />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
