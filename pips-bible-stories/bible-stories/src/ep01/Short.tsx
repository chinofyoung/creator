import React from "react";
import { AbsoluteFill, Html5Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import planRaw from "../../episodes/ep01-in-the-beginning/short1.json";
import { Pip } from "../kit/Pip";
import { blinkAt, clamp01, dropY, flap, keys, lerp, qbez, ramp, wave } from "./anim";
import { MUSIC_MAX, DUCK_UNDER } from "./Audio";
import { DayCard, DAYCARD_POS } from "./scenes/common";
import { SCENES } from "./scenes/registry";
import { mouthAt, Segment, segById, SEGMENTS } from "./timeline";

// Ep01Short: Short 1 "Who made everything?" (1080x1920 @ 30 fps), planned in episodes/.../short1.json
// (scripts/build_short1.py):
//   0.1 + 0.2  Pip asks the question in the Short 1 cover's world, under the cover's hook lettering
//   M1..M6     a vertical montage of Days 1-6 under music: the Ep01 scenes re-framed (no VO, beak closed)
//   10.1-10.3  "very good... that includes you" / "...Including me?" / "Including you, Pip."
//   CARD       the "Pip's Bible Stories" card
// The cover art (world, hook and brand lettering) comes from D/channel-art/channel-art-gen.py, rendered to
// public/short/*.png, so the Short matches the cover exactly. Title-safe x 60-1020.

type PlanSeg = {
  id: string;
  kind: "vo" | "montage" | "card";
  beat?: string;
  startFrame: number;
  durationFrames: number;
  audio?: string;
  voStartFrame?: number;
  voDurationSec?: number;
  src?: string;
  day?: number;
  srcFrame?: number;
  /** [[clip frame, stage x], ...] - where the vertical window looks */
  focusKeys?: [number, number][];
};
type PlanMusic = {
  file: string;
  startFrame: number;
  durationFrames: number;
  volume: number;
  duckUnderVo: boolean;
  fadeInFrames?: number;
  fadeOutFrames?: number;
};
type PlanSfx = { file: string; atFrame: number; volume: number; durationFrames: number };
type Plan = {
  fps: number;
  width: number;
  height: number;
  durationFrames: number;
  crossfadeFrames: number;
  segments: PlanSeg[];
  music: PlanMusic[];
  sfx: PlanSfx[];
};

export const SHORT1 = planRaw as unknown as Plan;
export const SHORT1_FRAMES = SHORT1.durationFrames;
const XF = SHORT1.crossfadeFrames;
const SW = 1080;
const SH = 1920;
const byId = (id: string) => {
  const s = SHORT1.segments.find((x) => x.id === id);
  if (!s) throw new Error(`short1.json has no segment ${id}`);
  return s;
};

export type Ep01ShortProps = { muteVo?: boolean };

// ---------------------------------------------------------------- re-framing an Ep01 scene for vertical
/** Scale that makes the 1080-high stage fill the 1920-high Short. */
const FILL = SH / 1080;
const HALF_VIEW = SW / 2 / FILL; // half the visible stage width (~304 px)

/** Draws the Ep01 scene at Ep01 absolute frame `abs`, scaled to fill the Short, centred on stage x `fx`. */
const ReframedEp01: React.FC<{ abs: number; fx: number; stripMouth: boolean }> = ({ abs, fx, stripMouth }) => {
  const seg = SEGMENTS.find((s) => abs >= s.startFrame && abs < s.startFrame + s.durationFrames) as Segment;
  const Scene = SCENES[seg.beat];
  if (!Scene) return null;
  const x = Math.max(HALF_VIEW, Math.min(1920 - HALF_VIEW, fx));
  const s: Segment = stripMouth ? { ...seg, mouth: undefined } : seg;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          transformOrigin: "0 0",
          transform: `translate(${SW / 2 - x * FILL}px, 0px) scale(${FILL})`,
        }}
      >
        <Sequence width={1920} height={1080} layout="none" name={`ep01 ${seg.id}`}>
          <Scene seg={s} frame={abs - seg.startFrame} />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};

/** A fade-in over the first XF frames (crossfade with the block underneath). */
const FadeIn: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: on ? clamp01((f + 1) / XF) : 1 }}>{children}</AbsoluteFill>;
};

// ---------------------------------------------------------------- 1. the question (0.1, 0.2)
// Same frame numbers as Ep01 beat 0 (0.1 starts at 0, 0.2 at 224), so Ep01's mouth tracks and word cues apply.
const B02 = segById("0.2").startFrame;
const TAKEOFF = B02 + 128;
// The cover's Pip spot (ground point): left of the sun and its rays' hub (540, 1345), never on it, so the rays
// never frame Pip's head like a halo (Pip is never a symbol of God). Matches pip("pip-sh", 300, 1120, 2.2) in
// D/channel-art/channel-art-gen.py (generator scale 2.2 ~ Remotion 1.5) and Short 2's finale spot (x 300).
const PIP_HOME: [number, number] = [300, 1120];
const PIP_SCALE = 1.5;

const CoverWorld: React.FC<{ f: number; span: number }> = ({ f, span }) => {
  const k = lerp(1.0, 1.05, clamp01(f / span));
  return (
    <AbsoluteFill style={{ transformOrigin: "540px 1300px", transform: `scale(${k})` }}>
      <Img src={staticFile("short/ep01-short1-card-bg.png")} style={{ width: SW, height: SH }} />
    </AbsoluteFill>
  );
};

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
      <AbsoluteFill style={{ transform: `translateY(${-lift * 760}px) rotate(${-lift * 3}deg)`, opacity: 1 - ramp(f, B02 + 10, B02 + 24) }}>
        <Img src={staticFile("short/ep01-short1-hook.png")} style={{ width: SW, height: SH }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 2. the montage (Days 1-6)
/** DayCard re-anchored for vertical: its stage spot (370, 205) moves to (540, 330). */
const VDAY: [number, number] = [540, 330];
const MontageClip: React.FC<{ seg: PlanSeg }> = ({ seg }) => {
  const f = useCurrentFrame();
  const fk = seg.focusKeys as [number, number][];
  const fx = keys(f, fk.map((k) => k[0]), fk.map((k) => k[1]));
  return (
    <AbsoluteFill>
      <ReframedEp01 abs={(seg.srcFrame as number) + f} fx={fx} stripMouth />
      <div
        style={{
          position: "absolute",
          left: VDAY[0] - DAYCARD_POS[0],
          top: VDAY[1] - DAYCARD_POS[1],
          width: 1920,
          height: 1080,
          pointerEvents: "none",
        }}
      >
        <DayCard n={seg.day as number} f={f} windows={[[8, seg.durationFrames - 34]]} scale={1.0} />
      </div>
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
  return <ReframedEp01 abs={abs} fx={960} stripMouth={false} />;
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
      <AbsoluteFill style={{ transform: `translateY(${drop}px)` }}>
        <Img src={staticFile("short/ep01-short1-brand.png")} style={{ width: SW, height: SH }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- sound
const VO_SPANS: [number, number][] = SHORT1.segments
  .filter((s) => s.audio && s.voStartFrame !== undefined)
  .map((s) => [s.voStartFrame as number, (s.voStartFrame as number) + Math.ceil((s.voDurationSec ?? 0) * SHORT1.fps)]);
/** Frames from `abs` to the nearest VO span (0 inside one). */
function voDistance(abs: number): number {
  let d = Infinity;
  for (const [a, b] of VO_SPANS) {
    if (abs >= a && abs < b) return 0;
    d = Math.min(d, abs < a ? a - abs : abs - b + 1);
  }
  return d;
}
function duck(abs: number): number {
  const d = voDistance(abs);
  return d === 0 ? DUCK_UNDER : DUCK_UNDER + (1 - DUCK_UNDER) * clamp01((d - 8) / 15);
}

// Music-only montage lift (controller ruling 2026-12-10): the dialog-first cap (MUSIC_MAX, ducked) applies under
// narration. In the montage, where there is no voice at all, the bed rises to MONTAGE_MUSIC (~-20 LUFS short-term)
// over a ~0.5 s ramp (LIFT_RAMP), and is back at or under MUSIC_MAX at least LIFT_PAD frames before any VO starts.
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
  return clamp01((voDistance(abs) - LIFT_PAD) / LIFT_RAMP);
}

const musicVol = (m: PlanMusic, f: number) => {
  const fin = m.fadeInFrames ? clamp01((f + 1) / m.fadeInFrames) : 1;
  const fout = m.fadeOutFrames ? clamp01((m.durationFrames - f) / m.fadeOutFrames) : 1;
  const abs = m.startFrame + f;
  const capped = Math.min(MUSIC_MAX, m.volume) * (m.duckUnderVo ? duck(abs) : 1);
  const lift = m.duckUnderVo ? montageLift(abs) : 0;
  return fin * fout * (capped + (MONTAGE_MUSIC - capped) * lift);
};

const ShortAudio: React.FC<{ muteVo: boolean }> = ({ muteVo }) => (
  <>
    {SHORT1.music.map((m, i) => (
      <Sequence key={`m${i}`} from={m.startFrame} durationInFrames={m.durationFrames} layout="none" name={`music ${m.file}`}>
        <Html5Audio src={staticFile(m.file)} volume={(f) => musicVol(m, f)} />
      </Sequence>
    ))}
    {SHORT1.sfx.map((s, i) => (
      <Sequence key={`s${i}`} from={s.atFrame} durationInFrames={s.durationFrames} layout="none" name={`sfx ${s.file}`}>
        <Html5Audio src={staticFile(s.file)} volume={s.volume} />
      </Sequence>
    ))}
    {muteVo
      ? null
      : SHORT1.segments
          .filter((s) => s.audio)
          .map((s) => (
            <Sequence key={`vo${s.id}`} from={s.voStartFrame as number} layout="none" name={`VO ${s.id}`}>
              <Html5Audio src={staticFile(s.audio as string)} volume={1} />
            </Sequence>
          ))}
  </>
);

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
          <FadeIn on>
            <MontageClip seg={s} />
          </FadeIn>
        </Sequence>
      ))}
      <Sequence from={B10_FIRST} durationInFrames={b10End - B10_FIRST} name="big idea">
        <FadeIn on>
          <BigIdea />
        </FadeIn>
      </Sequence>
      <Sequence from={card.startFrame} durationInFrames={card.durationFrames} name="card">
        <FadeIn on>
          <Card dur={card.durationFrames} />
        </FadeIn>
      </Sequence>
      <ShortAudio muteVo={muteVo} />
    </AbsoluteFill>
  );
};
