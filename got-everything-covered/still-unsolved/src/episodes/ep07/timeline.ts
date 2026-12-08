import raw from "../../../episodes/ep07-amelia-earhart/timeline.json";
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

/** Frame source of truth: episodes/ep07-amelia-earhart/timeline.json (sfx frames are absolute). 1906 frames (63.5 s). */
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
 * ep07 engine 2.48, radio 2.00, ocean 4.40 (bed).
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
  "ep07/sfx/engine.wav": 75,
  "ep07/sfx/radio.wav": 60,
  "ep07/sfx/ocean.wav": 132,
};

/**
 * Voiced segments of each VO clip, in seconds from the clip start. Measured with
 *   ffmpeg -i public/ep07/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
 * No clip has leading silence above 0.15 s; clip 06 has 0.22 s of trailing silence (its last segment
 * ends at 5.919). Every other last segment ends at the clip length.
 * RE-MEASURE if any VO clip is regenerated.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [[0, 1.442], [1.74, 4.102], [4.645, 5.883]],
  2: [[0, 3.552]],
  3: [[0, 1.597], [1.86, 4.083]],
  4: [[0, 1.094], [1.304, 2.904], [3.305, 5.04]],
  5: [[0, 1.577], [1.895, 3.065]],
  6: [[0, 1.09], [1.711, 2.913], [3.183, 4.239], [4.786, 5.919]],
  7: [[0, 1.276], [1.487, 3.268], [3.938, 5.551]],
  8: [[0, 2.984], [3.417, 4.466]],
  9: [[0, 2.772], [3.389, 6.336]],
  10: [[0, 1.281], [1.509, 3.573], [4.195, 5.624]],
  11: [[0, 1.637], [1.979, 4.866]],
};

/**
 * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
 * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
 */
export const CAPTION_CHUNKS: Record<number, string[][]> = {
  1: [["In 1937,"], ["Amelia Earhart [vanished]", "over the Pacific."], ["She was never found."]],
  2: [["She was trying to become", "the first woman to fly [around the world]."]],
  3: [["With navigator Fred Noonan,"], ["she had [seven thousand]", "miles to go."]],
  4: [["On July 2nd,"], ["they took off", "for Howland Island,"], ["a tiny [speck]", "in the Pacific."]],
  5: [["A [Coast Guard] ship waited there,"], ["listening by radio."]],
  6: [["Her voice came through:"], ['"We must be on you,'], ["but [cannot see] you."], ['Gas is running low."']],
  7: [["About an hour later,"], ["she radioed", "one last position."], ["Then the ship heard [nothing]."]],
  8: [["The Navy and Coast Guard", "searched for over [two weeks]."], ["They found nothing."]],
  9: [["Most experts think they", "[ran out of fuel] and sank."], ["Others think they died", "as castaways on a remote island."]],
  10: [["In 2024,"], ["a sonar image", "looked like her plane."], ["It turned out to be [rocks]."]],
  11: [["Nearly ninety years later,"], ["[no one knows] exactly", "what happened to Amelia Earhart."]],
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
