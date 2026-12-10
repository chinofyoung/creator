import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lerp, lin, popScale, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { DaySky } from "./B3Day2";
import { clampCam, DayCard, EveningMorning, eveningMorning, LAND_BOUNDS, PaperTwig, PopPiece, Vignette } from "./common";

// Beat 4, Day 3 (4.1-4.6). The waters gather into one place (the sea drops to a band along the bottom of the page)
// and the dry land rises behind it, layer by layer. 4.3: grass, plants and a fruit tree spring up; Pip flies in and
// lands on a twig of the tree. 4.4: "Even the tiny seeds?" (close on Pip and the seeds). 4.5: the seeds fall and a
// sapling grows; "God saw that it was good". 4.6: evening and morning (no stars before Day 4), "a third day".

const B = (id: string) => segById(id).startFrame - segById("4.1").startFrame;
const B43 = B("4.3");
const END = beatSpan("4").duration;

export const SEA_DROP = 300; // the sea's final offset below its home (top edge ~ y 950)
export const TREE: [number, number] = [1600, 820]; // tree rig origin (trunk base)
export const PERCH: [number, number] = [1300, 500]; // Pip's perch point on the twig
export const PERCH_SCALE = 0.72;
export const SAPLING: [number, number] = [1420, 915]; // on the grass, right of the stream bend

const GRASS: [string, number, number, number, number][] = [
  // name, x, y, scale, pop frame (beat-relative, from 4.3 "grass" @36)
  ["plants/grass-1", 170, 940, 1.0, B43 + 36],
  ["plants/grass-2", 560, 936, 0.9, B43 + 40],
  ["plants/grass-3", 880, 930, 0.85, B43 + 44],
  ["plants/grass-1", 1380, 940, 0.8, B43 + 47],
  ["plants/grass-2", 1820, 938, 1.05, B43 + 50],
];
const PLANTS: [string, number, number, number, number][] = [
  // from "plants" @65
  ["plants/bush-a", 330, 862, 0.9, B43 + 64],
  ["plants/bush-b", 720, 900, 0.62, B43 + 70],
  ["plants/flower-white", 250, 912, 1.0, B43 + 74],
  ["plants/flower-pink", 470, 920, 0.9, B43 + 77],
  ["plants/flower-yellow", 640, 914, 0.9, B43 + 80],
  ["plants/flower-coral", 1460, 918, 1.0, B43 + 83],
  ["plants/flower-white", 1720, 924, 0.9, B43 + 86],
  ["plants/flower-pink", 1880, 916, 0.85, B43 + 89],
];

/**
 * The Day 3 world (also the stage for Day 4). `t` = the build frame (beat 4 frames; pass a large t for the
 * finished world). Pip and the sky are drawn by the caller; `sapling` 0..1 grows the young tree.
 */
export const Day3Land: React.FC<{ t: number; f: number; sapling?: number; seeds?: [number, number, number] | null }> = ({
  t,
  f,
  sapling = 0,
  seeds = null,
}) => {
  const seaY = ramp(t, 28, 125) * SEA_DROP;
  const rise = (at: number) => (1 - sp(t, at, 15, 80)) * 430;
  const trunkS = ramp(t, B43 + 94, B43 + 124, (x) => 1 - Math.pow(1 - x, 2));
  const canopyS = popScale(t, B43 + 112);
  const sway = wave(f, 150, 1.2);
  return (
    <>
      <WorldPiece name="land/mountains" y={rise(92)} />
      <WorldPiece name="land/hills-far" y={rise(102)} />
      <WorldPiece name="land/hills-mid" y={rise(112)} />
      <WorldPiece name="land/stream" y={rise(124)} />
      <WorldPiece name="land/hills-near" y={rise(124)} />
      {/* plants */}
      {PLANTS.map(([n, x, y, s, at], i) => (
        <PopPiece key={`p${i}`} name={n} x={x} y={y} s={s * popScale(t, at)} rotate={n.includes("flower") ? wave(f, 90 + i * 7, 3, i) : 0} />
      ))}
      {/* the tree grows: trunk up from its base, then the canopy pops; Pip's twig with it */}
      {trunkS > 0 ? <PopPiece name="plants/tree-trunk" x={TREE[0]} y={TREE[1]} s={1} sy={trunkS} /> : null}
      {canopyS > 0.01 ? (
        <PaperTwig id="day3" x={PERCH[0] + 20} y={PERCH[1]} scale={(1.5 * PERCH_SCALE * canopyS) / 1.08} flip />
      ) : null}
      <PopPiece name="plants/tree-canopy" x={TREE[0]} y={TREE[1]} s={canopyS} rotate={sway} />
      {/* the sapling from the seeds (4.5) */}
      {sapling > 0 ? <PopPiece name="plants/sapling" x={SAPLING[0]} y={SAPLING[1]} s={1.1} sy={sapling} rotate={wave(f, 80, 2)} /> : null}
      {seeds ? <PopPiece name="plants/seeds" x={seeds[0]} y={seeds[1]} s={seeds[2]} /> : null}
      {GRASS.map(([n, x, y, s, at], i) => (
        <PopPiece key={`g${i}`} name={n} x={x} y={y} s={s} sy={sp(t, at, 9, 150, 0.6)} rotate={wave(f, 70 + i * 9, 3, i)} />
      ))}
      {/* the gathered waters: the sea, dropped to a band along the bottom */}
      <WorldPiece name="water/sea-plate" y={seaY} x={wave(f, 400, 14)} />
    </>
  );
};

export const B4Day3: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b42 = B("4.2");
  const b44 = B("4.4");
  const b45 = B("4.5");
  const b46 = B("4.6");

  // Pip turns to look along the twig at the seeds (4.4) and watches them fall and sprout (4.5)
  const lookLeft0 = f >= b44 - 10 && f < b45 + 140;
  // ---- Pip flies in at 4.3 and lands on the twig on the pop (4.3 @186)
  const fly0 = B43 + 128;
  const land = B43 + 186;
  let pip: React.ReactNode = null;
  if (f >= fly0) {
    if (f < land) {
      const t = ramp(f, fly0, land, (x) => 1 - Math.pow(1 - x, 2));
      const [px, py] = qbez(t, [-150, 260], [700, 140], PERCH);
      pip = (
        <Pip
          x={px}
          y={py}
          scale={PERCH_SCALE}
          view="side"
          expr="happy"
          wingL={flap(f, 8, 20, 140)}
          wingR={flap(f, 8, 20, 140, 0.6)}
          feet="tuck"
          scarfAngle={60 + wave(f, 6, 12)}
        />
      );
    } else {
      const k = f - land;
      const settle = (1 - sp(k, 0, 8, 180)) * -10;
      let expr: React.ComponentProps<typeof Pip>["expr"] = "happy";
      let headTilt: number | undefined = wave(k, 90, 4);
      if (f >= b44 - 6) {
        expr = "curious";
        headTilt = 14 + wave(k, 40, 2);
      }
      if (f >= b45 + 30) {
        expr = "amazed"; // watching the sapling grow
        headTilt = 8;
      }
      if (f >= b45 + 125) {
        expr = "happy";
        headTilt = wave(k, 60, 5);
      }
      pip = (
        <Pip
          x={PERCH[0]}
          y={PERCH[1] + settle}
          scale={PERCH_SCALE}
          view="3q"
          flipX={lookLeft0}
          expr={expr}
          mouth={mouth}
          headTilt={headTilt}
          wingL={k < 12 ? 70 - k * 5 : 10 + wave(k, 60, 2)}
          wingR={k < 12 ? 70 - k * 5 : 14 + wave(k, 60, 2, 1)}
          feet="perch"
          blink={blinkAt(k, 92, 50)}
          scarfAngle={10 + wave(k, 50, 4)}
        />
      );
    }
  }

  // ---- seeds: pop beside Pip for "Even the tiny seeds?", then drift down to the ground and a sapling grows
  let seeds: [number, number, number] | null = null;
  if (f >= b44 - 8 && f < b45 + 70) {
    const s = popScale(f, b44 - 8) * 1.35;
    const fall = ramp(f, b45 + 18, b45 + 66, (x) => x * x);
    const sx = lerp(PERCH[0] - 112, SAPLING[0], fall);
    const sy = lerp(PERCH[1] - 30, SAPLING[1] - 10, fall);
    seeds = [sx, sy, lerp(s, 0.7, fall)];
  }
  const sapling = ramp(f, b45 + 68, b45 + 120, (x) => 1 - Math.pow(1 - x, 2));

  // ---- light sweep for "God saw that it was good" (4.2 @202, 4.5 @132)
  const sweep1 = lin(f, b42 + 185, b42 + 265);
  const sweep2 = lin(f, b45 + 118, b45 + 198);

  const em = eveningMorning(f, b46 + 10, b46 + 55, b46 + 110);

  // ---- camera: settle wide as the land rises; drift to the plants; close on Pip and the seeds (<= 1.4)
  const zoom = keys(
    f,
    [0, 200, B43, B43 + 190, b44 - 4, b44 + 20, b45 + 40, b45 + 120, b46, END],
    [1.0, 1.04, 1.06, 1.08, 1.08, 1.4, 1.4, 1.1, 1.08, 1.04],
  );
  const cx = keys(
    f,
    [0, 200, B43, B43 + 190, b44 - 4, b44 + 20, b45 + 40, b45 + 120, END],
    [960, 900, 900, 1080, 1080, PERCH[0] - 10, PERCH[0] - 30, 1120, 980],
  );
  const cy = keys(f, [0, b42 + 120, b44 - 4, b44 + 20, b45 + 40, b45 + 120, END], [540, 528, 530, PERCH[1] - 20, PERCH[1] + 40, 540, 540]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DaySky f={f + beatSpan("3").duration} />
        <Day3Land t={f} f={f} sapling={sapling} seeds={seeds} />
        {pip}
        <WorldPiece name="light/light-sweep" x={-800 + sweep1 * 3500} y={540} opacity={0.3 * Math.sin(Math.PI * sweep1)} />
        <WorldPiece name="light/light-sweep" x={-800 + sweep2 * 3500} y={540} opacity={0.3 * Math.sin(Math.PI * sweep2)} />
      </Camera>
      <EveningMorning {...em} />
      <Vignette />
      <DayCard n={3} f={f} windows={[[10, 150], [b46 + 80, END]]} />
    </AbsoluteFill>
  );
};
