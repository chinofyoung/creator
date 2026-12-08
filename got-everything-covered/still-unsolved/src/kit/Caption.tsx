import React from "react";
import { PHOTO, RED, SAFE, W } from "./inks";
import { CAPTION } from "./fonts";
import { clamp01, easeOutCubic } from "./anim";

// Oswald 700 advance widths (fraction of font size), measured in the render browser.
const ADV: Record<string, number> = {
  A: 0.551, B: 0.588, C: 0.563, D: 0.586, E: 0.447, F: 0.434, G: 0.582, H: 0.61, I: 0.301, J: 0.349, K: 0.567, L: 0.443,
  M: 0.704, N: 0.561, O: 0.586, P: 0.571, Q: 0.586, R: 0.6, S: 0.498, T: 0.445, U: 0.588, V: 0.526, W: 0.697, X: 0.515,
  Y: 0.493, Z: 0.433, "0": 0.55, "1": 0.385, "2": 0.514, "3": 0.514, "4": 0.524, "5": 0.509, "6": 0.538, "7": 0.439,
  "8": 0.521, "9": 0.538, ".": 0.244, ",": 0.238, "'": 0.17, "?": 0.483, "!": 0.257, "-": 0.324, ":": 0.278, " ": 0.256,
  "’": 0.204, '"': 0.36,
};
const charW = (c: string) => ADV[c] ?? 0.56;
const LETTER = 1.5; // letterSpacing px
const PAD_X = 34; // pill horizontal padding
const BORDER = 2;
const KEY_PAD = 12; // keyword horizontal padding (each side)

type Tok = { text: string; key: boolean; glue?: boolean };

const tokenize = (text: string): Tok[] => {
  const out: Tok[] = [];
  for (const part of text.split(/(\[[^\]]+\])/g).filter(Boolean)) {
    if (part.startsWith("[")) {
      out.push({ text: part.slice(1, -1).toUpperCase(), key: true });
      continue;
    }
    // text touching the previous token (e.g. "." after a [keyword]) is glued to it, no space
    const glueFirst = out.length > 0 && !/^\s/.test(part);
    part
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w, i) => out.push({ text: w.toUpperCase(), key: false, glue: glueFirst && i === 0 }));
  }
  return out;
};

const lineWidth = (toks: Tok[], size: number) => {
  let em = 0;
  let chars = 0;
  let extra = 0;
  toks.forEach((t, i) => {
    for (const c of t.text) em += charW(c);
    chars += t.text.length;
    if (t.key) extra += 2 * KEY_PAD + 4;
    if (i > 0 && !t.glue) {
      em += charW(" ");
      chars += 1;
    }
  });
  return em * size + chars * LETTER + extra;
};

/** Split tokens into n lines minimising the widest line (exhaustive; captions are short). */
const bestSplit = (toks: Tok[], n: number, size: number): Tok[][] => {
  if (n <= 1 || toks.length < 2) return [toks];
  let best: Tok[][] = [toks];
  let bestW = Infinity;
  for (let i = 1; i <= toks.length - (n - 1); i++) {
    if (toks[i]?.glue) continue;
    const rest = bestSplit(toks.slice(i), n - 1, size);
    const ls = [toks.slice(0, i), ...rest];
    const w = Math.max(...ls.map((l) => lineWidth(l, size)));
    if (w < bestW) [bestW, best] = [w, ls];
  }
  return best;
};

/** Pure layout: which font size and line breaks the pill will use. Exported for tests/timing. */
export const layoutCaption = (text: string, size = 66, maxRight: number = SAFE.right) => {
  maxRight = Math.min(maxRight, SAFE.right); // never past the safe line, whatever the caller passes
  const pillMax = 2 * (maxRight - W / 2); // centred on the frame, so right edge <= maxRight
  const contentMax = (pillMax - 2 * PAD_X - 2 * BORDER) * 0.97;
  const toks = tokenize(text);
  const maxLines = Math.min(4, Math.max(1, toks.length));
  // One line may shrink to 80%; wrapped pills sit at 85% / 80% so they don't outweigh one-liners.
  for (let n = 1; n <= maxLines; n++)
    for (const s of n === 1 ? [1, 0.92, 0.85, 0.8] : [0.85, 0.8]) {
      const lines = bestSplit(toks, n, size * s);
      if (Math.max(...lines.map((l) => lineWidth(l, size * s))) <= contentMax) return { size: size * s, lines, pillMax };
    }
  // Still too long: keep the most balanced split and shrink until it fits.
  const n = Math.min(3, maxLines);
  const lines = bestSplit(toks, n, size * 0.8);
  let fs = size * 0.8;
  while (fs > 20 && Math.max(...lines.map((l) => lineWidth(l, fs))) > contentMax) fs -= 1;
  return { size: fs, lines, pillMax };
};

/**
 * On-brand caption pill (Oswald 700, uppercase). Words in [brackets] get the red keyword tag.
 * The pill is centred on the frame and never extends past x = 950 (SAFE.right): long text
 * first shrinks (to 80%), then wraps onto up to 4 balanced lines (at 85% / 80%), then shrinks further.
 * Anchoring: pass `y` for the pill's top edge, otherwise its bottom edge sits at `bottom`
 * (default 1490, inside the 1498 safe line). `enter` 0..1 pops it in.
 */
export const CaptionPill: React.FC<{
  text: string;
  y?: number;
  bottom?: number;
  size?: number;
  enter?: number;
  maxRight?: number;
}> = ({ text, y, bottom = 1490, size = 66, enter = 1, maxRight = SAFE.right }) => {
  const { size: fs, lines, pillMax } = layoutCaption(text, size, maxRight);
  const e = easeOutCubic(clamp01(enter));
  const anchor: React.CSSProperties = y !== undefined ? { top: y } : { top: bottom, transform: "translateY(-100%)" };
  return (
    <div
      style={{
        position: "absolute",
        left: W / 2 - pillMax / 2,
        width: pillMax,
        display: "flex",
        justifyContent: "center",
        ...anchor,
      }}
    >
      <div
        style={{
          maxWidth: pillMax,
          background: "rgba(18,20,23,0.96)",
          border: `${BORDER}px solid rgba(230,216,184,0.35)`,
          borderRadius: 16,
          padding: `14px ${PAD_X}px 16px`,
          fontFamily: CAPTION,
          fontWeight: 700,
          fontSize: fs,
          lineHeight: 1.12,
          letterSpacing: LETTER,
          color: PHOTO,
          textTransform: "uppercase",
          textAlign: "center",
          boxShadow: "0 14px 30px rgba(0,0,0,0.6)",
          opacity: clamp01(enter * 2.5),
          transform: `translateY(${(1 - e) * 14}px) scale(${0.96 + 0.04 * e})`,
        }}
      >
        {lines.map((ln, li) => (
          <div key={li} style={{ whiteSpace: "nowrap" }}>
            {ln.map((t, i) => {
              // punctuation glued to a keyword ("[Mary Celeste],") rides inside the red tag: no gap
              if (t.glue && ln[i - 1]?.key) return null;
              const tail = t.key && ln[i + 1]?.glue ? ln[i + 1].text : "";
              return (
                <React.Fragment key={i}>
                  {i > 0 && !t.glue ? " " : null}
                  {t.key ? (
                    <span style={{ background: RED, padding: `0 ${KEY_PAD}px`, margin: "0 2px", borderRadius: 4 }}>
                      {t.text}
                      {tail}
                    </span>
                  ) : (
                    <span>{t.text}</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
