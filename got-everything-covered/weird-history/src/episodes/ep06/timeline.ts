import raw from "../../../episodes/ep06-napoleon-rabbits/timeline.json";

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
 *   for i in 01 .. 11; do ffmpeg -i public/ep06/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
 * Beat 3 has four phrases but only one -35dB pause (before "Some say"); its first run was split
 * with a finer pass (noise=-30dB:d=0.08: gaps at 1.119–1.313 and 1.896–1.996).
 * Beat 11's last phrase holds a 0.19 s dip between "by" and "bunnies" (3.682–3.869), merged.
 * Beat 7 has 0.25 s of trailing silence (3.300–3.555); the segment ends at 3.300.
 *
 * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
 * phrase count kept equal to the caption's), or the captions drift off George's pauses
 * and the scene cues (segLocal) land on the wrong words.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [
    [0, 1.245], // In 1807,
    [1.504, 3.374], // Napoleon Bonaparte was attacked.
    [3.968, 4.954], // By rabbits.
  ],
  2: [
    [0, 2.097], // He'd just signed a big peace treaty,
    [2.302, 4.53], // and wanted to celebrate with a rabbit hunt.
  ],
  3: [
    [0, 1.119], // His chief of staff,
    [1.313, 1.896], // Berthier,
    [1.996, 2.606], // set it up.
    [3.219, 6.198], // Some say three thousand rabbits were rounded up.
  ],
  4: [
    [0, 1.174], // The cages opened.
    [1.696, 3.042], // The hunters got ready.
  ],
  5: [
    [0, 1.742], // But the rabbits didn't run away.
    [2.22, 4.043], // They ran straight at Napoleon.
  ],
  6: [
    [0, 0.891], // Hundreds of them,
    [1.27, 3.428], // hopping over boots and up his legs.
  ],
  7: [
    [0, 1.464], // The men swung whips.
    [1.914, 3.3], // The rabbits kept coming.
  ],
  8: [
    [0, 1.96], // The Emperor of France retreated…
    [2.321, 3.231], // to his carriage.
  ],
  9: [
    [0, 0.609], // The problem?
    [1.154, 3.824], // Berthier had bought tame rabbits from farmers.
    [4.344, 6.071], // They thought Napoleon had food.
  ],
  10: [
    [0, 0.585], // At least,
    [0.812, 3.329], // that's how one general told it in his memoirs.
  ],
  11: [
    [0, 1.681], // Europe's greatest general.
    [2.291, 2.946], // Defeated…
    [3.493, 4.5], // by bunnies.
  ],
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
