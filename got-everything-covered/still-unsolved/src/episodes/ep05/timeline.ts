import raw from "../../../episodes/ep05-db-cooper/timeline.json";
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

/** Frame source of truth: episodes/ep05-db-cooper/timeline.json (sfx frames are absolute). 1936 frames. */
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
 * ep05 windrush 2.00, cabin 4.40 (bed), rain 4.40 (bed).
 * SfxTrack caps and fades any one-shot that would run past its beat.
 */
export const SFX_LEN: Record<string, number> = {
  "shared/sfx/endsting.wav": 75,
  "shared/sfx/folder.wav": 15,
  "shared/sfx/paper.wav": 16,
  "shared/sfx/pin.wav": 12,
  "shared/sfx/roomtone.wav": 222,
  "shared/sfx/stamp.wav": 18,
  "shared/sfx/typewriter.wav": 45,
  "ep05/sfx/windrush.wav": 60,
  "ep05/sfx/cabin.wav": 132,
  "ep05/sfx/rain.wav": 132,
};

/**
 * Voiced segments of each VO clip, in seconds from the clip start. Measured with
 *   ffmpeg -i public/ep05/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
 * No clip has leading or trailing silence above 0.15 s, so each last segment ends at the clip length.
 * RE-MEASURE if any VO clip is regenerated.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [[0, 1.508], [1.875, 3.403], [3.725, 4.782], [4.999, 6.275]],
  2: [[0, 2.557], [2.956, 5.295]],
  3: [[0, 0.636], [0.911, 2.711], [3.18, 4.441]],
  4: [[0, 3.808]],
  5: [[0, 0.834], [1.009, 2.395], [2.727, 3.437], [3.722, 5.806]],
  6: [[0, 2.373], [2.731, 4.918]],
  7: [[0, 1.567], [1.913, 3.43]],
  8: [[0, 1.723], [2.063, 6.288]],
  9: [[0, 1.395], [1.835, 3.18]],
  10: [[0, 1.665], [2.262, 5.138]],
  11: [[0, 3.51], [4.026, 4.873], [5.04, 7.555]],
};

/**
 * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
 * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
 */
export const CAPTION_CHUNKS: Record<number, string[][]> = {
  1: [["In 1971,"], ["a man [hijacked] a plane,"], ["collected a fortune,"], ["and jumped into the night."]],
  2: [["He bought his ticket", "under the name [Dan Cooper],"], ["for a short flight", "from Portland to Seattle."]],
  3: [["Mid-flight,"], ["he handed a flight attendant", "a note."], ["It said he had a [bomb]."]],
  4: [["He demanded [$200,000]", "and four parachutes."]],
  5: [["In Seattle,"], ["he let the [passengers] go,"], ["took the money,"], ["and ordered the plane", "back into the sky."]],
  6: [["Somewhere over", "the forests of Washington,"], ["he lowered the rear stairs", "and [jumped]."]],
  7: [["Despite a huge search,"], ["[no trace] of him was found."]],
  8: [["Then, in 1980,"], ["a boy found $5,800", "of the [ransom] money", "by the Columbia River."]],
  9: [["But how did it get there?"], ["And where was [the rest]?"]],
  10: [["Some think he [died] in the jump."], ["Others think he survived", "and simply disappeared."]],
  11: [["The FBI stopped", "actively investigating in 2016."], ["To this day,"], ["[no one knows]", "who D.B. Cooper really was."]],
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
