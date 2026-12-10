import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Pip } from "../kit/Pip";
import { blinkAt, clamp01, dropY, flap, keys, qbez, ramp, wave } from "../episode/anim";
import { MUSIC_MAX } from "./Audio";
import {
  BRAND,
  CoverWorld,
  FadeIn,
  Overlay,
  PlanAudio,
  planDuck,
  PlanMusic,
  PlanSeg,
  planSeg,
  ReframedEp02,
  SHORT1,
  ShortProbe,
  ShortProps,
  voDistance,
  voSpans,
} from "./shortKit";
import { mouthAt, segById, SEGMENTS } from "./timeline";

// Ep02Short: Short 1 "What Was the First Garden Like?" (1080x1920 @ 30 fps), planned in shorts-timeline.json "S1"
// (scripts/build_timeline.py ep02 shorts; config: episode.json shorts.plans.S1, the montage Short):
//   0.1        Pip asks the question in the Short 1 cover's world, under the cover's hook lettering (frame 0 = cover)
//   M1..M4     a vertical montage of the garden under music: Ep02 scenes re-framed (no VO, beaks closed):
//              M1 the garden's trees (2.2), M2 the animals come to be named (4.2), M3 Eve (5.2-5.3),
//              M4 the serpent on the branch beside Eve (6.1)
//   11.2-11.4  "Even when we choose wrong, God still comes looking for us..." / "...Even when I mess up?" /
//              "Even then, Pip." (Ep02 beat 11, re-framed on Pip; the glow stays off to his right)
//   CARD       the "Pip's Bible Stories" card in the cover's world
// The cover art (world + hook lettering) comes from D/channel-art/channel-art-gen.py (build_short_ep02), rendered
// to public/short/ep02-short1-*.png, so the Short's first frame matches the cover. Title-safe x 60-1020.
// Same scheme and delivered mix as Ep01's Short 1 (src/ep01/Short.tsx).

export { SHORT1 };
export const SHORT1_FRAMES = SHORT1.durationFrames;
const XF = SHORT1.crossfadeFrames;
const byId = (id: string) => planSeg(SHORT1, id);

export type Ep02ShortProps = Pick<ShortProps, "muteVo" | "probe">;

// ---------------------------------------------------------------- 1. the question (0.1)
// Same frame numbers as Ep02 beat 0 (0.1 starts at 0 in both), so Ep02's mouth track applies.
const Q = segById("0.1");
const Q_VO_END = (Q.voStartFrame ?? 0) + Math.ceil((Q.voDurationSec ?? 0) * 30);
// The cover's Pip spot: pip("pip-sh2", 300, 1120, 2.2) in D/channel-art/channel-art-gen.py (generator scale 2.2 ~
// Remotion 1.5). Nothing glowing anywhere near him (never haloed).
const PIP_HOME: [number, number] = [300, 1120];
const PIP_SCALE = 1.5;
// word frames of 0.1 (alignment): "Psst!" 8, "Hey!" 27, "What" 51, "first" 87, "garden" 97, "like?" 116
const W_HEY = 27;
const W_WHAT = 51;
const W_GARDEN = 97;

const Opening: React.FC = () => {
  const f = useCurrentFrame();
  const mouth = mouthAt(Q, f);
  let expr: React.ComponentProps<typeof Pip>["expr"] = "amazed";
  let headTilt: number | undefined;
  let wingL = 72 + wave(f, 22, 8);
  let wingR = 72 + wave(f, 22, 8, 0.5);
  if (f >= 6 && f < W_WHAT - 4) {
    // "Psst! Hey!": leans in, a wing up like a little wave
    expr = "curious";
    headTilt = -8 + wave(f, 40, 2);
    wingR = keys(f, [6, 16, W_WHAT - 14, W_WHAT - 4], [72, 128, 128, 72]) + (f >= 16 && f < W_WHAT - 14 ? wave(f - W_HEY, 10, 10) : 0);
  }
  if (f >= W_WHAT - 4) {
    expr = f < W_GARDEN - 2 ? "curious" : "happy";
    headTilt = f < W_GARDEN - 2 ? 8 + wave(f, 60, 2) : wave(f, 40, 4);
    // both wings open wide on "garden"
    wingL = keys(f, [W_GARDEN - 8, W_GARDEN + 4], [72, 112]) + wave(f, 22, 6);
    wingR = keys(f, [W_GARDEN - 8, W_GARDEN + 4], [72, 112]) + wave(f, 22, 6, 0.5);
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
        src="short/ep02-short1-hook.png"
        style={{ transform: `translateY(${-lift * 760}px) rotate(${-lift * 3}deg)`, opacity: 1 - ramp(f, Q_VO_END + 6, Q_VO_END + 20) }}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 2. the montage (the garden)
// srcFrame = an Ep02 segment start + offset, range-checked by the planner (montage_src in scripts/pipeline.py).
// Beaks closed (the episode VO is not playing). No day cards (Ep02 has no days).
const MontageClip: React.FC<{ seg: PlanSeg }> = ({ seg }) => {
  const f = useCurrentFrame();
  const fk = seg.focusKeys as [number, number][];
  const fx = keys(f, fk.map((k) => k[0]), fk.map((k) => k[1]));
  return <ReframedEp02 abs={(seg.srcFrame as number) + f} fx={fx} />;
};

// ---------------------------------------------------------------- 3. beat 11, the big idea (11.2-11.4)
const B11_FIRST = byId("11.2").startFrame;
const B11_SRC = segById("11.2").startFrame;
const B11_LAST_SRC = segById("11.4").startFrame + segById("11.4").durationFrames - 1;
// Pip stands at stage x 800 (B11BigIdea SPOT); the window sits a little right of him so the rising heart (11.4)
// stays in frame. The warm glow is screen-fixed at stage x 1260: off the frame's right edge, never around Pip.
const B11_FX = 880;
const BigIdea: React.FC = () => {
  const f = useCurrentFrame();
  const abs = Math.min(B11_SRC + f, B11_LAST_SRC); // hold the last frame through the crossfade to the card
  // same frames as Ep02 beat 11, so Pip's "...Even when I mess up?" beak follows Ep02's own mouth track
  const seg = SEGMENTS.find((s) => abs >= s.startFrame && abs < s.startFrame + s.durationFrames);
  return <ReframedEp02 abs={abs} fx={B11_FX} mouth={seg ? mouthAt(seg, abs - seg.startFrame) : 0} />;
};

// ---------------------------------------------------------------- 4. the brand card
const Card: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  // Pip flutters in from the left and waves under the lettering at x 300, like Ep01's card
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
// Ep01 Short 1's delivered mix (controller ruling 2026-12-10): VO at gain 1 and, on top of the shared dialog-first
// duck, a music-only montage lift to MONTAGE_MUSIC, back at or under MUSIC_MAX LIFT_PAD frames before any VO.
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
export const Ep02Short: React.FC<Ep02ShortProps> = ({ muteVo = false, probe = false }) => {
  const montage = SHORT1.segments.filter((s) => s.kind === "montage");
  const card = byId("CARD");
  const m1 = montage[0].startFrame;
  const b11End = card.startFrame + XF;
  return (
    <AbsoluteFill style={{ background: "#1B2552" }}>
      <ShortProbe on={probe}>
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
        <Sequence from={B11_FIRST} durationInFrames={b11End - B11_FIRST} name="big idea">
          <FadeIn xf={XF}>
            <BigIdea />
          </FadeIn>
        </Sequence>
        <Sequence from={card.startFrame} durationInFrames={card.durationFrames} name="card">
          <FadeIn xf={XF}>
            <Card dur={card.durationFrames} />
          </FadeIn>
        </Sequence>
      </ShortProbe>
      <PlanAudio plan={SHORT1} muteVo={muteVo} voGain={1} musicVolume={musicVol} />
    </AbsoluteFill>
  );
};
