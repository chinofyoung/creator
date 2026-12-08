import raw from "../../../episodes/ep07-london-beer-flood/timeline.json";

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
 *   for i in 01 .. 11; do ffmpeg -i public/ep07/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
 * (and a -35dB:d=0.08 pass for trailing silence: only beat 4 has any, 5.052–5.280).
 * Beat 4's "it burst." holds a 0.1 s blip ("it", 1.559–1.659) and then a 0.19 s gap before
 * "burst" (1.659–1.850); both are merged into the second segment.
 * Beats 7 and 10 are single phrases with no internal pause.
 *
 * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
 * phrase count kept equal to the caption's), or the captions drift off George's pauses
 * and the scene cues (segLocal) land on the wrong words.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [
    [0, 1.364], // In 1814,
    [1.592, 3.31], // a London street was flooded.
    [3.799, 4.615], // With beer.
  ],
  2: [
    [0, 1.381], // At the Horse Shoe Brewery,
    [1.699, 5.65], // giant wooden vats held thousands of barrels of dark porter.
  ],
  3: [
    [0, 1.003], // That afternoon,
    [1.253, 3.942], // an iron hoop slipped off one of the vats.
  ],
  4: [
    [0, 1.333], // About an hour later,
    [1.559, 2.35], // it burst.
    [2.777, 5.052], // And it smashed open the vats beside it.
  ],
  5: [
    [0, 1.141], // A wave of beer,
    [1.357, 3.049], // maybe fifteen feet high,
    [3.268, 5.581], // swept into the streets of St Giles.
  ],
  6: [
    [0, 1.704], // It knocked down two houses,
    [1.922, 3.869], // and crashed through the wall of a pub.
  ],
  7: [
    [0, 1.924], // Eight people lost their lives.
  ],
  8: [
    [0, 3.118], // Later stories claimed crowds drank from the gutters.
    [3.674, 5.925], // Historians say there's little proof.
  ],
  9: [
    [0, 2.431], // An inquest called it an act of God.
    [2.99, 4.281], // Nobody was to blame.
  ],
  10: [
    [0, 3.008], // And the brewery even got its beer tax refunded.
  ],
  11: [
    [0, 0.555], // Today,
    [0.755, 2.854], // a theatre stands where the brewery was.
    [3.501, 5.959], // Few who pass by know what happened here.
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
