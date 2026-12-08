import React from "react";
import { useCurrentFrame } from "remotion";
import { INK, PHOTO, RED } from "../../kit/inks";
import { clamp01, easeOutCubic, progressAt, SlideFrom } from "../../kit/anim";
import { Fibres } from "../../kit/desk";
import { Print } from "../../kit/paper";
import { MarkerNote as KitMarkerNote, RedString as KitRedString, Stamp as KitStamp } from "../../kit/marks";
import { Typed } from "../../kit/type";
import { LH, LW } from "./frame";

// Frame-driven wrappers around the Shorts noir kit (which takes 0..1 progress values).
// Every *Frame prop is in the frame space of the enclosing Sequence.

type Pt = [number, number];

/**
 * Duotone halftone evidence print: white border, slate image area (children = a duotone scene from
 * src/kit/scenes, which fills the box), a red pin (default) or paper clip, and a typed exhibit label
 * in the bottom margin. Slides in from `from` and settles over `dur` frames starting at enterFrame;
 * the pin presses in at the end and the label types on after. (x, y) = top-left at rest.
 */
export const EvidencePrint: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  enterFrame?: number;
  dur?: number;
  from?: SlideFrom;
  label?: string;
  labelSize?: number;
  clip?: boolean;
  pin?: boolean;
  border?: number;
  children?: React.ReactNode;
}> = ({ x, y, w, h, rot = 0, enterFrame = 0, dur = 22, from = "right", label, labelSize = 34, clip = false, pin, border = 26, children }) => {
  const t = useCurrentFrame() - enterFrame;
  const enter = progressAt(t, 0, dur);
  const labelProgress = label ? progressAt(t, dur - 2, Math.max(10, Math.round(label.length * 0.7))) : 1;
  return (
    <Print
      x={x}
      y={y}
      w={w}
      h={h}
      rot={rot}
      enter={enter}
      from={from}
      label={label}
      labelSize={labelSize}
      labelProgress={labelProgress}
      clip={clip}
      pin={pin ?? !clip}
      border={border}
    >
      {children}
    </Print>
  );
};

/** Approximate advance of Special Elite per character, in ems (it is a near-monospace typewriter face). */
const ELITE_EM = 0.6;

/**
 * A typed paper slip (Special Elite on aged off-white, fibres, drop shadow), centred on (x, y).
 * It drops onto the desk over 8 frames from enterFrame, then the text types on. `dot` adds the
 * red bullet used on the Shorts' kicker lines.
 */
export const TypedTag: React.FC<{
  text: string;
  x: number;
  y: number;
  enterFrame?: number;
  size?: number;
  rot?: number;
  dot?: boolean;
  /** Frames to type the text (default ~0.8 frame per character, at least 10). */
  typeFrames?: number;
}> = ({ text, x, y, enterFrame = 0, size = 44, rot = -1.5, dot = false, typeFrames }) => {
  const t = useCurrentFrame() - enterFrame;
  if (t < 0) return null;
  const drop = easeOutCubic(progressAt(t, 0, 8));
  const tf = typeFrames ?? Math.max(10, Math.round(text.length * 0.8));
  const typed = progressAt(t, 5, tf);
  const padX = size * 0.6;
  const padY = size * 0.34;
  const dotW = dot ? size * 0.62 : 0;
  const w = Math.round(text.length * size * ELITE_EM + 2 * padX + dotW);
  const h = Math.round(size * 1.25 + 2 * padY);
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        background: PHOTO,
        opacity: clamp01(drop * 3),
        transform: `translateY(${(1 - drop) * -18}px) rotate(${rot}deg) scale(${1 + (1 - drop) * 0.04})`,
        boxShadow: `0 ${8 + (1 - drop) * 14}px ${14 + (1 - drop) * 14}px rgba(0,0,0,0.55), 0 1px 2px rgba(0,0,0,0.4)`,
      }}
    >
      <Fibres w={w} h={h} strength={0.4} />
      {dot ? (
        <div
          style={{
            position: "absolute",
            left: padX,
            top: h / 2 - size * 0.14,
            width: size * 0.28,
            height: size * 0.28,
            borderRadius: "50%",
            background: RED,
          }}
        />
      ) : null}
      <Typed text={text} x={padX + dotW} y={padY + size * 0.02} size={size} lh={1.25} color={INK} progress={typed} style={{ letterSpacing: 0 }} />
    </div>
  );
};

/**
 * Red stencil rubber stamp (Big Shoulders Stencil 800, worn red ink, multiply), centred on (x, y).
 * It hits the paper ON landFrame (the drop starts 8 frames earlier) and settles by landFrame + 6.
 * Land it after the keyword ends.
 */
export const Stamp: React.FC<{
  text: string;
  x: number;
  y: number;
  rot?: number;
  landFrame?: number;
  size?: number;
  sub?: string;
  dropScale?: number;
}> = ({ text, x, y, rot = -8, landFrame = 0, size = 104, sub, dropScale = 1.8 }) => {
  const t = useCurrentFrame() - (landFrame - 8);
  return <KitStamp text={text} x={x} y={y} rot={rot} size={size} sub={sub} dropScale={dropScale} progress={progressAt(t, 0, 14)} />;
};

/**
 * Handwritten red note (Permanent Marker), wiped on left to right over `dur` frames from enterFrame.
 * (x, y) = top-left of the text. The kit note multiplies onto paper; on the dark desk or the slate
 * board pass onDark so the red stays bright (the note is isolated from the backdrop).
 */
export const MarkerNote: React.FC<{
  text: string;
  x: number;
  y: number;
  enterFrame?: number;
  dur?: number;
  size?: number;
  rot?: number;
  onDark?: boolean;
}> = ({ text, x, y, enterFrame = 0, dur = 16, size = 96, rot = -8, onDark = false }) => {
  const p = progressAt(useCurrentFrame() - enterFrame, 0, dur);
  const note = <KitMarkerNote text={text} x={x} y={y} size={size} rot={rot} progress={p} />;
  return onDark ? <div style={{ position: "absolute", inset: 0, isolation: "isolate", pointerEvents: "none" }}>{note}</div> : note;
};

/**
 * Red string with a slight sag, drawn from `from` to `to` (or along `pts`) between drawStart and
 * drawEnd. Coordinates are in the parent's space; w/h size the drawing layer (default 1920x1080,
 * pass the world size inside a larger <Camera> world).
 */
export const RedString: React.FC<{
  from?: Pt;
  to?: Pt;
  pts?: Pt[];
  drawStart?: number;
  drawEnd?: number;
  sag?: number;
  w?: number;
  h?: number;
}> = ({ from, to, pts, drawStart = 0, drawEnd = 18, sag = 26, w = LW, h = LH }) => {
  const frame = useCurrentFrame();
  const p = drawEnd > drawStart ? progressAt(frame, drawStart, drawEnd - drawStart) : frame >= drawStart ? 1 : 0;
  return <KitRedString from={from} to={to} pts={pts} sag={sag} progress={p} w={w} h={h} />;
};
