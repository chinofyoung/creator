import rawTimeline from "../../../episodes/lf01-db-cooper/timeline.json";
import rawMusic from "../../../episodes/lf01-db-cooper/music.json";
import rawWords from "./words.json";

/**
 * LF01 "D.B. Cooper: The Man Who Jumped" timeline (built by episodes/lf01-db-cooper/scripts/build_timeline.py,
 * LF02 schema). All frames are absolute composition frames at 30 fps; audio paths are relative to public/
 * (use staticFile). words.json is built by scripts/build_lf01_words.mjs (re-run after any VO regeneration).
 */
export type Sfx = {
  file: string;
  /** Absolute composition frame. */
  atFrame: number;
  /** Hard cap in frames (ambience): fade the last ~15 frames. */
  durationFrames?: number;
  volume?: number;
};

export type Segment = {
  id: string;
  kind: "vo" | "title" | "chapter" | "end";
  chapter?: string;
  startFrame: number;
  durationFrames: number;
  audio?: string;
  voStartFrame?: number;
  voDurationSec?: number;
  sfx: Sfx[];
  caption?: string;
  label?: string;
};

export type MusicCue = {
  file: string;
  startFrame: number;
  endFrame: number;
  loop: boolean;
  volume: number;
  fadeInFrames: number;
  fadeOutFrames: number;
  note?: string;
};

export const FPS = 30;
export const SEGMENTS = rawTimeline as Segment[];
/** Empty for LF01 (no music bed); kept so a bed can be added later without touching the composition. */
export const MUSIC = rawMusic as MusicCue[];
const last = SEGMENTS[SEGMENTS.length - 1];
export const TOTAL_FRAMES = last.startFrame + last.durationFrames;

export const segById = (id: string): Segment => {
  const s = SEGMENTS.find((x) => x.id === id);
  if (!s) throw new Error(`LF01: no segment ${id}`);
  return s;
};

/** VO intervals [start, end) in absolute frames (for ducking, if a bed is ever added). */
export const VO_SPANS: [number, number][] = SEGMENTS.filter((s) => s.kind === "vo" && s.voStartFrame !== undefined).map((s) => [
  s.voStartFrame as number,
  (s.voStartFrame as number) + Math.round((s.voDurationSec ?? 0) * FPS),
]);

/** [word, startSec, endSec] per beat. Words are the TTS words: numbers are spelled out ("eighteen", "seventy-one"). */
const WORDS = rawWords as unknown as Record<string, [string, number, number][]>;
const norm = (w: string) => w.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9'-]/g, "");

const findWord = (id: string, word: string, nth: number): [string, number, number] => {
  const list = WORDS[id];
  if (!list) throw new Error(`LF01: no word timings for ${id}`);
  const target = norm(word);
  let seen = 0;
  for (const w of list) if (norm(w[0]) === target && ++seen === nth) return w;
  throw new Error(`LF01: word "${word}" #${nth} not in ${id}`);
};

/** Beat-local frame where the VO starts (9 for C.1, 0 for the others). */
export const voAt = (id: string) => {
  const s = segById(id);
  return (s.voStartFrame ?? s.startFrame) - s.startFrame;
};

/**
 * Beat-local frame (0 = first frame of the beat's Sequence) at which `word` STARTS in beat `id`'s VO.
 * `nth` picks the nth occurrence (1-based). Matching ignores case and punctuation. Throws on a miss.
 */
export const wordAt = (id: string, word: string, nth = 1): number => voAt(id) + Math.round(findWord(id, word, nth)[1] * FPS);

/** Beat-local frame at which `word` ENDS. Stamps, pins and verdict marks land at wordEnd + a couple of frames. */
export const wordEnd = (id: string, word: string, nth = 1): number => voAt(id) + Math.round(findWord(id, word, nth)[2] * FPS);

/** Props every beat scene receives. Use useCurrentFrame() inside for the beat-local frame. */
export type BeatProps = { seg: Segment };
