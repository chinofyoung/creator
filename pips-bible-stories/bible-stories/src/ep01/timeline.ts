// Typed loader for Ep01's timeline.json and music.json (built by Task 3's build_timeline.py).
//
// timeline.json is a list of contiguous segments, one per VO line plus the title (T) and the end
// hold (E). Frames are absolute composition frames at 30 fps.
import timelineRaw from "../../episodes/ep01-in-the-beginning/timeline.json";
import musicRaw from "../../episodes/ep01-in-the-beginning/music.json";

export const FPS = 30;

export type Sfx = {
  /** public-relative path, e.g. "ep01/sfx/paper-pop.wav" */
  file: string;
  atFrame: number;
  volume: number;
  durationFrames: number;
};

export type Segment = {
  id: string;
  kind: "vo" | "title" | "end";
  /** "0".."11", "T", "E" */
  beat: string;
  speaker?: "narrator" | "pip";
  startFrame: number;
  durationFrames: number;
  /** VO file (public-relative), vo segments only */
  audio?: string;
  /** absolute frame the VO starts at (>= startFrame) */
  voStartFrame?: number;
  voDurationSec?: number;
  sfx: Sfx[];
  /** Pip segments only: beak opening 0..1 per frame, indexed from voStartFrame */
  mouth?: number[];
  caption?: string;
};

export type MusicCue = {
  file: string;
  startFrame: number;
  durationFrames: number;
  volume: number;
  duckUnderVo: boolean;
  loop?: boolean;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  note?: string;
};

export const SEGMENTS = timelineRaw as unknown as Segment[];
export const MUSIC = musicRaw as unknown as MusicCue[];

const last = SEGMENTS[SEGMENTS.length - 1];
export const TOTAL_FRAMES = last.startFrame + last.durationFrames;

const BY_ID = new Map(SEGMENTS.map((s) => [s.id, s]));

/** Segment by id ("2.3", "T", "E"); throws on an unknown id. */
export function segById(id: string): Segment {
  const s = BY_ID.get(id);
  if (!s) throw new Error(`Unknown Ep01 segment "${id}"`);
  return s;
}

/** First frame and length of a whole beat (all its segments). */
export function beatSpan(beat: string): { start: number; end: number; duration: number } {
  const segs = SEGMENTS.filter((s) => s.beat === beat);
  if (!segs.length) throw new Error(`Unknown Ep01 beat "${beat}"`);
  const start = segs[0].startFrame;
  const l = segs[segs.length - 1];
  const end = l.startFrame + l.durationFrames;
  return { start, end, duration: end - start };
}

/** Frame relative to the start of the segment's beat (continuity across the beat's segments). */
export function beatFrame(seg: Segment, frame: number): number {
  return seg.startFrame - beatSpan(seg.beat).start + frame;
}

/** Frame relative to the start of segment `id` (negative before it starts). Use within one beat. */
export function sinceSeg(seg: Segment, frame: number, id: string): number {
  return seg.startFrame + frame - segById(id).startFrame;
}

/** Pip's beak opening for a segment-relative frame: 0 for narrator / silent frames. */
export function mouthAt(seg: Segment, frame: number): number {
  if (!seg.mouth || seg.voStartFrame === undefined) return 0;
  return seg.mouth[frame - (seg.voStartFrame - seg.startFrame)] ?? 0;
}

/** Absolute VO spans [start, end) used for music ducking. */
export const VO_SPANS: [number, number][] = SEGMENTS.filter((s) => s.audio && s.voStartFrame !== undefined).map(
  (s) => [s.voStartFrame as number, (s.voStartFrame as number) + Math.ceil((s.voDurationSec ?? 0) * FPS)],
);
