import raw from "../../../episodes/ep01-emu-war/timeline.json";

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
 * Voiced segments of each voice clip, in seconds from the clip start.
 * Measured with ffmpeg silencedetect (noise -35 dB, min pause 0.18 s); the pauses
 * fall on the caption's punctuation, so captions and scene cues can follow George.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [
    [0, 1.432],
    [1.73, 3.151],
    [3.782, 4.946],
  ],
  2: [
    [0, 1.337],
    [1.651, 5.44],
  ],
  3: [
    [0, 2.734],
    [3.155, 4.01],
  ],
  4: [
    [0, 1.93],
    [2.498, 3.413],
    [3.881, 4.775],
    [5.24, 6.318],
    [6.679, 8.585],
  ],
  5: [
    [0, 1.473],
    [1.717, 5.61],
  ],
  // Beats 6-10: same measurement, e.g.
  //   ffmpeg -i public/ep01/vo/06.wav -af silencedetect=noise=-35dB:d=0.18 -f null -
  // One segment per caption phrase. If the VO is regenerated these MUST be re-measured,
  // or the captions drift off George's pauses.
  6: [
    [0, 2.068], // So they put a gun on a truck.
    [2.665, 5.168], // The emus could run fifty kilometres an hour,
    [5.429, 6.71], // over bumpy fields.
    [7.212, 7.72], // The truck…
    [8.132, 8.66], // could not.
  ],
  7: [[0, 3.742]],
  8: [
    [0, 1.241], // After about a month,
    [1.506, 3.537], // the army packed up and went home. (a 0.2 s breath at 2.55 s is inside this phrase)
  ],
  9: [
    [0, 1.819], // Farmers asked for help again.
    [2.283, 3.254], // Several times.
    [3.814, 5.09], // The army said no.
  ],
  10: [
    [0, 0.817], // The emus?
    [1.247, 2.01], // Still there.
    [2.426, 3.376], // Undefeated.
  ],
};

/** Beat-local frame where voiced segment i of beat n starts. */
export const segLocal = (n: number, i: number): number => {
  const segs = VO_SEGMENTS[n];
  const s = segs?.[Math.min(i, segs.length - 1)];
  return voLocal(n) + Math.round((s ? s[0] : 0) * timeline.fps);
};

export type BeatProps = {
  /** Beat-local frame (0 = first frame of this beat). */
  beatFrame: number;
  durationInFrames: number;
};
