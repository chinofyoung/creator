import raw from "../../../episodes/ep09-kryptos/timeline.json";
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

/**
 * Frame source of truth: episodes/ep09-kryptos/timeline.json (sfx frames are absolute).
 * 2063 frames (68.8 s); the Ep09 cap is relaxed by controller ruling to 2070.
 */
export const timeline = raw as Timeline;

export const beat = (n: number): Beat => {
  const b = timeline.beats.find((x) => x.n === n);
  if (!b) throw new Error(`timeline.json has no beat ${n}`);
  return b;
};

/**
 * Ambient beds with back-to-back entries of the same file merged into one bed, so a loop that spans
 * several beats plays as ONE continuous AmbientTrack (no restart or fade dip at the beat cuts).
 * Ep09: the courtyard bed on beats 1-3 (0-222, 222-378, 378-534) becomes a single 0-534 bed; the
 * beat 7 and beat 9 courtyard beds stay separate (not contiguous).
 */
export const mergeBeds = (beds: AmbientBed[]): AmbientBed[] => {
  const out: AmbientBed[] = [];
  for (const b of beds) {
    const prev = [...out].reverse().find((p) => p.file === b.file);
    if (prev && prev.startFrame + prev.durationInFrames === b.startFrame && prev.volume === b.volume && prev.loop === b.loop) {
      prev.durationInFrames += b.durationInFrames;
    } else {
      out.push({ ...b });
    }
  }
  return out;
};
export const AMBIENT: AmbientBed[] = mergeBeds(timeline.ambient);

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
 * ep09 courtyard 4.40 (bed), tumbler 1.94, drawer 1.48.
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
  "ep09/sfx/courtyard.wav": 132,
  "ep09/sfx/tumbler.wav": 59,
  "ep09/sfx/drawer.wav": 45,
};

/**
 * Voiced segments of each VO clip, in seconds from the clip start. Measured with
 *   ffmpeg -i public/ep09/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
 * Clip 07 has 0.19 s of trailing silence (last segment ends 4.205); every other last segment ends at
 * the clip length. RE-MEASURE if any VO clip is regenerated.
 */
export const VO_SEGMENTS: Record<number, [number, number][]> = {
  1: [[0, 3.648], [4.261, 6.744]],
  2: [[0, 1.353], [1.737, 4.921]],
  3: [[0, 2.668], [3.043, 4.926]],
  4: [[0, 3.528]],
  5: [[0, 1.446], [1.712, 3.814]],
  6: [[0, 2.288], [2.9, 5.557]],
  7: [[0, 0.861], [1.172, 2.831], [3.147, 4.205]],
  8: [[0, 0.895], [1.076, 2.62], [3.164, 3.738], [4.292, 4.771], [5.238, 5.984], [6.529, 7.031]],
  9: [[0, 2.986], [3.615, 5.833]],
  10: [[0, 1.283], [1.576, 4.31], [4.702, 5.893], [6.473, 7.747], [7.94, 10.079]],
  11: [[0, 1.908], [2.452, 4.791]], // measured [2.452, 3.322] + [3.472, 4.791], merged for one pill
};

/**
 * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
 * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
 * Every pill must read true on its own: a negation (never, no one) stays in the same pill as its verb.
 */
export const CAPTION_CHUNKS: Record<number, string[][]> = {
  1: [["At CIA headquarters stands", "a sculpture covered in code."], ["One part has", "[never] been publicly cracked."]],
  2: [["It's called [Kryptos]."], ["Artist Jim Sanborn", "unveiled it in 1990."]],
  3: [["Its copper screen is cut", "with hundreds of letters,"], ["hiding [four] secret messages."]],
  4: [["He built the codes", "with help from a veteran", "[CIA] code expert."]],
  5: [["By 1999,"], ["code breakers had [cracked]", "the first three."]],
  6: [["One hints at", "something [buried] nearby."], ["Another retells the opening", "of King Tut's tomb."]],
  7: [["But the [fourth],"], ["just ninety-seven characters,"], ["refused to break."]],
  8: [["Over the years,"], ["Sanborn released [clues]:"], ["Berlin."], ["Clock."], ["Northeast."], ["East."]],
  9: [["Some think K4 points", "to a [final location]."], ["Others think it tells", "a story about Berlin."]],
  10: [
    ["In 2025,"],
    ["two writers found the answer", "in his [archived papers],"],
    ["without cracking the code."],
    ["The papers were sealed,"],
    ["and the answer was sold", "to a private buyer."],
  ],
  // "But no one has ever publicly cracked it." is ONE pill (segments 2+3 merged in VO_SEGMENTS) so the
  // negation never leaves its verb: "PUBLICLY CRACKED IT." alone would read as the opposite claim.
  11: [["Somebody knows what K4 says."], ["But [no one] has ever publicly cracked it."]],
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
