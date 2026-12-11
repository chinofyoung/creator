import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import type { CastWho } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lerp, popScale, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bear, clampCam, DryLand, Elephant, Fam, FieldNear, FlyBird, Giraffe, LAND_BOUNDS, Lamb, Lion, PopPiece, Rabbit, RigProps, stepBob, Vignette, Zebra } from "./common";

// Beat 6, two of every sort (6.1-6.5). One wide plain, the camera moving across it.
// 6.1 the family of eight on the left, popping in on their words: Noah ("Noah"), the three sons ("your sons"), his wife
//   ("your wife"), the sons' wives ("your sons' wives").
// 6.2 on "animals" and "two of every sort" pairs walk in from the right two by two: zebras, lions, elephants, giraffes.
// 6.3 birds fly in on "Birds", lambs walk in on "livestock", rabbits hop in on "creeping thing"; on "male and female"
//   each pair turns its heads toward each other.
// 6.4 Pip flies up among the birds: "Birds too? Birds like me!"
// 6.5 "gather food": baskets, sacks, jars and hay pop up in front on "food", "family", "animals".

const B = (id: string) => segById(id).startFrame - segById("6.1").startFrame;
const END = beatSpan("6").duration;
// word frames (beat-relative): 6.1 Noah@24 you@89 sons@120 wife@149 sons'@180 wives@192; 6.2 animals@282 two@329
// sort@361; 6.3 Birds@481 livestock@510 creeping@560 male@651 female@673; 6.4 Birds@719 me@781;
// 6.5 food@855 family@901 animals@951
const B62 = B("6.2");
const ANIMALS = 280;
const B63 = B("6.3");
const BIRDS = 479;
const LIVESTOCK = 508;
const CREEP = 556;
const MALE = 649;
const B64 = B("6.4");
const B65 = B("6.5");
const FOOD = 853;
const FAMILY_W = 899;
const ANIMALS_W = 949;

// the family: [who, x, y, scale, pop]
const FAM: [CastWho, number, number, number, number][] = [
  ["shem-wife", 140, 925, 0.5, 178],
  ["shem", 255, 930, 0.5, 118],
  ["ham", 560, 930, 0.5, 124],
  ["ham-wife", 675, 925, 0.5, 184],
  ["japheth", 195, 1005, 0.56, 130],
  ["noah", 340, 1010, 0.58, 22],
  ["noah-wife", 475, 1008, 0.56, 147],
  ["japheth-wife", 615, 1005, 0.56, 190],
];

type Rig = React.FC<RigProps>;
// the pairs: [rig, x, y, scale, arrive frame, flipX, side (+1 = the first of the pair)]
const PAIRS: [Rig, number, number, number, number, boolean, number][] = [
  [Giraffe, 1640, 860, 0.85, ANIMALS + 54, true, 1],
  [Giraffe, 1765, 872, 0.8, ANIMALS + 60, true, -1],
  [Elephant, 1290, 900, 0.95, ANIMALS + 36, true, 1],
  [Elephant, 1480, 912, 0.9, ANIMALS + 42, true, -1],
  [Zebra, 930, 925, 0.72, ANIMALS, true, 1],
  [Zebra, 1055, 935, 0.68, ANIMALS + 6, true, -1],
  [Lion, 1180, 985, 0.66, ANIMALS + 18, false, 1],
  [Lion, 1300, 995, 0.62, ANIMALS + 24, false, -1],
  [Lamb, 1500, 990, 0.66, LIVESTOCK, true, 1],
  [Lamb, 1595, 996, 0.62, LIVESTOCK + 6, true, -1],
  [Bear, 1710, 975, 0.64, LIVESTOCK + 16, false, 1],
  [Bear, 1815, 982, 0.6, LIVESTOCK + 22, false, -1],
];
const RABBITS: [number, number, number, number][] = [
  [1120, 1040, 0.6, CREEP],
  [1190, 1046, 0.56, CREEP + 6],
];
const WALK = 54;

// birds: [kind, hover x, hover y, scale, arrive, phase]
const BIRD: ["dove" | "teal" | "coral" | "gold", number, number, number, number, number][] = [
  ["dove", 860, 330, 1.05, BIRDS, 0],
  ["dove", 960, 310, 1.0, BIRDS + 4, 2],
  ["teal", 1150, 250, 0.9, BIRDS + 10, 1],
  ["teal", 1240, 270, 0.86, BIRDS + 14, 3],
  ["coral", 640, 240, 0.85, BIRDS + 20, 4],
  ["coral", 730, 220, 0.8, BIRDS + 24, 1],
];

// food: [piece, x, y, scale, pop]
const FOODS: [string, number, number, number, number][] = [
  ["food/basket-grain", 800, 1010, 0.6, FOOD],
  ["food/basket-fruit", 905, 1018, 0.6, FOOD + 6],
  ["food/sacks-pair", 1010, 1000, 0.6, FAMILY_W],
  ["food/jar", 745, 1030, 0.5, FAMILY_W + 6],
  ["food/jar-tall", 1065, 1030, 0.5, FAMILY_W + 10],
  ["food/hay", 1420, 1010, 0.7, ANIMALS_W],
  ["food/hay", 1660, 1015, 0.6, ANIMALS_W + 6],
];

const PIP_SPOT: [number, number] = [1040, 470];

export const B6TwoOfEvery: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const pair = ramp(f, MALE, MALE + 12) * (1 - ramp(f, MALE + 70, MALE + 90));

  // Pip flies in on 6.4 and hovers among the birds
  const pipT = ramp(f, B64 - 16, B64 + 14, (x) => 1 - Math.pow(1 - x, 2));
  const [px, py] = qbez(pipT, [2080, 700], [1500, 380], PIP_SPOT);

  const zoom = keys(f, [0, 60, B62 - 10, B62 + 60, B63, B64 - 20, B64 + 20, B65 - 10, B65 + 30, END], [1.2, 1.24, 1.2, 1.02, 1.0, 1.02, 1.22, 1.22, 1.04, 1.06]);
  const cx = keys(f, [0, B62 - 10, B62 + 80, B63, B64 - 20, B64 + 20, B65 - 10, B65 + 30, END], [420, 460, 1000, 1000, 1000, PIP_SPOT[0] - 60, PIP_SPOT[0] - 40, 940, 980]);
  const cy = keys(f, [0, B62 - 10, B62 + 80, B64 - 20, B64 + 20, B65 - 10, B65 + 30, END], [760, 760, 600, 580, 470, 470, 600, 620]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryLand />
        <WorldPiece name="dryland/cypress-a" x={760} y={830} scale={0.7} rotate={wave(f, 160, 0.8)} />
        <WorldPiece name="dryland/cypress-b" x={820} y={840} scale={0.65} rotate={wave(f, 170, 0.8, 1)} />
        <WorldPiece name="dryland/house-noah" x={300} y={830} scale={0.6} />
        {BIRD.map(([kind, hx, hy, s, at, ph], i) => {
          const t = ramp(f, at, at + 40, (x) => 1 - Math.pow(1 - x, 2));
          if (t <= 0) return null;
          const x = lerp(2100 + i * 60, hx, t) + wave(f, 120 + i * 13, 26, ph);
          const y = lerp(120, hy, t) + wave(f, 70 + i * 9, 12, ph);
          return <FlyBird key={i} kind={kind} x={x} y={y} f={f} phase={i * 2} scale={s} flipX rotate={8 + (i % 2 ? pair * -6 : pair * 6)} />;
        })}
        {PAIRS.map(([R, x, y, s, at, flipX, side], i) => {
          const t = ramp(f, at, at + WALK, (v) => v);
          if (t <= 0) return null;
          const walking = t < 1;
          const ax = lerp(x + 700, x, t);
          return <R key={i} x={ax} y={y + (walking ? stepBob(f - at, 12, 5) : 0)} s={s} flipX={flipX} f={f + i * 17} head={side * pair * 10} />;
        })}
        {RABBITS.map(([x, y, s, at], i) => {
          const t = ramp(f, at, at + 46, (v) => v);
          if (t <= 0) return null;
          const hop = t < 1 ? -Math.abs(Math.sin(t * Math.PI * 4)) * 34 : 0;
          return <Rabbit key={`r${i}`} x={lerp(x + 500, x, t)} y={y + hop} s={s} flipX f={f + i * 11} head={(i ? -1 : 1) * pair * 10} shadow={t >= 1} />;
        })}
        {FAM.map(([who, x, y, s, at], i) => {
          const k = popScale(f, at);
          if (k <= 0.01) return null;
          return (
            <React.Fragment key={who}>
              <WorldPiece name="land/contact-shadow" x={x} y={y + 4} scale={0.5} opacity={0.35} />
              <Fam f={f} phase={i} who={who} x={x} y={y} scale={s * k} view="3q" expr={i % 3 ? "happy" : "calm"} />
            </React.Fragment>
          );
        })}
        {FOODS.map(([n, x, y, s, at], i) => (
          <PopPiece key={`fd${i}`} name={n} x={x} y={y} s={s * popScale(f, at)} />
        ))}
        {pipT > 0 && f < END ? (
          <Pip
            x={px}
            y={py + (pipT >= 1 ? wave(f, 40, 10) : 0)}
            scale={0.72}
            view="side"
            flipX
            expr="happy"
            mouth={mouth}
            feet="tuck"
            wingL={flap(f, 8, 25, 135)}
            wingR={flap(f, 8, 25, 135, 0.6)}
            scarfAngle={60 + wave(f, 8, 10)}
            blink={blinkAt(f, 90, 45)}
          />
        ) : null}
        <FieldNear />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
