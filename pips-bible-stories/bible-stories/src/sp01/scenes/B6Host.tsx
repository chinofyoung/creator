import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { blinkAt, keys, lerp, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt } from "../timeline";
import { Angel, clampCam, GloryLight, HillsBack, HillsideField, Host, LAND_BOUNDS, NightSky, Vignette } from "./common";
import { ANGEL, ANGEL_S, HUB_X, PIP_ROCK, Shepherds } from "./fieldCast";

// Beat 6, the heavenly host (6.1-6.3, Luke 2:13-14). The night field, the glory light and the angel stay.
// 6.1 "Then, all at once, a great crowd of angels from heaven was with the angel": the camera pulls back and the sky
// fills with many small glowing winged shapes (faceless), one after another. 6.2 "Glory to God in the highest, on earth
// peace, good will toward men.": they bob gently; the young shepherd lifts his hands, the boy points up, the elder
// lifts his free hand. 6.3 Pip (on his rock, at the side of the light): "Wow... so many angels, all praising God!".

const END = beatSpan("6").duration;
// segment starts (beat-relative): 6.1 0, 6.2 246, 6.3 468
// words: 6.1 once@38 crowd@83 angels@101 praising@182; 6.2 Glory@246 highest@292 peace@349 good will@378-388;
// 6.3 many@510 angels@522 praising@566 God@582
const HOST_AT = 40;
const S62 = 246;
const LIFT = 340; // "peace": the elder lifts his free hand higher
const S63 = 468;

export const B6Host: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const praise = ramp(f, S62 - 10, S62 + 14);
  const lift = f >= LIFT;

  const zoom = keys(f, [0, 30, 170, S62, S63 - 10, S63 + 30, END], [1.12, 1.12, 1.0, 1.0, 1.06, 1.36, 1.4]);
  const cx = keys(f, [0, 170, S63 - 10, S63 + 30, END], [900, 960, 900, 520, 500]);
  const cy = keys(f, [0, 170, S63 - 10, S63 + 30, END], [640, 540, 560, 700, 690]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  const wow = f >= S63;
  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <NightSky f={f} />
        <HillsBack />
        <GloryLight f={f} k={1} hubX={HUB_X} />
        <Host f={f} at={HOST_AT} spread={130} />
        <Angel x={ANGEL[0]} y={ANGEL[1]} s={ANGEL_S} f={f} />
        <HillsideField f={f} fire={0.5} />
        <Shepherds
          f={f}
          p={{
            expr: praise > 0.5 ? "happy" : "awe",
            elderArm: { shoulder: lerp(40, lift ? 140 : 100, praise) + wave(f, 60, 3 * praise), elbow: 20, hand: "open" },
            boyExpr: "awe",
            boyArm: { shoulder: 70 + 80 * praise, elbow: 10, hand: "point" },
            youngToAngel: true,
            youngExpr: "happy",
            youngArmL: { shoulder: 30 + 120 * praise + wave(f, 50, 4 * praise), elbow: 10, hand: "open" },
            youngArmR: { shoulder: -30 - 120 * praise - wave(f, 50, 4 * praise, 1), elbow: -10, hand: "open" },
          }}
        />
        <Pip
          x={PIP_ROCK[0]}
          y={PIP_ROCK[1] + wave(f, 70, 1.5) + (wow ? -Math.abs(Math.sin(((f - S63) * Math.PI) / 14)) * 10 * (1 - ramp(f, S63 + 40, S63 + 56)) : 0)}
          scale={0.42}
          view="3q"
          expr={wow && f < S63 + 90 ? "amazed" : "happy"}
          mouth={mouth}
          headTilt={wow ? -10 + wave(f, 60, 3) : -6 + wave(f, 80, 3)}
          wingL={wow ? keys(f, [S63, S63 + 10], [30, 120]) + wave(f, 12, 6) : 30 + wave(f, 50, 3)}
          wingR={wow ? keys(f, [S63, S63 + 10], [30, 120]) + wave(f, 12, 6, 1) : 30 + wave(f, 50, 3, 1)}
          blink={blinkAt(f, 97, 50)}
        />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
