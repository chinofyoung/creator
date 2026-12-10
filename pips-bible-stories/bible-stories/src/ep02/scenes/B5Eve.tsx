import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Piece } from "../../kit/Piece";
import { Pip } from "../../kit/Pip";
import { PersonExpr } from "../../kit/ShouldersUpPerson";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lin, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, Daisies, Dusk, FrontFoliage, GardenSky, Hedge, LAND_BOUNDS, Person, Tree, Vignette } from "./common";

// Beat 5, Eve (5.1-5.4, Gen 2:21-23). The Ep01 Adam-and-Eve key-shot staging, in the garden.
// 5.1 "So God caused the man to fall into a deep sleep.": warm dusk; Adam's eyes close, head resting; a slow push in.
// 5.2 "Then God made a woman": a soft light glows at his side (God only as light, never a figure) and Eve appears in
//     it on "woman"; the dusk lifts to a warm morning. "and brought her to the man": he wakes.
// 5.3 "The man was so glad!": they turn to each other and smile; the quote ("bone of my bones") over the two-shot.
// 5.4 Pip flutters in at the right (beside them, not between them, not in the light): "Now he's not alone anymore!"
// Modesty: both only through <ShouldersUpPerson>; a Hedge (backing band + low leaf row) in front of each cut line, so
// the neck and both shoulders read; the Ep01 foliage row sits lower still, filling the bottom of the frame.

const B = (id: string) => segById(id).startFrame - segById("5.1").startFrame;
const END = beatSpan("5").duration;
const B2 = B("5.2");
const B3 = B("5.3");
const B4 = B("5.4");

const ADAM = { x: 760, y: 730 };
const EVE = { x: 1170, y: 736 };
const PIP_AT: [number, number] = [1560, 470];

const DAISIES: [number, number, number, "white" | "pink"][] = [
  [860, 1040, 1.3, "white"],
  [1150, 1060, 1.2, "pink"],
  [520, 1060, 1.2, "pink"],
  [1480, 1040, 1.1, "white"],
];

export const B5Eve: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  // dusk: already soft from 4.5, deepens as he sleeps (5.1), lifts to morning as Eve is made (5.2)
  const dusk = keys(f, [0, 40, B2 + 20, B2 + 80], [0.35, 1, 1, 0]);
  const morning = ramp(f, B2 + 30, B2 + 90) * (1 - ramp(f, B3 + 100, B3 + 220)) * 0.8;

  // Adam: falls asleep ("deep sleep" @86-101), wakes on "brought her to the man" (@65-91), glad (5.3 @43)
  let adamExpr: PersonExpr = "calm";
  if (f >= 60) adamExpr = "sleep";
  if (f >= B2 + 66) adamExpr = "waking";
  if (f >= B2 + 92) adamExpr = "wonder";
  if (f >= B3 + 40) adamExpr = "smile";
  const adamTilt = f < 60 ? 0 : f < B2 + 66 ? keys(f, [60, 90], [0, 9]) : keys(f, [B2 + 66, B2 + 100, B3 + 40, B3 + 60], [9, 2, 2, 7]);

  // Eve: the light gathers ("God made" @17-26), she appears in it on "woman" (@36), turns to him and smiles (5.3)
  const glow = keys(f, [B2 + 10, B2 + 34, B2 + 70, B2 + 120], [0, 1, 1, 0]);
  const eveO = ramp(f, B2 + 34, B2 + 54);
  const eveDy = (1 - sp(f, B2 + 34, 14, 90)) * 60;
  let eveExpr: PersonExpr = "wonder";
  if (f >= B3 + 44) eveExpr = "smile";
  const eveTilt = f < B3 + 40 ? -2 + wave(f, 110, 3) : keys(f, [B3 + 40, B3 + 60], [-2, -7]);

  // a butterfly between them on "so glad"
  const flyT = ramp(f, B3 + 40, B3 + 110, (x) => 1 - Math.pow(1 - x, 2));
  const [bx, by] = qbez(flyT, [2050, 420], [1500, 300], [965, 420]);

  // ---- Pip flutters in at the right (5.4 "Now he's not alone anymore!")
  let pip: React.ReactNode = null;
  if (f >= B4 - 26) {
    const t = ramp(f, B4 - 26, B4 + 4, (x) => 1 - Math.pow(1 - x, 2));
    const [px, py] = qbez(t, [2150, 300], [1800, 380], PIP_AT);
    const hover = t >= 1;
    pip = (
      <Pip
        x={px}
        y={py + (hover ? wave(f, 40, 6) : 0)}
        scale={0.75}
        view={hover ? "3q" : "side"}
        flipX
        expr="happy"
        mouth={mouth}
        wingL={flap(f, hover ? 14 : 7, 40, 140)}
        wingR={flap(f, hover ? 14 : 7, 50, 140, 0.5)}
        feet="tuck"
        blink={hover && blinkAt(f, 90, 30)}
        scarfAngle={30 + wave(f, 10, 10)}
      />
    );
  }

  // ---- camera: in on Adam as he sleeps (5.1); out to the two-shot as she appears (5.2); a gentle push in on the
  // smile (5.3); ease out right for Pip (5.4). Zoom <= 1.4.
  const k = [0, B2 - 4, B2 + 60, B3 + 30, B3 + 200, B4, END];
  const zoom = keys(f, k, [1.2, 1.36, 1.1, 1.12, 1.3, 1.28, 1.14]);
  const cx = keys(f, k, [800, 780, 965, 965, 965, 1000, 1080]);
  const cy = keys(f, k, [580, 600, 560, 560, 580, 570, 540]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <GardenSky f={f} />
        <WorldPiece name="sky/stars" opacity={0.4 * dusk} />
        <WorldPiece name="garden/ground" />
        <Tree kind="fruit-tree-c" x={260} y={760} scale={0.6} f={f} phase={3} />
        <Tree kind="tree-life" x={420} y={800} scale={0.7} f={f} phase={1} />
        <Tree kind="fruit-tree-b" x={1660} y={760} scale={0.55} f={f} phase={4} />
        <Tree kind="fruit-tree-a" x={1820} y={820} scale={0.7} f={f} phase={6} />
        {/* the light where Eve is made: only light, never a figure */}
        <Bloom x={EVE.x} y={600} r={520} squashY={0.85} opacity={0.85 * glow} inner="255,248,228" outer="255,220,160" />
        <Bloom x={EVE.x} y={590} r={260} squashY={0.9} opacity={0.9 * glow} inner="255,252,238" outer="255,232,186" />
        <Person who="adam" x={ADAM.x} y={ADAM.y} view="3q" expr={adamExpr} headTilt={adamTilt} blink={adamExpr !== "sleep" && blinkAt(f, 110, 10)} />
        {eveO > 0 ? (
          <Person
            who="eve"
            x={EVE.x}
            y={EVE.y + eveDy}
            view="3q"
            flipX
            expr={eveExpr}
            headTilt={eveTilt}
            blink={blinkAt(f, 124, 60)}
            opacity={eveO}
          />
        ) : null}
        {flyT > 0 ? (
          <Piece
            name="people-props/butterfly"
            x={bx + (flyT >= 1 ? wave(f, 90, 14) : 0)}
            y={by + wave(f, 36, 10)}
            rotate={12 + wave(f, 50, 6)}
            scale={0.9}
            scaleX={0.55 + 0.45 * Math.abs(Math.cos(f / 3))}
          />
        ) : null}
        <Hedge x={ADAM.x} y={ADAM.y} f={f} />
        <Hedge x={EVE.x} y={EVE.y} f={f} flip phase={2} />
        <FrontFoliage f={f} dy={110} />
        <Daisies f={f} list={DAISIES} />
        {pip}
        {/* warm morning wash once she is made */}
        <div
          style={{
            position: "absolute",
            left: -100,
            top: -100,
            width: 2120,
            height: 1300,
            background: "radial-gradient(circle at 960px 200px, rgba(255,201,138,0.5) 0px, rgba(255,201,138,0) 1300px)",
            mixBlendMode: "soft-light",
            opacity: morning,
          }}
        />
        <WorldPiece name="light/light-sweep" x={-800 + lin(f, B3 + 30, B3 + 130) * 3500} y={540} opacity={0.2 * Math.sin(Math.PI * lin(f, B3 + 30, B3 + 130))} />
      </Camera>
      <Dusk e={dusk} />
      <Vignette />
    </AbsoluteFill>
  );
};
