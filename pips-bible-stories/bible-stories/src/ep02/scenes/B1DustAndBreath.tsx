import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { PersonExpr } from "../../kit/ShouldersUpPerson";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lin, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, CoverBand, CUT_PX, Layer, LAND_BOUNDS, Person, Vignette } from "./common";

// Beat 1, dust and breath (1.1-1.4, Gen 2:4-7).
// 1.1 "no plants ... no rain, and no one to work the ground": the bare sandy land under a soft dawn sky, a slow drift.
// 1.2 "a mist went up from the earth": translucent mist bands rise and spread; the ground darkens a little (watered).
// 1.3 "God formed a man from the dust": Adam rises behind the earth mound, eyes closed. "He breathed into him the
//     breath of life": a warm, diffuse light pours down from above (God only as light: off-frame, no disc, no hot
//     spot, no ring behind his head); his eyes open on "breath" (waking) and fill with wonder on "living soul".
// 1.4 Pip pops up beside him (never in the light's centre): "He's alive! Hello there!"; Adam smiles at him.
//
// MODESTY / STAGING (shoulders fix): Adam reads as a whole person seen shoulders up: head, neck and both rounded
// shoulders visible. In FRONT of him a soft earth band (CoverBand) with a flat top just above his collarbone cut (so
// the straight cut never shows) runs well past both shoulders; the mound pieces sit lower in front of it for texture,
// and mist drifts in front of those.

const B = (id: string) => segById(id).startFrame - segById("1.1").startFrame;
const END = beatSpan("1").duration;
const B2 = B("1.2");
const B3 = B("1.3");
const B4 = B("1.4");

const ADAM = { x: 960, y: 800, s: 1.15 };
/** his collarbone cut (stage px) at rest; the earth band's flat top sits 9 px (x s) above it (shoulders fix) */
const CUT = ADAM.y + CUT_PX * ADAM.s;
const BAND_TOP = CUT - 9 * ADAM.s;
/** the mound pieces: pivot = bottom centre; nominal top = y - 182 * sy, the drawn dome starts ~35 px lower. Set low,
 *  in front of the band, so they give the earth its texture without rising over his shoulders. */
const MOUND_SY = 1.1;
const MOUND_SX = 2.0;
const MOUND_Y = CUT - 10 + 182 * MOUND_SY;
const PIP_AT: [number, number] = [1390, 880];

export const B1DustAndBreath: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  // ---- 1.2 mist (word "mist" @12, "watered the whole surface" @72-132)
  const mistUp = ramp(f, B2 + 8, B2 + 90, (t) => 1 - Math.pow(1 - t, 2));
  const mistSpread = lin(f, B2 + 60, END);
  const damp = ramp(f, B2 + 70, B2 + 150);

  // ---- 1.3 Adam is formed (@24 "formed", @38 "man"), breath (@124 "breathed", @163 "breath of life"), living (@245)
  const rise = sp(f, B3 + 22, 16, 60);
  const adamDy = (1 - rise) * 150;
  const adamO = ramp(f, B3 + 22, B3 + 52);
  const light = ramp(f, B3 + 112, B3 + 190, (t) => 1 - Math.pow(1 - t, 3));
  const breathe = 1 + 0.025 * Math.sin(f / 36);
  const living = B3 + 245;
  let expr: PersonExpr = "sleep";
  if (f >= B3 + 163) expr = "waking";
  if (f >= living - 4) expr = "wonder";
  if (f >= B4 + 34) expr = "smile";
  // gentle breathing lift once alive; turns his head to Pip on "Hello there"
  const tilt = f < B3 + 163 ? 4 : f < B4 + 30 ? wave(f, 120, 2) : keys(f, [B4 + 30, B4 + 44], [0, -7]);
  const breath = f >= B3 + 124 ? wave(f, 90, 2.5) * ramp(f, B3 + 124, B3 + 160) : 0;
  const blinkOk = f >= living + 20;

  // ---- 1.4 Pip pops up from behind the mound's right shoulder ("He's alive!" @0-10), waves "Hello there!" (@38)
  const pipPop = sp(f, B4 - 6, 10, 140, 0.7);
  const pipY = PIP_AT[1] + (1 - pipPop) * 180;
  const pipWave = f >= B4 + 36 ? 50 + Math.max(0, wave(f - B4 - 36, 14, 60)) : 20 + wave(f, 50, 3);
  const pip =
    f >= B4 - 6 ? (
      <Pip
        x={PIP_AT[0]}
        y={pipY + wave(f, 60, 2)}
        scale={0.8}
        view="3q"
        flipX
        expr={f < B4 + 36 ? "amazed" : "happy"}
        mouth={mouth}
        wingL={f < B4 + 30 ? keys(f, [B4 - 6, B4 + 4, B4 + 24, B4 + 30], [20, 120, 120, 20]) : 14 + wave(f, 50, 3)}
        wingR={pipWave}
        blink={blinkAt(f, 90, 20)}
        scarfAngle={10 + wave(f, 40, 4)}
      />
    ) : null;

  // ---- camera: a slow drift over the bare land (1.1), down to the mist (1.2), a gentle push in as he is formed and
  // breathes (<= 1.35), easing back right to take in Pip (1.4)
  const zoom = keys(f, [0, B2, B3, B3 + 60, B3 + 200, B4, END], [1.06, 1.1, 1.1, 1.18, 1.34, 1.34, 1.22]);
  const cx = keys(f, [0, B2, B3, B3 + 60, B4, END], [860, 1010, 960, 960, 960, 1090]);
  const cy = keys(f, [0, B2, B3, B3 + 60, B3 + 200, B4, END], [560, 590, 620, 660, 680, 680, 680]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  const mistA = (x0: number, y0: number, s: number, i: number, o: number) => (
    <WorldPiece
      name={i % 2 ? "garden/mist-b" : "garden/mist-a"}
      x={x0 + wave(f, 400 + i * 40, 30, i) + (i % 2 ? 1 : -1) * 120 * mistSpread}
      y={y0 + (1 - mistUp) * 90}
      scale={s}
      opacity={o * mistUp}
    />
  );

  return (
    <AbsoluteFill style={{ background: "#B79BC4" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <WorldPiece name="sky/dawn" />
        <WorldPiece name="sky/cloud-b" x={-200 + lin(f, 0, END) * 60} y={-40} opacity={0.8} />
        <WorldPiece name="land/mountains" />
        <WorldPiece name="garden/bare-land" />
        {/* the watered ground: a soft darker damp over the bare land as the mist waters it */}
        <Layer
          style={{
            left: -200,
            width: 2320,
            height: 1300,
            background: "linear-gradient(180deg, rgba(120,90,70,0) 0px, rgba(120,90,70,0) 600px, rgba(120,90,70,0.5) 760px, rgba(120,90,70,0.5) 1300px)",
            mixBlendMode: "multiply",
            opacity: 0.35 * damp,
          }}
        />
        {/* the light from above: diffuse, everywhere, pouring from off frame (no disc, nothing in the sky) */}
        <Layer
          style={{
            left: -200,
            top: -100,
            width: 2320,
            height: 1300,
            opacity: 0.85 * light,
            background:
              "linear-gradient(180deg, rgba(255,226,160,0.95) 0%, rgba(255,222,156,0.7) 30%, rgba(255,226,170,0.35) 60%, rgba(255,230,180,0.15) 100%)",
            mixBlendMode: "screen",
          }}
        />
        <Bloom x={960} y={-560} r={1500 * breathe} squashY={0.75} opacity={0.85 * light} inner="255,236,184" outer="255,206,130" />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1920,
            height: 1080,
            opacity: 0.24 * light,
            mixBlendMode: "screen",
            filter: "sepia(1) saturate(2.2) hue-rotate(-12deg) blur(8px)",
            WebkitMaskImage: "linear-gradient(180deg, black 0%, black 40%, transparent 85%)",
            maskImage: "linear-gradient(180deg, black 0%, black 40%, transparent 85%)",
          }}
        >
          <WorldPiece name="light/ray-fan" x={960} y={-420} scale={0.9} rotate={wave(f, 300, 3)} />
        </div>
        {/* far mist behind him */}
        {mistA(560, 760, 0.9, 0, 0.75)}
        {mistA(1450, 780, 0.9, 1, 0.7)}
        {/* Adam: shoulders up, through the clipped component, behind the mound */}
        {adamO > 0 ? (
          <Person
            who="adam"
            x={ADAM.x}
            y={ADAM.y + adamDy - breath}
            scale={ADAM.s}
            view="front"
            expr={expr}
            headTilt={tilt}
            blink={blinkOk && blinkAt(f, 110, 10)}
            opacity={adamO}
          />
        ) : null}
        {pip}
        {/* the earth in front: a flat-topped band at his collarbone, the mound pieces lower in front of it; mist */}
        <CoverBand x={ADAM.x} top={BAND_TOP} half={420} depth={500} fill="#B88E64" fill2="#AA7F57" hi="#C9A57A" bump={150} amp={6} round={230} seed={1} />
        <WorldPiece name="garden/earth-mound" x={ADAM.x} y={MOUND_Y} scale={MOUND_SY} scaleX={MOUND_SX / MOUND_SY} />
        <WorldPiece name="garden/earth-mound" x={1560} y={MOUND_Y + 40} scale={0.9} />
        <WorldPiece name="garden/earth-mound" x={330} y={MOUND_Y + 60} scale={0.8} />
        {mistA(760, 1000, 1.1, 2, 0.6)}
        {mistA(1300, 1050, 1.0, 3, 0.55)}
        {/* the light lying warm on the ground once he breathes */}
        <Bloom x={960} y={900} r={900} squashY={0.16} opacity={0.35 * light} inner="255,228,170" outer="255,200,130" />
      </Camera>
      <Vignette opacity={1 - 0.3 * light} />
    </AbsoluteFill>
  );
};
