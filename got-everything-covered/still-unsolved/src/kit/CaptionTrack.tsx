import React from "react";
import { useCurrentFrame } from "remotion";
import { CaptionPill } from "./Caption";

/** One caption pill on screen: text (with an optional [keyword]) over absolute frames [start, end). */
export type CaptionChunk = { text: string; start: number; end: number };

const plain = (s: string) => s.replace(/[[\]]/g, "").replace(/\s+/g, " ").trim();

/**
 * Times hand-split caption chunks against a voice clip.
 *
 * - `segments`: voiced segments of the clip in seconds from its start (measured with silencedetect).
 * - `chunks`: the caption split into pill-sized pieces, grouped per segment (chunks[i] are spoken in
 *   segments[i]). Within a segment, chunks start in proportion to their character count.
 * - Each chunk holds until the next one starts (so pauses keep the last words up); the last chunk
 *   holds `hold` frames past the voice end, but never past `limit` (the beat end).
 * - If `caption` is given, the chunks (brackets removed) must join to exactly that caption, or this
 *   throws: a typo can't silently desync captions from the script.
 */
export const timeCaptionChunks = (o: {
  voStart: number;
  voEnd: number;
  fps: number;
  segments: [number, number][];
  chunks: string[][];
  caption?: string;
  hold?: number;
  limit?: number;
}): CaptionChunk[] => {
  const { voStart, voEnd, fps, segments, chunks, caption, hold = 8, limit = Infinity } = o;
  if (segments.length !== chunks.length) throw new Error(`caption chunks: ${chunks.length} groups for ${segments.length} segments`);
  if (caption !== undefined && plain(chunks.flat().join(" ")) !== plain(caption))
    throw new Error(`caption chunks do not match the caption:\n  ${plain(chunks.flat().join(" "))}\n  ${plain(caption)}`);
  const starts: { text: string; start: number }[] = [];
  segments.forEach(([a, b], i) => {
    const group = chunks[i];
    const lens = group.map((c) => plain(c).length + 1);
    const total = lens.reduce((s, n) => s + n, 0);
    let acc = 0;
    group.forEach((text, j) => {
      starts.push({ text, start: voStart + Math.round((a + (acc / total) * (b - a)) * fps) });
      acc += lens[j];
    });
  });
  return starts.map((c, i) => ({
    text: c.text,
    start: c.start,
    end: i + 1 < starts.length ? starts[i + 1].start : Math.min(limit, voEnd + hold),
  }));
};

/** Draws whichever chunk is active at the current (absolute) frame, popping each one in. */
export const CaptionTrack: React.FC<{ chunks: CaptionChunk[]; size?: number; popFrames?: number }> = ({
  chunks,
  size,
  popFrames = 5,
}) => {
  const frame = useCurrentFrame();
  const c = chunks.find((x) => frame >= x.start && frame < x.end);
  if (!c) return null;
  return <CaptionPill text={c.text} size={size} enter={(frame - c.start + 1) / popFrames} />;
};
