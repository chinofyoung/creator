import raw from "../../../episodes/ep02-roanoke/timeline.json";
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

/** Frame source of truth: episodes/ep02-roanoke/timeline.json (sfx frames are absolute). 1974 frames. */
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
 * wind 4.40, carve 1.40, storm 3.00, dig 1.46.
 * Every one-shot in timeline.json currently ends inside its beat (carve 967+42 < 1017); SfxTrack caps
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
  "ep02/sfx/wind.wav": 132,
  "ep02/sfx/carve.wav": 42,
  "ep02/sfx/storm.wav": 90,
  "ep02/sfx/dig.wav": 44,
};

/**
 * Voiced segments of each VO clip, in seconds from the clip start. Measured with
 *   ffmpeg -i public/ep02/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
 * Beat 9's clip ends in silence from 3.672 s, so its last segment ends there.
 * RE-MEASURE if any VO clip is regenerated.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [[0, 1.212], [1.616, 3.764], [4.318, 5.415]],
  2: [[0, 1.178], [1.454, 6.016]],
  3: [[0, 0.999], [1.169, 2.13], [2.476, 5.115]],
  4: [[0, 1.838], [2.286, 5.269]],
  5: [[0, 1.382], [1.719, 3.197], [3.803, 4.527], [4.925, 5.909]],
  6: [[0, 2.392], [2.99, 3.833]],
  7: [[0, 0.849], [1.381, 2.636], [2.903, 3.971], [4.56, 5.683]],
  8: [[0, 1.96], [2.346, 3.891]],
  9: [[0, 2.131], [2.6, 3.672]],
  10: [[0, 2.689], [3.34, 4.82], [5.081, 7.001]],
  11: [[0, 1.871], [2.425, 3.273], [3.512, 5.851]],
};

/**
 * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
 * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
 */
export const CAPTION_CHUNKS: Record<number, string[][]> = {
  1: [["In 1590,"], ["a man returned to his colony", "in America."], ["Everyone was [gone]."]],
  2: [["Three years earlier,"], ["John White had brought", "about 115 English settlers", "to [Roanoke Island]."]],
  3: [["His granddaughter,"], ["[Virginia Dare],"], ["was the first English child", "born in the Americas."]],
  4: [["White sailed home", "for supplies."], ["But war with Spain", "kept him away for [three years]."]],
  5: [["When he finally returned,"], ["the houses had been taken down."], ["[No bodies]."], ["No sign of a fight."]],
  6: [["Carved into a post", "was a single word:"], ["[Croatoan]."]],
  7: [["They had agreed:"], ["if they left in danger,"], ["they'd carve a cross."], ["There was [no cross]."]],
  8: [["Croatoan was a [nearby island],"], ["home to friendly", "Native people."]],
  9: [["A storm stopped White", "from searching there."], ["He [never came back]."]],
  10: [["Some think the colonists", "joined the [Croatoan people]."], ["Others think", "they moved inland,"], ["or died of disease", "or attack."]],
  11: [["Archaeologists are", "still digging."], ["To this day,"], ["[no one knows] what happened", "to the lost colony."]],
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
