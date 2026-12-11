import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { CastArm, CastWho } from "../../kit/Person";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, Fam, stepBob, Vignette } from "./common";
import { ANIMALS, ARK9, BIRD_PAIRS, NOAH9, PAIR_OFF } from "./B9ComeIn";
import { Animal, ARK_DONE, ArkBuild, Bird, DryBackdrop, Glint } from "./lateKit";

// Beat 10, "Everyone is ready" (10.1-10.3), Gen 7:5. Beat 9's layout in the golden afternoon: the finished ark (door
// open, ramp down), the animal pairs waiting, the birds over the ark. Clear sky. NOBODY BOARDS (that is Ep04): the
// family stands together at the foot of the ramp.
// 10.1 "Noah did everything that Yahweh commanded him.": Noah waits at the ramp; his wife, then the three sons with
//       their wives walk in from the left, two by two, and stop beside him.
// 10.2 "The ark was ready, and Noah's family was ready.": a warm glint at the open door on "ark was ready" (the
//       paper-pop cue); on "family was ready" everyone smiles, Japheth and Noah's wife wave.
// 10.3 Pip swoops in over them: "Everybody's ready!", wings up; the camera eases back to the whole picture.

const S0 = segById("10.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("10").duration;

type Member = { who: CastWho; x: number; y: number; s: number; at: number; wave?: boolean };
// two rows at the ramp foot (ramp foot ~ x 985): sons and their wives behind, Noah, his wife, Japheth, his wife in front
const FAMILY: Member[] = [
  { who: "noah-wife", x: 805, y: 1012, s: 0.5, at: 4, wave: true },
  { who: "shem-wife", x: 560, y: 948, s: 0.44, at: 22 },
  { who: "shem", x: 648, y: 952, s: 0.44, at: 28 },
  { who: "ham-wife", x: 738, y: 948, s: 0.44, at: 40 },
  { who: "ham", x: 826, y: 952, s: 0.44, at: 46 },
  { who: "japheth-wife", x: 600, y: 1030, s: 0.5, at: 58 },
  { who: "japheth", x: 705, y: 1034, s: 0.5, at: 64, wave: true },
];
const WALK = 56;
const WAVE_ARM = (f: number): CastArm => ({ shoulder: 150 + wave(f, 14, 12), elbow: 10, hand: "wave" });

export const B10Ready: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("10.2");
  const b3 = B("10.3");
  const happyAt = b2 + 52; // "and Noah's family was ready" (@55-91)

  // ---- Pip: swoops in from the upper left during 10.2's end, hovers over the family on "Everybody's ready!"
  const swoop = ramp(f, b3 - 26, b3 + 6, (x) => 1 - Math.pow(1 - x, 2));
  const PIP_AT: [number, number] = [470, 640];
  const [px, py] = swoop >= 1 ? PIP_AT : qbez(swoop, [-140, 260], [200, 360], PIP_AT);
  const cheer = ramp(f, b3 + 20, b3 + 30);
  const pWingL = swoop < 1 ? flap(f, 8, 20, 125) : flap(f, 10, 40 + 50 * cheer, 130);
  const pWingR = swoop < 1 ? flap(f, 8, 20, 125, 0.6) : flap(f, 10, 40 + 50 * cheer, 130, 0.6);

  // ---- camera: close on the family at the ramp, easing back to the whole ready picture
  const zoom = keys(f, [0, b2, b3, END], [1.14, 1.12, 1.06, 1.02]);
  const cx = keys(f, [0, b2, b3, END], [860, 900, 940, 960]);
  const cy = keys(f, [0, b3, END], [610, 580, 550]);
  const cam = clampCam(zoom, cx, cy);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DryBackdrop golden={1} />
        <WorldPiece name="dryland/cypress-a" x={1905} y={790} scale={0.72} rotate={wave(f, 160, 1)} />
        <WorldPiece name="dryland/cypress-b" x={90} y={805} scale={0.72} rotate={wave(f, 170, 1, 1)} />
        <ArkBuild x={ARK9[0]} y={ARK9[1]} scale={ARK9[2]} parts={ARK_DONE} />
        <Glint f={f} at={b2 + 20} x={ARK9[0] - 120} y={ARK9[1] - 120} r={170} len={30} />
        <WorldPiece name="food/sacks-pair" x={1590} y={880} scale={0.48} />
        <WorldPiece name="food/basket-grain" x={1680} y={888} scale={0.42} />
        <WorldPiece name="food/hay" x={1060} y={880} scale={0.5} />
        <WorldPiece name="dryland/log-pile" x={210} y={1035} scale={0.7} />
        {ANIMALS.map(([k, x, y, s, fl], i) => (
          <Animal key={i} kind={k} x={x} y={y} s={s} flipX={fl} f={f + i * 13} />
        ))}
        {/* the family: back row first, then Noah and the front row */}
        {FAMILY.filter((m) => m.y < 1000).map((m, i) => (
          <Walker key={m.who} m={m} f={f} i={i} happyAt={happyAt} />
        ))}
        <Fam
          who="noah"
          f={f}
          x={NOAH9[0] + 40}
          y={NOAH9[1] + 25}
          scale={0.52}
          view="3q"
          flipX
          expr={f >= happyAt - 20 ? "happy" : "calm"}
          headTilt={wave(f, 80, 2)}
          phase={2}
        />
        {FAMILY.filter((m) => m.y >= 1000).map((m, i) => (
          <Walker key={m.who} m={m} f={f} i={i + 4} happyAt={happyAt} />
        ))}
        {BIRD_PAIRS.map(([kind, bx, by, s], i) =>
          PAIR_OFF.map(([ox, oy], j) => (
            <Bird key={`${i}-${j}`} kind={kind} x={bx + ox + wave(f, 60 + i * 5, 5, j)} y={by + oy + wave(f, 46 + i * 3, 7, i)} f={f} s={s} flipX phase={i * 2 + j * 3} rate={6} rotate={wave(f, 50, 4, i)} />
          )),
        )}
        <Pip
          x={px}
          y={py + wave(f, 30, 6)}
          scale={0.52}
          view={swoop < 1 ? "3q" : "front"}
          expr={f >= b3 ? "giggling" : "happy"}
          mouth={mouth}
          headTilt={wave(f, 40, 5)}
          wingL={pWingL}
          wingR={pWingR}
          feet="tuck"
          blink={blinkAt(f, 92, 17)}
          scarfAngle={8 + wave(f, 30, 6)}
        />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};

/** One family member walking in from the left to their spot, then standing; smiles + an optional wave when ready. */
const Walker: React.FC<{ m: Member; f: number; i: number; happyAt: number }> = ({ m, f, i, happyAt }) => {
  // before m.at they wait off frame to the left
  const t = ramp(f, m.at, m.at + WALK, (x) => 1 - Math.pow(1 - x, 2));
  const walking = t < 1;
  const x = m.x - (1 - t) * 820;
  const y = m.y + (walking ? stepBob(f - m.at, 12, 7 * m.s) : 0);
  const ready = f >= happyAt + (i % 3) * 4;
  const waving = m.wave && f >= happyAt + 10 && f < happyAt + 90;
  return (
    <Fam
      who={m.who}
      f={f}
      x={x}
      y={y}
      scale={m.s}
      view="3q"
      expr={ready ? "happy" : walking ? "calm" : "tender"}
      armL={waving ? WAVE_ARM(f) : undefined}
      phase={i}
    />
  );
};
