import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { ArkOnLand, arkBob, clampCam, deckSpot, FloatingArk, LiveSea, Rain, RainSky, SEA_ARK, Vignette } from "./common";

// Beat 3, "The rain comes" (3.1-3.6), Gen 7:10-20. Gentle, never scary: soft grey-blue clouds (never dark), light
// slanted paper rain, low rounded waves, no lightning. Nothing but the ark is ever on (or in) the water.
// Shot A (3.1-3.5): the closed ark on the bare field (no trees, no houses).
// 3.1 "After the seven days, the floodwaters came on the earth.": the sky turns to soft rain light, the cloud bank
//      slides in, the rain fades in; the calm sea starts rising from the bottom of the frame.
// 3.2 "It rained ... forty days and forty nights.": the water rises gently over the field; the far hills fade into
//      the rain haze.
// 3.3 Pip, on the deck under the eave: "Forty days and forty nights? That's a lot of rain!"
// 3.4 "The waters lifted up the ship, and the ship floated...": on "lifted" the ark rises and starts to bob (<= 2 deg).
// 3.5 Pip: "We're floating! Up and down, up and down...": the ark bobs up and down on each word.
// Shot B (3.6) "The whole world was covered with water, even the high mountains.": a wide calm sea, the ark small in
//      the middle; on "even the high mountains" the far soft peaks sink gently below the horizon.

const S0 = segById("3.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("3").duration;

export const B3RainComes: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const abs = seg.startFrame + frame;
  const mouth = mouthAt(seg, frame);
  const b2 = B("3.2");
  const b3 = B("3.3");
  const b4 = B("3.4");
  const b5 = B("3.5");
  const b6 = B("3.6");
  const rainK = keys(f, [0, 20, 100], [0, 0, 1]);
  const sky = keys(f, [0, 90], [0, 1]);
  const cover = keys(f, [0, 110], [0.68, 1]);

  if (f >= b6) return <Wide f={f - b6} abs={abs} />;

  // ---- the water rises (down: 900 = below the frame -> 0 = full sea), the ark lifts on "lifted" (3.4 @26)
  const LIFT_AT = b4 + 24;
  const down = keys(f, [0, 40, b2, b3 + 20], [900, 820, 520, 0]);
  const lifted = ramp(f, LIFT_AT, LIFT_AT + 40);
  const lift = 34 * lifted;
  const bob = lifted;
  // 3.5 "Up and down, up and down": extra rise on each "Up"/"up" (@43, @83), dip on "down" (@59, @103)
  const ud = f >= b5 ? keys(f - b5, [30, 43, 59, 72, 83, 103, 125], [0, 16, -8, 0, 16, -8, 0]) : 0;
  const [ax, ay, as] = SEA_ARK;
  const b = arkBob(f, bob);
  const deck = deckSpot(ax, ay - lift - ud + b.dy * as, as);

  let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let tilt: number | undefined = -12 + wave(f, 70, 2);
  let wingL = 10 + wave(f, 50, 3);
  let wingR = 10 + wave(f, 50, 3, 1);
  if (f >= b3 && f < b4) {
    expr = f < b3 + 70 ? "amazed" : "giggling";
    tilt = f < b3 + 70 ? -10 : wave(f, 16, 4);
  }
  if (f >= b4) {
    expr = "amazed";
    tilt = 0;
  }
  if (f >= b5) {
    expr = "happy";
    wingL = 60 + wave(f, 20, 25);
    wingR = 60 + wave(f, 20, 25, 1);
    tilt = wave(f, 20, 6);
  }

  // camera: wide as the rain begins, in on Pip for 3.3, back to the ark lifting, in again for "up and down"
  const zoom = keys(f, [0, b2, b3 - 6, b3 + 20, b4 - 10, b4 + 20, b5, b5 + 20, b6 - 20, b6], [1.02, 1.04, 1.06, 1.34, 1.34, 1.1, 1.1, 1.3, 1.26, 1.2]);
  const cx = keys(f, [0, b3 + 20, b4 + 20, b5 + 20, b6], [960, deck[0] + 140, 980, deck[0] + 160, deck[0] + 200]);
  const cy = keys(f, [0, b3 + 20, b4 + 20, b5 + 20, b6], [540, deck[1] + 40, 600, deck[1] + 60, deck[1] + 60]);
  const cam = clampCam(zoom, cx, cy);

  const arkNode =
    lifted <= 0 ? (
      <ArkOnLand x={ax} y={ay} scale={as} door={1} rampUp={1} seam={keys(f, [0, 60], [0.6, 0])} blocks={1 - ramp(f, b2 + 30, b2 + 80)} />
    ) : (
      <FloatingArk f={f} x={ax} y={ay - ud} s={as} bob={bob} lift={lift} ripple={lifted} />
    );

  return (
    <AbsoluteFill style={{ background: "#AFBCCD" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <RainSky f={abs} rain={sky} cover={cover} singles={1 - sky * 0.5} />
        <WorldPiece name="dryland/hills-far" opacity={1 - ramp(f, b2, b3 + 40)} />
        <WorldPiece name="dryland/field" />
        <Rain f={abs} k={rainK * 0.55} speed={0.9} />
        <LiveSea
          f={abs}
          down={down}
          between={
            <>
              {arkNode}
              <Pip
                x={deck[0]}
                y={deck[1] + wave(f, 70, 1.5)}
                scale={0.3}
                view="3q"
                expr={expr}
                mouth={mouth}
                headTilt={tilt}
                wingL={wingL}
                wingR={wingR}
                blink={blinkAt(f, 97, 12)}
                scarfAngle={8 + wave(f, 45, 4)}
              />
            </>
          }
        />
        <Rain f={abs + 17} k={rainK * 0.45} speed={1.15} />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};

/** 3.6: the wide calm sea; the ark small; the far peaks sink below the horizon on "even the high mountains". */
const Wide: React.FC<{ f: number; abs: number }> = ({ f, abs }) => {
  // 3.6 words: even@94 the@103 high@110 mountains@120
  const sink = ramp(f, 96, 175);
  const zoom = keys(f, [0, 195], [1.14, 1.0]);
  const cam = clampCam(zoom, 960, keys(f, [0, 195], [600, 540]));
  const s = 0.3;
  return (
    <AbsoluteFill style={{ background: "#AFBCCD" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <RainSky f={abs} rain={1} cover={1} singles={0.5} />
        <Rain f={abs} k={0.5} speed={0.9} />
        <LiveSea
          f={abs}
          behind={<WorldPiece name="ararat/peaks-far" y={170 * sink} opacity={0.85} />}
          between={<FloatingArk f={abs} x={960} y={880} s={s} />}
        />
        <Rain f={abs + 17} k={0.4} speed={1.15} />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
