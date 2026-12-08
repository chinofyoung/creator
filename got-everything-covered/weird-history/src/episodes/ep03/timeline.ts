import raw from "../../../episodes/ep03-dancing-plague/timeline.json";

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
 *   for i in 01 .. 11; do ffmpeg -i public/ep03/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
 * Beat 5: the pause after "diagnosis:" (2.073–2.567 s) is merged into the first segment,
 * because a colon does not end a caption phrase (3 phrases, 4 voiced runs). The word spread
 * still lands "hot blood." at ~2.5 s, on George's "hot blood".
 * Beat 8's trailing run (5.754 s to the end) is silence and is dropped.
 *
 * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
 * phrase count kept equal to the caption's), or the captions drift off George's pauses
 * and the scene cues (segLocal) land on the wrong words.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [
    [0, 1.314], // In 1518,
    [1.6, 3.76], // a whole town started dancing.
    [4.11, 5.238], // And couldn't stop.
  ],
  2: [
    [0, 1.442], // It began in Strasbourg,
    [1.789, 4.697], // when a woman named Frau Troffea stepped outside…
    [5.14, 6.489], // and began to dance.
  ],
  3: [
    [0, 1.617], // She danced for days.
    [1.946, 2.867], // She didn't rest.
    [3.418, 5.84], // And she didn't look like she was having fun.
  ],
  4: [
    [0, 0.766], // Within a week,
    [1.001, 2.32], // dozens had joined her.
    [2.86, 3.579], // By August,
    [3.85, 5.174], // some say hundreds.
  ],
  5: [
    [0, 3.33], // Local doctors made a diagnosis: "hot blood." (pause after the colon merged)
    [3.89, 4.351], // The cure?
    [4.838, 5.675], // More dancing.
  ],
  6: [
    [0, 1.909], // So the town built a stage,
    [2.158, 3.146], // hired musicians,
    [3.391, 6.315], // and paid strong men to keep the dancers on their feet.
  ],
  7: [[0, 1.242]], // It did not help.
  8: [
    [0, 1.566], // So they banned the music,
    [1.895, 4.078], // and sent the dancers to a mountain shrine.
    [4.609, 5.754], // In red shoes.
  ],
  9: [
    [0, 0.94], // By September,
    [1.237, 3.0], // the dancing finally stopped.
  ],
  10: [
    [0, 0.947], // What caused it?
    [1.488, 3.03], // Historians still argue.
    [3.508, 4.009], // Famine,
    [4.337, 4.801], // fear…
    [5.318, 7.433], // maybe a kind of mass hysteria.
  ],
  11: [
    [0, 1.489], // Five hundred years later,
    [1.841, 3.242], // nobody can explain it.
    [3.873, 4.773], // Some parties,
    [4.963, 6.23], // you just can't leave.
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

/** Dance-loop phase 0..1 for a dancer: ((frame + offset) / period) % 1. */
export const dancePhase = (frame: number, offset = 0, period = 20) => (((frame + offset) / period) % 1 + 1) % 1;

export type BeatProps = {
  /** Beat-local frame (0 = first frame of this beat). */
  beatFrame: number;
  durationInFrames: number;
};
