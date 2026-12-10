import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { blinkAt, flap, keys, lin, popScale, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, DayCard, LAND_BOUNDS, Vignette } from "./common";

// Beat 7, Day 6 animals (7.1-7.3). The Creation style-frame world (dawn sky, the faceless sun, the hills, the
// stream and the fruit tree). The animals arrive back to front, each on its words: the giraffe and the elephant
// on the far hill ("animals of every kind"), they nod for "Big ones"; the lion cub ("ones that roar", a proud
// head shake); the lamb ("small ones"); the rabbit hops in ("ones that hop"); grass tufts spring up for "little
// creeping things on the ground". Pip flies in and lands between them: 7.2 "Hello, little lamb! Hello, lion!".
// 7.3 a light sweep on "God saw that it was good". The world pieces here are reused by Day 7 (beat 9).

const B = (id: string) => segById(id).startFrame - segById("7.1").startFrame;
const END = beatSpan("7").duration;

// ------------------------------------------------------------------ the Creation world (shared with beat 9)
export const CREATION_SUN: [number, number] = [1180, 330];
export const CREATION_TREE: [number, number] = [1680, 760];
export const LION_AT: [number, number] = [830, 878];
export const LAMB_AT: [number, number] = [1490, 868];
export const RABBIT_AT: [number, number] = [1610, 968];
export const ELEPHANT_AT: [number, number] = [470, 708];
export const GIRAFFE_AT: [number, number] = [250, 730];
const FAR_S = 0.72;

const SKY_STARS: [number, number, number, number][] = [
  [120, 96, 0.9, 0.85],
  [300, 170, 0.55, 0.6],
  [430, 70, 0.7, 0.7],
  [70, 290, 0.45, 0.45],
];

/** Dawn sky, the sun (faceless, God is only light), its glow and beams, drifting clouds, a few morning stars. */
export const CreationSky: React.FC<{ f: number; birds?: boolean; glow?: number }> = ({ f, birds = true, glow = 1 }) => {
  const [sx, sy] = CREATION_SUN;
  const up = (i: number) => Math.floor((f + i * 2) / 5) % 2 === 0;
  return (
    <>
      <WorldPiece name="sky/dawn" />
      {SKY_STARS.map(([x, y, s, o], i) => (
        <WorldPiece key={i} name="sky/star-small" x={x} y={y} scale={s * (0.9 + 0.1 * Math.sin(f / 11 + i))} opacity={o} />
      ))}
      <WorldPiece name="light/glow-disc" x={sx} y={sy} opacity={glow} />
      <WorldPiece name="light/beams" opacity={0.5 * glow} />
      <WorldPiece name="sun/rays" x={sx} y={sy} rotate={wave(f, 260, 3)} />
      <WorldPiece name="sun/petals" x={sx} y={sy} rotate={f * 0.06} />
      <WorldPiece name="sun/disc" x={sx} y={sy} />
      <WorldPiece name="sky/cloud-a" x={wave(f, 1200, 30)} y={wave(f, 240, 3)} />
      <WorldPiece name="sky/cloud-b" x={wave(f, 1400, 26, 1)} />
      <WorldPiece name="sky/cloud-c" x={wave(f, 1000, 22, 2)} />
      {birds ? (
        <>
          <WorldPiece name={`birds/coral-${up(0) ? "a" : "b"}`} x={690 + wave(f, 300, 30)} y={300 + wave(f, 50, 8)} rotate={-8} />
          <WorldPiece name={`birds/teal-${up(1) ? "a" : "b"}`} x={800 + wave(f, 300, 30, 0.6)} y={240 + wave(f, 46, 8, 1)} rotate={-14} scale={0.78} />
          <WorldPiece name={`birds/gold-${up(2) ? "a" : "b"}`} x={905 + wave(f, 300, 30, 1.2)} y={285 + wave(f, 54, 8, 2)} rotate={-4} scale={0.6} />
        </>
      ) : null}
    </>
  );
};

/** Far land layers (behind the far animals). */
export const CreationFarLand: React.FC = () => (
  <>
    <WorldPiece name="land/mountains" />
    <WorldPiece name="land/hills-far" />
  </>
);

/** Mid land: hills-mid, the stream, the near banks and the fruit tree. `twig` draws children on the tree. */
export const CreationMidLand: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => (
  <>
    <WorldPiece name="land/hills-mid" />
    <WorldPiece name="land/stream" />
    <WorldPiece name="land/hills-near" />
    <WorldPiece name="plants/tree-trunk" x={CREATION_TREE[0]} y={CREATION_TREE[1]} />
    {children}
    <WorldPiece name="plants/tree-canopy" x={CREATION_TREE[0]} y={CREATION_TREE[1]} rotate={wave(f, 170, 1.2)} />
    <WorldPiece name="plants/fruit" x={1600} y={770} rotate={20} />
  </>
);

// frame daisy heads (x, y, scale, colour); the world flowers have a 30 px stem, so the base goes 30*s lower
const DAISIES: [number, number, number, "white" | "pink"][] = [
  [1440, 860, 0.9, "white"],
  [1580, 885, 0.8, "pink"],
  [1790, 820, 1, "white"],
  [1860, 870, 0.75, "pink"],
  [1210, 800, 0.7, "white"],
  [720, 815, 0.75, "pink"],
  [950, 860, 0.8, "white"],
  [1650, 950, 0.95, "white"],
];

/** Daisies, the foreground hills and the warm wash (the nearest layers). */
export const CreationFront: React.FC<{ f: number; grass?: number[] }> = ({ f, grass }) => (
  <>
    {DAISIES.map(([x, y, s, c], i) => (
      <WorldPiece key={i} name={`plants/flower-${c}`} x={x} y={y + 30 * s} scale={s} rotate={wave(f, 90 + i * 7, 3, i)} />
    ))}
    {/* grass tufts for "little creeping things on the ground" (pop frames, or none) */}
    {grass
      ? GRASS.map(([n, x, y, s], i) => {
          const k = sp(f, grass[i] ?? 1e9, 9, 150, 0.6);
          return k > 0.01 ? <WorldPiece key={`g${i}`} name={n} x={x} y={y} scale={s} scaleY={k} rotate={wave(f, 70 + i * 9, 3, i)} /> : null;
        })
      : null}
    <WorldPiece name="land/foreground" />
    <WorldPiece name="plants/flower-white" x={1700} y={1010 + 39} scale={1.3} rotate={wave(f, 100, 3)} />
    <WorldPiece name="plants/flower-pink" x={1840} y={1030 + 33} scale={1.1} rotate={wave(f, 110, 3, 1)} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, mixBlendMode: "soft-light" }}>
      <WorldPiece name="light/warm-wash" />
    </div>
  </>
);

const GRASS: [string, number, number, number][] = [
  ["plants/grass-1", 560, 935, 0.75],
  ["plants/grass-3", 700, 900, 0.65],
  ["plants/grass-2", 1000, 1000, 0.8],
  ["plants/grass-1", 1450, 935, 0.7],
];

// ------------------------------------------------------------------ animal rigs (world pieces, rig origin = ground)
type RigProps = { x: number; y: number; s?: number; flipX?: boolean; f: number; head?: number; shadow?: boolean };

const Shadow: React.FC<{ w: number; o?: number }> = ({ w, o = 1 }) => <WorldPiece name="land/contact-shadow" scale={w} opacity={o} />;

export const Lion: React.FC<RigProps> = ({ x, y, s = 1, flipX, f, head = 0, shadow = true }) => (
  <Frame x={x} y={y} scale={s} flipX={flipX}>
    {shadow ? <Frame y={-6}><Shadow w={0.95} /></Frame> : null}
    <WorldPiece name="animals/lion-tail" rotate={wave(f, 70, 10)} />
    <WorldPiece name="animals/lion-body" />
    <WorldPiece name="animals/lion-head" rotate={head + wave(f, 150, 2)} />
  </Frame>
);

export const Lamb: React.FC<RigProps> = ({ x, y, s = 1, flipX, f, head = 0, shadow = true }) => (
  <Frame x={x} y={y} scale={s} flipX={flipX}>
    {shadow ? <Frame y={0}><Shadow w={1} /></Frame> : null}
    <WorldPiece name="animals/lamb-legs" />
    <WorldPiece name="animals/lamb-body" scaleY={1 + 0.012 * Math.sin(f / 14)} />
    <WorldPiece name="animals/lamb-head" rotate={head + wave(f, 130, 3)} />
  </Frame>
);

export const Rabbit: React.FC<RigProps> = ({ x, y, s = 1, flipX, f, head = 0, shadow = true }) => (
  <Frame x={x} y={y} scale={s} flipX={flipX}>
    {shadow ? <Frame y={4}><Shadow w={0.62} /></Frame> : null}
    <WorldPiece name="animals/rabbit-ears" rotate={f % 97 < 6 ? 8 : wave(f, 120, 2)} />
    <WorldPiece name="animals/rabbit-body" />
    <WorldPiece name="animals/rabbit-head" rotate={head} />
  </Frame>
);

export const Elephant: React.FC<RigProps> = ({ x, y, s = 1, flipX, f, head = 0 }) => (
  <Frame x={x} y={y} scale={s} flipX={flipX}>
    <WorldPiece name="animals/elephant-tail" rotate={wave(f, 80, 10)} />
    <WorldPiece name="animals/elephant-legs-far" />
    <WorldPiece name="animals/elephant-body" />
    <WorldPiece name="animals/elephant-legs" />
    <WorldPiece name="animals/elephant-head" rotate={head + wave(f, 160, 2)} />
  </Frame>
);

export const Giraffe: React.FC<RigProps> = ({ x, y, s = 1, flipX, f, head = 0 }) => {
  const neck = wave(f, 200, 3);
  return (
    <Frame x={x} y={y} scale={s} flipX={flipX}>
      <WorldPiece name="animals/giraffe-legs-far" />
      <WorldPiece name="animals/giraffe-tail" rotate={wave(f, 70, 10)} />
      <WorldPiece name="animals/giraffe-neck" rotate={neck} />
      <WorldPiece name="animals/giraffe-body" />
      <WorldPiece name="animals/giraffe-legs" />
      <WorldPiece name="animals/giraffe-head" rotate={head + neck} />
    </Frame>
  );
};

// ------------------------------------------------------------------ the scene
const PIP_SPOT: [number, number] = [1300, 905]; // Pip's ground point on the near bank between the lion and the lamb

export const B7Day6Animals: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b72 = B("7.2");
  const b73 = B("7.3");

  // arrivals (7.1 word frames): "animals" @43, "every kind" @72, "Big ones" @115, "small ones" @142,
  // "roar" @194, "hop" @235, "creeping things" @278
  const giraffeS = popScale(f, 44);
  const elephantS = popScale(f, 54);
  const lionS = popScale(f, 74);
  const lambS = popScale(f, 144);
  // big ones nod (@115)
  const bigNod = keys(f, [112, 124, 140, 152], [0, -8, 4, 0]);
  // the lion's proud head shake for "roar" (@194)
  const roar = keys(f, [190, 198, 206, 214, 224], [0, -9, 8, -5, 0]);
  const roarPulse = 1 + 0.05 * Math.sin(Math.PI * ramp(f, 190, 222, (x) => x));
  // the rabbit hops in from the right on "hop" (@235): three hops
  const hopT = ramp(f, 226, 268, (x) => x);
  const rabbitX = RABBIT_AT[0] + (1 - hopT) * 420;
  const rabbitY = RABBIT_AT[1] - Math.abs(Math.sin(hopT * Math.PI * 3)) * 46;
  const grass = [280, 288, 298, 306];

  // 7.2 heads turn to Pip: lamb looks up at "Hello, little lamb" (@0-25), lion at "Hello, lion" (@50-70)
  const lambHead = keys(f, [b72 + 4, b72 + 14, b72 + 40, b72 + 52], [0, -10, -10, 0]);
  const lionHead = keys(f, [b72 + 50, b72 + 60, b72 + 80, b72 + 92], [0, 10, 10, 0]);

  // ---- Pip flies in late in 7.1 and lands between the lion and the lamb, greets them (7.2), happy (7.3)
  const fly0 = b72 - 50;
  const land = b72 - 8;
  let pip: React.ReactNode = null;
  if (f >= fly0) {
    if (f < land) {
      const t = ramp(f, fly0, land, (x) => 1 - Math.pow(1 - x, 2));
      const [px, py] = qbez(t, [2100, 360], [1500, 420], PIP_SPOT);
      pip = (
        <Pip
          x={px}
          y={py}
          scale={0.95}
          view="side"
          flipX
          expr="happy"
          wingL={flap(f, 8, 20, 140)}
          wingR={flap(f, 8, 20, 140, 0.6)}
          feet="tuck"
          scarfAngle={60 + wave(f, 6, 12)}
        />
      );
    } else {
      const k = f - land;
      const settle = (1 - sp(k, 0, 8, 180)) * -12;
      const toLion = f >= b72 + 46 && f < b73 + 20; // turns to the lion for "Hello, lion!"
      let wingL = 12 + wave(k, 50, 3);
      let wingR = 12 + wave(k, 50, 3, 1);
      // a wing-wave hello to each
      if (f >= b72 && f < b72 + 40) wingR = 60 + Math.max(0, wave(f - b72, 14, 50));
      if (f >= b72 + 50 && f < b72 + 88) wingR = 60 + Math.max(0, wave(f - b72 - 50, 14, 50));
      let expr: React.ComponentProps<typeof Pip>["expr"] = "happy";
      if (f < b72) expr = "amazed";
      pip = (
        <>
          <WorldPiece name="land/contact-shadow" x={PIP_SPOT[0]} y={PIP_SPOT[1] + 4} scale={0.7} opacity={0.6} />
          <Pip
            x={PIP_SPOT[0]}
            y={PIP_SPOT[1] + settle + wave(k, 70, 1.5)}
            scale={0.95}
            view="3q"
            flipX={toLion}
            expr={expr}
            mouth={mouth}
            headTilt={f >= b73 ? wave(k, 60, 5) : undefined}
            wingL={wingL}
            wingR={wingR}
            blink={blinkAt(k, 92, 30)}
            scarfAngle={10 + wave(k, 50, 4)}
          />
        </>
      );
    }
  }

  // ---- light sweep for "God saw that it was good" (7.3 @0-53)
  const sweep = lin(f, b73 + 6, b73 + 86);

  // ---- camera: wide on the world filling up; in on Pip and his friends for 7.2 (<= 1.4 near land); ease back
  const k300 = Math.min(300, b72 - 11); // guard: stays before the 7.2 push-in if 7.1 is re-timed shorter
  const zoom = keys(f, [0, 60, k300, b72 - 10, b72 + 20, b73, END], [1.0, 1.0, 1.06, 1.08, 1.26, 1.24, 1.06]);
  const cx = keys(f, [0, k300, b72 - 10, b72 + 20, b73, END], [960, 930, 1000, 1160, 1160, 990]);
  const cy = keys(f, [0, b72 - 10, b72 + 20, b73, END], [540, 548, 690, 690, 556]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <CreationSky f={f} />
        <CreationFarLand />
        {/* the far animals stand on the far hill (back layer) */}
        <Giraffe x={GIRAFFE_AT[0]} y={GIRAFFE_AT[1]} s={FAR_S * giraffeS} f={f} head={bigNod} />
        <Elephant x={ELEPHANT_AT[0]} y={ELEPHANT_AT[1]} s={FAR_S * elephantS} f={f} head={-bigNod} />
        <CreationMidLand f={f} />
        {lionS > 0.01 ? <Lion x={LION_AT[0]} y={LION_AT[1]} s={lionS * roarPulse} f={f} head={roar + lionHead} /> : null}
        {lambS > 0.01 ? <Lamb x={LAMB_AT[0]} y={LAMB_AT[1]} s={lambS} f={f} head={lambHead} /> : null}
        {f >= 226 ? <Rabbit x={rabbitX} y={rabbitY} f={f} shadow={hopT >= 1} /> : null}
        {pip}
        <CreationFront f={f} grass={grass} />
        <Bloom x={CREATION_SUN[0]} y={CREATION_SUN[1]} r={520} opacity={0.25} inner="255,242,206" outer="255,212,140" />
        <WorldPiece name="light/light-sweep" x={-800 + sweep * 3500} y={540} opacity={0.3 * Math.sin(Math.PI * sweep)} />
      </Camera>
      <Vignette />
      <DayCard n={6} f={f} windows={[[10, 150]]} />
    </AbsoluteFill>
  );
};
