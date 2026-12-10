import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { blinkAt, flap, keys, lerp, lin, popScale, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, DayCard, EveningMorning, eveningMorning, SKY_BOUNDS, Vignette } from "./common";

// Beat 6, Day 5 (6.1-6.7). Out over the sea (the sun from Day 4 high in the sky, the far hills on the horizon).
// 6.1 God speaks: a light sweep over the empty water. 6.2 the waters fill: fish pop in and swim between the
// paper wave strips, little fish, big fish, then the whale rises ("large sea creatures") and a turtle.
// 6.3 the birds fly in as a flock; 6.4 Pip flies up and joins them ("Birds! Like me!"); 6.5 "Birds like you",
// a light sweep on "good". 6.6 more fish and birds ("fill the seas... multiply"). 6.7 the flock (and Pip) fly
// off as evening falls (the sun sets into the sea, a few stars), then morning; the Day 5 card.

const B = (id: string) => segById(id).startFrame - segById("6.1").startFrame;
const END = beatSpan("6").duration;

const SUN: [number, number] = [300, 220];
const SUN_S = 0.75;

type FishSpec = { k: "a" | "b" | "c" | "d"; x: number; y: number; s: number; v: number; at: number };

/** fish swim between the wave strips (y ~830 between strips 1 and 2, ~950 between 2 and 3); v = px / frame */
const fishList = (): FishSpec[] => {
  const b62 = B("6.2");
  const b66 = B("6.6");
  return [
    // "So God filled the waters" @24
    { k: "b", x: 520, y: 830, s: 1.0, v: 1.3, at: b62 + 24 },
    { k: "d", x: 980, y: 820, s: 1.0, v: -1.0, at: b62 + 30 },
    // "Little fish" @110
    { k: "c", x: 330, y: 955, s: 0.7, v: 1.6, at: b62 + 110 },
    { k: "c", x: 700, y: 965, s: 0.6, v: 1.8, at: b62 + 116 },
    // "big fish" @146-156
    { k: "a", x: 1540, y: 950, s: 1.25, v: -0.9, at: b62 + 148 },
    { k: "b", x: 1180, y: 835, s: 1.2, v: 1.0, at: b62 + 156 },
    // 6.6 "to fill the seas" @74-89, "multiply" @125
    { k: "a", x: 200, y: 830, s: 0.85, v: 1.2, at: b66 + 76 },
    { k: "d", x: 1720, y: 830, s: 0.9, v: -1.1, at: b66 + 82 },
    { k: "c", x: 1260, y: 965, s: 0.8, v: -1.4, at: b66 + 88 },
    { k: "c", x: 880, y: 960, s: 0.55, v: 1.7, at: b66 + 126 },
    { k: "c", x: 950, y: 948, s: 0.5, v: 1.7, at: b66 + 130 },
  ];
};

/** wrap x into [-260, 2180) so fish swim off one side and come back on the other */
const wrapX = (x: number) => ((((x + 260) % 2440) + 2440) % 2440) - 260;

const Fish: React.FC<{ spec: FishSpec; f: number; i: number }> = ({ spec, f, i }) => {
  const s = popScale(f, spec.at) * spec.s;
  if (s <= 0.01) return null;
  const t = f - spec.at;
  const x = wrapX(spec.x + spec.v * t);
  const y = spec.y + wave(f, 46 + i * 5, 3, i);
  return (
    <Frame x={x} y={y} scale={s} flipX={spec.v < 0}>
      <WorldPiece name={`fish/fish-${spec.k}-tail`} rotate={wave(f, 14 + (i % 3) * 2, 15, i)} />
      <WorldPiece name={`fish/fish-${spec.k}-body`} />
    </Frame>
  );
};

// the flock: [bird, dx, dy, scale, flap phase] relative to the flock anchor
const FLOCK: [string, number, number, number, number][] = [
  ["dove", 0, 0, 2.0, 0],
  ["teal", -230, 90, 1.8, 2],
  ["gold", -200, -110, 1.75, 4],
  ["coral", -430, 10, 1.8, 1],
  ["teal", -440, -150, 1.55, 3],
  ["gold", -640, 80, 1.55, 5],
];
/** extra birds for "multiply" (6.6) */
const FLOCK2: [string, number, number, number, number][] = [
  ["coral", -650, -110, 1.5, 2],
  ["dove", -820, -10, 1.6, 4],
];

export const B6Day5: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b62 = B("6.2");
  const b63 = B("6.3");
  const b64 = B("6.4");
  const b65 = B("6.5");
  const b66 = B("6.6");
  const b67 = B("6.7");

  // ---- the whale rises on "large sea creatures" (6.2 @187), spouts, and swims slowly left
  const whaleAt = b62 + 186;
  const whaleUp = sp(f, whaleAt, 14, 70);
  const whaleX = 1380 - Math.max(0, f - whaleAt) * 0.35;
  const whaleY = lerp(960, 700, whaleUp) + wave(f, 120, 5);
  const spout = (a: number) => (f >= a && f < a + 60 ? popScale(f, a) * (1 - ramp(f, a + 40, a + 60)) : 0);
  const spoutS = Math.max(spout(whaleAt + 34), spout(b66 + 100), spout(b67 + 20));
  const turtleS = popScale(f, b62 + 206);
  const turtleX = 1660 - Math.max(0, f - (b62 + 206)) * 0.35;

  // ---- light: a sweep over the water as God speaks (6.1) and on "God saw that it was good" (6.5 @86-130)
  const sweep1 = lin(f, 40, 150);
  const sweep2 = lin(f, b65 + 80, b65 + 170);

  // ---- evening and morning (6.7): the sun sets into the sea, a few stars; morning brings it back
  const em = eveningMorning(f, b67 + 10, b67 + 52, b67 + 100);
  const sunY = SUN[1] + 560 * em.e;
  const starO = em.e;

  // ---- the flock: flies in on "every winged bird" (6.3 @36), wheels about the sky, flies off in the evening
  const inT = ramp(f, b63 + 30, b63 + 130, (x) => 1 - Math.pow(1 - x, 2));
  const outT = ramp(f, b67 + 4, b67 + 80, (x) => x * x);
  const loop = f - (b63 + 130);
  const ax = lerp(-500, 980, inT) + (inT >= 1 ? wave(loop, 420, 200) : 0) + outT * 1700;
  const ay = lerp(420, 330, inT) + wave(f, 150, 26) - outT * 160;
  const birds = (list: typeof FLOCK, at: number) =>
    list.map(([kind, dx, dy, s, ph], i) => {
      const k = popScale(f, at + i * 4);
      if (k <= 0.01) return null;
      const up = Math.floor((f + ph) / 5) % 2 === 0;
      return (
        <WorldPiece
          key={`${kind}${i}${at}`}
          name={`birds/${kind}-${up ? "a" : "b"}`}
          x={ax + dx + wave(f, 60, 6, ph)}
          y={ay + dy + wave(f, 44, 8, ph)}
          scale={s * k}
          rotate={-6 + wave(f, 90, 4, ph)}
        />
      );
    });

  // ---- Pip: flies up from the lower left to the front of the flock (6.3 end), flies with them through 6.6,
  //      and off with them in the evening
  let pip: React.ReactNode = null;
  const pipIn0 = b64 - 40;
  if (f >= pipIn0) {
    const joinT = ramp(f, pipIn0, b64 + 6, (x) => 1 - Math.pow(1 - x, 2));
    const front: [number, number] = [ax + 260, ay + 90];
    const [px, py] = joinT < 1 ? qbez(joinT, [-160, 560], [300, 300], front) : front;
    // 6.4 "Birds! Like me!" amazed then happy; 6.5 happy
    let expr: React.ComponentProps<typeof Pip>["expr"] = "happy";
    if (f >= b64 && f < b64 + 26) expr = "amazed";
    pip = (
      <Pip
        x={px}
        y={py + wave(f, 44, 6)}
        scale={0.95}
        view="side"
        expr={expr}
        mouth={mouth}
        wingL={flap(f, 9, 20, 140)}
        wingR={flap(f, 9, 20, 140, 0.6)}
        feet="tuck"
        blink={blinkAt(f, 90, 30)}
        scarfAngle={62 + wave(f, 7, 12)}
      />
    );
  }

  const fishes = fishList();
  const b63m = Math.min(b63 + 120, b64 - 1); // guard: stays before 6.4 if 6.3 is re-timed shorter
  // ---- camera: wide; down a touch toward the sea as it fills; up to the birds; in on Pip and the flock (6.4-6.5)
  const zoom = keys(
    f,
    [0, b62 + 10, b62 + 120, b63, b63m, b64, b65 + 60, b66, b66 + 60, b67, END],
    [1.0, 1.02, 1.12, 1.12, 1.08, 1.22, 1.24, 1.12, 1.06, 1.04, 1.0],
  );
  const cx = keys(
    f,
    [0, b62 + 120, b63, b63m, b64, b65 + 60, b66 + 60, END],
    [960, 960, 960, 900, 980, ax + 60, 960, 960],
  );
  const cy = keys(f, [0, b62 + 120, b63, b63m, b64, b65 + 60, b66 + 60, END], [540, 566, 566, 520, 520, 520, 540, 540]);
  const cam = clampCam(zoom, cx, cy, SKY_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <WorldPiece name="sky/day" />
        {starO > 0.01 ? <WorldPiece name="sky/stars" opacity={0.6 * starO} /> : null}
        {/* the sun (Day 4), faceless, with its soft bloom; it sets into the sea in the evening */}
        <Bloom x={SUN[0]} y={sunY} r={420} opacity={0.9 * (1 - em.e)} inner="255,242,206" outer="255,212,140" />
        <WorldPiece name="sun/rays" x={SUN[0]} y={sunY} scale={SUN_S} rotate={wave(f, 240, 3)} />
        <WorldPiece name="sun/petals" x={SUN[0]} y={sunY} scale={SUN_S} rotate={f * 0.08} />
        <WorldPiece name="sun/disc" x={SUN[0]} y={sunY} scale={SUN_S} />
        <WorldPiece name="sky/cloud-d" x={wave(f, 1100, 30)} />
        <WorldPiece name="sky/cloud-b" x={wave(f, 1300, 26, 1)} />
        {/* far land on the horizon */}
        <WorldPiece name="land/mountains" y={60} />
        <WorldPiece name="land/hills-far" y={70} />
        {birds(FLOCK, b63 + 30)}
        {birds(FLOCK2, b66 + 120)}
        {pip}
        {/* the sea in paper strips, fish between them */}
        <WorldPiece name="water/sea-plate" x={wave(f, 400, 14)} />
        <WorldPiece name="light/light-sweep" x={-800 + sweep1 * 3500} y={700} opacity={0.3 * Math.sin(Math.PI * sweep1)} />
        {whaleUp > 0.001 ? (
          <Frame x={whaleX} y={whaleY} flipX>
            {spoutS > 0.01 ? <WorldPiece name="fish/whale-spout" scaleY={spoutS} /> : null}
            <WorldPiece name="fish/whale-tail" rotate={wave(f, 70, 12)} />
            <WorldPiece name="fish/whale-body" rotate={wave(f, 120, 3)} />
          </Frame>
        ) : null}
        <WorldPiece name="water/wave-1" x={wave(f, 300, 40)} />
        {fishes.map((s, i) => (s.y < 900 ? <Fish key={i} spec={s} f={f} i={i} /> : null))}
        {turtleS > 0.01 ? (
          <Frame x={turtleX} y={858 + wave(f, 80, 4)} scale={0.9 * turtleS} flipX>
            <WorldPiece name="fish/turtle-flipper-back" rotate={wave(f, 40, 15)} />
            <WorldPiece name="fish/turtle-flipper-front" rotate={wave(f, 40, 20, 1)} />
            <WorldPiece name="fish/turtle-body" />
          </Frame>
        ) : null}
        <WorldPiece name="water/wave-2" x={wave(f, 340, 40, 1)} />
        {fishes.map((s, i) => (s.y >= 900 ? <Fish key={i} spec={s} f={f} i={i} /> : null))}
        <WorldPiece name="water/wave-3" x={wave(f, 380, 40, 2)} />
        <WorldPiece name="light/light-sweep" x={-800 + sweep2 * 3500} y={540} opacity={0.3 * Math.sin(Math.PI * sweep2)} />
      </Camera>
      <EveningMorning {...em} />
      <Vignette />
      <DayCard n={5} f={f} windows={[[10, 150], [b67 + 77, END]]} />
    </AbsoluteFill>
  );
};
