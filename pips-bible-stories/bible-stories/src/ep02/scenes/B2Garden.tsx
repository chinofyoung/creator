import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { PersonExpr } from "../../kit/ShouldersUpPerson";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lin, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, Garden, Hedge, LAND_BOUNDS, Person, Vignette } from "./common";

// Beat 2, the garden (2.1-2.5, Gen 2:8-14): the garden key shot (Ep02KeyGarden staging).
// 2.1 "God planted a garden in the east, in Eden": the bare land turns green and the trees spring up back to front,
//     then the flowers; "and He put the man there": Adam appears among the bushes at the left, full of wonder.
// 2.2 "trees ... pleasant to the sight, and good for food": a slow parallax drift across the fruit trees.
// 2.3 "In the middle were two special trees": in on the tree of life ("life"), across to the tree of knowledge.
// 2.4 "A river went out of Eden ... and it split into four rivers": wide again; the river runs down from the
//     horizon and parts into four streams as it reaches the front.
// 2.5 Pip flies in along the river: "Wow! It's the most beautiful garden ever!"

const B = (id: string) => segById(id).startFrame - segById("2.1").startFrame;
const END = beatSpan("2").duration;
const B2 = B("2.2");
const B3 = B("2.3");
const B4 = B("2.4");
const B5 = B("2.5");

// 2.1 word frames: "planted" @22, "garden" @38, "Eden" @89, "put the man there" @128-146
const GROW: Record<string, number> = {
  b0: 24,
  b1: 28,
  b2: 32,
  life: 38,
  know: 46,
  f0: 54,
  f1: 58,
};
const ADAM = { x: 470, y: 905, s: 0.6 };
const PIP_HOVER: [number, number] = [975, 470];

export const B2Garden: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  // bare land -> garden (continuity from beat 1), dawn -> day
  const green = ramp(f, 14, 44);
  const growAt = (k: string) => (k in GROW ? GROW[k] : k.startsWith("p") ? 62 + Number(k.slice(1)) * 4 : undefined);
  // the river flows down on "A river went out of Eden" (@7-71) and splits on "split into four" (@108-144)
  const flow = keys(f, [B4 + 6, B4 + 80, B4 + 108, B4 + 150], [0, 0.42, 0.5, 1]);

  // Adam: put there on "put the man there" (@128); wonder, then a smile as the garden fills
  const adamO = ramp(f, 126, 146);
  const adamDy = (1 - ramp(f, 126, 150, (t) => 1 - Math.pow(1 - t, 2))) * 40;
  const adamExpr: PersonExpr = f < B3 ? "wonder" : f < B5 ? "smile" : "wonder";

  // ---- Pip flies in along the river on "Wow!" and hovers beside the middle trees (never in a glow)
  let pip: React.ReactNode = null;
  if (f >= B5 - 20) {
    const t = ramp(f, B5 - 20, B5 + 20, (x) => 1 - Math.pow(1 - x, 2));
    const flying = t < 1;
    const [px, py] = qbez(t, [1500, 1150], [1000, 800], PIP_HOVER);
    pip = (
      <Pip
        x={px}
        y={py + (flying ? 0 : wave(f, 40, 6))}
        scale={0.55}
        view={flying ? "side" : "3q"}
        flipX={flying}
        expr={f < B5 + 30 ? "amazed" : "happy"}
        mouth={mouth}
        wingL={flap(f, flying ? 7 : 14, 40, 140)}
        wingR={flap(f, flying ? 7 : 14, 50, 140, 0.5)}
        feet="tuck"
        blink={!flying && blinkAt(f, 90, 30)}
        scarfAngle={30 + wave(f, 10, 10)}
      />
    );
  }

  // ---- camera: wide while it grows; drift across the fruit trees (2.2); the tree of life ("life" @113), the tree of
  // knowledge ("knowledge" @175) (2.3); wide and down to the river (2.4); follow Pip (2.5). Zoom <= 1.35.
  const k = [0, B2 - 10, B2 + 120, B3 + 20, B3 + 110, B3 + 150, B3 + 200, B4 + 10, B4 + 60, B5, B5 + 40, END];
  const zoom = keys(f, k, [1.0, 1.04, 1.16, 1.12, 1.32, 1.32, 1.32, 1.3, 1.04, 1.02, 1.12, 1.1]);
  const cx = keys(f, k, [960, 960, 1500, 980, 700, 700, 1250, 1250, 960, 960, 1060, 1000]);
  const cy = keys(f, k, [540, 540, 560, 540, 500, 500, 500, 500, 600, 600, 580, 580]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        {green < 1 ? (
          <>
            <WorldPiece name="sky/dawn" />
            <WorldPiece name="land/mountains" />
            <WorldPiece name="garden/bare-land" />
          </>
        ) : null}
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, opacity: green }}>
          <Garden
            f={f}
            flow={flow}
            growAt={growAt}
            front={
              <>
                {adamO > 0 ? (
                  <Person
                    who="adam"
                    x={ADAM.x}
                    y={ADAM.y + adamDy}
                    scale={ADAM.s}
                    view="3q"
                    expr={adamExpr}
                    headTilt={wave(f, 120, 4)}
                    blink={blinkAt(f, 110, 10)}
                    opacity={adamO}
                  />
                ) : null}
                <Hedge x={ADAM.x} y={ADAM.y} s={ADAM.s} f={f} />
                {pip}
              </>
            }
          />
        </div>
        {/* a few garden birds once it is grown */}
        {f > 70 ? (
          <>
            <WorldPiece name={`birds/coral-${Math.floor(f / 6) % 2 ? "a" : "b"}`} x={300 + wave(f, 400, 60)} y={220 + wave(f, 50, 8)} scale={0.6} rotate={-8} />
            <WorldPiece name={`birds/gold-${Math.floor((f + 3) / 6) % 2 ? "a" : "b"}`} x={1500 + wave(f, 380, 50, 1)} y={180 + wave(f, 46, 8, 1)} scale={0.5} rotate={-6} flipX />
          </>
        ) : null}
        <WorldPiece name="light/light-sweep" x={-800 + lin(f, B5 + 10, B5 + 110) * 3500} y={540} opacity={0.22 * Math.sin(Math.PI * lin(f, B5 + 10, B5 + 110))} />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
