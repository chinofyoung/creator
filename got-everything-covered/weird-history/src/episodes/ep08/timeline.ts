import raw from "../../../episodes/ep08-pig-war/timeline.json";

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
 *   for i in 01 .. 11; do ffmpeg -i public/ep08/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
 * plus a -35dB:d=0.08 pass for trailing silence: no clip has any, so each last segment ends at the clip's end.
 * Beat 4 is a single phrase with no internal pause.
 *
 * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
 * phrase count kept equal to the caption's), or the captions drift off George's pauses
 * and the scene cues (segLocal) land on the wrong words.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [
    [0, 1.426], // In 1859,
    [1.651, 4.277], // America and Britain almost went to war.
    [4.841, 5.825], // Over a pig.
  ],
  2: [
    [0, 1.354], // On San Juan Island,
    [1.628, 3.187], // between Canada and Washington,
    [3.632, 5.388], // both countries claimed the land.
  ],
  3: [
    [0, 0.622], // One day,
    [0.837, 4.659], // an American farmer found a British pig eating his potatoes.
  ],
  4: [
    [0, 1.263], // So he shot it.
  ],
  5: [
    [0, 1.433], // He offered ten dollars.
    [1.884, 3.739], // The pig's owner wanted a hundred.
  ],
  6: [
    [0, 0.548], // Soon,
    [0.747, 2.929], // American soldiers landed on the island.
    [3.468, 5.08], // The British sent warships.
  ],
  7: [
    [0, 0.781], // Before long,
    [1.066, 5.436], // hundreds of troops faced five warships and some two thousand men.
  ],
  8: [
    [0, 2.495], // But the British admiral refused to fire.
    [3.008, 5.303], // He wasn't starting a war over a pig.
  ],
  9: [
    [0, 1.609], // So both sides stayed…
    [2.201, 3.393], // for twelve years.
    [3.858, 5.156], // And mostly got along,
    [5.499, 7.288], // sharing holidays and sports.
  ],
  10: [
    [0, 0.674], // In the end,
    [0.907, 2.55], // the German Kaiser settled it.
    [3.076, 4.703], // The islands went to America.
  ],
  11: [
    [0, 1.798], // Total casualties of the Pig War?
    [2.475, 3.211], // One pig.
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
