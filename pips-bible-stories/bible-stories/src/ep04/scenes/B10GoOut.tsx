import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { CastExpr, CastWho, Person } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, clamp01, flap, keys, lerp, qbez, ramp, wave } from "../../episode/anim";
import { clampCam, LAND_BOUNDS, Vignette } from "../../episode/stage";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Animal, AnimalKind, Bird, BirdKind, GodLight } from "./common";
import { ArkAt, ArkRig, Clip, FadeIn, RIG, rigPt, Sprout } from "./lateKit";

// Beat 10, go out of the ship (10.1-10.7), Gen 8:13-19. The water is gone: the ark stands on dry green-brown ground
// under a clear sunny sky (Ep04KeyOut). Pip on the roof ridge, right of the covering.
// 10.1 "Noah removed the covering of the ship, and looked. He saw that the surface of the ground was dry.": the
//      covering lifts on "removed the covering"; Noah's head and shoulders come up in the opening and he looks left
//      and right on "looked"; the camera opens out to the dry ground; sprouts pop on "ground was dry".
// 10.2 Pip: "Dry ground! Hooray!" (a hop, wings up; sprouts pop on "Hooray", the paper-pop cue).
// 10.3 "Then God spoke to Noah: 'Go out of the ship...'": warm rays and glow from above over the ark (God only as
//      light; Pip on the roof well to the right of the hub); Noah looks up in awe. At its end Noah goes down from the
//      opening, the door opens and the ramp comes down.
// 10.4 "Noah went out, with his sons, his wife, and his sons' wives with him.": out of the door and down the ramp, in
//      the line's order: Noah on "went out", the sons on "sons", his wife on "wife", the sons' wives on "wives".
// 10.5 "And every animal, every creeping thing, and every bird went out of the ship, too.": the pairs walk out and down
//      to the right on "every animal", the rabbits on "creeping thing", pairs of birds fly up out of the window on
//      "every bird".
// 10.6 Pip flutters down from the roof and lands among them: "Everybody's out! Hello, dry ground!" (everyone turns to
//      us, happy; more sprouts).
// 10.7 "They had been inside the ark for more than a whole year.": a calm wide; a slow drift.

const S0 = segById("10.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("10").duration;

export const ARK10: ArkAt = [1260, 800, 0.62];
const SILL = rigPt(ARK10, RIG.sill);
const FOOT = rigPt(ARK10, RIG.rampFoot);

/** The family's spots (two rows, left of the ramp) and when each comes out of the door (frames in the beat). */
type Walker = { who: CastWho; x: number; y: number; s: number; key: string; dx: number };
const FAMILY_OUT: Walker[] = [
  { who: "noah", x: 250, y: 972, s: 0.5, key: "noah", dx: 0 },
  { who: "shem", x: 410, y: 905, s: 0.46, key: "sons", dx: 0 },
  { who: "ham", x: 545, y: 902, s: 0.46, key: "sons", dx: 10 },
  { who: "japheth", x: 680, y: 898, s: 0.46, key: "sons", dx: 20 },
  { who: "noah-wife", x: 360, y: 985, s: 0.5, key: "wife", dx: 0 },
  { who: "shem-wife", x: 500, y: 990, s: 0.5, key: "wives", dx: 0 },
  { who: "ham-wife", x: 640, y: 985, s: 0.5, key: "wives", dx: 10 },
  { who: "japheth-wife", x: 780, y: 978, s: 0.5, key: "wives", dx: 20 },
];

/** The animal pairs' spots (right of the ramp foot, in front of the ark). */
type Beast = { kind: AnimalKind; x: number; y: number; s: number; key: string; dx: number };
const BEASTS: Beast[] = [
  { kind: "giraffe", x: 1740, y: 905, s: 0.6, key: "animals", dx: 0 },
  { kind: "giraffe", x: 1660, y: 918, s: 0.56, key: "animals", dx: 8 },
  { kind: "zebra", x: 1460, y: 935, s: 0.5, key: "animals", dx: 16 },
  { kind: "zebra", x: 1550, y: 948, s: 0.48, key: "animals", dx: 24 },
  { kind: "elephant", x: 1620, y: 1010, s: 0.56, key: "animals", dx: 30 },
  { kind: "elephant", x: 1745, y: 1025, s: 0.53, key: "animals", dx: 38 },
  { kind: "lion", x: 1300, y: 1020, s: 0.46, key: "animals", dx: 44 },
  { kind: "lion", x: 1380, y: 1034, s: 0.44, key: "animals", dx: 50 },
  { kind: "bear", x: 1120, y: 990, s: 0.44, key: "animals", dx: 56 },
  { kind: "bear", x: 1195, y: 1002, s: 0.41, key: "animals", dx: 62 },
  { kind: "rabbit", x: 1000, y: 1040, s: 0.44, key: "creeping", dx: 0 },
  { kind: "rabbit", x: 1058, y: 1050, s: 0.41, key: "creeping", dx: 7 },
  { kind: "lamb", x: 900, y: 1030, s: 0.42, key: "creeping", dx: 14 },
  { kind: "lamb", x: 965, y: 1044, s: 0.4, key: "creeping", dx: 21 },
];
const BIRDS: [BirdKind, number, number, number][] = [
  ["dove", 860, 260, 0.8],
  ["teal", 1120, 200, 0.72],
  ["gold", 1600, 240, 0.72],
  ["coral", 1840, 330, 0.7],
];
const PAIR_OFF: [number, number][] = [
  [-32, 6],
  [32, -8],
];

/** Out of the door: from the sill (smaller, fading in), down the ramp to its foot, then on to the spot. */
function walkOut(f: number, at: number, to: [number, number], speed = 6): { x: number; y: number; k: number; walking: boolean; grow: number } {
  const rampDur = 22;
  const dist = Math.hypot(to[0] - FOOT[0], to[1] - FOOT[1]);
  const dur = Math.max(10, dist / speed);
  if (f < at) return { x: SILL[0], y: SILL[1], k: 0, walking: false, grow: 0.8 };
  if (f < at + rampDur) {
    const t = (f - at) / rampDur;
    return { x: lerp(SILL[0], FOOT[0], t), y: lerp(SILL[1], FOOT[1], t), k: clamp01((f - at) / 6), walking: true, grow: lerp(0.8, 1, t) };
  }
  const t = clamp01((f - at - rampDur) / dur);
  const e = 1 - Math.pow(1 - t, 1.6);
  return { x: lerp(FOOT[0], to[0], e), y: lerp(FOOT[1], to[1], e), k: 1, walking: t < 1, grow: 1 };
}

export const B10GoOut: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("10.2");
  const b3 = B("10.3");
  const b4 = B("10.4");
  const b5 = B("10.5");
  const b6 = B("10.6");
  const b7 = B("10.7");

  // ---- 10.1: the covering lifts ("removed the covering" @14-60); Noah comes up into the opening; looks (@86)
  const lift = ramp(f, 12, 46);
  const noahUp = keys(f, [30, 58, b3 + 250, b3 + 276], [0, 1, 1, 0]);
  const look = f < 80 ? 0 : f < 118 ? wave(f - 80, 38, 12) : 0;
  const noahExpr: CastExpr = f < 118 ? "calm" : f < b3 + 20 ? "happy" : "awe";
  // ---- 10.3: God's light from above ("Then God spoke" @327 .. "with you" @560)
  const light = keys(f, [b3 + 6, b3 + 30, b3 + 250, b4 + 10], [0, 1, 1, 0]);
  // the door opens and the ramp comes down as the words end ("with you." @551-580)
  const doorOpen = f >= b3 + 262;
  const rampK = ramp(f, b3 + 262, b3 + 284);

  // ---- sprouts: on "ground was dry" (@168-192) and "Hooray" (@257), more on Pip's "Hello, dry ground!" (@1010)
  const SPROUTS: [number, number, number, number][] = [
    [170, 520, 900, 0.9],
    [178, 860, 960, 1.0],
    [186, 300, 1010, 1.1],
    [194, 1480, 1060, 0.9],
    [b2 + 38, 640, 1050, 1.0],
    [b2 + 42, 1150, 900, 0.8],
    [b2 + 46, 160, 900, 0.9],
    [b6 + 50, 820, 1070, 1.0],
    [b6 + 56, 1260, 1075, 0.9],
  ];

  // ---- the family: out in the line's order (10.4: "went out" @622, "sons" @666, "wife" @694, "wives" @738)
  const famAt: Record<string, number> = { noah: b4 + 10, sons: b4 + 54, wife: b4 + 84, wives: b4 + 120 };
  const turnFront = f >= b6 + 20;
  // ---- the animals: "every animal" (@785-797), "every creeping thing" (@835-852), "every bird" (@876-888)
  const beastAt: Record<string, number> = { animals: b5 + 8, creeping: b5 + 60 };
  const birdAt = (i: number) => b5 + 98 + i * 8;

  // ---- Pip: on the roof ridge; 10.2 a hop; 10.6 flutters down to the ground among them
  const ridge = rigPt(ARK10, RIG.ridge);
  const GROUND: [number, number] = [880, 1000];
  const fly = ramp(f, b6 - 6, b6 + 46, (x) => 1 - Math.pow(1 - x, 2));
  const [px, py] = fly <= 0 ? ridge : fly >= 1 ? GROUND : qbez(fly, ridge, [1150, 520], GROUND);
  const pScale = lerp(0.36, 0.5, fly);
  const flying = fly > 0 && fly < 1;
  let pExpr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let pView: "front" | "3q" = "3q";
  let pFlip = true; // looking at Noah in the opening (to his left)
  let tilt = wave(f, 70, 3);
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  let hop = 0;
  if (f >= 118) pExpr = "amazed";
  if (f >= b2 - 4 && f < b3) {
    // "Dry ground!" (@218) amazed; "Hooray!" (@257) a hop, wings up
    pView = "front";
    pFlip = false;
    pExpr = f < b2 + 34 ? "amazed" : "happy";
    wingL = keys(f, [b2 + 30, b2 + 40], [20, 110]) + wave(f, 16, 8);
    wingR = keys(f, [b2 + 30, b2 + 40], [20, 110]) + wave(f, 16, 8, 1);
    hop = f >= b2 + 36 && f < b2 + 56 ? -Math.sin(((f - (b2 + 36)) / 20) * Math.PI) * 22 : 0;
  }
  if (f >= b3 && f < b6 - 6) {
    pExpr = f < b4 ? "amazed" : "happy";
    pView = "3q";
    pFlip = true;
    tilt = f < b4 ? -14 + wave(f, 70, 2) : 10 + wave(f, 60, 3); // looks up at the light, then down at everyone
  }
  if (flying) {
    pExpr = "happy";
    pView = "3q";
    pFlip = true;
    wingL = flap(f, 8, 20, 125);
    wingR = flap(f, 8, 20, 125, 0.6);
    tilt = 0;
  }
  if (fly >= 1) {
    // "Everybody's out!" (@960) happy; "Hello, dry ground!" (@1010) wings open wide
    pView = "front";
    pFlip = false;
    pExpr = "happy";
    wingL = keys(f, [b6 + 46, b6 + 52], [40, 100]) + wave(f, 30, 6);
    wingR = keys(f, [b6 + 46, b6 + 52], [40, 100]) + wave(f, 30, 6, 1);
    tilt = wave(f, 50, 5);
    if (f >= b7) {
      wingL = keys(f, [b7, b7 + 16], [100, 18]) + wave(f, 50, 3);
      wingR = keys(f, [b7, b7 + 16], [100, 18]) + wave(f, 50, 3, 1);
    }
  }

  // ---- camera: in on the roof; out to the dry ground on "He saw"; Pip for 10.2; wide for 10.3-10.5; Pip for 10.6
  const zoom = keys(f, [0, 110, 180, b2 - 6, b2 + 10, b3 - 6, b3 + 20, b6 - 6, b6 + 46, b7, END], [1.28, 1.28, 1.0, 1.0, 1.16, 1.16, 1.0, 1.0, 1.12, 1.1, 1.02]);
  const cx = keys(f, [0, 110, 180, b2 - 6, b2 + 10, b3 - 6, b3 + 20, b6 - 6, b6 + 46, b7, END], [1260, 1260, 960, 960, 1320, 1320, 960, 960, 760, 760, 960]);
  const cy = keys(f, [0, 110, 180, b2 - 6, b2 + 10, b3 - 6, b3 + 20, b6 - 6, b6 + 46, b7, END], [460, 460, 540, 540, 480, 480, 540, 545, 615, 615, 550]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  // people and animals drawn back to front (by y)
  type Item = { y: number; node: React.ReactNode };
  const items: Item[] = [];
  FAMILY_OUT.forEach((w, i) => {
    const at = famAt[w.key] + w.dx;
    const p = walkOut(f, at, [w.x, w.y], 5.5);
    if (p.k <= 0) return;
    const step = p.walking ? -Math.abs(Math.sin((Math.PI * (f + i * 5)) / 11)) * 9 * w.s : 0;
    const arrived = !p.walking && f > at + 10;
    const happyNow = arrived || f >= b6;
    items.push({
      y: p.y,
      node: (
        <Person
          key={w.who}
          who={w.who}
          x={p.x}
          y={p.y + step + wave(f, 90, 1.2 * w.s, i)}
          scale={w.s * p.grow}
          view={turnFront && arrived ? "front" : "3q"}
          flipX={!(turnFront && arrived)}
          expr={happyNow ? "happy" : "calm"}
          headTilt={wave(f, 80, 2, i)}
          armL={turnFront && arrived && (w.who === "japheth-wife" || w.who === "noah") ? { shoulder: 150 + wave(f, 16, 16), elbow: 20, hand: "wave" } : undefined}
          blink={blinkAt(f, 109, i * 31)}
          opacity={p.k}
        />
      ),
    });
  });
  BEASTS.forEach((a, i) => {
    const at = beastAt[a.key] + a.dx;
    const p = walkOut(f, at, [a.x, a.y], 8);
    if (p.k <= 0) return;
    const bob = p.walking ? -Math.abs(Math.sin((f - at) / 4 + i)) * 9 * a.s : 0;
    items.push({
      y: p.y,
      node: (
        <div key={`a${i}`} style={{ position: "absolute", inset: 0, opacity: p.k }}>
          <Animal kind={a.kind} x={p.x} y={p.y + bob} s={a.s * p.grow} flipX={p.x < a.x - 1 || !p.walking} f={f + i * 13} />
        </div>
      ),
    });
  });
  items.sort((a, b) => a.y - b.y);

  const win = rigPt(ARK10, RIG.window);
  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <WorldPiece name="sky/day" />
        <WorldPiece name="weather/cloud-a" x={420 + wave(f, 500, 30)} y={200} scale={0.55} />
        <WorldPiece name="weather/cloud-c" x={1680 + wave(f, 520, 30, 1)} y={150} scale={0.5} />
        <WorldPiece name="dryland/hills-far" />
        <WorldPiece name="dryground/olive-tree" x={130} y={800} scale={0.78} rotate={wave(f, 160, 1)} />
        <GodLight f={f} k={light} x={960} y={-140} scale={0.8} />
        <WorldPiece name="dryground/ground" />
        <WorldPiece name="ark/shadow" x={ARK10[0]} y={ARK10[1]} scale={ARK10[2]} />
        <ArkRig x={ARK10[0]} y={ARK10[1]} scale={ARK10[2]} roofLift={lift} doorOpen={doorOpen} window="open">
          {rampK > 0.001 ? <WorldPiece name="ark/ramp" opacity={rampK} /> : null}
          {noahUp > 0.001 ? (
            <Clip top={-548}>
              <Person
                who="noah"
                x={-20}
                y={-335 + (1 - noahUp) * 240}
                scale={0.8}
                view="front"
                expr={noahExpr}
                headTilt={look + (f >= b3 + 20 && f < b3 + 250 ? -8 : 0)}
                blink={blinkAt(f, 100, 3)}
              />
            </Clip>
          ) : null}
        </ArkRig>
        {SPROUTS.map(([at, x, y, s]) => (
          <Sprout key={`${at}-${x}`} f={f} at={at} x={x} y={y} s={s} flipX={x % 2 === 0} />
        ))}
        {items.map((it) => it.node)}
        {BIRDS.map(([kind, bx, by, s], i) => {
          const at = birdAt(i);
          if (f < at) return null;
          const t = ramp(f, at, at + 60, (x) => 1 - Math.pow(1 - x, 2));
          return PAIR_OFF.map(([ox, oy], j) => (
            <Bird
              key={`${i}-${j}`}
              kind={kind}
              x={lerp(win[0], bx, t) + ox * t + wave(f, 60 + i * 5, 6, j)}
              y={lerp(win[1], by, t) + oy * t + wave(f, 46 + i * 3, 6, i)}
              f={f}
              s={s * lerp(0.6, 1, t)}
              flipX={bx < win[0]}
              phase={i * 2 + j * 3}
              rate={t < 1 ? 4 : 6}
              rotate={wave(f, 50, 4, i)}
            />
          ));
        })}
        <Pip
          x={px}
          y={py + hop + (flying ? 0 : wave(f, 70, 1.5))}
          scale={pScale}
          view={pView}
          flipX={pFlip}
          expr={pExpr}
          mouth={mouth}
          headTilt={tilt}
          wingL={wingL}
          wingR={wingR}
          feet={flying ? "tuck" : "stand"}
          blink={blinkAt(f, 92, 17)}
          scarfAngle={8 + wave(f, 40, 5)}
        />
      </Camera>
      <Vignette />
      <FadeIn t={f} len={14} from={0.5} />
    </AbsoluteFill>
  );
};
