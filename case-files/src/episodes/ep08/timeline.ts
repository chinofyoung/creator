import raw from "../../../episodes/ep08-max-headroom/timeline.json";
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

/** Frame source of truth: episodes/ep08-max-headroom/timeline.json (sfx frames are absolute). 2001 frames (66.7 s; Ep08 cap ruled 2010). */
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
 * ep08 crtoff 1.48, buzz 2.00, tvstatic 4.40 (bed).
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
  "ep08/sfx/crtoff.wav": 45,
  "ep08/sfx/buzz.wav": 60,
  "ep08/sfx/tvstatic.wav": 132,
};

/**
 * Voiced segments of each VO clip, in seconds from the clip start. Measured with
 *   ffmpeg -i public/ep08/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
 * No clip has leading or trailing silence above 0.15 s (every last segment ends at the clip length).
 * RE-MEASURE if any VO clip is regenerated.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [[0, 1.383], [1.652, 5.229], [5.734, 6.733]],
  2: [[0, 1.895], [2.192, 5.183]],
  3: [[0, 1.678], [1.845, 3.06], [3.4, 4.515]],
  4: [[0, 1.948], [2.393, 3.646], [3.998, 5.405]],
  5: [[0, 1.076], [1.511, 2.405], [2.971, 5.14]],
  6: [[0, 1.42], [1.605, 2.491], [2.895, 4.313], [4.728, 6.354]],
  7: [[0, 2.478], [2.996, 5.058]],
  8: [[0, 0.832], [1.016, 3.598], [4.041, 6.332]],
  9: [[0, 1.727], [2.186, 4.006]],
  10: [[0, 2.052], [2.52, 2.998], [3.352, 5.162]],
  11: [[0, 3.214], [3.807, 5.768]],
};

/**
 * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
 * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
 * Beats 7-11 keywords are provisional (Task 4 builds those scenes). The character's name appears in
 * plain caption text only (beat 4), never as a keyword.
 */
export const CAPTION_CHUNKS: Record<number, string[][]> = {
  1: [["In 1987,"], ["someone [hijacked] two", "Chicago TV stations in one night."], ["They were never caught."]],
  2: [["It began on November 22nd,"], ["during the nine o'clock news", "on [WGN-TV]."]],
  3: [["At 9:14 p.m.,"], ["during the sports report,"], ["the screen went [black]."]],
  4: [["Then a [masked] figure appeared,"], ["dressed as Max Headroom,"], ["a popular TV character."]],
  5: [["There was no sound,"], ["only a [buzz]."], ["Engineers cut it off", "in under half a minute."]],
  6: [["About two hours later,"], ["it [struck again],"], ["on WTTW,"], ["during an episode", "of Doctor Who."]],
  7: [["This time it lasted", "about [ninety] seconds."], ["Nobody was at the transmitter", "to stop it."]],
  8: [["Whoever did it"], ["overpowered the stations' own", "[microwave] signals."], ["That took skill", "and serious gear."]],
  9: [["The FCC investigated."], ["No one was ever [identified]."]],
  10: [["Some suspect", "a station [insider]."], ["Others,"], ["Chicago's hacker underground."]],
  11: [["The deadline to charge anyone", "passed in [1992]."], ["No one knows", "who was behind the mask."]],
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
