import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { CAST_GRIP_Y, CAST_LF, CAST_LU, CAST_SHOULDERS, CastArm } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { UNIT } from "../../kit/pieces";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, keys, lerp, popScale, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, DryLand, Fam, FieldNear, GodLight, LAND_BOUNDS, PopPiece, stepBob, Vignette } from "./common";

// Beat 4, make a ship (4.1-4.5).
// Shot A (4.1-4.3), the gopher wood: a row of cypress trees; God's words come as a soft light from above (4.1 "God
//   said"), fading as Noah gets to work. On "gopher wood" a log pile and planks pop up by the trees. 4.2 Pip hops up on
//   the plank stack: "A ship? You mean a really big boat?" (amazed on "big"). 4.3 on "the ark" a paper plan of the ark
//   (the dashed outline) pops up behind Noah, and Pip and Noah look at it happily.
// Shot B (4.4-4.5), the pitch: a plank across two stumps. On "seal it" Noah dips the brush in the pitch pot and brushes
//   the plank along its length ("inside and outside"); the glossy pitch follows the brush. 4.5 "Pitch is thick and
//   sticky": Pip pokes it with a wing tip, it sticks a moment (wobble), he giggles. "It keeps the water out." (no water).

const B = (id: string) => segById(id).startFrame - segById("4.1").startFrame;
const END = beatSpan("4").duration;
// word frames (beat-relative): 4.1 God@0 Make@36 ship@53 gopher@72 wood@84; 4.2 ship?@115 really@168 big@180 boat@189;
// 4.3 Yes@215 Pip@233 Today@258 ark@333; 4.4 God@371 rooms@445 seal@503 inside@517 outside@549 pitch@580;
// 4.5 Pitch@618 thick@644 sticky@668 keeps@704 water@719 out@731
const GOPHER = 70;
const B42 = B("4.2");
const BIG = 178;
const B43 = B("4.3");
const ARK = 330;
const B44 = B("4.4");
const DIP = 470;
const BRUSH0 = 500;
const BRUSH1 = 600;
const B45 = B("4.5");
const POKE = 662;

// ---------------------------------------------------------------- shot A
const TREES: [string, number, number, number][] = [
  ["dryland/cypress-a", 150, 840, 0.95],
  ["dryland/cypress-b", 260, 850, 0.9],
  ["dryland/cypress-a", 370, 835, 0.85],
  ["dryland/cypress-b", 470, 848, 0.8],
];
const STACK: [number, number] = [1330, 990];
const STACK_S = 0.85;
const STACK_TOP = STACK[1] - 200 * STACK_S + 6; // the stack piece is ~200 px tall above its base at scale 1
const NOAH_A: [number, number] = [930, 1000];

// ---------------------------------------------------------------- shot B
const NOAH_S = 1.0;
const NOAH_Y = 930;
/** the grip point (stage px) of a 3q arm of a person at (x, y, s), for laying the brush on the plank */
function gripOf(side: "L" | "R", x: number, y: number, s: number, a: CastArm): [number, number] {
  const [sx, sy] = CAST_SHOULDERS["3q"][side];
  const r1 = (a.shoulder * Math.PI) / 180;
  const r2 = ((a.shoulder + a.elbow + (a.wrist ?? 0)) * Math.PI) / 180;
  const ex = sx - CAST_LU * Math.sin(r1);
  const ey = sy + CAST_LU * Math.cos(r1);
  const L = CAST_LF + CAST_GRIP_Y;
  return [x + (ex - L * Math.sin(r2)) * UNIT * s, y + (ey + L * Math.cos(r2)) * UNIT * s];
}
const BRUSH_ARM = (k: number): CastArm => ({ shoulder: lerp(-50, -78, k), elbow: lerp(-30, -18, k), hand: "grip" });
const BRUSH_DROP = 118; // grip -> bristle tip, px at scale 1 (ark/pitch-brush held upright)
const NOAH_X0 = 520;
const NOAH_X1 = 820;
const PLANK_S = 1.7;
const PLANK_HALF = (654 / 4) * PLANK_S; // plank half-length (px)
const TIP0 = (() => {
  const g = gripOf("R", NOAH_X0, NOAH_Y, NOAH_S, BRUSH_ARM(0.5));
  return [g[0], g[1] + BRUSH_DROP * NOAH_S] as [number, number];
})();
const PLANK_Y = TIP0[1] + 8;
const PLANK_X0 = TIP0[0] - 20; // left end of the plank (where the brushing starts)
const PLANK_CX = PLANK_X0 + PLANK_HALF;
const POT: [number, number] = [PLANK_X0 - 70, PLANK_Y + 120];

export const B4MakeAShip: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  if (f < B44) {
    const light = ramp(f, -4, 20) * (1 - ramp(f, 90, 150));
    const logs = popScale(f, GOPHER);
    const planks = popScale(f, GOPHER + 8);
    const stack = popScale(f, GOPHER + 14);
    const plan = sp(f, ARK - 4, 12, 110);
    // Pip: flies in on 4.2 and lands on the stack
    const pipIn = ramp(f, B42 - 14, B42 + 8, (x) => 1 - Math.pow(1 - x, 2));
    const [px, py] = qbez(pipIn, [2050, 420], [1700, 450], [STACK[0], STACK_TOP]);
    const landed = pipIn >= 1;
    const amazed = f >= BIG && f < B43 + 20;
    const zoom = keys(f, [0, GOPHER, B42, B43, END], [1.05, 1.1, 1.12, 1.08, 1.04]);
    const cx = keys(f, [0, GOPHER, B42 + 20, B43 + 40, ARK + 30], [700, 760, 1000, 1000, 900]);
    const cy = keys(f, [0, B42, ARK, B44], [600, 640, 600, 580]);
    const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);
    return (
      <AbsoluteFill style={{ background: "#9CC3E0" }}>
        <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
          <DryLand />
          <GodLight f={f} k={light} x={760} />
          {plan > 0.01 ? (
            <WorldPiece name="measure/ark-outline" x={520} y={790 + (1 - plan) * 40} scale={1.15 * lerp(0.7, 1, plan)} opacity={Math.min(1, plan) * 0.9} />
          ) : null}
          {TREES.map(([n, x, y, s], i) => (
            <WorldPiece key={i} name={n} x={x} y={y} scale={s} rotate={wave(f, 150 + i * 11, 0.9, i)} />
          ))}
          {logs > 0.01 ? <PopPiece name="dryland/log-pile" x={420} y={960} s={0.95 * logs} /> : null}
          {planks > 0.01 ? <PopPiece name="ark/plank" x={640} y={1010} s={1.1 * planks} rotate={-3} /> : null}
          {planks > 0.01 ? <PopPiece name="ark/saw" x={590} y={940} s={0.7 * planks} rotate={-8} /> : null}
          {stack > 0.01 ? <PopPiece name="ark/plank-stack" x={STACK[0]} y={STACK[1]} s={STACK_S * stack} /> : null}
          <WorldPiece name="land/contact-shadow" x={NOAH_A[0]} y={NOAH_A[1] + 4} scale={0.8} opacity={0.4} />
          <Fam
            f={f}
            who="noah"
            x={NOAH_A[0]}
            y={NOAH_A[1]}
            scale={0.8}
            view="3q"
            flipX={f >= ARK - 10 || f < GOPHER - 6}
            expr={f < 60 ? "awe" : f >= ARK ? "happy" : "talk"}
            headTilt={f < 60 ? -8 : undefined}
            armL={f >= GOPHER && f < B42 ? { shoulder: -40, elbow: -50, hand: "point" } : undefined}
          />
          {f >= B42 - 14 ? (
            <Pip
              x={px}
              y={py + (landed ? wave(f, 70, 1.5) - (amazed ? Math.abs(Math.sin(((f - BIG) * Math.PI) / 12)) * 12 : 0) : 0)}
              scale={0.55}
              view={landed ? "3q" : "side"}
              flipX
              expr={amazed ? "amazed" : f >= ARK ? "happy" : "curious"}
              mouth={mouth}
              feet={landed ? "stand" : "tuck"}
              headTilt={landed && !amazed ? 8 + wave(f, 60, 2) : undefined}
              wingL={landed ? (amazed ? 120 + wave(f, 10, 8) : 14) : 25 + Math.abs(wave(f, 7, 110))}
              wingR={landed ? (amazed ? 120 + wave(f, 10, 8, 1) : 14) : 25 + Math.abs(wave(f, 7, 110, 0.6))}
              blink={blinkAt(f, 90, 5)}
            />
          ) : null}
          <FieldNear />
        </Camera>
        <Vignette />
      </AbsoluteFill>
    );
  }

  // ---------------------------------------------------------------- shot B: the pitch
  // Noah: dip in the pot (DIP), then brush along the plank (BRUSH0 -> BRUSH1) with small back-and-forth strokes
  const along = ramp(f, BRUSH0, BRUSH1, (x) => x);
  const stroke = f >= BRUSH0 && f < BRUSH1 ? 0.5 + 0.5 * Math.sin((f - BRUSH0) / 3.2) : 0.5;
  const dip = f >= DIP - 10 && f < BRUSH0 ? Math.sin(((f - DIP + 10) / (BRUSH0 - DIP + 10)) * Math.PI) : 0;
  const nx = lerp(NOAH_X0, NOAH_X1, along) + (f >= BRUSH0 && f < BRUSH1 ? stepBob(f, 14, 0) : 0);
  const arm: CastArm = dip > 0 ? { shoulder: lerp(-50, -10, dip), elbow: lerp(-30, -10, dip), hand: "grip" } : BRUSH_ARM(stroke);
  // the pitch follows the furthest point the brush has reached
  const reach = f < BRUSH0 ? 0 : Math.max(0, Math.min(PLANK_HALF * 2, lerp(0, PLANK_HALF * 2 + 40, along) + (stroke - 0.5) * 20));
  const coat = f < BRUSH0 ? 0 : reach;
  const pipS = sp(f, B45 - 10, 12, 140);
  const poke = f >= POKE ? Math.sin(Math.min(1, (f - POKE) / 26) * Math.PI) : 0;
  const stuck = f >= POKE + 10 && f < POKE + 34 ? wave(f, 6, 6) : 0;
  const PIP: [number, number] = [PLANK_X0 + PLANK_HALF * 2 + 110, PLANK_Y + 95];
  const zoom = keys(f, [B44, BRUSH0, B45, END], [1.08, 1.12, 1.14, 1.17]);
  const cx = keys(f, [B44, BRUSH0, BRUSH1, B45 + 20, END], [760, 800, 940, 1040, 1060]);
  const cy = keys(f, [B44, END], [640, 660]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);
  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryLand />
        <WorldPiece name="dryland/cypress-a" x={1600} y={830} scale={0.8} rotate={wave(f, 160, 0.8)} />
        <WorldPiece name="dryland/log-pile" x={1450} y={900} scale={0.8} />
        <WorldPiece name="ark/plank-stack" x={240} y={930} scale={0.8} />
        {/* two stumps hold the plank */}
        <WorldPiece name="dryland/stump" x={PLANK_X0 + 70} y={PLANK_Y + 100} scale={0.75} />
        <WorldPiece name="dryland/stump" x={PLANK_X0 + PLANK_HALF * 2 - 70} y={PLANK_Y + 100} scale={0.75} />
        <WorldPiece name="land/contact-shadow" x={nx} y={NOAH_Y + 4} scale={1} opacity={0.4} />
        <Fam
          f={f}
          who="noah"
          x={nx}
          y={NOAH_Y}
          scale={NOAH_S}
          view="3q"
          expr={f >= B45 ? "happy" : "calm"}
          armR={arm}
          held={{ name: "ark/pitch-brush", tilt: dip > 0 ? 0 : -8 + (stroke - 0.5) * 16 }}
        />
        <WorldPiece name="ark/plank" x={PLANK_CX} y={PLANK_Y + 22} scale={PLANK_S} />
        {coat > 1 ? (
          <div
            style={{
              position: "absolute",
              left: PLANK_X0 + 10,
              top: PLANK_Y + 22 - 52,
              width: Math.min(coat, PLANK_HALF * 2 - 20),
              height: 104,
              borderRadius: 16,
              background: "linear-gradient(180deg, rgba(70,44,26,0.72) 0%, rgba(98,64,38,0.66) 30%, rgba(52,32,18,0.78) 100%)",
              boxShadow: "inset 0 6px 8px rgba(255,236,200,0.25)",
              mixBlendMode: "multiply",
            }}
          />
        ) : null}
        {coat > 1 ? (
          <div
            style={{
              position: "absolute",
              left: PLANK_X0 + 30,
              top: PLANK_Y + 22 - 34,
              width: Math.max(0, Math.min(coat, PLANK_HALF * 2 - 20) - 40),
              height: 10,
              borderRadius: 5,
              background: "rgba(255,240,210,0.35)",
            }}
          />
        ) : null}
        <WorldPiece name="ark/pitch-pot" x={POT[0]} y={POT[1]} scale={0.8} />
        {pipS > 0.01 ? (
          <Pip
            x={PIP[0]}
            y={PIP[1] + (1 - pipS) * 60 + wave(f, 70, 1.5)}
            scale={0.75 * lerp(0.6, 1, pipS)}
            view="3q"
            flipX
            expr={f >= POKE + 34 ? "giggling" : f >= POKE ? "worried" : "curious"}
            mouth={mouth}
            headTilt={f >= POKE + 34 ? wave(f, 40, 5) : 6}
            wingL={14}
            wingR={14 + poke * 70 + stuck}
            blink={blinkAt(f, 90, 60)}
          />
        ) : null}
        <FieldNear />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
