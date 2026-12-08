import raw from "../../../episodes/ep10-oak-island/timeline.json";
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

/** Frame source of truth: episodes/ep10-oak-island/timeline.json (sfx frames are absolute). 1951 frames (65.0 s). */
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
 * ep10 shovel 2.00, flood 2.00, surf 4.40 (bed).
 * SfxTrack caps and fades any one-shot that would run past its beat (shovel in beat 3, flood in beat 7).
 */
export const SFX_LEN: Record<string, number> = {
  "shared/sfx/endsting.wav": 75,
  "shared/sfx/folder.wav": 15,
  "shared/sfx/paper.wav": 16,
  "shared/sfx/pin.wav": 12,
  "shared/sfx/roomtone.wav": 222,
  "shared/sfx/stamp.wav": 18,
  "shared/sfx/typewriter.wav": 45,
  "ep10/sfx/shovel.wav": 60,
  "ep10/sfx/flood.wav": 60,
  "ep10/sfx/surf.wav": 132,
};

/**
 * Voiced segments of each VO clip, in seconds from the clip start. Measured with
 *   ffmpeg -i public/ep10/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
 * No clip has leading silence above 0.15 s; clip 06 has 0.25 s of trailing silence (its last segment
 * ends at 5.669). Every other last segment ends at the clip length.
 * RE-MEASURE if any VO clip is regenerated.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [[0, 2.086], [2.404, 5.182], [5.673, 7.408]],
  2: [[0, 0.955], [1.286, 3.151]],
  3: [[0, 2.589], [2.92, 4.985], [5.224, 6.167]],
  4: [[0, 3.107], [3.609, 5.903]],
  5: [[0, 2.76], [3.107, 5.037]],
  6: [[0, 0.686], [1.286, 2.908], [3.272, 5.669]],
  7: [[0, 1.697], [2.015, 3.568]],
  8: [[0, 3.604]],
  9: [[0, 2.073], [2.622, 4.536], [4.786, 5.84]],
  10: [[0, 3.365], [3.624, 5.825]],
  11: [[0, 1.266], [1.814, 3.149], [3.352, 4.2], [4.383, 5.358]],
};

/**
 * Caption pills, grouped per voiced segment; each string is its own pill (long ones wrap inside one pill).
 * A hedge ("Some believe", "suggested") always shares a pill with its claim. One red [KEYWORD] per
 * beat, except beat 9 (one per theory, so neither is favoured). Joined, the pills must equal the
 * script caption (timeCaptionChunks checks).
 */
export const CAPTION_CHUNKS: Record<number, string[][]> = {
  1: [["For over [150 years],"], ["people have dug for treasure", "on one small island."], ["None has ever been found."]],
  2: [["It's [Oak Island],"], ["in Mahone Bay, Nova Scotia."]],
  3: [["The [story] goes", "that in 1795,"], ["a teenager found", "a strange hollow,"], ["and started digging."]],
  4: [["[Legend] says diggers hit logs", "every ten feet,"], ["and a stone carved", "with strange symbols."]],
  5: [["But the first written accounts", "came [decades] later,"], ["and that stone is long lost."]],
  6: [["On [record]:"], ["from the mid-1800s,"], ["crew after crew dug", "into the Money Pit."]],
  7: [["And again and again,"], ["seawater [flooded] in."]],
  8: [["Even a young [Franklin Roosevelt]", "joined a dig in 1909."]],
  9: [["Some believe something was [buried] below."], ["Others suspect a [natural sinkhole],"], ["fed by the tides."]],
  10: [["A [1995 study] suggested the flooding was natural,"], ["and found no sign", "of man-made tunnels."]],
  11: [["The digging goes on."], ["But [no one knows]"], ["what, if anything,"], ["lies at the bottom."]],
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
