import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { colors, displayFont } from "../theme";

export type Speaker = "jess" | "max" | "fern";

export const SPEAKER_COLORS: Record<Speaker, string> = {
  jess: colors.coral,
  max: colors.sky,
  fern: colors.leafLight,
};

export type CaptionLine = {
  who: Speaker;
  text: string;
  /** Global frame where the VO starts. */
  startFrame: number;
  /** VO length in frames. */
  durationFrames: number;
  /** Optional per-frame voiced mask ("0101..."): words are only placed on voiced frames. */
  voiced?: string;
};

export type TimedWord = { text: string; start: number; end: number };
export type TimedChunk = { who: Speaker; words: TimedWord[]; start: number; end: number };

const letters = (w: string) => w.replace(/[^A-Za-z0-9']/g, "").length;

/** Voiced runs of a mask: [start, end) frame pairs, merging gaps <= `mergeGap`, dropping blips. */
const voicedRuns = (mask: string, limit: number, mergeGap = 3): [number, number][] => {
  const runs: [number, number][] = [];
  let i = 0;
  const n = Math.min(mask.length, limit);
  while (i < n) {
    if (mask[i] === "1") {
      let j = i;
      while (j < n && mask[j] === "1") j++;
      if (runs.length && i - runs[runs.length - 1][1] <= mergeGap) runs[runs.length - 1][1] = j;
      else runs.push([i, j]);
      i = j;
    } else i++;
  }
  return runs.filter(([a, b]) => b - a >= 2);
};

/** All ways to choose `k` cut indices from 1..n-1 (ascending). */
const combos = (n: number, k: number): number[][] => {
  const out: number[][] = [];
  const rec = (startAt: number, acc: number[]) => {
    if (acc.length === k) return void out.push([...acc]);
    for (let i = startAt; i < n; i++) rec(i + 1, [...acc, i]);
  };
  rec(1, []);
  return out;
};

const splitAt = <T,>(arr: T[], cuts: number[]): T[][] => {
  const res: T[][] = [];
  let prev = 0;
  for (const c of [...cuts, arr.length]) {
    res.push(arr.slice(prev, c));
    prev = c;
  }
  return res;
};

/**
 * Estimate word timings: distribute words over the VO, weighted by word length
 * (+ a constant per word). With a voiced mask, phrases (split at punctuation)
 * are first matched to voiced runs (best fit of phrase weight vs. run length,
 * so pauses in the read land between phrases), then words are spread over the
 * voiced frames of their run. Without a mask, words spread over the whole line.
 */
export const timeWords = (line: CaptionLine): TimedWord[] => {
  const words = line.text.split(/\s+/).filter(Boolean);
  const weight = (w: string) => letters(w) + 2;
  const spread = (ws: string[], frames: number[]): number[] => {
    const total = ws.reduce((a, w) => a + weight(w), 0);
    let acc = 0;
    return ws.map((w) => {
      const idx = Math.min(frames.length - 1, Math.floor((acc / total) * frames.length));
      acc += weight(w);
      return frames[idx];
    });
  };
  let starts: number[] | null = null;
  const runs = line.voiced ? voicedRuns(line.voiced, line.durationFrames) : [];
  if (runs.length) {
    // phrases = word index ranges ending in punctuation
    const phrases: string[][] = [];
    let cur: string[] = [];
    for (const w of words) {
      cur.push(w);
      if (/[.,?!…]$/.test(w)) {
        phrases.push(cur);
        cur = [];
      }
    }
    if (cur.length) phrases.push(cur);
    const M = Math.min(runs.length, phrases.length);
    const pw = phrases.map((p) => p.reduce((a, w) => a + weight(w), 0));
    const pTot = pw.reduce((a, b) => a + b, 0);
    const rl = runs.map(([a, b]) => b - a);
    const rTot = rl.reduce((a, b) => a + b, 0);
    let best: { score: number; rc: number[]; pc: number[] } | null = null;
    for (const rc of combos(runs.length, M - 1)) {
      const g = splitAt(rl, rc).map((x) => x.reduce((a, b) => a + b, 0) / rTot);
      for (const pc of combos(phrases.length, M - 1)) {
        const h = splitAt(pw, pc).map((x) => x.reduce((a, b) => a + b, 0) / pTot);
        const score = g.reduce((acc, gi, i) => acc + Math.abs(gi - h[i]), 0);
        if (!best || score < best.score - 1e-9) best = { score, rc, pc };
      }
    }
    if (best) {
      const runGroups = splitAt(runs, best.rc);
      const phraseGroups = splitAt(phrases, best.pc);
      starts = [];
      runGroups.forEach((rg, i) => {
        const frames: number[] = [];
        for (const [a, b] of rg) for (let f = a; f < b; f++) frames.push(f);
        starts!.push(...spread(phraseGroups[i].flat(), frames));
      });
    }
  }
  if (!starts || starts.length !== words.length) {
    starts = spread(words, Array.from({ length: line.durationFrames }, (_, i) => i));
  }
  const st = starts;
  return words.map((text, i) => ({
    text,
    start: line.startFrame + st[i],
    end: line.startFrame + (i + 1 < words.length ? st[i + 1] : line.durationFrames),
  }));
};

/** Group timed words into short readable chunks (break after punctuation, max chars/words). */
export const chunkLine = (line: CaptionLine, maxChars = 16, maxWords = 3, holdAfter = 8): TimedChunk[] => {
  const words = timeWords(line);
  const chunks: TimedChunk[] = [];
  let cur: TimedWord[] = [];
  const flush = () => {
    if (!cur.length) return;
    chunks.push({ who: line.who, words: cur, start: cur[0].start, end: cur[cur.length - 1].end });
    cur = [];
  };
  for (const w of words) {
    const len = cur.map((c) => c.text).join(" ").length;
    if (cur.length && (len + 1 + w.text.length > maxChars || cur.length >= maxWords)) flush();
    cur.push(w);
    if (/[.,?!…]$/.test(w.text)) flush();
  }
  flush();
  // Each chunk stays up until the next one starts; the last one holds briefly.
  for (let i = 0; i < chunks.length; i++) {
    chunks[i].end = i + 1 < chunks.length ? chunks[i + 1].start : line.startFrame + line.durationFrames + holdAfter;
  }
  return chunks;
};

export type CaptionStyle = {
  /** Centre of the caption block (screen px). */
  centerX?: number;
  centerY?: number;
  maxWidth?: number;
  fontSize?: number;
  showName?: boolean;
};

/** Burned-in captions: current chunk, active word highlighted in the speaker colour. */
export const Captions: React.FC<{ chunks: TimedChunk[]; style?: CaptionStyle }> = ({ chunks, style = {} }) => {
  const frame = useCurrentFrame();
  const { centerX = 500, centerY = 1480, maxWidth = 820, fontSize = 100, showName = true } = style;
  const chunk = chunks.find((c) => frame >= c.start && frame < c.end);
  if (!chunk) return null;
  const pop = interpolate(frame - chunk.start, [0, 3, 6], [0.82, 1.06, 1], { extrapolateRight: "clamp" });
  const color = SPEAKER_COLORS[chunk.who];
  return (
    <div
      style={{
        position: "absolute",
        left: centerX - maxWidth / 2,
        width: maxWidth,
        top: centerY,
        transform: `translateY(-50%) scale(${pop})`,
        textAlign: "center",
        fontFamily: displayFont,
        fontWeight: 800,
        fontSize,
        lineHeight: 1.02,
        letterSpacing: 0.5,
      }}
    >
      {showName && (
        <div style={{ marginBottom: 10 }}>
          <span
            style={{
              display: "inline-block",
              fontSize: fontSize * 0.36,
              lineHeight: 1,
              padding: "8px 22px 4px",
              borderRadius: 999,
              background: color,
              color: colors.ink,
              border: `5px solid ${colors.ink}`,
              textTransform: "uppercase",
              letterSpacing: 2,
            }}
          >
            {chunk.who}
          </span>
        </div>
      )}
      {chunk.words.map((w, i) => {
        const active = frame >= w.start && frame < w.end;
        const said = frame >= w.end;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              margin: "0 12px",
              color: active ? color : colors.white,
              WebkitTextStroke: `${Math.round(fontSize * 0.15)}px ${colors.ink}`,
              paintOrder: "stroke fill",
              transform: active ? "scale(1.08) translateY(-4px)" : "none",
              opacity: said || active || frame >= w.start - 1 ? 1 : 0.92,
              textShadow: `0 ${fontSize * 0.07}px 0 ${colors.ink}`,
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};
