import raw from "../../../episodes/ep03-voynich/timeline.json";
import { AmbientBed, CaptionChunk, SfxCue, timeCaptionChunks } from "../../kit";

export type Sfx = SfxCue;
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
  ambient: AmbientBed[];
};

/** Frame source of truth: episodes/ep03-voynich/timeline.json (sfx frames are absolute). 1745 frames. */
export const timeline = raw as Timeline;

export const beat = (n: number): Beat => {
  const b = timeline.beats.find((x) => x.n === n);
  if (!b) throw new Error(`timeline.json has no beat ${n}`);
  return b;
};

/** Last frame (exclusive, absolute) of a beat's voice clip. */
export const voEndFrame = (b: Beat) => b.voStartFrame + Math.ceil(b.voDurationSec * timeline.fps);

/** Beat-local frames of every sfx in beat n whose file name contains `name`, in order. */
export const sfxLocalAll = (n: number, name: string): number[] => {
  const b = beat(n);
  return b.sfx.filter((s) => s.file.includes(name)).map((s) => s.atFrame - b.startFrame);
};

/** Beat-local frame of the i-th (default first) sfx in beat n whose file contains `name`. */
export const sfxLocal = (n: number, name: string, i = 0, fallback = 0): number => sfxLocalAll(n, name)[i] ?? fallback;

/** Beat-local frame where the voice clip starts. */
export const voLocal = (n: number) => beat(n).voStartFrame - beat(n).startFrame;

/** End (exclusive, absolute) of the beat or end card that contains absolute frame `at`. */
export const sectionEnd = (at: number) => {
  const b = timeline.beats.find((x) => at >= x.startFrame && at < x.startFrame + x.durationInFrames);
  if (b) return b.startFrame + b.durationInFrames;
  return timeline.totalFrames;
};

/**
 * Clip lengths in frames (ceil(sec * 30)), measured with ffprobe:
 * endsting 2.48 s, folder 0.48, paper 0.53, pin 0.40, roomtone 7.40, stamp 0.60, typewriter 1.48,
 * pages 1.85, scratch 1.48, library 4.40.
 * Every one-shot in timeline.json currently ends inside its beat (pages 225+56 < 291); SfxTrack caps
 * and fades any that won't.
 */
export const SFX_LEN: Record<string, number> = {
  "shared/sfx/endsting.wav": 75,
  "shared/sfx/folder.wav": 15,
  "shared/sfx/paper.wav": 16,
  "shared/sfx/pin.wav": 12,
  "shared/sfx/roomtone.wav": 222,
  "shared/sfx/stamp.wav": 18,
  "shared/sfx/typewriter.wav": 45,
  "ep03/sfx/pages.wav": 56,
  "ep03/sfx/scratch.wav": 45,
  "ep03/sfx/library.wav": 132,
};

/**
 * Voiced segments of each VO clip, in seconds from the clip start. Measured with
 *   ffmpeg -i public/ep03/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
 * No clip has leading or trailing silence above 0.15 s, so each last segment ends at the clip length.
 * RE-MEASURE if any VO clip is regenerated.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [[0, 4.044]],
  2: [[0, 1.848], [2.235, 4.841]],
  3: [[0, 2.872]],
  4: [[0, 3.458]],
  5: [[0, 2.83], [3.302, 4.253], [4.622, 6.528]],
  6: [[0, 2.954]],
  7: [[0, 1.12], [1.404, 4.337], [4.508, 5.198], [5.81, 6.542]],
  8: [[0, 1.708], [1.992, 3.107]],
  9: [[0, 1.789], [2.193, 3.153], [3.561, 5.204]],
  10: [[0, 2.819], [3.343, 5.185]],
  11: [[0, 2.037], [2.523, 3.218], [3.541, 5.514]],
};

/**
 * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
 * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
 */
export const CAPTION_CHUNKS: Record<number, string[][]> = {
  1: [["There's a [600-year-old book]", "that nobody on Earth can read."]],
  2: [["It's called the", "[Voynich Manuscript],"], ["after the book dealer", "who bought it in 1912."]],
  3: [["Its pages were made", "in the [early 1400s]."]],
  4: [["It's full of writing", "in an [alphabet]", "no one recognizes."]],
  5: [["And drawings of plants", "that [don't seem to exist]."], ["Star charts."], ["Strange tubes and pools."]],
  6: [["It's said an emperor", "once paid [a fortune] for it."]],
  7: [["Top codebreakers,"], ["including those who cracked", "secret codes", "in World War Two,"], ["tried to read it."], ["They [failed]."]],
  8: [["The writing follows [patterns],"], ["like a real language."]],
  9: [["So is it a secret code?"], ["A lost language?"], ["Or a [brilliant hoax]?"]],
  10: [["Every few years someone", "claims they've [cracked it]."], ["None has convinced", "the experts."]],
  11: [["It sits in a library", "at Yale today."], ["And still,"], ["[no one can read]", "a single word."]],
};

/** Every caption chunk of the episode, absolute frames (validated against the script captions). */
export const CAPTIONS: CaptionChunk[] = timeline.beats.flatMap((b) =>
  timeCaptionChunks({
    voStart: b.voStartFrame,
    voEnd: voEndFrame(b),
    fps: timeline.fps,
    segments: VO_SEGMENTS[b.n],
    chunks: CAPTION_CHUNKS[b.n],
    caption: b.caption,
    limit: b.startFrame + b.durationInFrames,
  }),
);

/** Beat-local frame where caption chunk i of beat n appears (handy for syncing scene cues to words). */
export const chunkLocal = (n: number, i: number): number => {
  const b = beat(n);
  const mine = CAPTIONS.filter((c) => c.start >= b.startFrame && c.start < b.startFrame + b.durationInFrames);
  return (mine[Math.min(i, mine.length - 1)]?.start ?? b.startFrame) - b.startFrame;
};

export type BeatProps = {
  /** Beat-local frame (0 = first frame of this beat). */
  beatFrame: number;
  durationInFrames: number;
};
