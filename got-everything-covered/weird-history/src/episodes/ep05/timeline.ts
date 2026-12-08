import raw from "../../../episodes/ep05-war-of-the-bucket/timeline.json";

export type Sfx = { file: string; /** Absolute composition frame. */ atFrame: number };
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
 *   for i in 01 .. 11; do ffmpeg -i public/ep05/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
 * Beats 6 and 11 have no pause (one phrase, one run). Every other beat has exactly one voiced run
 * per caption phrase. No clip has trailing silence >= 0.18 s.
 *
 * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
 * phrase count kept equal to the caption's), or the captions drift off George's pauses
 * and the scene cues (segLocal) land on the wrong words.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [
    [0, 1.517], // In 1325,
    [1.85, 3.984], // two Italian cities went to war.
    [4.558, 5.663], // Over a bucket.
  ],
  2: [
    [0, 2.067], // Modena and Bologna were neighbors.
    [2.424, 4.488], // And they could not stand each other.
  ],
  3: [
    [0, 0.603], // One night,
    [0.94, 3.516], // soldiers from Modena snuck into Bologna…
    [3.939, 6.602], // and stole a wooden bucket from the town well.
  ],
  4: [
    [0, 1.054], // The story goes,
    [1.378, 2.997], // Bologna demanded it back.
    [3.572, 4.826], // Modena said no.
  ],
  5: [
    [0, 2.888], // So Bologna marched out with a huge army.
    [3.432, 5.725], // Some say thirty thousand men.
  ],
  6: [[0, 2.218]], // Modena had only a few thousand.
  7: [
    [0, 1.362], // They met at Zappolino.
    [1.859, 2.888], // And somehow…
    [3.423, 4.391], // Modena won.
  ],
  8: [
    [0, 2.91], // Historians say the war was really about popes,
    [3.167, 4.647], // emperors and power.
  ],
  9: [
    [0, 1.998], // But the bucket got all the fame.
    [2.489, 4.674], // A poet even wrote an epic about it.
  ],
  10: [
    [0, 1.289], // And Modena kept it.
    [1.838, 3.474], // The bucket is still there today,
    [3.776, 5.34], // seven hundred years later.
  ],
  11: [[0, 1.878]], // Bologna is still waiting.
};

/** Beat-local frame where voiced segment i of beat n starts. */
export const segLocal = (n: number, i: number): number => {
  const segs = VO_SEGMENTS[n];
  const s = segs?.[Math.min(i, segs.length - 1)];
  return voLocal(n) + Math.round((s ? s[0] : 0) * timeline.fps);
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
