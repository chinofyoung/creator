import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Pip } from "../kit/Pip";
import { blinkAt, clamp01, dropY, flap, keys, qbez, ramp, wave } from "../episode/anim";
import { MUSIC_MAX } from "./Audio";
import {
  CoverWorld,
  FadeIn,
  Overlay,
  PlanAudio,
  planDuck,
  PlanMusic,
  PlanSeg,
  planSeg,
  ReframedEp01,
  SHORT1,
  ShortProps,
  VDayCard,
  voDistance,
  voSpans,
} from "./shortKit";
import { mouthAt, segById, SEGMENTS } from "./timeline";

// Ep01Short: Short 1 "Who made everything?" (1080x1920 @ 30 fps), planned in episodes/.../shorts-timeline.json "S1"
// (scripts/build_timeline.py ep01 shorts; config: episode.json shorts.plans.S1, the montage Short):
//   0.1 + 0.2  Pip asks the question in the Short 1 cover's world, under the cover's hook lettering
//   M1..M6     a vertical montage of Days 1-6 under music: the Ep01 scenes re-framed (no VO, beak closed)
//   10.1-10.3  "very good... that includes you" / "...Including me?" / "Including you, Pip."
//   CARD       the "Pip's Bible Stories" card
// The cover art (world, hook and brand lettering) comes from D/channel-art/channel-art-gen.py, rendered to
// public/short/*.png, so the Short matches the cover exactly. Title-safe x 60-1020.
// Shared with Shorts 2/3 (src/episode/shortKit.tsx via ./shortKit): the plan format, ReframedEp01, FadeIn,
// CoverWorld, Overlay, VDayCard, PlanAudio. Short 1's own: its scenes below and its delivered mix (VO at gain 1,
// the montage music lift).

export { SHORT1 };
export const SHORT1_FRAMES = SHORT1.durationFrames;
const XF = SHORT1.crossfadeFrames;
const byId = (id: string) => planSeg(SHORT1, id);

export type Ep01ShortProps = Pick<ShortProps, "muteVo">;

// ---------------------------------------------------------------- 1. the question (0.1, 0.2)
// Same frame numbers as Ep01 beat 0 (0.1 starts at 0, 0.2 at 224), so Ep01's mouth tracks and word cues apply.
const B02 = segById("0.2").startFrame;
const TAKEOFF = B02 + 128;
// The cover's Pip spot (ground point): left of the sun and its rays' hub (540, 1345), never on it, so the rays
// never frame Pip's head like a halo (Pip is never a symbol of God). Matches pip("pip-sh", 300, 1120, 2.2) in
// D/channel-art/channel-art-gen.py (generator scale 2.2 ~ Remotion 1.5) and Short 2's finale spot (x 300).
const PIP_HOME: [number, number] = [300, 1120];
const PIP_SCALE = 1.5;

const Opening: React.FC = () => {
  const f = useCurrentFrame();
  const segId = f < B02 ? "0.1" : "0.2";
  const seg = segById(segId);
  const mouth = mouthAt(seg, f - seg.startFrame);
  const g2 = f - B02;

  let pip: React.ReactNode;
  if (f < TAKEOFF) {
    // hovering left of the sun like the cover, wings up and gently fluttering
    let expr: React.ComponentProps<typeof Pip>["expr"] = "amazed";
    let headTilt: number | undefined;
    let wingL = 72 + wave(f, 22, 8);
    let wingR = 72 + wave(f, 22, 8, 0.5);
    if (f >= 40 && f < 80) expr = "curious";
    if (f >= 128 && f < B02 - 34) {
      expr = "curious";
      headTilt = -10 + wave(f, 60, 2);
      wingR = keys(f, [128, 140, 185, 192], [72, 125, 125, 72]); // a wing up to "the sky"
    }
    if (f >= B02 - 34 && f < B02) {
      expr = "happy";
      wingL = keys(f, [B02 - 34, B02 - 24, B02 - 4, B02 + 6], [72, 100, 100, 72]); // "even you?"
    }
    if (g2 >= 0) {
      expr = g2 < 80 ? "curious" : "happy";
      headTilt = g2 < 80 ? 8 : undefined;
      if (g2 >= 80) wingR = 40 + Math.max(0, wave(g2 - 80, 16, 70)); // beckon "Come on!"
    }
    pip = (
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
    );
  } else {
    const t = ramp(f, TAKEOFF, TAKEOFF + 34, (x) => x * x);
    // up and away to the top right, staying high above the rays' hub
    const [px, py] = qbez(t, PIP_HOME, [620, 760], [1400, 300]);
    pip = (
      <Pip
        x={px}
        y={py}
        scale={PIP_SCALE}
        view="side"
        expr="happy"
        mouth={mouth}
        wingL={flap(f, 7, 25, 140)}
        wingR={flap(f, 7, 25, 140, 0.6)}
        feet="tuck"
        scarfAngle={70 + wave(f, 6, 12)}
      />
    );
  }

  // the cover's hook lettering: on from frame 0 (matches the cover), lifts away as 0.2 begins
  const lift = ramp(f, B02 - 2, B02 + 24);
  return (
    <AbsoluteFill>
      <CoverWorld f={f} span={B02 + 180} />
      <AbsoluteFill>{pip}</AbsoluteFill>
      <Overlay
        src="short/ep01-short1-hook.png"
        style={{ transform: `translateY(${-lift * 760}px) rotate(${-lift * 3}deg)`, opacity: 1 - ramp(f, B02 + 10, B02 + 24) }}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 2. the montage (Days 1-6)
// srcFrame = an Ep01 segment start + offset, range-checked by the planner (montage_src in scripts/pipeline.py).
// Pip's beak is closed (the episode VO is not playing); the day number sits at (540, 330) (VDayCard).
const MontageClip: React.FC<{ seg: PlanSeg }> = ({ seg }) => {
  const f = useCurrentFrame();
  const fk = seg.focusKeys as [number, number][];
  const fx = keys(f, fk.map((k) => k[0]), fk.map((k) => k[1]));
  return (
    <AbsoluteFill>
      <ReframedEp01 abs={(seg.srcFrame as number) + f} fx={fx} />
      <VDayCard n={seg.day as number} f={f} inAt={8} outAt={seg.durationFrames - 34} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 3. beat 10, the big idea
const B10_FIRST = byId("10.1").startFrame;
const B10_SRC = segById("10.1").startFrame;
const B10_LAST_SRC = segById("10.3").startFrame + segById("10.3").durationFrames - 1;
const BigIdea: React.FC = () => {
  const f = useCurrentFrame();
  const abs = Math.min(B10_SRC + f, B10_LAST_SRC); // hold the last frame through the crossfade to the card
  // same frames as Ep01 beat 10, so Pip's "...Including me?" beak follows Ep01's own mouth track
  const seg = SEGMENTS.find((s) => abs >= s.startFrame && abs < s.startFrame + s.durationFrames);
  return <ReframedEp01 abs={abs} fx={960} mouth={seg ? mouthAt(seg, abs - seg.startFrame) : 0} />;
};

// ---------------------------------------------------------------- 4. the brand card
const Card: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  // Pip flutters in from the left and waves under the lettering, settling left of the sun's ray hub (540, 1345)
  // like Short 2's card (x 300), never centred over it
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
      <Overlay src="short/ep01-short1-brand.png" style={{ transform: `translateY(${drop}px)` }} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- sound
// Short 1's delivered mix: VO at gain 1 (Shorts 2/3 use VO_GAIN) and, on top of the shared dialog-first duck
// (MUSIC_MAX cap, planDuck), a music-only montage lift (controller ruling 2026-12-10): in the montage, where there
// is no voice at all, the bed rises to MONTAGE_MUSIC (~-20 LUFS short-term) over a ~0.5 s ramp (LIFT_RAMP), and is
// back at or under MUSIC_MAX at least LIFT_PAD frames before any VO starts.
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
export const Ep01Short: React.FC<Ep01ShortProps> = ({ muteVo = false }) => {
  const montage = SHORT1.segments.filter((s) => s.kind === "montage");
  const card = byId("CARD");
  const m1 = montage[0].startFrame;
  const b10End = card.startFrame + XF;
  return (
    <AbsoluteFill style={{ background: "#1B2552" }}>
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
