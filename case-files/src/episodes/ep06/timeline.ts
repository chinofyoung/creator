import raw from "../../../episodes/ep06-wow-signal/timeline.json";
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

/** Frame source of truth: episodes/ep06-wow-signal/timeline.json (sfx frames are absolute). 1980 frames (66 s). */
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
 * ep06 printer 2.00, tone 2.18, static 4.40 (bed).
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
  "ep06/sfx/printer.wav": 60,
  "ep06/sfx/tone.wav": 66,
  "ep06/sfx/static.wav": 132,
};

/**
 * Voiced segments of each VO clip, in seconds from the clip start. Measured with
 *   ffmpeg -i public/ep06/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
 * No clip has leading or trailing silence above 0.15 s, so each last segment ends at the clip length.
 * RE-MEASURE if any VO clip is regenerated.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [[0, 1.544], [1.94, 4.91], [5.406, 7.085]],
  2: [[0, 1.297], [1.682, 4.773]],
  3: [[0, 0.86], [1.124, 5.049]],
  4: [[0, 2.099], [2.308, 4.251], [4.747, 5.494]],
  5: [[0, 2.005], [2.394, 5.947]],
  6: [[0, 2.447], [2.842, 5.706]],
  7: [[0, 2.885]],
  8: [[0, 3.066], [3.627, 4.851]],
  9: [[0, 1.616], [2.109, 3.62], [4.083, 6.079]],
  10: [[0, 3.431], [3.994, 5.376]],
  11: [[0, 1.27], [1.863, 4.372]],
};

/**
 * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
 * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
 * Beats 7-11 keywords are provisional (Task 4 builds those scenes).
 */
export const CAPTION_CHUNKS: Record<number, string[][]> = {
  1: [["In 1977,"], ["a radio telescope caught", "a [signal] from deep space."], ["It has never been heard again."]],
  2: [["It came from [Big Ear],"], ["a radio telescope", "run by Ohio State University."]],
  3: [["Days later,"], ["volunteer astronomer [Jerry Ehman]", "was checking the computer printouts."]],
  4: [["He spotted a burst so strong,"], ["he circled it", "and wrote one word:"], ["[Wow!]"]],
  5: [["It lasted [seventy-two seconds],"], ["exactly as long as Big Ear", "could watch one spot in the sky."]],
  6: [["And it sat right at", "the frequency of [hydrogen],"], ["a channel some scientists", "thought aliens might use."]],
  7: [["It seemed to come from", "the direction of [Sagittarius]."]],
  8: [["Astronomers listened to that spot", "again and again."], ["It [never came back]."]],
  9: [["Was it [interference] from Earth?"], ["Something natural in space?"], ["Or a message", "from someone out there?"]],
  10: [["One recent study suggests", "a flare from a [hydrogen cloud]."], ["But no one has proven it."]],
  11: [["Big Ear is gone now."], ["But the Wow! signal", "has [never been explained]."]],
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
