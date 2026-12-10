import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lerp, lin, popScale, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { Lamb, Rabbit } from "../../ep01/scenes/B7Day6Animals";
import { beatFrame, beatSpan, mouthAt, segById, sinceSeg } from "../timeline";
import { clampCam, LAND_BOUNDS, PopPiece, Vignette } from "./common";

// Beat 0, cold open (0.1, 0.2). The meadow paper page from Ep01's title, with a few Ep01 plants. Pip flutters in,
// lands among the flowers and whispers the hook to camera (0.1 "What do you think the very first garden was like?",
// a slow lean-in). 0.2 "Remember all the good things God made?": the camera eases back and the good things pop up
// around him (flowers, a bush, the fruit tree, a lamb and a rabbit, birds across the sky). "Today, let's visit a very
// special garden!": he beckons and flies off to the right, into the title.

const B = (id: string) => segById(id).startFrame - segById("0.1").startFrame;
const END = beatSpan("0").duration;
const SPOT: [number, number] = [930, 905]; // Pip's ground point among the flowers
const LAND = 30;
const B2 = B("0.2");
// 0.2 word frames (beat-relative): "all" @153, "good things" @165-175, "God made" @184-194, "Today" @221,
// "let's visit" @242-251, "special garden" @285-304
const GOOD = B2 + 16;
const TAKEOFF = B2 + 158;

// the good things that pop up on 0.2: [piece, x, y, scale, pop frame]
const POPS: [string, number, number, number, number][] = [
  ["plants/flower-pink", 660, 935, 1.6, GOOD + 2],
  ["plants/flower-white", 1200, 945, 1.6, GOOD + 6],
  ["plants/bush-a", 380, 900, 0.9, GOOD + 10],
  ["plants/flower-yellow", 1400, 925, 1.5, GOOD + 14],
  ["plants/flower-coral", 520, 1000, 1.5, GOOD + 18],
  ["plants/flower-white", 1520, 1010, 1.4, GOOD + 22],
  ["plants/sapling", 770, 915, 1.1, GOOD + 26],
  ["plants/bush-b", 1300, 880, 0.6, GOOD + 30],
];

export const B0ColdOpen: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const g2 = sinceSeg(seg, frame, "0.2");

  // ---- Pip: flutter in (side view, from the left), land, whisper (front), wave at the good things, beckon, fly off
  let pip: React.ReactNode;
  if (f < LAND) {
    const t = ramp(f, -4, LAND, (x) => 1 - Math.pow(1 - x, 2));
    const [px, py] = qbez(t, [-200, 420], [500, 360], SPOT);
    pip = (
      <Pip
        x={px}
        y={py}
        scale={1.15}
        view="side"
        expr="happy"
        wingL={flap(f, 7, 25, 135)}
        wingR={flap(f, 7, 25, 135, 0.6)}
        feet="tuck"
        scarfAngle={60 + wave(f, 6, 12)}
      />
    );
  } else if (f < TAKEOFF) {
    const settle = (1 - sp(f, LAND, 8, 180)) * -14;
    const bob = wave(f, 70, 2.5);
    let expr: React.ComponentProps<typeof Pip>["expr"] = "curious";
    let headTilt: number | undefined;
    let wingL = 12 + wave(f, 50, 3);
    let wingR = 12 + wave(f, 50, 3, 1);
    // 0.1: "Psst!" a wing to the beak (whisper), "What do you think...?" curious head tilt
    if (f < 50) wingR = keys(f, [LAND, LAND + 8, 44, 52], [12, 105, 105, 12]);
    if (f >= 60 && f < B2) headTilt = 10 + wave(f, 60, 2);
    if (f >= 95 && f < 120) expr = "amazed"; // "garden"
    // 0.2: happy, both wings out to the good things as they pop up
    if (g2 >= 0) {
      expr = "happy";
      headTilt = wave(g2, 50, 5);
      if (f >= GOOD && f < GOOD + 60) {
        wingL = keys(f, [GOOD, GOOD + 10, GOOD + 48, GOOD + 60], [12, 110, 110, 12]);
        wingR = keys(f, [GOOD, GOOD + 10, GOOD + 48, GOOD + 60], [12, 110, 110, 12]);
      }
      if (f >= B2 + 84) wingL = 40 + Math.max(0, wave(f - B2 - 84, 16, 70)); // beckon "Today, let's visit"
    }
    pip = (
      <Pip
        x={SPOT[0]}
        y={SPOT[1] + settle + bob}
        scale={1.2}
        view="front"
        expr={expr}
        mouth={mouth}
        headTilt={headTilt}
        wingL={wingL}
        wingR={wingR}
        blink={blinkAt(f, 97, 40)}
        scarfAngle={8 + wave(f, 45, 4)}
      />
    );
  } else {
    const t = ramp(f, TAKEOFF, TAKEOFF + 36, (x) => x * x);
    const [px, py] = qbez(t, SPOT, [1300, 640], [2250, 300]);
    pip = (
      <Pip
        x={px}
        y={py}
        scale={1.2}
        view="side"
        expr="happy"
        mouth={mouth}
        wingL={flap(f, 7, 25, 140)}
        wingR={flap(f, 7, 25, 140, 0.6)}
        feet="tuck"
        scarfAngle={70 + wave(f, 6, 12)}
      />
    );
  }

  // the lamb and rabbit come in on "God made" (@184-194)
  const lambX = lerp(2150, 1700, ramp(f, B2 + 46, B2 + 96, (x) => 1 - Math.pow(1 - x, 2)));
  const hopT = ramp(f, B2 + 54, B2 + 100, (x) => x);
  const rabbitX = lerp(-200, 230, hopT);
  const rabbitY = 1010 - Math.abs(Math.sin(hopT * Math.PI * 3)) * 40;
  // birds across the sky on "good things"
  const birdT = lin(f, GOOD - 4, GOOD + 150);
  const treeS = popScale(f, GOOD + 30);

  // ---- camera: a slow lean-in on the whisper (0.1), easing back to show the good things (0.2), drift after
  const zoom = keys(f, [0, 30, 120, B2 + 6, B2 + 46, END], [1.04, 1.06, 1.3, 1.28, 1.04, 1.02]);
  const cx = keys(f, [0, 120, B2 + 46, END], [930, 930, 960, 990]);
  const cy = keys(f, [0, 30, 120, B2 + 46, END], [560, 600, 700, 560, 550]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <WorldPiece name="sky/day" />
        <WorldPiece name="sky/cloud-a" x={lin(f, 0, END) * 40} y={wave(f, 140, 3)} />
        <WorldPiece name="sky/cloud-b" x={-lin(f, 0, END) * 30} />
        <WorldPiece name="sky/cloud-d" x={lin(f, 0, END) * 25 - 260} y={40} />
        {birdT > 0 && birdT < 1 ? (
          <>
            <WorldPiece name={`birds/coral-${Math.floor(f / 5) % 2 ? "a" : "b"}`} x={lerp(-150, 2100, birdT)} y={250 + wave(f, 40, 10)} rotate={-8} />
            <WorldPiece
              name={`birds/teal-${Math.floor((f + 2) / 5) % 2 ? "a" : "b"}`}
              x={lerp(-300, 1950, birdT)}
              y={190 + wave(f, 46, 10, 1)}
              rotate={-12}
              scale={0.78}
            />
          </>
        ) : null}
        <WorldPiece name="land/mountains" />
        <WorldPiece name="land/hills-far" />
        <WorldPiece name="land/hills-mid" />
        <WorldPiece name="land/hills-near" />
        {/* the fruit tree (Day 3) springs up on the right */}
        {treeS > 0.01 ? (
          <>
            <PopPiece name="plants/tree-trunk" x={1690} y={800} s={0.95} sy={Math.min(1, treeS)} />
            <PopPiece name="plants/tree-canopy" x={1690} y={800} s={0.95 * treeS} rotate={wave(f, 170, 1.2)} />
          </>
        ) : null}
        {/* a few flowers there from the start */}
        <WorldPiece name="land/foreground" />
        <WorldPiece name="plants/flower-white" x={820} y={950} scale={1.3} rotate={wave(f, 90, 3)} />
        <WorldPiece name="plants/flower-pink" x={1070} y={960} scale={1.3} rotate={wave(f, 100, 3, 1)} />
        <WorldPiece name="plants/grass-2" x={1010} y={965} scale={0.8} rotate={wave(f, 80, 2)} />
        {POPS.map(([n, x, y, s, at], i) => (
          <PopPiece key={i} name={n} x={x} y={y} s={s * popScale(f, at)} rotate={wave(f, 90 + i * 7, 3, i)} />
        ))}
        {f >= B2 + 46 ? <Lamb x={lambX} y={1010} s={0.8} flipX f={f} /> : null}
        {f >= B2 + 54 ? <Rabbit x={rabbitX} y={rabbitY} s={0.75} f={f} shadow={hopT >= 1} /> : null}
        {f >= LAND - 4 && f < TAKEOFF + 6 ? (
          <WorldPiece name="land/contact-shadow" x={SPOT[0]} y={SPOT[1] + 4} scale={0.85} opacity={0.5} />
        ) : null}
        {pip}
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
