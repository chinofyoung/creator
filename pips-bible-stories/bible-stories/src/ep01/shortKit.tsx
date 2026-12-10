// Shared bits for Ep01's Shorts 2 and 3 (1080x1920 @ 30 fps), planned in episodes/.../shorts-timeline.json
// (scripts/build_timeline.py shorts). Mirrors Short 1's helpers (Short.tsx is left as delivered):
//   * ReframedEp01: an Ep01 scene at an Ep01 absolute frame, scaled to fill the vertical frame, with an optional
//     Pip beak override (so a Short's own Pip line can be spoken inside an Ep01 scene);
//   * VDayCard: the paper day number re-anchored for vertical;
//   * PlanAudio: VO, SFX and music from a plan, dialog-first (music <= MUSIC_MAX, ducked under VO).
import React from "react";
import { AbsoluteFill, Html5Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import plansRaw from "../../episodes/ep01-in-the-beginning/shorts-timeline.json";
import { clamp01, lerp } from "./anim";
import { DUCK_UNDER, MUSIC_MAX } from "./Audio";
import { DayCard, DAYCARD_POS } from "./scenes/common";
import { SCENES } from "./scenes/registry";
import { Segment, SEGMENTS, segById, TOTAL_FRAMES } from "./timeline";

export type PlanWord = { word: string; startFrame: number; endFrame: number };
export type PlanSeg = {
  id: string;
  kind: "vo" | "card";
  beat: string;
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

const PLANS = plansRaw as unknown as Record<"S2" | "S3", ShortPlan>;
export const SHORT2 = PLANS.S2;
export const SHORT3 = PLANS.S3;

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

// ---------------------------------------------------------------- Ep01 scenes, re-framed for vertical
/**
 * Draws the Ep01 scene at Ep01 absolute frame `abs`, scaled to fill the Short, centred on stage x `fx`.
 * `zoom` >= 1 enlarges past the fill and `fy` (stage y at the frame's centre, clamped so the frame stays covered)
 * then moves the view up or down. Pip's beak: `mouth` overrides it (a Short's own Pip line); otherwise it is
 * closed (the Ep01 VO is not playing).
 */
export const ReframedEp01: React.FC<{ abs: number; fx: number; mouth?: number; zoom?: number; fy?: number }> = ({
  abs,
  fx,
  mouth = 0,
  zoom = 1,
  fy = 540,
}) => {
  const seg = SEGMENTS.find((s) => abs >= s.startFrame && abs < s.startFrame + s.durationFrames);
  if (!seg) throw new Error(`ReframedEp01: Ep01 frame ${abs} is outside the Ep01 timeline (0-${TOTAL_FRAMES - 1})`);
  const Scene = SCENES[seg.beat];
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
        <Sequence width={1920} height={1080} layout="none" name={`ep01 ${seg.id}`}>
          <Scene seg={s} frame={local} />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};

/**
 * An Ep01 source frame `offset` frames into segment `id` (so a re-timed episode moves the Shorts with it), checked
 * to stay inside [segById(fromId).startFrame, segById(untilId) end + untilPad) for the `span` frames the block reads.
 * Throws a clear error if the derived range leaves its intended segment(s).
 */
export function ep01Src(id: string, offset: number, span: number, fromId = id, untilId = id, untilPad = 0): number {
  const start = segById(id).startFrame + offset;
  const lo = segById(fromId).startFrame;
  const u = segById(untilId);
  const hi = u.startFrame + u.durationFrames + untilPad; // exclusive
  if (start < lo || start + span > hi) {
    throw new Error(
      `ep01Src: Ep01 frames ${start}-${start + span - 1} (${id} +${offset}, ${span} frames) leave ${fromId}..${untilId} ` +
        `(${lo}-${hi - 1}); re-check the Short's source offsets against timeline.json`,
    );
  }
  return start;
}

/** A fade-in over the first `xf` frames of its Sequence (crossfade with the block underneath). */
export const FadeIn: React.FC<{ xf: number; children: React.ReactNode }> = ({ xf, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: clamp01((f + 1) / xf) }}>{children}</AbsoluteFill>;
};

/** The paper day number, re-anchored for vertical at (540, 330) like Short 1's montage (or at `at`). */
const VDAY: [number, number] = [540, 330];
export const VDayCard: React.FC<{ n: number; f: number; inAt: number; outAt: number; at?: [number, number] }> = ({
  n,
  f,
  inAt,
  outAt,
  at = VDAY,
}) => (
  <div
    style={{
      position: "absolute",
      left: at[0] - DAYCARD_POS[0],
      top: at[1] - DAYCARD_POS[1],
      width: 1920,
      height: 1080,
      pointerEvents: "none",
    }}
  >
    <DayCard n={n} f={f} windows={[[inAt, outAt]]} scale={1.0} />
  </div>
);

/** The Short 1 cover's world (finished world, sun allowed), with a slow push. */
export const CoverWorld: React.FC<{ f: number; span: number }> = ({ f, span }) => {
  const k = lerp(1.0, 1.05, clamp01(f / span));
  return (
    <AbsoluteFill style={{ transformOrigin: "540px 1300px", transform: `scale(${k})` }}>
      <Img src={staticFile("short/ep01-short1-card-bg.png")} style={{ width: SW, height: SH }} />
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

function voSpans(plan: ShortPlan): [number, number][] {
  return plan.segments
    .filter((s) => s.audio && s.voStartFrame !== undefined)
    .map((s) => [s.voStartFrame as number, (s.voStartFrame as number) + Math.ceil((s.voDurationSec ?? 0) * plan.fps)]);
}

/** Music gain: MUSIC_MAX cap, ducked to DUCK_UNDER under any VO (and DUCK_PAD frames either side). */
export function planMusicVolume(plan: ShortPlan, m: PlanMusic, f: number, spans = voSpans(plan)): number {
  const abs = m.startFrame + f;
  let d = Infinity;
  for (const [a, b] of spans) {
    if (abs >= a && abs < b) {
      d = 0;
      break;
    }
    d = Math.min(d, abs < a ? a - abs : abs - b + 1);
  }
  const duck = m.duckUnderVo ? DUCK_UNDER + (1 - DUCK_UNDER) * clamp01((d - DUCK_PAD) / DUCK_RAMP) : 1;
  const fin = m.fadeInFrames ? clamp01((f + 1) / m.fadeInFrames) : 1;
  const fout = m.fadeOutFrames ? clamp01((m.durationFrames - f) / m.fadeOutFrames) : 1;
  return Math.min(MUSIC_MAX, m.volume) * duck * fin * fout;
}

export const PlanAudio: React.FC<{ plan: ShortPlan; muteVo: boolean }> = ({ plan, muteVo }) => {
  const spans = voSpans(plan);
  return (
    <>
      {plan.music.map((m, i) => (
        <Sequence key={`m${i}`} from={m.startFrame} durationInFrames={m.durationFrames} layout="none" name={`music ${m.file}`}>
          <Html5Audio src={staticFile(m.file)} volume={(f) => planMusicVolume(plan, m, f, spans)} />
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
                <Html5Audio src={staticFile(s.audio as string)} volume={VO_GAIN} />
              </Sequence>
            ))}
    </>
  );
};
