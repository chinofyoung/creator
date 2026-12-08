import raw from "../../../episodes/ep09-hiroo-onoda/timeline.json";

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
 *   for i in 01 .. 11; do ffmpeg -i public/ep09/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
 * plus a -35dB:d=0.08 pass for trailing silence: only clip 10 has any (4.771 s → end), so its last
 * segment ends at 4.771; every other last segment ends at the clip's end.
 *
 * Merged silences (the phrase count must equal the caption's, or the kit falls back to spreading):
 * - Beat 3 "His orders: never surrender." is ONE phrase (a colon doesn't break), though George pauses
 *   0.788–1.225 s after "orders:". One segment [0, end]; scene cues use the measured pause directly
 *   (ORDERS_PAUSE_END below).
 * - Beat 6 "Then decades." has a 0.22 s breath inside it (3.791–4.010); the last two silences are merged.
 *
 * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
 * phrase count kept equal to the caption's), or the captions drift off George's pauses
 * and the scene cues (segLocal) land on the wrong words.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [
    [0, 1.496], // In 1974,
    [1.767, 4.072], // a Japanese soldier finally surrendered.
    [4.696, 7.315], // The war had ended twenty-nine years earlier.
  ],
  2: [
    [0, 4.498], // Hiroo Onoda had been sent to a Philippine island in 1944.
  ],
  3: [
    [0, 2.433], // His orders: never surrender.
  ],
  4: [
    [0, 1.472], // In 1945,
    [1.698, 2.617], // the war ended.
    [3.229, 4.633], // But he didn't believe it.
  ],
  5: [
    [0, 3.301], // Leaflets fell from the sky saying the war was over.
    [3.872, 5.569], // He thought they were enemy tricks.
  ],
  6: [
    [0, 1.684], // So he stayed in the jungle.
    [2.169, 2.999], // For years.
    [3.45, 4.724], // Then decades.
  ],
  7: [
    [0, 0.747], // Tragically,
    [1.032, 4.675], // about thirty islanders were killed during his long holdout.
  ],
  8: [
    [0, 1.459], // In 1974,
    [1.757, 4.286], // a young Japanese traveller went looking for him.
    [4.721, 5.616], // And found him.
  ],
  9: [
    [0, 1.974], // Onoda still wouldn't surrender.
    [2.542, 5.028], // Not unless his commanding officer ordered it.
  ],
  10: [
    [0, 1.525], // So his old commander,
    [1.784, 2.689], // now a bookseller,
    [3.033, 4.771], // flew out and read him the order.
  ],
  11: [
    [0, 1.601], // After twenty-nine years,
    [1.988, 4.583], // Hiroo Onoda's war was finally over.
  ],
};

/** Beat 3: seconds into the clip where "never surrender." starts (end of the pause after "His orders:"). */
export const ORDERS_PAUSE_END = 1.225;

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
