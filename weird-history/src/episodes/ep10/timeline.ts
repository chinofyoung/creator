import raw from "../../../episodes/ep10-great-stink/timeline.json";

export type Sfx = {
  file: string;
  /** Absolute composition frame. */
  atFrame: number;
  /** Optional per-entry volume (overrides the default level for this sfx). */
  volume?: number;
};
export type Beat = {
  n: number;
  caption: string;
  vo: string;
  voDurationSec: number;
  startFrame: number;
  durationInFrames: number;
  voStartFrame: number;
  sfx: Sfx[];
};
export type Timeline = {
  fps: number;
  width: number;
  height: number;
  totalFrames: number;
  beats: Beat[];
  endCard: { startFrame: number; durationInFrames: number; sfx: Sfx[] };
};

export const timeline = raw as Timeline;

export const beat = (n: number): Beat => {
  const b = timeline.beats.find((x) => x.n === n);
  if (!b) throw new Error(`timeline.json has no beat ${n}`);
  return b;
};

/** Last frame (exclusive, absolute) of a beat's voice clip. */
export const voEndFrame = (b: Beat) => b.voStartFrame + Math.ceil(b.voDurationSec * timeline.fps);

/** Beat-local frame of the first sfx in beat n whose file name contains `name` (e.g. "stamp"). */
export const sfxLocal = (n: number, name: string, fallback = 0): number => {
  const b = beat(n);
  const s = b.sfx.find((x) => x.file.includes(name));
  return s ? s.atFrame - b.startFrame : fallback;
};

/** Beat-local frame where the voice clip starts. */
export const voLocal = (n: number) => beat(n).voStartFrame - beat(n).startFrame;

/**
 * Voiced segments of each voice clip, in seconds from the clip start, one per caption
 * phrase (the kit chunker breaks after , . ? ! … and a closing quote after them).
 *
 * Measured with:
 *   for i in 01 .. 11; do ffmpeg -i public/ep10/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
 * plus a -35dB:d=0.08 pass for trailing silence: no clip has any, so every last segment ends at the clip's end.
 *
 * Merged silences (the phrase count must equal the caption's, or the kit falls back to spreading):
 * - Beat 4 "People called it the Great Stink." is ONE phrase; George pauses 0.880–1.115 s before "the Great Stink".
 *   One segment [0, end]; the stamp sfx (local 50, 1.67 s) lands on "Stink".
 * - Beat 7 has no inner pause at all.
 * - Beat 10 "Engineer Joseph Bazalgette built over a thousand miles of sewers under London." is ONE phrase;
 *   the 1.759–1.947 s breath after "Bazalgette" is merged.
 *
 * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
 * phrase count kept equal to the caption's), or the captions drift off George's pauses
 * and the scene cues (segLocal) land on the wrong words.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [
    [0, 1.314], // In 1858,
    [1.686, 3.404], // London smelled so bad,
    [3.632, 4.933], // it changed history.
  ],
  2: [
    [0, 0.823], // For years,
    [1.011, 4.448], // the city's sewage had been flowing straight into the River Thames.
  ],
  3: [
    [0, 2.402], // Then came a scorching hot summer.
    [2.855, 4.598], // And the river started to cook.
  ],
  4: [
    [0, 2.366], // People called it the Great Stink.
  ],
  5: [
    [0, 2.865], // Right beside the river sat the Houses of Parliament.
    [3.45, 5.443], // Lawmakers could barely breathe.
  ],
  6: [
    [0, 3.065], // They soaked the curtains in chemicals to block the smell.
    [3.586, 4.517], // It didn't work.
  ],
  7: [
    [0, 3.252], // Some even talked about moving Parliament out of London.
  ],
  8: [
    [0, 2.809], // Many feared the smell itself spread disease.
    [3.407, 5.742], // The real danger was the dirty water.
  ],
  9: [
    [0, 0.497], // So,
    [0.701, 1.726], // in just weeks,
    [1.976, 4.756], // Parliament approved a massive new sewer system.
  ],
  10: [
    [0, 5.122], // Engineer Joseph Bazalgette built over a thousand miles of sewers under London.
  ],
  11: [
    [0, 1.535], // And they still work today.
    [2.027, 4.578], // All thanks to a really bad smell.
  ],
};

/** Beat-local frame where voiced segment i of beat n starts. */
export const segLocal = (n: number, i: number): number => {
  const segs = VO_SEGMENTS[n];
  const s = segs?.[Math.min(i, segs.length - 1)];
  return voLocal(n) + Math.round((s ? s[0] : 0) * timeline.fps);
};

/** Beat-local frame where voiced segment i of beat n ends. */
export const segEndLocal = (n: number, i: number): number => {
  const segs = VO_SEGMENTS[n];
  const s = segs?.[Math.min(i, segs.length - 1)];
  return voLocal(n) + Math.round((s ? s[1] : 0) * timeline.fps);
};

/** 0..1 clamped linear ramp of `f` over [a, b]. */
export const ramp = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / Math.max(1, b - a)));

/** Smoothstep ease of a 0..1 value. */
export const smooth = (t: number) => t * t * (3 - 2 * t);

export type BeatProps = {
  /** Beat-local frame (0 = first frame of this beat). */
  beatFrame: number;
  durationInFrames: number;
};
