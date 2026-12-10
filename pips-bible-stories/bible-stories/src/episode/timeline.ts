// Typed timeline API shared by every episode. An episode's timeline.json and music.json are built by
// `python3 scripts/build_timeline.py <ep>`; the episode's own src/<ep>/timeline.ts imports them and calls
// loadTimeline(...), then re-exports the result under the names its scenes use (SEGMENTS, segById, ...).
//
// timeline.json is a list of contiguous segments, one per VO line plus the title (T) and the end
// hold (E). Frames are absolute composition frames at 30 fps.

export const FPS = 30;

export type Sfx = {
  /** public-relative path, e.g. "channel/sfx/paper-pop.wav" or "ep01/sfx/light-shimmer.wav" */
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

/** Pip's beak opening for a segment-relative frame: 0 for narrator / silent frames. */
export function mouthAt(seg: Segment, frame: number): number {
  if (!seg.mouth || seg.voStartFrame === undefined) return 0;
  return seg.mouth[frame - (seg.voStartFrame - seg.startFrame)] ?? 0;
}

export type Timeline = {
  SEGMENTS: Segment[];
  MUSIC: MusicCue[];
  TOTAL_FRAMES: number;
  /** Absolute VO spans [start, end) used for music ducking. */
  VO_SPANS: [number, number][];
  /** Segment by id ("2.3", "T", "E"); throws on an unknown id. */
  segById: (id: string) => Segment;
  /** First frame and length of a whole beat (all its segments). */
  beatSpan: (beat: string) => { start: number; end: number; duration: number };
  /** Frame relative to the start of the segment's beat (continuity across the beat's segments). */
  beatFrame: (seg: Segment, frame: number) => number;
  /** Frame relative to the start of segment `id` (negative before it starts). Use within one beat. */
  sinceSeg: (seg: Segment, frame: number, id: string) => number;
  mouthAt: typeof mouthAt;
};

/**
 * Typed timeline from an episode's timeline.json + music.json (pass the imported JSON). `label` names the episode
 * in error messages ("Ep01" -> `Unknown Ep01 segment "x"`).
 */
export function loadTimeline(timelineJson: unknown, musicJson: unknown, label: string): Timeline {
  const SEGMENTS = timelineJson as Segment[];
  const MUSIC = musicJson as MusicCue[];

  const last = SEGMENTS[SEGMENTS.length - 1];
  const TOTAL_FRAMES = last.startFrame + last.durationFrames;

  const BY_ID = new Map(SEGMENTS.map((s) => [s.id, s]));

  function segById(id: string): Segment {
    const s = BY_ID.get(id);
    if (!s) throw new Error(`Unknown ${label} segment "${id}"`);
    return s;
  }

  function beatSpan(beat: string): { start: number; end: number; duration: number } {
    const segs = SEGMENTS.filter((s) => s.beat === beat);
    if (!segs.length) throw new Error(`Unknown ${label} beat "${beat}"`);
    const start = segs[0].startFrame;
    const l = segs[segs.length - 1];
    const end = l.startFrame + l.durationFrames;
    return { start, end, duration: end - start };
  }

  function beatFrame(seg: Segment, frame: number): number {
    return seg.startFrame - beatSpan(seg.beat).start + frame;
  }

  function sinceSeg(seg: Segment, frame: number, id: string): number {
    return seg.startFrame + frame - segById(id).startFrame;
  }

  const VO_SPANS: [number, number][] = SEGMENTS.filter((s) => s.audio && s.voStartFrame !== undefined).map(
    (s) => [s.voStartFrame as number, (s.voStartFrame as number) + Math.ceil((s.voDurationSec ?? 0) * FPS)],
  );

  return { SEGMENTS, MUSIC, TOTAL_FRAMES, VO_SPANS, segById, beatSpan, beatFrame, sinceSeg, mouthAt };
}
