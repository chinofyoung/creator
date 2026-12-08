import raw from "../../../episodes/ep02-eiffel-tower/timeline.json";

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
 * phrase (the chunker breaks after , . ? ! … and a closing quote after them).
 *
 * Measured with:
 *   for i in 01 .. 11; do ffmpeg -i public/ep02/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
 * Beat 10's "This time, | the police heard." pause (0.16 s) needed d=0.12.
 * Beat 6's 0.18 s breath inside "wanted it | badly." is merged into one segment.
 *
 * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
 * phrase count kept equal to the caption's), or the captions drift off George's pauses
 * and the scene cues (segLocal) land on the wrong words.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [
    [0, 1.454], // In 1925,
    [1.717, 3.687], // a man sold the Eiffel Tower.
    [4.324, 5.857], // Then he sold it again.
  ],
  2: [
    [0, 1.907], // His name was Victor Lustig.
    [2.488, 3.536], // He was a con man.
  ],
  3: [
    [0, 2.628], // He read in the paper that the tower was rusting,
    [2.847, 4.726], // and cost a fortune to repair.
  ],
  4: [
    [0, 2.27], // So he forged some government papers,
    [2.458, 5.559], // and invited scrap metal dealers to a fancy hotel.
  ],
  5: [
    [0, 2.178], // "Paris is selling the tower for scrap,"
    [2.553, 3.104], // he told them.
    [3.531, 5.607], // "Seven thousand tons of iron.
    [6.087, 6.841], // Top secret."
  ],
  6: [
    [0, 0.691], // One dealer,
    [0.937, 1.851], // André Poisson,
    [2.115, 3.281], // wanted it badly. (0.18 s breath at 2.58 s inside)
    [3.834, 5.555], // But his wife was suspicious.
  ],
  7: [
    [0, 2.86], // So Lustig confessed he was a crooked official…
    [3.165, 4.447], // and asked for a bribe.
    [4.991, 6.336], // Now they believed him.
  ],
  8: [
    [0, 1.545], // Poisson paid for the tower,
    [1.885, 2.776], // plus the bribe.
    [3.283, 5.908], // And Lustig caught the next train out of town.
  ],
  9: [[0, 2.722]], // Poisson was too embarrassed to tell the police.
  10: [
    [0, 1.491], // So Lustig came back,
    [1.727, 3.158], // and tried to sell it again.
    [3.747, 4.377], // This time,
    [4.537, 5.36], // the police heard.
    [5.91, 7.074], // He escaped anyway.
  ],
  11: [
    [0, 0.952], // The Eiffel Tower?
    [1.444, 2.378], // Still standing.
    [2.772, 4.132], // Still not for sale.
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

export type BeatProps = {
  /** Beat-local frame (0 = first frame of this beat). */
  beatFrame: number;
  durationInFrames: number;
};
