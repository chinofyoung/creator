import React from "react";
import { INK, MANILA } from "./inks";
import { TITLE, TYPE } from "./fonts";
import { clamp01, easeInCubic, easeOutCubic, seg } from "./anim";

/**
 * Typewriter text (Special Elite). progress 0..1 reveals characters in order across
 * all lines; the unrevealed remainder keeps its space so layout never jumps.
 * Give `text` (one line) or `lines`. With x/y it positions itself absolutely.
 */
export const Typed: React.FC<{
  text?: string;
  lines?: string[];
  x?: number;
  y?: number;
  size?: number;
  lh?: number;
  color?: string;
  progress?: number;
  caret?: boolean;
  rot?: number;
  style?: React.CSSProperties;
}> = ({ text, lines, x, y, size = 34, lh = 1.45, color = INK, progress = 1, caret = true, rot = 0, style }) => {
  const ls = lines ?? (text !== undefined ? [text] : []);
  const total = ls.reduce((n, l) => n + l.length, 0);
  let left = Math.round(clamp01(progress) * total);
  const typing = progress > 0 && progress < 1;
  let caretPlaced = false;
  const positioned: React.CSSProperties =
    x !== undefined || y !== undefined ? { position: "absolute", left: x ?? 0, top: y ?? 0 } : {};
  return (
    <div
      style={{
        fontFamily: TYPE,
        fontSize: size,
        lineHeight: lh,
        color,
        whiteSpace: "pre",
        transform: rot ? `rotate(${rot}deg)` : undefined,
        transformOrigin: "left top",
        ...positioned,
        ...style,
      }}
    >
      {ls.map((l, i) => {
        const shown = Math.max(0, Math.min(l.length, left));
        left -= shown;
        const showCaret = typing && caret && !caretPlaced && (shown < l.length || i === ls.length - 1);
        if (showCaret) caretPlaced = true;
        return (
          <div key={i} style={{ opacity: 0.86 + ((i * 37) % 10) / 70 }}>
            {l.slice(0, shown)}
            {showCaret ? (
              <span
                style={{
                  display: "inline-block",
                  width: size * 0.08,
                  height: size * 0.9,
                  marginLeft: size * 0.04,
                  marginRight: -size * 0.12,
                  verticalAlign: "-0.12em",
                  background: color,
                  opacity: 0.75,
                }}
              />
            ) : null}
            <span style={{ color: "transparent" }}>{l.slice(shown)}</span>
          </div>
        );
      })}
    </div>
  );
};

/** Peak scale of the StencilTitle thud (was 1.3; kept small so lines never leave the frame). */
const DROP = 1.07;

export type TitleLine = string | { text: string; size?: number; letterSpacing?: number };

/**
 * Big Shoulders Stencil 800 title. Each line thuds in (drops from 1.07x with a
 * soft blur, slight undershoot, settles) as progress goes 0 -> 1, staggered line by line.
 */
export const StencilTitle: React.FC<{
  lines: TitleLine[];
  x: number;
  y: number;
  size?: number;
  progress?: number;
  color?: string;
  lh?: number;
  width?: number;
  rot?: number;
  /**
   * Transform origin for each line's thud scale. Default "left center": with the 1.07 drop a line grows
   * at most 7% to the right, so keep a title's settled right edge at or below ~880 for x <= 950.
   */
  origin?: string;
}> = ({ lines, x, y, size = 120, progress = 1, color = MANILA, lh = 0.9, width, rot = 0, origin = "left center" }) => {
  const n = lines.length;
  const stagger = n > 1 ? 0.35 / (n - 1) : 0;
  const span = 1 - stagger * (n - 1);
  return (
    <div style={{ position: "absolute", left: x, top: y, width, transform: rot ? `rotate(${rot}deg)` : undefined }}>
      {lines.map((ln, i) => {
        const L = typeof ln === "string" ? { text: ln } : ln;
        const lp = seg(progress, i * stagger, i * stagger + span);
        const drop = seg(lp, 0, 0.7);
        const settle = seg(lp, 0.7, 1);
        // small drop (DROP -> 0.985 undershoot -> 1) so wide titles stay inside the frame and the
        // safe line; blur + opacity sell the thud instead of a big scale
        const scale = lp >= 1 ? 1 : DROP - (DROP - 1 + 0.015) * easeInCubic(drop) + 0.015 * easeOutCubic(settle);
        const blur = lp >= 1 ? 0 : 5 * (1 - easeInCubic(drop));
        const fs = L.size ?? size;
        return (
          <div
            key={i}
            style={{
              fontFamily: TITLE,
              fontWeight: 800,
              color,
              fontSize: fs,
              lineHeight: lh,
              letterSpacing: L.letterSpacing ?? (fs > 140 ? 0 : 1),
              whiteSpace: "nowrap",
              textShadow: "0 6px 24px rgba(0,0,0,0.7)",
              opacity: clamp01(lp * 2.2),
              filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined,
              transform: `scale(${scale})`,
              transformOrigin: origin,
            }}
          >
            {L.text}
          </div>
        );
      })}
    </div>
  );
};
