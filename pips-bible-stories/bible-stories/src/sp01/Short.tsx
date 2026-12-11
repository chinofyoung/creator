import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Pip } from "../kit/Pip";
import { WorldPiece } from "../kit/WorldPiece";
import { blinkAt, clamp01, dropY, flap, keys, lerp, popScale, qbez, ramp, wave } from "../episode/anim";
import { MUSIC_MAX } from "./Audio";
import {
  BRAND,
  CoverWorld,
  FadeIn,
  Overlay,
  PlanAudio,
  planDuck,
  planMouth,
  PlanMusic,
  PlanSeg,
  planSeg,
  ReframedSp01,
  SHORT1,
  ShortProps,
  voDistance,
  voSpans,
} from "./shortKit";
import { mouthAt, segById } from "./timeline";

// Sp01Short: Short 1 "What Was the Best Present Ever?" (1080x1920 @ 30 fps), planned in shorts-timeline.json "S1"
// (scripts/build_timeline.py sp01 shorts; config: episode.json shorts.plans.S1, the montage Short):
//   0.1        Pip asks "Psst! Do you know the best present ever given?" in the Short 1 cover's world (the shepherds'
//              hillside at night, ordinary stars, Bethlehem's lights far off), under the cover's hook (frame 0 = cover)
//   M1..M4     a vertical montage under music: sp01 scenes re-framed (no VO, beaks closed):
//              M1 Mary and Joseph on the road to Bethlehem (2.3-2.4), M2 the baby in the manger, Mary beside him (3.2),
//              M3 the shepherds by the fire, then the angel (5.2-5.3; Pip on his rock stays out of every crop),
//              M4 the shepherds hurry off to Bethlehem (7.1)
//   10.3-10.5  "Good news of great joy, for all the people..." / "...Even for a little sparrow?" / "Yes, Pip. God never
//              forgets even one little sparrow." (sp01 beat 10's VO; Pip on the cover world's hillside, the heart rises
//              beside him)
//   CARD       the "Pip's Bible Stories" card in the cover's world
// The cover art (world + hook lettering) comes from D/channel-art/channel-art-gen.py (build_short_sp01), rendered
// to public/short/sp01-short1-*.png, so the Short's first frame matches the cover. Title-safe x 60-1020.
// Same scheme and delivered mix as Ep01-Ep03's Short 1 (src/ep03/Short.tsx).

export { SHORT1 };
export const SHORT1_FRAMES = SHORT1.durationFrames;
const XF = SHORT1.crossfadeFrames;
const byId = (id: string) => planSeg(SHORT1, id);

export type Sp01ShortProps = Pick<ShortProps, "muteVo">;

// ---------------------------------------------------------------- 1. the question (0.1)
// Same frame numbers as sp01 beat 0 (0.1 starts at 0 in both), so sp01's mouth track applies.
const Q = segById("0.1");
const Q_VO_END = (Q.voStartFrame ?? 0) + Math.ceil((Q.voDurationSec ?? 0) * 30);
// The cover's Pip spot: pip("pip-shS1", 300, 1120, 2.2) in D/channel-art/channel-art-gen.py (generator scale 2.2 ~
// Remotion 1.5). Nothing glowing anywhere near him (never haloed): the town's lights are small and far to his right.
const PIP_HOME: [number, number] = [300, 1120];
const PIP_SCALE = 1.5;
// word frames of 0.1 (alignment): "Psst!" 8, "Do" 35, "know" 44, "best" 61, "present" 68, "ever" 85, "given?" 97
const W_DO = 35;
const W_BEST = 61;

const Opening: React.FC = () => {
  const f = useCurrentFrame();
  const mouth = mouthAt(Q, f);
  let expr: React.ComponentProps<typeof Pip>["expr"] = "amazed";
  let headTilt: number | undefined;
  let wingL = 72 + wave(f, 22, 8);
  let wingR = 72 + wave(f, 22, 8, 0.5);
  if (f >= 4 && f < W_DO - 2) {
    // "Psst!": leans in, a wing up beside his beak like a whisper
    expr = "curious";
    headTilt = -8 + wave(f, 40, 2);
    wingR = keys(f, [4, 14, W_DO - 10, W_DO - 2], [72, 128, 128, 72]);
  }
  if (f >= W_DO - 2) {
    expr = f < W_BEST - 2 ? "curious" : "amazed";
    headTilt = f < W_BEST - 2 ? 8 + wave(f, 60, 2) : wave(f, 40, 4);
    // both wings open wide on "best present"
    wingL = keys(f, [W_BEST - 8, W_BEST + 4], [72, 118]) + wave(f, 22, 6);
    wingR = keys(f, [W_BEST - 8, W_BEST + 4], [72, 118]) + wave(f, 22, 6, 0.5);
  }
  // the cover's hook lettering: on from frame 0 (matches the cover), lifts away as the question ends
  const lift = ramp(f, Q_VO_END - 4, Q_VO_END + 20);
  return (
    <AbsoluteFill>
      <CoverWorld f={f} span={Q.durationFrames + 120} />
      <AbsoluteFill>
        <Pip
          x={PIP_HOME[0]}
          y={PIP_HOME[1] + wave(f, 64, 12)}
          scale={PIP_SCALE}
          view="front"
          expr={expr}
          mouth={mouth}
          headTilt={headTilt}
          wingL={wingL}
          wingR={wingR}
          feet="tuck"
          blink={blinkAt(f, 97, 40)}
          scarfAngle={8 + wave(f, 45, 4)}
        />
      </AbsoluteFill>
      <Overlay
        src="short/sp01-short1-hook.png"
        style={{ transform: `translateY(${-lift * 760}px) rotate(${-lift * 3}deg)`, opacity: 1 - ramp(f, Q_VO_END + 6, Q_VO_END + 20) }}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 2. the montage
// srcFrame = an sp01 segment start + offset, range-checked by the planner (montage_src in scripts/pipeline.py).
// Beaks closed (the episode VO is not playing). No day cards.
const MontageClip: React.FC<{ seg: PlanSeg }> = ({ seg }) => {
  const f = useCurrentFrame();
  const fk = seg.focusKeys as [number, number][];
  const fx = keys(f, fk.map((k) => k[0]), fk.map((k) => k[1]));
  return <ReframedSp01 abs={(seg.srcFrame as number) + f} fx={fx} />;
};

// ---------------------------------------------------------------- 3. the big idea (10.3-10.5)
// The VO of sp01 10.3-10.5, drawn here in the cover's world rather than re-framed from beat 10: beat 10's "near and far"
// twinkle over Bethlehem's lights sits right beside Pip's head in any vertical crop that holds him (a halo risk).
// Pip stands big on the hillside at the left (x 420; the town's small lights are far to his upper right):
//   10.3 happy, wings open on "includes you" / 10.4 shy, a wing on his chest / 10.5 hugs himself; a paper heart pops
//   up beside him (to his right, never over his head) on "sparrow" and rises.
// Word frames (alignment, from each line's start): 10.3 "includes" 250; 10.4 "sparrow?" 32; 10.5 "sparrow." 122.
const C3 = byId("10.3");
const C4 = byId("10.4");
const C5 = byId("10.5");
const B10_FIRST = C3.startFrame;
const PIP_C: [number, number] = [420, 1660];
const BigIdea: React.FC = () => {
  const g = useCurrentFrame();
  const abs = B10_FIRST + g;
  const b4 = C4.startFrame - B10_FIRST;
  const b5 = C5.startFrame - B10_FIRST;
  const includes = 250;
  const sparrow = b5 + 122;
  let expr: React.ComponentProps<typeof Pip>["expr"] = "happy";
  let headTilt = 6 + wave(g, 60, 3);
  const open = ramp(g, includes - 22, includes - 6);
  let wingL = 12 + 58 * open + wave(g, 40, 4);
  let wingR = 12 + 58 * open + wave(g, 40, 4, 1);
  if (g >= b4 - 4 && g < b5 + 20) {
    expr = "worried";
    headTilt = 12;
    wingL = keys(g, [b4 - 4, b4 + 8], [70, -38]);
    wingR = keys(g, [b4 - 4, b4 + 8], [70, 12]);
  }
  if (g >= b5 + 20) {
    headTilt = -6 + wave(g, 60, 3);
    const hug = ramp(g, b5 + 20, b5 + 34);
    wingL = lerp(-38, -30, hug);
    wingR = lerp(12, -30, hug);
  }
  const mouth = planMouth(C4, abs);
  const hs = popScale(g, sparrow);
  const rise = Math.max(0, g - sparrow);
  return (
    <AbsoluteFill>
      <CoverWorld f={g + 200} span={1200} />
      <AbsoluteFill>
        <WorldPiece name="land/contact-shadow" x={PIP_C[0]} y={PIP_C[1] + 4} scale={1.5} opacity={0.5} />
        <Pip
          x={PIP_C[0]}
          y={PIP_C[1] + wave(g, 70, 3)}
          scale={2.1}
          view="front"
          expr={expr}
          mouth={mouth}
          headTilt={headTilt}
          wingL={wingL}
          wingR={wingR}
          feet="stand"
          blink={blinkAt(g, 92, 30)}
          scarfAngle={8 + wave(g, 45, 4)}
        />
        {g >= sparrow ? (
          <WorldPiece
            name="nativity/heart"
            x={PIP_C[0] + 300 + wave(rise, 50, 10)}
            y={PIP_C[1] - 420 - 1.2 * rise}
            scale={1.3 * hs}
            opacity={1 - ramp(rise, 70, 100)}
          />
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 4. the brand card
const Card: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  // Pip flutters in from the left and waves under the lettering at x 300, like Ep01-Ep03's card
  const t = ramp(f, 0, 30);
  const [px, py] = qbez(t, [-200, 1500], [100, 1220], [300, 1230]);
  const arrived = f >= 30;
  const drop = dropY(f, 10, -900);
  return (
    <AbsoluteFill>
      <CoverWorld f={f + 60} span={dur + 120} />
      <AbsoluteFill>
        <Pip
          x={px}
          y={py + (arrived ? wave(f, 60, 10) : 0)}
          scale={1.3}
          view={arrived ? "front" : "3q"}
          expr="happy"
          wingL={arrived ? 66 + wave(f, 22, 8) : flap(f, 7, 25, 135)}
          wingR={arrived ? 60 + Math.max(0, wave(f, 16, 60)) : flap(f, 7, 25, 135, 0.6)}
          feet="tuck"
          blink={blinkAt(f, 80, 20)}
          scarfAngle={arrived ? 8 + wave(f, 45, 4) : 70 + wave(f, 6, 12)}
        />
      </AbsoluteFill>
      <Overlay src={BRAND} style={{ transform: `translateY(${drop}px)` }} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- sound
// Ep01 Short 1's delivered mix (as Ep02 / Ep03): VO at gain 1 and, on top of the shared dialog-first duck, a
// music-only montage lift to MONTAGE_MUSIC, back at or under MUSIC_MAX LIFT_PAD frames before any VO.
const VO_SPANS = voSpans(SHORT1);
export const MONTAGE_MUSIC = 0.85;
const LIFT_PAD = 8;
const LIFT_RAMP = 15;
const MONTAGE_SPAN: [number, number] = (() => {
  const ms = SHORT1.segments.filter((s) => s.kind === "montage");
  const last = ms[ms.length - 1];
  return [ms[0].startFrame, last.startFrame + last.durationFrames];
})();
function montageLift(abs: number): number {
  if (abs < MONTAGE_SPAN[0] - LIFT_RAMP || abs >= MONTAGE_SPAN[1]) return 0;
  return clamp01((voDistance(VO_SPANS, abs) - LIFT_PAD) / LIFT_RAMP);
}

const musicVol = (m: PlanMusic, f: number) => {
  const fin = m.fadeInFrames ? clamp01((f + 1) / m.fadeInFrames) : 1;
  const fout = m.fadeOutFrames ? clamp01((m.durationFrames - f) / m.fadeOutFrames) : 1;
  const abs = m.startFrame + f;
  const capped = Math.min(MUSIC_MAX, m.volume) * (m.duckUnderVo ? planDuck(VO_SPANS, abs) : 1);
  const lift = m.duckUnderVo ? montageLift(abs) : 0;
  return fin * fout * (capped + (MONTAGE_MUSIC - capped) * lift);
};

// ---------------------------------------------------------------- the composition
export const Sp01Short: React.FC<Sp01ShortProps> = ({ muteVo = false }) => {
  const montage = SHORT1.segments.filter((s) => s.kind === "montage");
  const card = byId("CARD");
  const m1 = montage[0].startFrame;
  const b10End = card.startFrame + XF;
  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      <Sequence from={0} durationInFrames={m1 + XF} name="question">
        <Opening />
      </Sequence>
      {montage.map((s) => (
        <Sequence key={s.id} from={s.startFrame} durationInFrames={s.durationFrames} name={s.id}>
          <FadeIn xf={XF}>
            <MontageClip seg={s} />
          </FadeIn>
        </Sequence>
      ))}
      <Sequence from={B10_FIRST} durationInFrames={b10End - B10_FIRST} name="big idea">
        <FadeIn xf={XF}>
          <BigIdea />
        </FadeIn>
      </Sequence>
      <Sequence from={card.startFrame} durationInFrames={card.durationFrames} name="card">
        <FadeIn xf={XF}>
          <Card dur={card.durationFrames} />
        </FadeIn>
      </Sequence>
      <PlanAudio plan={SHORT1} muteVo={muteVo} voGain={1} musicVolume={musicVol} />
    </AbsoluteFill>
  );
};
