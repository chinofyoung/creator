import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { bodyFont } from "./fonts";
import { ink } from "./palette";

export type CaptionLine = {
  text: string;
  /** Absolute frame where the voice line starts. */
  startFrame: number;
  /** Absolute frame (exclusive) where the voice line ends. Nothing shows after it. */
  endFrame: number;
  /**
   * Optional voiced segments as absolute [start, end) frames. When there is one per
   * punctuation phrase, each phrase's words are spread over its own segment, so the
   * captions pause where the narrator pauses.
   */
  segments?: [number, number][];
};

type TimedWord = { text: string; start: number };
type Chunk = { words: string[]; start: number; end: number };

const weight = (w: string) => w.replace(/[^A-Za-z0-9']/g, "").length + 2;
/** A phrase ends on , . ? ! … even when a closing quote or bracket follows it (`scrap,"`). */
const endsPhrase = (w: string) => /[.,?!…]["'”’)]*$/.test(w);

/** Spread words over [a, b) by length weight. */
const spread = (words: string[], a: number, b: number): TimedWord[] => {
  const total = words.reduce((s, w) => s + weight(w), 0) || 1;
  let acc = 0;
  return words.map((text) => {
    const start = a + Math.floor((acc / total) * (b - a));
    acc += weight(text);
    return { text, start };
  });
};

const timeWords = (line: CaptionLine): TimedWord[] => {
  const words = line.text.split(/\s+/).filter(Boolean);
  const phrases: string[][] = [];
  let cur: string[] = [];
  for (const w of words) {
    cur.push(w);
    if (endsPhrase(w)) {
      phrases.push(cur);
      cur = [];
    }
  }
  if (cur.length) phrases.push(cur);
  const segs = line.segments;
  if (segs && segs.length === phrases.length) {
    return phrases.flatMap((p, i) => spread(p, segs[i][0], segs[i][1]));
  }
  return spread(words, line.startFrame, line.endFrame);
};

/** Short function words a chunk must never end on (they belong with the word after them). */
const DANGLING = new Set(["a", "an", "the", "of", "to", "and", "in", "on", "at", "for", "so", "but", "or", "into", "with", "by", "from"]);
const dangles = (w: string) => DANGLING.has(w.toLowerCase().replace(/[^a-z']/g, ""));
const AUX = /^(could|would|can|will|was|were|is|are|had|has|have)$/;
const NUMBERS = /^(one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|forty|fifty|hundred|thousand|million|\d[\d,]*)$/;
const isNum = (w: string) => NUMBERS.test(w.toLowerCase().replace(/[^a-z0-9,]/g, ""));

/**
 * Split one punctuation phrase into chunks by minimum cost: few chunks, within maxChars /
 * maxWords, no chunk ending on a dangling function word, no lone-word orphans.
 */
const splitPhrase = (p: TimedWord[], maxChars: number, maxWords: number): TimedWord[][] => {
  const n = p.length;
  const cost = (i: number, j: number) => {
    // chunk = p[i..j)
    const c = p.slice(i, j);
    const len = c.map((w) => w.text).join(" ").length;
    let k = 30; // per chunk: prefer fewer
    if (len > maxChars + 2 || c.length > maxWords + 1) k += 1000; // hard limit: ~24 chars is one plate line
    if (len > maxChars) k += (len - maxChars) * 8; // slightly long is OK, mildly penalised
    if (c.length > maxWords) k += 10;
    if (j < n && dangles(c[c.length - 1].text)) k += 200; // never end on "a / the / of..."
    if (j < n && AUX.test(c[c.length - 1].text.toLowerCase())) k += 15; // avoid "could / run"
    if (j < n && dangles(p[j].text)) k -= 5; // breaking just before one is a natural break
    if (c.length === 1 && n > 1) k += 40; // no lone-word orphans
    const cap = (w: string) => /^[A-Z]/.test(w);
    if (j < n && cap(c[c.length - 1].text) && cap(p[j].text)) k += 30; // keep "Western Australia" together
    if (j < n && isNum(c[c.length - 1].text) && isNum(p[j].text)) k += 50; // keep "ten thousand" together
    return k;
  };
  const best: number[] = [0];
  const from: number[] = [0];
  for (let j = 1; j <= n; j++) {
    best[j] = Infinity;
    for (let i = 0; i < j; i++) {
      const v = best[i] + cost(i, j);
      if (v < best[j]) {
        best[j] = v;
        from[j] = i;
      }
    }
  }
  const out: TimedWord[][] = [];
  for (let j = n; j > 0; j = from[j]) out.unshift(p.slice(from[j], j));
  return out;
};

/**
 * Short readable groups: always break after punctuation; long phrases are split at the
 * cheapest points (see splitPhrase), never leaving "a / an / the / of..." dangling.
 */
export const chunkLine = (line: CaptionLine, maxChars = 22, maxWords = 4): Chunk[] => {
  const words = timeWords(line);
  const chunks: Chunk[] = [];
  let phrase: TimedWord[] = [];
  const flushPhrase = () => {
    if (!phrase.length) return;
    for (const c of splitPhrase(phrase, maxChars, maxWords)) {
      chunks.push({ words: c.map((w) => w.text), start: c[0].start, end: 0 });
    }
    phrase = [];
  };
  for (const w of words) {
    phrase.push(w);
    if (endsPhrase(w.text)) flushPhrase();
  }
  flushPhrase();
  // Each chunk holds until the next starts; the last ends exactly with the voice.
  chunks.forEach((c, i) => {
    c.start = Math.max(line.startFrame, c.start);
    c.end = i + 1 < chunks.length ? chunks[i + 1].start : line.endFrame;
  });
  return chunks.filter((c) => c.end > c.start);
};

/** Typographic quotes for display: a leading " opens (“), a trailing " closes (”). */
const curlyQuotes = (w: string) => w.replace(/^"/, "\u201c").replace(/"(?=[^A-Za-z0-9]*$)/, "\u201d");

/** Bottom edge of the caption plate (screen px). Shorts UI starts at 1498. */
export const CAPTION_BOTTOM = 1470;
const CENTER_X = 475; // centred between the left frame and the right 12% zone (x 950)
const MAX_W = 860;

/**
 * Burned-in captions: Oswald 700, cream on a navy rounded plate with an off-black
 * outline. Words with digits print in mustard. Only visible while the line is voiced.
 */
export const Captions: React.FC<{ lines: CaptionLine[]; fontSize?: number }> = ({ lines, fontSize = 64 }) => {
  const frame = useCurrentFrame();
  const chunks = React.useMemo(() => lines.flatMap((l) => chunkLine(l)), [lines]);
  const chunk = chunks.find((c) => frame >= c.start && frame < c.end);
  if (!chunk) return null;
  const t = frame - chunk.start;
  const pop = interpolate(t, [0, 3, 6], [0.86, 1.05, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: CENTER_X - MAX_W / 2,
        width: MAX_W,
        bottom: 1920 - CAPTION_BOTTOM,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "relative",
          maxWidth: MAX_W,
          transform: `scale(${pop})`,
          transformOrigin: "50% 100%",
        }}
      >
        {/* off-register shadow plate */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: "translate(9px, 10px)",
            background: ink.outline,
            borderRadius: 26,
          }}
        />
        <div
          style={{
            position: "relative",
            background: ink.navy,
            border: `6px solid ${ink.outline}`,
            borderRadius: 26,
            padding: "14px 34px 18px",
            boxSizing: "border-box",
            fontFamily: bodyFont,
            fontWeight: 700,
            fontSize,
            lineHeight: 1.12,
            letterSpacing: 1,
            textTransform: "uppercase",
            textAlign: "center",
            color: ink.paper,
            // never more than 2 lines: chunks are at most ~22 characters
            maxHeight: fontSize * 1.12 * 2 + 32 + 12,
            overflow: "hidden",
          }}
        >
          {chunk.words.map((w, i) => (
            <span key={i} style={{ color: /\d/.test(w) ? ink.mustard : ink.paper }}>
              {curlyQuotes(w)}
              {i < chunk.words.length - 1 ? " " : ""}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
