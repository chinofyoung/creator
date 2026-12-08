import React from "react";
import { ink } from "../../../kit/palette";
import { NOTE_H, NOTE_W } from "../../figures/Poyais";

/** Props shared by the banknote close-ups (cold open; reused for the recurring note in 2.16 / 4.9). */

/** Navy desk: halftone plate, two faint ink rules, a few wood-grain strokes. World 1920x1080. */
export const DeskTexture: React.FC<{ w?: number; h?: number }> = ({ w = 1920, h = 1080 }) => (
  <g>
    <rect width={w} height={h} fill={ink.navy} />
    {Array.from({ length: 9 }, (_, i) => (
      <path
        key={i}
        d={`M-20,${60 + i * 125} C${w * 0.3},${40 + i * 125 + (i % 3) * 18} ${w * 0.6},${90 + i * 125} ${w + 20},${55 + i * 125}`}
        stroke={ink.navy2}
        strokeWidth={10 + (i % 3) * 4}
        fill="none"
        opacity={0.55}
      />
    ))}
    <rect width={w} height={h} fill="url(#ht-navy)" opacity={0.35} />
  </g>
);

/** Off-black drop shadow under a note drawn at `scale` around (0,0). */
export const NoteShadow: React.FC<{ scale: number; dx?: number; dy?: number }> = ({ scale, dx = 18, dy = 22 }) => (
  <rect
    x={(-NOTE_W / 2) * scale + dx}
    y={(-NOTE_H / 2) * scale + dy}
    width={NOTE_W * scale}
    height={NOTE_H * scale}
    fill={ink.outline}
    opacity={0.55}
  />
);

/** A diagonal paper glint that sweeps across the note once, starting at beat-local frame `at`. */
export const NoteSheen: React.FC<{ scale: number; at: number; f: number; slow?: boolean }> = ({ scale, at, f, slow }) => {
  const len = slow ? 70 : 26;
  const p = (f - at) / len;
  if (p < 0 || p > 1) return null;
  const hw = (NOTE_W / 2) * scale;
  const hh = (NOTE_H / 2) * scale;
  const x = -hw - 300 + p * (2 * hw + 600);
  const id = `sheen-${Math.round(scale * 100)}`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={-hw} y={-hh} width={hw * 2} height={hh * 2} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`} opacity={0.5}>
        <path d={`M${x},${-hh - 20} l90,0 l-160,${hh * 2 + 40} l-90,0Z`} fill={ink.paper} />
        <path d={`M${x + 130},${-hh - 20} l26,0 l-160,${hh * 2 + 40} l-26,0Z`} fill={ink.paper} />
      </g>
    </g>
  );
};

/** Frame-pixel vignette overlay (outline ink), for the note close-ups. */
export const Vignette: React.FC<{ strength: number }> = ({ strength }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: `radial-gradient(ellipse 62% 60% at 50% 50%, rgba(25,21,26,0) 55%, rgba(25,21,26,${strength}) 100%)`,
    }}
  />
);
