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
  ReframedEp04,
  SHORT1,
  ShortProps,
  voDistance,
  voSpans,
} from "./shortKit";
import { mouthAt, segById, SEGMENTS } from "./timeline";

// Ep04Short: Short 1 "What Did the Dove Bring?" (1080x1920 @ 30 fps), planned in shorts-timeline.json "S1"
// (scripts/build_timeline.py ep04 shorts; config: episode.json shorts.plans.S1, the montage Short):
//   0.1        Pip: "Psst! Hey! Remember Noah's really, really big boat?" in the Short 1 cover's world (the ark afloat
//              on a calm sea under a clear sky, the dove flying in with her olive leaf), under the cover's hook
//              lettering "WHAT DID THE / DOVE / BRING?" (frame 0 = cover)
//   M1..M5     a vertical montage under music: Ep04 scenes re-framed (no VO, beaks closed):
//              M1 the family goes in two by two, up the ramp and through the door (1.4-1.5),
//              M2 the ark floating alone on the wide calm sea in gentle rain (3.6),
//              M3 the cosy lamplit hold: Pip on his beam by Noah and his wife (4.5; the lamp is out of the crop),
//              M4 the dove flies back in the evening and lands on the window sill with her olive leaf (9.2-9.3),
//              M5 everyone steps out: Noah down the ramp, then his sons and their wives (10.4; no light in it)
//   11.1-11.2  "God kept Noah's family and the animals safe through the storm." / "God remembered Noah. And God
//              remembers you, too." (Ep04 beat 11, re-framed on Pip; the viewer glow stays off to his right)
//   CARD       the "Pip's Bible Stories" card in the cover's world
// The cover art (world + hook lettering) comes from D/channel-art/channel-art-gen.py (build_short_ep04), rendered
// to public/short/ep04-short1-*.png, so the Short's first frame matches the cover. Title-safe x 60-1020.
// Same scheme and delivered mix as Ep01-Ep03's Short 1 (src/ep03/Short.tsx).

export { SHORT1 };
export const SHORT1_FRAMES = SHORT1.durationFrames;
const XF = SHORT1.crossfadeFrames;
const byId = (id: string) => planSeg(SHORT1, id);

export type Ep04ShortProps = Pick<ShortProps, "muteVo">;

// ---------------------------------------------------------------- 1. the question (0.1)
// Same frame numbers as Ep04 beat 0 (0.1 starts at 0 in both), so Ep04's mouth track applies (beak shut until the
// VO starts at frame 9, as on the cover).
const Q = segById("0.1");
const Q_VO_END = (Q.voStartFrame ?? 0) + Math.ceil((Q.voDurationSec ?? 0) * 30);
// The cover's Pip spot: pip("pip-sh4", 300, 1120, 2.2) in D/channel-art/channel-art-gen.py (generator scale 2.2 ~
// Remotion 1.5), hovering over the sea's horizon. Nothing glowing anywhere near him (never haloed).
const PIP_HOME: [number, number] = [300, 1120];
const PIP_SCALE = 1.5;
// word frames of 0.1 (alignment): "Psst!" 9, "Hey!" 28, "Remember" 53, "Noah's" 62, "really" 78 / 98, "big" 110,
// "boat?" 119
const W_HEY = 28;
const W_HAVE = 53;
const W_BIG = 110;

const Opening: React.FC = () => {
  const f = useCurrentFrame();
  const mouth = mouthAt(Q, f);
  let expr: React.ComponentProps<typeof Pip>["expr"] = "amazed";
  let headTilt: number | undefined;
  let wingL = 72 + wave(f, 22, 8);
  let wingR = 72 + wave(f, 22, 8, 0.5);
  if (f >= 6 && f < W_HAVE - 4) {
    // "Psst! Hey!": leans in, a wing up like a little wave
    expr = "curious";
    headTilt = -8 + wave(f, 40, 2);
    wingR = keys(f, [6, 16, W_HAVE - 14, W_HAVE - 4], [72, 128, 128, 72]) + (f >= 16 && f < W_HAVE - 14 ? wave(f - W_HEY, 10, 10) : 0);
  }
  if (f >= W_HAVE - 4) {
    expr = f < W_BIG - 2 ? "curious" : "amazed";
    headTilt = f < W_BIG - 2 ? 8 + wave(f, 60, 2) : wave(f, 40, 4);
    // both wings open wide on "big boat"
    wingL = keys(f, [W_BIG - 8, W_BIG + 4], [72, 118]) + wave(f, 22, 6);
    wingR = keys(f, [W_BIG - 8, W_BIG + 4], [72, 118]) + wave(f, 22, 6, 0.5);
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
        src="short/ep04-short1-hook.png"
        style={{ transform: `translateY(${-lift * 760}px) rotate(${-lift * 3}deg)`, opacity: 1 - ramp(f, Q_VO_END + 6, Q_VO_END + 20) }}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 2. the montage
// srcFrame = an Ep04 segment start + offset, range-checked by the planner (montage_src in scripts/pipeline.py).
// Beaks closed (the episode VO is not playing). No day cards.
const MontageClip: React.FC<{ seg: PlanSeg }> = ({ seg }) => {
  const f = useCurrentFrame();
  const fk = seg.focusKeys as [number, number][];
  const fx = keys(f, fk.map((k) => k[0]), fk.map((k) => k[1]));
  return <ReframedEp04 abs={(seg.srcFrame as number) + f} fx={fx} />;
};

// ---------------------------------------------------------------- 3. beat 11, the big idea (11.1-11.2)
const B11_FIRST = byId("11.1").startFrame;
const B11_SRC = segById("11.1").startFrame;
const B11_LAST_SRC = segById("11.2").startFrame + segById("11.2").durationFrames - 1;
// Pip stands at stage x 800 (B11BigIdea SPOT; frame x ~800-820 under beat 11's slow push); the window sits on him.
// The viewer glow ("remembers you") is screen-fixed at frame x 1380, centred well off the window's right edge (x 1064):
// only its soft outer falloff reaches the crop, beside Pip, never around him. The far family and the ark are off right.
const B11_FX = 760;
const BigIdea: React.FC = () => {
  const f = useCurrentFrame();
  const abs = Math.min(B11_SRC + f, B11_LAST_SRC); // hold the last frame through the crossfade to the card
  // narrator lines only: Pip's beak stays shut (Ep04's own mouth track, 0 on narrator lines)
  const seg = SEGMENTS.find((s) => abs >= s.startFrame && abs < s.startFrame + s.durationFrames);
  return <ReframedEp04 abs={abs} fx={B11_FX} mouth={seg ? mouthAt(seg, abs - seg.startFrame) : 0} />;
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
// Ep01 Short 1's delivered mix (as Ep02 / Ep03): VO at gain 1 and, on top of the shared dialog-first duck, a music-only
// montage lift to MONTAGE_MUSIC, back at or under MUSIC_MAX LIFT_PAD frames before any VO.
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
export const Ep04Short: React.FC<Ep04ShortProps> = ({ muteVo = false }) => {
  const montage = SHORT1.segments.filter((s) => s.kind === "montage");
  const card = byId("CARD");
  const m1 = montage[0].startFrame;
  const b11End = card.startFrame + XF;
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
      <PlanAudio plan={SHORT1} muteVo={muteVo} voGain={1} musicVolume={musicVol} />
    </AbsoluteFill>
  );
};
