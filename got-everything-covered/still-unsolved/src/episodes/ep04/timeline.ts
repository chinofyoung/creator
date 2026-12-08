import raw from "../../../episodes/ep04-flannan-isles/timeline.json";
import { AmbientBed, CaptionChunk, SfxCue, timeCaptionChunks } from "../../kit";

/** endFrame (absolute, exclusive) is an optional hard cap: Ep04 fades the clip out into it. */
export type Sfx = SfxCue & { endFrame?: number };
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

/** Frame source of truth: episodes/ep04-flannan-isles/timeline.json (sfx frames are absolute). 1840 frames. */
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
 * ep04 clock 1.60 (ticks at 0, 0.87, 1.17 s, silent after 1.30), wave 2.00, storm 4.40 (bed).
 * Every one-shot in timeline.json ends inside its beat. Beat 3's last typewriter (457+45 = 502, the cut)
 * carries endFrame 498 so it fades out before the cut; SfxTrack caps and fades any that would overrun.
 */
export const SFX_LEN: Record<string, number> = {
  "shared/sfx/endsting.wav": 75,
  "shared/sfx/folder.wav": 15,
  "shared/sfx/paper.wav": 16,
  "shared/sfx/pin.wav": 12,
  "shared/sfx/roomtone.wav": 222,
  "shared/sfx/stamp.wav": 18,
  "shared/sfx/typewriter.wav": 45,
  "ep04/sfx/clock.wav": 48,
  "ep04/sfx/wave.wav": 60,
  "ep04/sfx/storm.wav": 132,
};

/**
 * Voiced segments of each VO clip, in seconds from the clip start. Measured with
 *   ffmpeg -i public/ep04/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
 * No clip has leading or trailing silence above 0.15 s, so each last segment ends at the clip length.
 * RE-MEASURE if any VO clip is regenerated.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [[0, 1.591], [1.918, 5.457]],
  2: [[0, 4.753]],
  3: [[0, 1.255], [1.894, 2.676], [3.078, 3.965], [4.312, 5.406]],
  4: [[0, 1.271], [1.625, 3.7]],
  5: [[0, 3.661]],
  6: [[0, 1.363], [1.907, 3.035], [3.53, 5.512]],
  7: [[0, 1.884], [2.362, 4.208]],
  8: [[0, 1.074], [1.262, 2.365], [2.696, 5.536]],
  9: [[0, 0.955], [1.112, 1.894]],
  10: [[0, 3.226], [3.881, 5.557], [5.738, 7.593]],
  11: [[0, 1.812], [2.41, 5.654]],
};

/**
 * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
 * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
 */
export const CAPTION_CHUNKS: Record<number, string[][]> = {
  1: [["In December 1900,"], ["three lighthouse keepers [vanished]", "from a tiny Scottish island."]],
  2: [["The [Flannan Isles] lighthouse", "stood on a lonely rock", "off the west coast of Scotland."]],
  3: [["[Three men] kept the light:"], ["James Ducat,"], ["Thomas Marshall,"], ["and Donald MacArthur."]],
  4: [["On December 15th,"], ["a passing ship noticed", "the [light was out]."]],
  5: [["[Storms] kept the relief boat away", "until December 26th."]],
  6: [["The station was [empty]."], ["The clock had stopped."], ["The fire hadn't been lit for days."]],
  7: [["Two sets of oilskins were gone."], ["One was still [hanging]", "on its hook."]],
  8: [["At the [west landing],"], ["railings were bent,"], ["and a heavy box had been torn", "from high on the cliff."]],
  9: [["[No bodies]"], ["were ever found."]],
  10: [["The official report said", "a [huge wave] swept them away."], ["Others think one man fell,"], ["and the others were lost", "trying to save him."]],
  11: [["The light still shines today."], ["But [no one knows]", "what happened to the keepers", "of Flannan Isles."]],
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
