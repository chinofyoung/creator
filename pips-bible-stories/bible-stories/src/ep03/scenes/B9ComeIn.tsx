import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Person } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lerp, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, GodLight, Vignette } from "./common";
import { AnimalKind, ARK_DONE, ArkBuild, Bird, BirdKind, DryBackdrop, Glint, WalkIn } from "./lateKit";

// Beat 9, "Come into the ship" (9.1-9.5), Gen 7:1-4. The finished ark (door open, ramp down) on the dry field; the
// sky stays clear (no clouds, no rain, no water) and turns golden toward the end.
// 9.1 "Then Yahweh said to Noah, 'Come with all of your household into the ship.'": warm rays from above around
//      Noah (God only as light); Noah listens in awe; on "Come" a soft glint at the open door. Pip stays beside the
//      light, never in it.
// 9.2 "...seven pairs of some kinds of animals, and seven pairs of the birds.": pairs of lambs walk in on the first
//      "seven pairs"; on the second, seven pairs of birds fly in and settle over the ark, two by two.
// 9.3 "Of the other animals, one pair each: a male and a female.": one pair each of zebras, giraffes, lions, bears,
//      elephants and rabbits walk in to wait near the ark (nobody goes in).
// 9.4 Pip flutters up among the birds: "Seven pairs of birds? That's fourteen of each kind!"
// 9.5 "And God said that in seven days, the rain would begin.": calm; the camera eases back, the clear sky warms to
//      golden afternoon, Pip settles back down; everyone waits.

const S0 = segById("9.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("9").duration;

// ---- the ready layout (shared with beat 10): the ark right of centre, its ramp foot at about x 985
export const ARK9: [number, number, number] = [1360, 830, 0.72];
/** the animals' final spots: [kind, x, y, scale, flipX, walk-in from (dx), arrival frame key] */
export type Spot = [AnimalKind, number, number, number, boolean, number, string];
export const ANIMALS: Spot[] = [
  // 9.2 "seven pairs of some kinds of animals": the lambs (several pairs), first
  ["lamb", 1480, 1030, 0.46, false, 700, "lambs"],
  ["lamb", 1555, 1042, 0.43, false, 700, "lambs"],
  ["lamb", 1690, 1036, 0.44, false, 700, "lambs2"],
  ["lamb", 1760, 1048, 0.41, false, 700, "lambs2"],
  // 9.3 one pair each
  ["giraffe", 1790, 850, 0.66, false, 560, "giraffe"],
  ["giraffe", 1868, 866, 0.62, false, 560, "giraffe"],
  ["zebra", 330, 878, 0.55, true, -700, "zebra"],
  ["zebra", 425, 892, 0.52, true, -700, "zebra"],
  ["elephant", 1660, 960, 0.62, false, 700, "elephant"],
  ["elephant", 1830, 975, 0.58, false, 700, "elephant"],
  ["bear", 1110, 1000, 0.48, true, 900, "bear"],
  ["bear", 1195, 1012, 0.45, true, 900, "bear"],
  ["lion", 1300, 1046, 0.5, true, 800, "lion"],
  ["lion", 1385, 1058, 0.47, true, 800, "lion"],
  ["rabbit", 1010, 1060, 0.46, true, 900, "rabbit"],
  ["rabbit", 1065, 1068, 0.43, false, 900, "rabbit"],
];
/** seven pairs of birds over the ark: [kind, centre x, centre y, scale] */
export const BIRD_PAIRS: [BirdKind, number, number, number][] = [
  ["dove", 960, 300, 0.85],
  ["teal", 1170, 220, 0.75],
  ["coral", 1390, 190, 0.78],
  ["gold", 1610, 230, 0.75],
  ["dove", 1790, 320, 0.8],
  ["teal", 1250, 360, 0.7],
  ["gold", 1520, 380, 0.7],
];
/** A bird pair's two birds: offsets from the pair centre. */
export const PAIR_OFF: [number, number][] = [
  [-34, 6],
  [34, -8],
];

export const NOAH9: [number, number] = [880, 975];

export const B9ComeIn: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("9.2");
  const b3 = B("9.3");
  const b4 = B("9.4");
  const b5 = B("9.5");

  // arrivals: "seven pairs" (9.2 @53-65) the lambs, a second lamb pair on "animals" (@114); "seven pairs of the birds"
  // (@142-173) the birds; 9.3 "other animals" (@22) zebras + giraffes, "one pair each" (@67-89) bears, lions,
  // elephants, "a male and a female" (@118-144) the rabbits
  const AT: Record<string, number> = {
    lambs: b2 + 50,
    lambs2: b2 + 108,
    zebra: b3 + 18,
    giraffe: b3 + 30,
    bear: b3 + 64,
    lion: b3 + 80,
    elephant: b3 + 96,
    rabbit: b3 + 116,
  };
  const birdAt = (i: number) => b2 + 138 + i * 7;

  // ---- God's light (9.1): rays from above around Noah, fading through 9.2
  const light = keys(f, [0, 12, b2 - 10, b2 + 70], [0, 1, 1, 0]);

  // ---- Noah: awe in the light, then watching the animals come, calm in 9.5
  let nExpr: React.ComponentProps<typeof Person>["expr"] = "awe";
  let nHead = keys(f, [0, 14], [0, -10]) + wave(f, 90, 1.5);
  let nFlip = false;
  if (f >= b2) {
    nExpr = "happy";
    nHead = 2 + wave(f, 80, 2);
  }
  if (f >= b3 + 10 && f < b4) nFlip = f < b3 + 70; // turns to see the zebras coming from the left, then back
  if (f >= b5) {
    nExpr = "peaceful";
    nHead = keys(f, [b5, b5 + 20], [2, -8]) + wave(f, 90, 1.5);
  }

  // ---- Pip: beside the light on the left (9.1-9.3); flutters up among the birds in 9.4; settles back in 9.5
  const PIP_GROUND: [number, number] = [300, 985];
  const PIP_AIR: [number, number] = [760, 330];
  const up = ramp(f, b4 - 14, b4 + 14, (x) => 1 - Math.pow(1 - x, 2));
  const down = ramp(f, b5 + 30, b5 + 64, (x) => x * x * (3 - 2 * x));
  let pp: [number, number] = PIP_GROUND;
  if (up > 0 && down <= 0) pp = qbez(up, PIP_GROUND, [420, 380], PIP_AIR);
  if (down > 0) pp = qbez(down, PIP_AIR, [420, 380], PIP_GROUND);
  const inAir = up > 0 && down < 1;
  let pExpr: React.ComponentProps<typeof Pip>["expr"] = "amazed";
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  let pTilt = -8 + wave(f, 70, 3);
  let pView: "front" | "3q" = "3q";
  if (f >= b2 && f < b4) {
    pExpr = "happy";
    pTilt = 6 + wave(f, 60, 3);
  }
  if (inAir) {
    wingL = flap(f, 8, 20, 125);
    wingR = flap(f, 8, 20, 125, 0.6);
    pExpr = f >= b4 + 70 ? "amazed" : "curious";
    pTilt = f < b4 + 60 ? wave(f, 20, 8) : -4; // looking from pair to pair, counting
  }
  if (f >= b5 + 64) {
    pExpr = "happy";
    pView = "front";
    pTilt = 6 + wave(f, 70, 3);
  }

  // ---- the sky warms to golden afternoon in 9.5
  const golden = ramp(f, b5 - 10, END - 10);

  // ---- camera: in on Noah in the light; out as the animals come; a gentle drift up to the birds in 9.4; back
  const zoom = keys(f, [0, b2 - 20, b2 + 60, b3, b4, b5, END], [1.16, 1.18, 1.04, 1.0, 1.04, 1.02, 1.0]);
  const cx = keys(f, [0, b2 - 20, b2 + 60, b4, b5, END], [940, 960, 1060, 1000, 980, 960]);
  const cy = keys(f, [0, b2 - 20, b2 + 60, b4, b4 + 60, b5, END], [580, 580, 548, 540, 520, 535, 540]);
  const cam = clampCam(zoom, cx, cy);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryBackdrop golden={golden} />
        <GodLight f={f} k={light} x={NOAH9[0] + 40} pool={[NOAH9[0], NOAH9[1] - 150]} poolScale={0.42} />
        <WorldPiece name="dryland/cypress-a" x={1905} y={790} scale={0.72} rotate={wave(f, 160, 1)} />
        <WorldPiece name="dryland/cypress-b" x={90} y={805} scale={0.72} rotate={wave(f, 170, 1, 1)} />
        <ArkBuild x={ARK9[0]} y={ARK9[1]} scale={ARK9[2]} parts={ARK_DONE} />
        <Glint f={f} at={67} x={ARK9[0] - 120} y={ARK9[1] - 120} r={150} len={26} />
        <WorldPiece name="food/sacks-pair" x={1590} y={880} scale={0.48} />
        <WorldPiece name="food/basket-grain" x={1680} y={888} scale={0.42} />
        <WorldPiece name="food/hay" x={1060} y={880} scale={0.5} />
        <WorldPiece name="dryland/log-pile" x={210} y={1035} scale={0.7} />
        {ANIMALS.filter((a) => a[2] < 960).map(([k, x, y, s, fl, from, key], i) => (
          <WalkIn key={`b${i}`} kind={k} f={f} at={AT[key] + (i % 2) * 8} x={x} y={y} from={from} s={s} flipX={fl} phase={i} />
        ))}
        <Person
          who="noah"
          x={NOAH9[0]}
          y={NOAH9[1]}
          scale={0.7}
          view="3q"
          flipX={nFlip}
          expr={nExpr}
          headTilt={nHead}
          armL={f < b2 ? { shoulder: -25, elbow: -50, hand: "open" } : undefined}
          blink={blinkAt(f, 104, 9)}
        />
        {ANIMALS.filter((a) => a[2] >= 960).map(([k, x, y, s, fl, from, key], i) => (
          <WalkIn key={`f${i}`} kind={k} f={f} at={AT[key] + (i % 2) * 8} x={x} y={y} from={from} s={s} flipX={fl} phase={i + 3} />
        ))}
        {BIRD_PAIRS.map(([kind, bx, by, s], i) => {
          const at = birdAt(i);
          if (f < at) return null;
          const t = ramp(f, at, at + 55, (x) => 1 - Math.pow(1 - x, 2));
          const sx = lerp(bx + 900, bx, t);
          const sy = lerp(by - 160, by, t) + wave(f, 46 + i * 3, 7, i);
          return PAIR_OFF.map(([ox, oy], j) => (
            <Bird key={`${i}-${j}`} kind={kind} x={sx + ox + wave(f, 60 + i * 5, 5, j)} y={sy + oy} f={f} s={s} flipX phase={i * 2 + j * 3} rate={t < 1 ? 4 : 6} rotate={t < 1 ? 6 : wave(f, 50, 4, i)} />
          ));
        })}
        {f < b4 - 14 || down >= 1 ? <WorldPiece name="land/contact-shadow" x={pp[0]} y={pp[1] + 3} scale={0.48} opacity={0.5} /> : null}
        <Pip
          x={pp[0]}
          y={pp[1] + (inAir ? wave(f, 30, 6) : wave(f, 70, 1.5))}
          scale={0.48}
          view={inAir ? "3q" : pView}
          expr={pExpr}
          mouth={mouth}
          headTilt={pTilt}
          wingL={wingL}
          wingR={wingR}
          feet={inAir ? "tuck" : "stand"}
          blink={blinkAt(f, 92, 17)}
          scarfAngle={8 + wave(f, 40, 5)}
        />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
