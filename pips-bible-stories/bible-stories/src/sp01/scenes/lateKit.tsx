import React from "react";
import { AbsoluteFill } from "remotion";
import { Person, PersonProps } from "../../kit/Person";
import { WorldPiece } from "../../kit/WorldPiece";
import { Bloom } from "../../episode/stage";
import { blinkAt, clamp01, popScale, wave } from "../../episode/anim";
import { Manger, MemoryCard, ShelterBack, ShelterFront, Stage } from "./common";

// Task 5's own helpers for the sp01 beats 7-E. The stages themselves (NightSky, HillsBack, HillsideField, ShelterBack,
// Manger, TownBack, TownStreet, GloryLight, Angel, Host) come from Task 4's common.tsx (imported, never edited), so
// beats 7-E continue the exact staging of beats 3-6.
//   Folk     a Person with a blink, a slow breathing bob and an optional walking step bob
//   Heart    the nativity/heart piece popping in and floating (beside someone, never round a head)
//   Glint    a soft warm bloom pulse (window light, far town lights); never centred on the baby or on Pip
//   FadeIn   a short dip from the night colour at a change of place (gentle, no frantic cuts)
//   walkT    eased walk progress
// Picture rules kept: no halos; angels only as Task 4's faceless glowing shapes (fading away in 7.1) or one small host
// glow (11.2, no rays); no star of Bethlehem (ordinary stars only).

/** A Person with a blink and a slow breathing bob; `walk` > 0 adds a step bob (while moving). */
export const Folk: React.FC<PersonProps & { f: number; phase?: number; walk?: number }> = ({ f, phase = 0, walk = 0, y, blink, ...p }) => {
  const s = p.scale ?? 1;
  const step = walk > 0 ? -Math.abs(Math.sin((Math.PI * (f + phase * 5)) / 11)) * 9 * s * walk : 0;
  return <Person {...p} y={y + wave(f, 90, 1.2 * s, phase) + step} blink={blink ?? blinkAt(f, 109, phase * 31)} />;
};

/** The paper heart piece, popping at `at` and floating gently (beside a person, never round a head). */
export const Heart: React.FC<{ f: number; at: number; x: number; y: number; s?: number; rise?: number }> = ({ f, at, x, y, s = 0.6, rise = 0 }) => {
  if (f < at) return null;
  const k = popScale(f, at);
  return <WorldPiece name="nativity/heart" x={x} y={y - rise + wave(f, 50, 4)} scale={s * k * (1 + 0.04 * Math.sin((f - at) / 6))} rotate={wave(f, 80, 6)} />;
};

/** A soft warm glint: a bloom pulse peaking `len` frames after `at`. */
export const Glint: React.FC<{ f: number; at: number; x: number; y: number; r?: number; len?: number }> = ({ f, at, x, y, r = 140, len = 26 }) => {
  if (f < at || f > at + 2 * len) return null;
  const k = Math.sin((Math.PI * (f - at)) / (2 * len));
  return <Bloom x={x} y={y} r={r * (0.7 + 0.3 * k)} opacity={0.7 * k} inner="255,246,220" outer="255,214,150" />;
};

/**
 * A short, soft dip from the night colour at the start of a new place (`t` = frames since the change). It starts at
 * `from` (0.5) opacity, not fully opaque, so the first frame of a place already shows the scene (Task 8: a full-opacity
 * start gave a flat blank navy frame on every cut, a dark flash after the warm stable).
 */
export const FadeIn: React.FC<{ t: number; len?: number; color?: string; from?: number }> = ({ t, len = 14, color = "#1B2346", from = 0.5 }) => {
  const k = from * (1 - clamp01(t / len));
  return k > 0.001 ? <AbsoluteFill style={{ background: color, opacity: k, pointerEvents: "none" }} /> : null;
};

/** Walk progress (eased out) from frame `a` over `dur`. */
export const walkT = (f: number, a: number, dur: number) => {
  const t = clamp01((f - a) / dur);
  return 1 - Math.pow(1 - t, 2);
};

/**
 * The stable as a framed picture (a MemoryCard, screen-fixed): beat 3/7's shelter staging (manger 960, Mary kneeling
 * at 700, Joseph at 1240) cropped in around the manger, so the baby is always shown IN the stable, never out in a
 * field. `maryK`/`josephK` pop the parents in; `elderK`/`youngK`/`boyK` pop the shepherds in (beat 7.3's places,
 * the boy and the elder kneeling). Lamplight only: the lamp on the ledge, no glow on the baby.
 */
export const StableCard: React.FC<{
  f: number;
  cx: number;
  cy: number;
  s: number;
  k: number;
  tilt?: number;
  maryK?: number;
  josephK?: number;
  elderK?: number;
  youngK?: number;
  boyK?: number;
}> = ({ f, cx, cy, s, k, tilt = -2, maryK = 1, josephK = 1, elderK = 0, youngK = 0, boyK = 0 }) => {
  const c = 1.3; // crop: stage x ~350-1830, y ~245-1075 around the manger
  const [fx, fy] = [1090, 660];
  return (
    <MemoryCard cx={cx} cy={cy} s={s} k={k} tilt={tilt + wave(f, 110, 0.5)}>
      <Stage>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${960 - fx * c}px, ${540 - fy * c}px) scale(${c})` }}>
          <ShelterBack f={f} />
          <Manger f={f} />
          {josephK > 0.01 ? <Folk who="joseph" f={f} x={1240} y={950} scale={0.8 * josephK} view="3q" flipX expr="happy" phase={2} /> : null}
          {maryK > 0.01 ? <Folk who="mary" f={f} x={700} y={960} scale={0.8 * maryK} view="3q" pose="kneel" expr="tender" phase={4} /> : null}
          {youngK > 0.01 ? <Folk who="shepherd-young" f={f} x={1520} y={955} scale={0.72 * youngK} view="3q" flipX expr="happy" phase={1} /> : null}
          {boyK > 0.01 ? <Folk who="shepherd-boy" f={f} x={1400} y={1012} scale={0.58 * boyK} view="3q" flipX pose="kneel" expr="awe" phase={3} /> : null}
          {elderK > 0.01 ? <Folk who="shepherd-elder" f={f} x={1610} y={1005} scale={0.72 * elderK} view="3q" flipX pose="kneel" expr="tender" phase={0} /> : null}
          <ShelterFront />
        </div>
      </Stage>
    </MemoryCard>
  );
};
