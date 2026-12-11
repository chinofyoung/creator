import React, { useContext } from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { CastWho } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, clamp01, flap, keys, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Animal, AnimalKind, ArkOnLand, Bird, BirdKind, capCam, clampCam, Fam, FieldNear, LAND_BOUNDS, RainSky, RAMP_PATH, ShortZoomCap, stepBob, Vignette, walkAlong } from "./common";

// Beat 1, "Into the ark" (1.1-1.6), Gen 7:6-9. The finished ark (door open, ramp down) on the field under a soft
// overcast sky (light grey-blue clouds, no rain yet). The family of eight waits in a line left of the ramp.
// 1.1 "Noah was six hundred years old...": close on Noah at the ramp foot, looking up at the clouds; Pip beside him.
// 1.2 Pip: "Six hundred years old? That's a lot of birthdays!" (giggles); Noah smiles down at him.
// 1.3 "Noah went into the ship with his sons, his wife, and his sons' wives.": wide; Pip flutters up onto the roof;
//      Noah walks up the ramp and in on "Noah went", his wife on "his wife".
// 1.4 Pip: "In they go! Shem, Ham, and Japheth, and everybody!": each son walks in on his name, each wife with him.
// 1.5 "And the animals came too. They went by pairs to Noah...": pairs walk in two by two from the left, up the ramp
//      and in (zebras, lions, lambs, elephants, bears, rabbits); two bird pairs fly in at the door.
// 1.6 Pip: "Two by two! Here come the giraffes!": the giraffe pair walks in from the left on "giraffes".
// People and animals fade out as they pass through the door (going inside). ShortZoomCap-aware (wide group shot).

const S0 = segById("1.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("1").duration;

/** the ark for beats 1-2 (door ~ x 1124, ramp foot ~ x 820) */
export const ARK1: [number, number, number] = [1290, 905, 1.0];
const toStage = ([x, y]: [number, number]): [number, number] => [ARK1[0] + x * ARK1[2], ARK1[1] + y * ARK1[2]];
const RAMP_STAGE = RAMP_PATH.map(toStage);

type Member = { who: CastWho; x: number; y: number; s: number; go: number };

export const B1IntoTheArk: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const abs = seg.startFrame + frame;
  const mouth = mouthAt(seg, frame);
  const cap = useContext(ShortZoomCap);
  const b2 = B("1.2");
  const b3 = B("1.3");
  const b4 = B("1.4");
  const b5 = B("1.5");
  const b6 = B("1.6");

  // ---- the family: a line left of the ramp; each walks in on their word
  const FAMILY: Member[] = [
    { who: "noah", x: 760, y: 958, s: 0.4, go: b3 + 4 },
    { who: "noah-wife", x: 668, y: 972, s: 0.39, go: b3 + 88 },
    { who: "shem", x: 578, y: 952, s: 0.4, go: b4 + 38 },
    { who: "shem-wife", x: 492, y: 968, s: 0.39, go: b4 + 50 },
    { who: "ham", x: 404, y: 954, s: 0.4, go: b4 + 56 },
    { who: "ham-wife", x: 318, y: 970, s: 0.39, go: b4 + 66 },
    { who: "japheth", x: 230, y: 952, s: 0.4, go: b4 + 74 },
    { who: "japheth-wife", x: 144, y: 968, s: 0.39, go: b4 + 86 },
  ];

  // ---- animal pairs (walk on from the left, up the ramp, in): [kind, start, scale]
  const PAIRS: [AnimalKind, number, number][] = [
    ["zebra", b5 + 8, 0.6],
    ["lion", b5 + 52, 0.6],
    ["lamb", b5 + 86, 0.56],
    ["elephant", b5 + 128, 0.6],
    ["bear", b5 + 168, 0.56],
    ["rabbit", b5 + 206, 0.62],
  ];
  const BIRDS: [BirdKind, number][] = [
    ["dove", b5 + 150],
    ["teal", b5 + 180],
  ];
  const giraffeAt = b6 + 24;

  // ---- Pip: beside Noah on the grass (1.1-1.2), flutters up to the roof's left end (1.3 on)
  const PIP_GROUND: [number, number] = [990, 1012];
  const PIP_ROOF: [number, number] = toStage([-330, -548]);
  const up = ramp(f, b3 + 20, b3 + 52, (x) => 1 - Math.pow(1 - x, 2));
  const [px, py] = up <= 0 ? PIP_GROUND : up >= 1 ? PIP_ROOF : qbez(up, PIP_GROUND, [1180, 480], PIP_ROOF);
  const flying = up > 0 && up < 1;
  let pExpr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let pTilt: number | undefined = -10 + wave(f, 70, 3);
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  let pFlip = true;
  let hop = 0;
  if (f >= b2 && f < b3) {
    pExpr = f < b2 + 62 ? "amazed" : "giggling";
    pTilt = f < b2 + 62 ? 6 : wave(f, 16, 5);
    if (f >= b2 + 62) {
      wingL = 40 + wave(f, 12, 10);
      wingR = 40 + wave(f, 12, 10, 1);
    }
  }
  if (f >= b3) {
    pFlip = true;
    pExpr = "happy";
    pTilt = wave(f, 60, 4);
  }
  if (flying) {
    wingL = flap(f, 7, 25, 130);
    wingR = flap(f, 7, 25, 130, 0.6);
  }
  // 1.4 "In they go!": a wing points to the door; names
  if (f >= b4 && f < b5) {
    pExpr = "happy";
    wingL = keys(f, [b4, b4 + 8, b4 + 100, b4 + 120], [12, 85, 85, 40]);
    hop = -Math.abs(Math.sin(((f - b4 - 100) * Math.PI) / 12)) * 10 * (f > b4 + 100 && f < b4 + 136 ? 1 : 0);
  }
  // 1.6 "Two by two!": bounces, wings up on "giraffes"
  if (f >= b6) {
    pExpr = f >= b6 + 56 ? "amazed" : "giggling";
    wingL = 50 + wave(f, 10, 18);
    wingR = 50 + wave(f, 10, 18, 1);
    hop = -Math.abs(Math.sin(((f - b6) * Math.PI) / 11)) * 10;
  }

  // ---- camera: close on Noah and Pip (1.1-1.2), then the whole ark for the boarding
  const zoom0 = keys(f, [0, b3 - 10, b3 + 30, b5, END], [1.32, 1.36, 1.06, 1.08, 1.1]);
  const cx0 = keys(f, [0, b3 - 10, b3 + 30, b5, END], [840, 860, 960, 900, 880]);
  const cy0 = keys(f, [0, b3 - 10, b3 + 30, END], [690, 690, 600, 620]);
  const c = capCam(cap, zoom0, cx0);
  const cam = clampCam(c.zoom, c.x, cy0, LAND_BOUNDS);

  const nHappy = f >= b2 + 40;
  const walkers = FAMILY.map((m, i) => <Walker key={m.who} m={m} f={f} i={i} noahLook={m.who === "noah" ? (nHappy ? 6 : -10) : undefined} />);

  return (
    <AbsoluteFill style={{ background: "#B9C6D6" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <RainSky f={abs} rain={0} cover={keys(f, [0, END], [0.42, 0.55])} />
        <WorldPiece name="dryland/hills-far" />
        <WorldPiece name="dryland/field" />
        <ArkOnLand x={ARK1[0]} y={ARK1[1]} scale={ARK1[2]} />
        {/* the family and the pairs, back to front */}
        {walkers}
        {PAIRS.map(([k, at, s], i) => (
          <React.Fragment key={k}>
            <PairAnimal kind={k} at={at} s={s} f={f} lag={0} dy={0} i={i} />
            <PairAnimal kind={k} at={at} s={s * 0.95} f={f} lag={24} dy={10} i={i + 7} />
          </React.Fragment>
        ))}
        <PairAnimal kind="giraffe" at={giraffeAt} s={0.85} f={f} lag={0} dy={0} i={20} speed={9} from={-120} />
        <PairAnimal kind="giraffe" at={giraffeAt} s={0.8} f={f} lag={22} dy={10} i={21} speed={9} from={-120} />
        {BIRDS.map(([k, at], i) => (
          <BirdPair key={k} kind={k} at={at} f={f} i={i} />
        ))}
        <Pip
          x={px}
          y={py + hop + (flying ? 0 : wave(f, 70, 2))}
          scale={up > 0.5 ? 0.5 : 0.62}
          view={flying ? "side" : "3q"}
          flipX={pFlip}
          expr={pExpr}
          mouth={mouth}
          headTilt={pTilt}
          wingL={wingL}
          wingR={wingR}
          feet={flying ? "tuck" : "stand"}
          blink={blinkAt(f, 97, 21)}
          scarfAngle={8 + wave(f, 45, 4)}
        />
        <FieldNear />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};

/** Walk path from a ground spot to the ramp foot, up the ramp and in at the door (stage coords). */
const pathFrom = (x: number, y: number): [number, number][] => [[x, y], [RAMP_STAGE[0][0] - 10, RAMP_STAGE[0][1] + 34], ...RAMP_STAGE];
const plen = (p: [number, number][]) => p.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
/** opacity as a walker passes through the door (the last ~70 px of the path) */
const doorFade = (dist: number, total: number) => clamp01((total - dist) / 70);

const Walker: React.FC<{ m: Member; f: number; i: number; noahLook?: number }> = ({ m, f, i, noahLook }) => {
  const path = pathFrom(m.x, m.y);
  const total = plen(path);
  const SPEED = 6.5;
  const dist = Math.max(0, (f - m.go) * SPEED);
  if (dist >= total) return null;
  const walking = f >= m.go;
  const [x, y] = walking ? walkAlong(path, dist / total) : [m.x, m.y];
  return (
    <Fam
      who={m.who}
      f={f}
      x={x}
      y={y + (walking ? stepBob(f - m.go, 12, 6 * m.s) : 0)}
      scale={m.s}
      view="3q"
      expr={walking ? "happy" : "calm"}
      headTilt={noahLook !== undefined && !walking ? noahLook + wave(f, 90, 1.5) : undefined}
      opacity={doorFade(dist, total)}
      phase={i}
    />
  );
};

const PairAnimal: React.FC<{ kind: AnimalKind; at: number; s: number; f: number; lag: number; dy: number; i: number; speed?: number; from?: number }> = ({
  kind,
  at,
  s,
  f,
  lag,
  dy,
  i,
  speed = 8,
  from = -260,
}) => {
  const go = at + lag;
  if (f < go) return null;
  const path = pathFrom(from, 960 + dy);
  const total = plen(path);
  const dist = (f - go) * speed;
  if (dist >= total) return null;
  const [x, y] = walkAlong(path, dist / total);
  const bob = -Math.abs(Math.sin((f - go) / 4 + i)) * 9 * s;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: doorFade(dist, total) }}>
      <Animal kind={kind} x={x} y={y + dy * 0 + bob} s={s} flipX f={f + i * 13} />
    </div>
  );
};

/** A pair of birds flying in from the upper left and in at the door. */
const BirdPair: React.FC<{ kind: BirdKind; at: number; f: number; i: number }> = ({ kind, at, f, i }) => {
  const door = RAMP_STAGE[2];
  return (
    <>
      {[0, 1].map((j) => {
        const t = ramp(f, at + j * 10, at + j * 10 + 90, (x) => x);
        if (t <= 0 || t >= 1) return null;
        const [x, y] = qbez(t, [-120, 200 + j * 40 + i * 30], [700, 260], [door[0], door[1] - 90 + j * 16]);
        return <Bird key={j} kind={kind} x={x} y={y + wave(f, 30, 6, j)} f={f} s={0.75} rotate={8} phase={j * 3} opacity={clamp01((1 - t) / 0.12)} />;
      })}
    </>
  );
};
