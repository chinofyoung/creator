import rawTimeline from "../../../episodes/lf02-moon-hoax/timeline.json";
import rawMusic from "../../../episodes/lf02-moon-hoax/music.json";
import rawWords from "./words.json";

/**
 * LF02 timeline (built by episodes/lf02-moon-hoax/scripts/build_timeline.py). All frames are absolute
 * composition frames at 30 fps; audio paths are relative to public/ (use staticFile).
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
export const MUSIC = rawMusic as MusicCue[];
const last = SEGMENTS[SEGMENTS.length - 1];
export const TOTAL_FRAMES = last.startFrame + last.durationFrames;

export const segById = (id: string): Segment => {
  const s = SEGMENTS.find((x) => x.id === id);
  if (!s) throw new Error(`LF02: no segment ${id}`);
  return s;
};

/** VO intervals [start, end) in absolute frames, for music ducking. */
export const VO_SPANS: [number, number][] = SEGMENTS.filter((s) => s.kind === "vo" && s.voStartFrame !== undefined).map((s) => [
  s.voStartFrame as number,
  (s.voStartFrame as number) + Math.round((s.voDurationSec ?? 0) * FPS),
]);

const WORDS = rawWords as unknown as Record<string, [string, number][]>;
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9'-]/g, "").replace(/[’]/g, "'");

/**
 * Beat-local frame (frame 0 = first frame of the beat's Sequence) at which `word` starts in beat `id`'s VO.
 * `nth` picks the nth occurrence (1-based). Matching ignores case and punctuation ("Moon." == "moon").
 * Throws on a miss so typos fail loudly at render time.
 */
export const wordAt = (id: string, word: string, nth = 1): number => {
  const seg = segById(id);
  const list = WORDS[id];
  if (!list) throw new Error(`LF02: no word timings for ${id}`);
  const target = norm(word);
  let seen = 0;
  for (const [w, t] of list) {
    if (norm(w) === target && ++seen === nth) {
      return (seg.voStartFrame ?? seg.startFrame) - seg.startFrame + Math.round(t * FPS);
    }
  }
  throw new Error(`LF02: word "${word}" #${nth} not in ${id}`);
};

/** Beat-local frame where the VO starts (0 for every beat except C.1). */
export const voAt = (id: string) => {
  const s = segById(id);
  return (s.voStartFrame ?? s.startFrame) - s.startFrame;
};

/** Props every beat scene receives. Use useCurrentFrame() inside for the beat-local frame. */
export type BeatProps = { seg: Segment };
