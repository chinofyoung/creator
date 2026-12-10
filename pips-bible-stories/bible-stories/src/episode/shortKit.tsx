// Shared kit for an episode's Shorts (1080x1920 @ 30 fps) planned in episodes/<ep>/shorts-timeline.json
// (scripts/build_timeline.py <ep> shorts; one plan per Short: "S1" the montage Short, "S2"/"S3" dialog Shorts):
//   * Reframed: an episode scene at an episode absolute frame, scaled to fill the vertical frame, with an optional
//     Pip beak override (so a Short's own Pip line can be spoken inside an episode scene);
//   * episodeSrc: source frames derived from timeline segments, range-checked;
//   * PlanAudio: VO, SFX and music from a plan, dialog-first (music <= MUSIC_MAX, ducked under VO).
// Episode wrappers (e.g. src/ep01/shortKit.tsx) bind these to their timeline, scenes and assets.
import React from "react";
import { AbsoluteFill, Html5Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { clamp01, lerp } from "./anim";
import { DUCK_UNDER, MUSIC_MAX } from "./Audio";
import type { SceneRegistry } from "./Episode";
import type { Segment, Timeline } from "./timeline";

export type PlanWord = { word: string; startFrame: number; endFrame: number };
export type PlanSeg = {
  id: string;
  kind: "vo" | "card" | "montage";
  /** the line's beat (vo); dialog Shorts' CARD carries the Short's key; montage clips and S1's CARD have none */
  beat?: string;
  speaker?: "narrator" | "pip";
  startFrame: number;
  durationFrames: number;
  audio?: string;
  voStartFrame?: number;
  voDurationSec?: number;
  src?: string;
  caption?: string;
  mouth?: number[];
  words?: PlanWord[];
  /** indices into words[] of Genesis 1:1's ten words (memory-verse lines only) */
  verseWords?: number[];
  /** frame the reference ("Genesis, chapter one, verse one") starts */
  refFrame?: number;
  /** montage clips: the day shown, the episode frame the clip starts at, [[clip frame, stage x], ...] where the
   * vertical window looks */
  day?: number;
  srcFrame?: number;
  focusKeys?: [number, number][];
};
export type PlanMusic = {
  file: string;
  startFrame: number;
  durationFrames: number;
  volume: number;
  duckUnderVo: boolean;
  fadeInFrames?: number;
  fadeOutFrames?: number;
};
export type PlanSfx = { file: string; atFrame: number; volume: number; durationFrames: number };
export type ShortPlan = {
  fps: number;
  width: number;
  height: number;
  durationFrames: number;
  crossfadeFrames: number;
  segments: PlanSeg[];
  music: PlanMusic[];
  sfx: PlanSfx[];
};

export const SW = 1080;
export const SH = 1920;
export const FILL = SH / 1080;
const HALF_VIEW = SW / 2 / FILL;

export type ShortProps = { muteVo?: boolean; cover?: boolean };

export function planSeg(plan: ShortPlan, id: string): PlanSeg {
  const s = plan.segments.find((x) => x.id === id);
  if (!s) throw new Error(`shorts-timeline.json has no segment ${id}`);
  return s;
}

/** Pip's beak for a plan segment at an absolute Short frame (0 outside his speech). */
export function planMouth(seg: PlanSeg, abs: number): number {
  if (!seg.mouth || seg.voStartFrame === undefined) return 0;
  return seg.mouth[abs - seg.voStartFrame] ?? 0;
}

/** Start frame of the n-th word of a segment that begins with `prefix` (case / punctuation ignored). */
export function wordAt(seg: PlanSeg, prefix: string, nth = 0): number {
  const norm = (w: string) => w.toLowerCase().replace(/[^a-z']/g, "");
  const hits = (seg.words ?? []).filter((w) => norm(w.word).startsWith(norm(prefix)));
  if (!hits[nth]) throw new Error(`${seg.id}: no word "${prefix}" #${nth}`);
  return hits[nth].startFrame;
}

// ---------------------------------------------------------------- episode scenes, re-framed for vertical
/**
 * Draws an episode scene at the episode's absolute frame `abs`, scaled to fill the Short, centred on stage x `fx`.
 * `zoom` >= 1 enlarges past the fill and `fy` (stage y at the frame's centre, clamped so the frame stays covered)
 * then moves the view up or down. Pip's beak: `mouth` overrides it (a Short's own Pip line); otherwise it is
 * closed (the episode VO is not playing). `timeline` + `scenes` are the episode's (src/<ep>/timeline.ts,
 * scenes/registry.ts); `label` ("Ep01") names it in the Sequence name and errors.
 */
export const Reframed: React.FC<{
  timeline: Pick<Timeline, "SEGMENTS" | "TOTAL_FRAMES">;
  scenes: SceneRegistry;
  label: string;
  abs: number;
  fx: number;
  mouth?: number;
  zoom?: number;
  fy?: number;
}> = ({ timeline, scenes, label, abs, fx, mouth = 0, zoom = 1, fy = 540 }) => {
  const seg = timeline.SEGMENTS.find((s) => abs >= s.startFrame && abs < s.startFrame + s.durationFrames);
  if (!seg)
    throw new Error(
      `Reframed${label}: ${label} frame ${abs} is outside the ${label} timeline (0-${timeline.TOTAL_FRAMES - 1})`,
    );
  const Scene = scenes[seg.beat];
  if (!Scene) return null;
  const z = Math.max(1, zoom);
  const x = Math.max(HALF_VIEW / z, Math.min(1920 - HALF_VIEW / z, fx));
  const y = Math.max(540 / z, Math.min(1080 - 540 / z, fy));
  const local = abs - seg.startFrame;
  const arr = new Array(seg.durationFrames).fill(0);
  arr[local] = mouth;
  const s: Segment = { ...seg, voStartFrame: seg.startFrame, mouth: arr };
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
          transform: `translate(${SW / 2 - x * FILL * z}px, ${SH / 2 - y * FILL * z}px) scale(${FILL * z})`,
        }}
      >
        <Sequence width={1920} height={1080} layout="none" name={`${label.toLowerCase()} ${seg.id}`}>
          <Scene seg={s} frame={local} />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};


/**
 * `episodeSrc(timeline, "Ep01")` -> a function giving an episode source frame `offset` frames into segment `id` (so a
 * re-timed episode moves the Shorts with it), checked to stay inside
 * [segById(fromId).startFrame, segById(untilId) end + untilPad) for the `span` frames the block reads.
 * The returned function throws a clear error if the derived range leaves its intended segment(s).
 */
export function episodeSrc(timeline: Pick<Timeline, "segById">, label: string) {
  const { segById } = timeline;
  const fn = `${label.toLowerCase()}Src`;
  return (id: string, offset: number, span: number, fromId = id, untilId = id, untilPad = 0): number => {
    const start = segById(id).startFrame + offset;
    const lo = segById(fromId).startFrame;
    const u = segById(untilId);
    const hi = u.startFrame + u.durationFrames + untilPad; // exclusive
    if (start < lo || start + span > hi) {
      throw new Error(
        `${fn}: ${label} frames ${start}-${start + span - 1} (${id} +${offset}, ${span} frames) leave ${fromId}..${untilId} ` +
          `(${lo}-${hi - 1}); re-check the Short's source offsets against timeline.json`,
      );
    }
    return start;
  };
}

/** A fade-in over the first `xf` frames of its Sequence (crossfade with the block underneath). */
export const FadeIn: React.FC<{ xf: number; children: React.ReactNode }> = ({ xf, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: clamp01((f + 1) / xf) }}>{children}</AbsoluteFill>;
};

/** A full-frame cover world PNG (`src`, public-relative), with a slow push. */
export const CoverWorld: React.FC<{ f: number; span: number; src: string }> = ({ f, span, src }) => {
  const k = lerp(1.0, 1.05, clamp01(f / span));
  return (
    <AbsoluteFill style={{ transformOrigin: "540px 1300px", transform: `scale(${k})` }}>
      <Img src={staticFile(src)} style={{ width: SW, height: SH }} />
    </AbsoluteFill>
  );
};

/** A full-frame transparent overlay PNG (hook / brand lettering from D/channel-art). */
export const Overlay: React.FC<{ src: string; style?: React.CSSProperties }> = ({ src, style }) => (
  <AbsoluteFill style={style}>
    <Img src={staticFile(src)} style={{ width: SW, height: SH }} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- sound (dialog-first)
/** VO trim: the VO files are limited to -1.5 dBTP and the bed under them adds ~0.1 dB, so the mix would read
 * -1.4 dBTP. -0.26 dB on the VO keeps the whole Short at or under -1.5 (loudness stays -16 +/- 1). */
export const VO_GAIN = 0.97;
const DUCK_PAD = 8;
const DUCK_RAMP = 15;

export function voSpans(plan: ShortPlan): [number, number][] {
  return plan.segments
    .filter((s) => s.audio && s.voStartFrame !== undefined)
    .map((s) => [s.voStartFrame as number, (s.voStartFrame as number) + Math.ceil((s.voDurationSec ?? 0) * plan.fps)]);
}

/** Frames from Short frame `abs` to the nearest VO span (0 inside one, Infinity with no VO). */
export function voDistance(spans: [number, number][], abs: number): number {
  let d = Infinity;
  for (const [a, b] of spans) {
    if (abs >= a && abs < b) return 0;
    d = Math.min(d, abs < a ? a - abs : abs - b + 1);
  }
  return d;
}

/** Duck gain at Short frame `abs`: DUCK_UNDER under any VO (and DUCK_PAD frames either side), back to 1 over DUCK_RAMP. */
export function planDuck(spans: [number, number][], abs: number): number {
  return DUCK_UNDER + (1 - DUCK_UNDER) * clamp01((voDistance(spans, abs) - DUCK_PAD) / DUCK_RAMP);
}

/** Music gain: MUSIC_MAX cap, ducked to DUCK_UNDER under any VO (and DUCK_PAD frames either side). */
export function planMusicVolume(plan: ShortPlan, m: PlanMusic, f: number, spans = voSpans(plan)): number {
  const abs = m.startFrame + f;
  const duck = m.duckUnderVo ? planDuck(spans, abs) : 1;
  const fin = m.fadeInFrames ? clamp01((f + 1) / m.fadeInFrames) : 1;
  const fout = m.fadeOutFrames ? clamp01((m.durationFrames - f) / m.fadeOutFrames) : 1;
  return Math.min(MUSIC_MAX, m.volume) * duck * fin * fout;
}

/**
 * The plan's music, SFX and VO. `voGain` (default VO_GAIN) and `musicVolume` (default planMusicVolume) let a Short
 * keep its own delivered mix (Ep01 Short 1: VO at 1, music lifted in its voice-free montage).
 */
export const PlanAudio: React.FC<{
  plan: ShortPlan;
  muteVo: boolean;
  voGain?: number;
  musicVolume?: (m: PlanMusic, f: number) => number;
}> = ({ plan, muteVo, voGain = VO_GAIN, musicVolume }) => {
  const spans = voSpans(plan);
  const vol = musicVolume ?? ((m: PlanMusic, f: number) => planMusicVolume(plan, m, f, spans));
  return (
    <>
      {plan.music.map((m, i) => (
        <Sequence key={`m${i}`} from={m.startFrame} durationInFrames={m.durationFrames} layout="none" name={`music ${m.file}`}>
          <Html5Audio src={staticFile(m.file)} volume={(f) => vol(m, f)} />
        </Sequence>
      ))}
      {plan.sfx.map((s, i) => (
        <Sequence key={`s${i}`} from={s.atFrame} durationInFrames={s.durationFrames} layout="none" name={`sfx ${s.file}`}>
          <Html5Audio src={staticFile(s.file)} volume={s.volume} />
        </Sequence>
      ))}
      {muteVo
        ? null
        : plan.segments
            .filter((s) => s.audio)
            .map((s) => (
              <Sequence key={`vo${s.id}`} from={s.voStartFrame as number} layout="none" name={`VO ${s.id}`}>
                <Html5Audio src={staticFile(s.audio as string)} volume={voGain} />
              </Sequence>
            ))}
    </>
  );
};
