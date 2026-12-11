import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { blinkAt, keys, popScale, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { arkBob, clampCam, deckSpot, FloatingArk, Hold, InsideFamily, LiveSea, NightLayer, NightSky, PopPiece, Rain, RainSky, SEA_ARK, SoftIn, INSIDE_BOUNDS, Vignette } from "./common";

// Beat 4, "Safe inside" (4.1-4.5), Gen 7:24 / 6:21.
// Shot A, outside (4.1-4.2): the ark riding gentle waves in light rain while day turns to night and back twice
//      ("a long, long time: one hundred fifty days"). Night is the plain deep-blue sky (no stars, no moon); the
//      cabin windows glow warm. 4.2 Pip, under the eave by daylight: "A hundred and fifty days? That's about five
//      whole months!" (wings up on "five").
// Shot B, inside (4.3-4.5): the cosy lamplit cut-away. 4.3 "But inside the ark, Noah's family and all the animals
//      were dry and safe.": wide, easing to the family, who smile on "dry and safe". 4.4 "They had the food Noah had
//      gathered...": the camera drifts over the food (a basket, sacks and hay pop on "food", "family", "animals").
// 4.5 Pip on his beam (far left; the lamp is far right): "Listen... pitter, patter... Rain on the roof!": a wing to his
//      ear, his head bobbing to each "pitter, patter", looking up at the ceiling.

const S0 = segById("4.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("4").duration;

export const B4SafeInside: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const abs = seg.startFrame + frame;
  const mouth = mouthAt(seg, frame);
  const b3 = B("4.3");
  if (f >= b3) return <Inside f={f} abs={abs} mouth={mouth} />;
  return <Outside f={f} abs={abs} mouth={mouth} />;
};

const Outside: React.FC<{ f: number; abs: number; mouth: number }> = ({ f, abs, mouth }) => {
  const b2 = B("4.2");
  // two slow day -> night -> day cycles over 4.1 (night = plain deep blue)
  const night = keys(f, [0, 24, 52, 78, 104, 122, 150, 172, 198], [0, 0, 1, 1, 0, 0, 1, 1, 0]);
  const [ax, ay, as] = SEA_ARK;
  const b = arkBob(abs, 1);
  const deck = deckSpot(ax, ay + b.dy * as, as);
  // "five" (4.2 @94)
  const five = f >= b2 + 90;
  const wing = five ? keys(f, [b2 + 90, b2 + 98], [12, 120]) + wave(f, 12, 6) : 12 + wave(f, 50, 3);
  const zoom = keys(f, [0, 190, b2, b2 + 30, END], [1.0, 1.08, 1.12, 1.36, 1.38]);
  const cx = keys(f, [0, 190, b2 + 30], [980, 980, deck[0] + 150]);
  const cy = keys(f, [0, 190, b2 + 30], [560, 560, deck[1] + 50]);
  const cam = clampCam(zoom, cx, cy);
  return (
    <AbsoluteFill style={{ background: "#AFBCCD" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <RainSky f={abs} rain={1} cover={1} singles={0.5} />
        <NightSky k={night} />
        <NightLayer k={night}>
          <Rain f={abs} k={0.45} speed={0.9} />
          <LiveSea
            f={abs}
            between={
              <>
                <FloatingArk f={abs} x={ax} y={ay} s={as} />
                <Pip
                  x={deck[0]}
                  y={deck[1] + wave(f, 70, 1.5)}
                  scale={0.3}
                  view="3q"
                  expr={f >= b2 ? (five ? "amazed" : "curious") : "happy"}
                  mouth={mouth}
                  headTilt={f >= b2 && !five ? 10 : wave(f, 80, 3)}
                  wingL={wing}
                  wingR={five ? wing : 12 + wave(f, 50, 3, 1)}
                  blink={blinkAt(f, 97, 50)}
                  scarfAngle={8 + wave(f, 45, 4)}
                />
              </>
            }
          />
          <Rain f={abs + 17} k={0.35} speed={1.15} />
        </NightLayer>
        {/* the lit windows stay warm at night (unfiltered, riding with the ark) */}
        {night > 0.01 ? (
          <Frame x={ax} y={ay + b.dy * as} scale={as} rotate={b.rock}>
            <WorldPiece name="afloat/windows-lit" opacity={night} />
          </Frame>
        ) : null}
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};

const Inside: React.FC<{ f: number; abs: number; mouth: number }> = ({ f, abs, mouth }) => {
  const b3 = B("4.3");
  const b4 = B("4.4");
  const b5 = B("4.5");
  const g = f - b3;
  const safe = f >= b3 + 128; // "dry and safe" (@132-158)
  // 4.4 pops: "food" @24, "family" @84, "animals" @142
  const pFood = popScale(f, b4 + 22);
  const pFam = popScale(f, b4 + 82);
  const pAnimals = popScale(f, b4 + 140);

  // 4.5 Pip: wing to his ear, head bobbing on "pitter, patter, pitter, patter" (@31, 42, 57, 68), looking up on "roof"
  const listen = f >= b5;
  const beats = [31, 42, 57, 68].map((w) => b5 + w);
  const nod = listen ? beats.reduce((a, t) => a + (f >= t && f < t + 9 ? Math.sin(((f - t) * Math.PI) / 9) * 7 : 0), 0) : 0;
  const up = f >= b5 + 94;

  const zoom = keys(f, [b3, b3 + 150, b4, b4 + 40, b4 + 110, b5 - 10, b5 + 20, END], [1.0, 1.12, 1.14, 1.3, 1.28, 1.2, 1.4, 1.42]);
  const cx = keys(f, [b3, b3 + 150, b4 + 40, b4 + 110, b5 - 10, b5 + 20, END], [960, 960, 1380, 1180, 900, 470, 460]);
  const cy = keys(f, [b3, b3 + 150, b4 + 40, b4 + 110, b5 - 10, b5 + 20, END], [540, 600, 420, 640, 560, 430, 410]);
  const cam = clampCam(zoom, cx, cy, INSIDE_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#7A5235" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <Hold
          f={abs}
          familyNode={<InsideFamily f={abs} expr={(_w, base) => (safe ? "happy" : base)} />}
        >
          <Pip
            x={330}
            y={520}
            scale={0.42}
            view="3q"
            expr={listen ? (up ? "amazed" : "happy") : "curious"}
            mouth={mouth}
            headTilt={listen ? (up ? -14 : 8 + nod) : wave(f, 80, 3)}
            wingL={listen && !up ? 12 + wave(f, 50, 3) : 12 + wave(f, 50, 3)}
            wingR={listen && f < b5 + 90 ? keys(f, [b5, b5 + 8], [12, 110]) : up ? 50 + wave(f, 14, 6) : 12 + wave(f, 50, 3, 1)}
            blink={blinkAt(f, 97, 8)}
            scarfAngle={8 + wave(f, 45, 4)}
          />
          {/* 4.4: the food Noah gathered */}
          <PopPiece name="food/basket-grain" x={1430} y={330} s={0.5 * pFood} />
          <PopPiece name="food/basket-fruit" x={460} y={700} s={0.45 * pFam} />
          <PopPiece name="food/hay" x={1250} y={1040} s={0.5 * pAnimals} />
        </Hold>
      </Camera>
      <Vignette />
      <SoftIn f={g} />
    </AbsoluteFill>
  );
};
