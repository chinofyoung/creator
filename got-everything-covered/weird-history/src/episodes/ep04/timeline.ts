import raw from "../../../episodes/ep04-molasses-flood/timeline.json";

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

/** Beat-local frames of every sfx in beat n whose file name contains `name`, in order. */
export const sfxLocalAll = (n: number, name: string): number[] => {
  const b = beat(n);
  return b.sfx.filter((x) => x.file.includes(name)).map((x) => x.atFrame - b.startFrame);
};

/** Beat-local frame where the voice clip starts. */
export const voLocal = (n: number) => beat(n).voStartFrame - beat(n).startFrame;

/**
 * Voiced segments of each voice clip, in seconds from the clip start, one per caption
 * phrase (the kit chunker breaks after , . ? ! … and a closing quote after them).
 *
 * Measured with:
 *   for i in 01 .. 11; do ffmpeg -i public/ep04/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
 * Beat 6 has no pause (one phrase, one run). Beat 8: the short pause inside "Rescue took days."
 * (4.811–5.026 s) is merged into one segment, because it is one caption phrase (3 phrases, 4 runs).
 * Every other beat has exactly one voiced run per phrase. No clip has trailing silence ≥ 0.18 s.
 *
 * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
 * phrase count kept equal to the caption's), or the captions drift off George's pauses
 * and the scene cues (segLocal) land on the wrong words.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [
    [0, 1.313], // In 1919,
    [1.584, 3.44], // a wave swept through Boston.
    [4.004, 5.631], // A wave of molasses.
  ],
  2: [
    [0, 1.022], // It was January,
    [1.315, 2.19], // in the North End.
    [2.788, 6.598], // A giant steel tank held over two million gallons of it.
  ],
  3: [
    [0, 1.773], // The tank leaked so badly,
    [1.977, 4.672], // the company painted it brown to hide the drips.
  ],
  4: [
    [0, 1.157], // Just after noon,
    [1.478, 2.319], // it burst.
  ],
  5: [
    [0, 1.371], // A wall of molasses,
    [1.654, 3.42], // maybe twenty-five feet high,
    [3.67, 6.523], // rushed down the street faster than people could run.
  ],
  6: [[0, 4.074]], // It crushed buildings and bent the steel of the elevated railway.
  7: [
    [0, 1.699], // Twenty-one people died.
    [2.155, 4.127], // About a hundred and fifty were hurt.
  ],
  8: [
    [0, 1.177], // In the winter cold,
    [1.439, 3.576], // the molasses turned thick as glue.
    [4.128, 5.627], // Rescue took days. (inner pause 4.811–5.026 merged)
  ],
  9: [
    [0, 1.874], // The company blamed anarchists.
    [2.338, 4.013], // The court blamed the tank.
  ],
  10: [
    [0, 1.928], // The case helped change the rules.
    [2.428, 5.946], // Now engineers must sign off that structures are safe.
  ],
  11: [
    [0, 1.059], // And for decades,
    [1.245, 2.022], // locals said,
    [2.396, 3.662], // on hot summer days…
    [4.063, 6.256], // the North End still smelled sweet.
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
