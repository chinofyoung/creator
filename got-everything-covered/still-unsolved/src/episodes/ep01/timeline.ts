import raw from "../../../episodes/ep01-mary-celeste/timeline.json";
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

/** Frame source of truth: episodes/ep01-mary-celeste/timeline.json (sfx frames are absolute). */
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
 * endsting 2.48 s, folder 0.48, paper 0.53, pin 0.40, roomtone 7.40, stamp 0.60, typewriter 1.48, sea 5.00.
 * Every one-shot in timeline.json currently ends inside its beat; SfxTrack caps and fades any that won't.
 */
export const SFX_LEN: Record<string, number> = {
  "shared/sfx/endsting.wav": 75,
  "shared/sfx/folder.wav": 15,
  "shared/sfx/paper.wav": 16,
  "shared/sfx/pin.wav": 12,
  "shared/sfx/roomtone.wav": 222,
  "shared/sfx/stamp.wav": 18,
  "shared/sfx/typewriter.wav": 45,
  "ep01/sfx/sea.wav": 150,
};

/**
 * Voiced segments of each VO clip, in seconds from the clip start. Measured with
 *   ffmpeg -i public/ep01/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
 * Beat 1 folds "December," + "eighteen seventy-two." into one segment (one caption chunk).
 * RE-MEASURE if any VO clip is regenerated.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [[0, 2.101], [2.784, 5.094], [5.546, 6.864]],
  2: [[0, 1.583], [1.963, 5.043]],
  3: [[0, 0.647], [1.151, 2.559], [2.819, 3.437], [3.862, 5.051], [5.276, 6.203]],
  4: [[0, 1.021], [1.286, 2.207], [2.495, 4.35]],
  5: [[0, 1.239], [1.646, 3.288], [3.828, 5.225]],
  6: [[0, 1.485], [2.053, 3.82]],
  7: [[0, 2.495], [2.958, 3.839]],
  8: [[0, 3.794], [4.213, 6.18]],
  9: [[0, 2.992], [3.505, 5.198]],
  10: [[0, 2.009]],
  11: [[0, 0.841], [1.192, 3.631]],
};

/**
 * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
 * pill line (two at most), so no pill wraps past 2 lines. Joined, they must equal the script caption.
 */
export const CAPTION_CHUNKS: Record<number, string[][]> = {
  1: [["December 1872."], ["A ship is found sailing", "across the Atlantic."], ["With [no one] on board."]],
  2: [["She was the [Mary Celeste],"], ["bound from New York to Genoa", "with a cargo of alcohol."]],
  3: [["On board:"], ["Captain [Benjamin Briggs],"], ["his wife,"], ["their two-year-old daughter,"], ["and seven crew."]],
  4: [["A passing ship,"], ["the [Dei Gratia],"], ["found her drifting", "near the Azores."]],
  5: [["The ship was [seaworthy]."], ["Six months of food and water."], ["Belongings left behind."]],
  6: [["But the [lifeboat] was gone."], ["And so were all ten people."]],
  7: [["The last log entry", "was [nine days] earlier."], ["Nothing unusual."]],
  8: [["Some think [fumes]", "from the alcohol", "made the captain", "fear an explosion,"], ["so everyone fled", "into the lifeboat."]],
  9: [["Others point to", "a broken pump", "and fear of sinking."], ["Or a sudden [waterspout]."]],
  10: [["The lifeboat was [never found]."]],
  11: [["To this day,"], ["[no one knows] what happened", "on the Mary Celeste."]],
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
