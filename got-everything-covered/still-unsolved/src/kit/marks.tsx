import React from "react";
import { RED, W, H } from "./inks";
import { MARKER, TITLE, TYPE } from "./fonts";
import { clamp01, easeInCubic, easeOutBack, easeOutCubic, seg, useSvgId } from "./anim";

type Pt = [number, number];
type Size = { w?: number; h?: number };

const sagPath = (pts: Pt[], sag: number) => {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    d += ` Q${(x0 + x1) / 2},${(y0 + y1) / 2 + sag} ${x1},${y1}`;
  }
  return d;
};

/**
 * Red string with a slight sag, in the parent's coordinates (frame coords on a full-frame layer).
 * Give `from`/`to`, or `pts` for a chain. progress 0..1 draws it from the first point.
 */
export const RedString: React.FC<
  { pts?: Pt[]; from?: Pt; to?: Pt; sag?: number; progress?: number } & Size
> = ({ pts, from, to, sag = 26, progress = 1, w = W, h = H }) => {
  const id = useSvgId("str");
  const P = pts ?? (from && to ? [from, to] : []);
  if (P.length < 2 || progress <= 0) return null;
  const d = sagPath(P, sag);
  const partial = progress < 1;
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      {partial ? (
        <mask id={id} maskUnits="userSpaceOnUse" x={-w} y={-h} width={3 * w} height={3 * h}>
          <path d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth={16} strokeDasharray={`${clamp01(progress)} 2`} />
        </mask>
      ) : null}
      <g mask={partial ? `url(#${id})` : undefined}>
        <path d={d} fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth={5} transform="translate(5,9)" style={{ filter: "blur(2px)" }} />
        <path d={d} fill="none" stroke={RED} strokeWidth={4.5} strokeLinecap="round" />
        <path d={d} fill="none" stroke="#e05a4e" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.7} />
      </g>
    </svg>
  );
};

/**
 * Rubber stamp (Big Shoulders Stencil 800) with worn red ink, centred on (x, y).
 * progress 0..1 is the thud: drops from dropScale (default 2x), undershoots, settles; ink fades up.
 */
export const Stamp: React.FC<{
  x: number;
  y: number;
  rot?: number;
  text: string;
  size?: number;
  id?: string;
  sub?: string;
  progress?: number;
  /** Scale the stamp drops in from (default 2). Use a smaller value for wide stamps near the safe edge. */
  dropScale?: number;
}> = ({ x, y, rot = -8, text, size = 104, sub, progress = 1, dropScale = 2 }) => {
  const id = useSvgId("stamp");
  if (progress <= 0) return null;
  const drop = seg(progress, 0, 0.6);
  const settle = seg(progress, 0.6, 1);
  const scale = progress >= 1 ? 1 : dropScale - (dropScale - 0.94) * easeInCubic(drop) + 0.06 * easeOutCubic(settle);
  const ink = progress >= 1 ? 0.92 : 0.92 * clamp01(drop * 1.6);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%,-50%) rotate(${rot + (1 - easeOutCubic(drop)) * 6}deg) scale(${scale})`,
        mixBlendMode: "multiply",
        opacity: ink,
      }}
    >
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.13" numOctaves={4} seed={7} result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.95" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" />
        </filter>
      </svg>
      <div
        style={{
          filter: `url(#${id})`,
          border: `${Math.max(6, size * 0.077)}px solid ${RED}`,
          outline: `${Math.max(3, size * 0.029)}px solid ${RED}`,
          outlineOffset: Math.max(5, size * 0.058),
          padding: `${Math.max(4, size * 0.058)}px ${Math.max(18, size * 0.29)}px 0`,
          color: RED,
          fontFamily: TITLE,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1,
          letterSpacing: size * 0.058,
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        {text}
        {sub ? (
          <div style={{ fontFamily: TYPE, fontWeight: 400, fontSize: size * 0.24, letterSpacing: 4, margin: "2px 0 10px" }}>{sub}</div>
        ) : null}
      </div>
    </div>
  );
};

/** Smooth closed-ish path through points (Catmull-Rom -> cubic Bezier). */
const smooth = (p: Pt[]) => {
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[Math.max(0, i - 1)];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[Math.min(p.length - 1, i + 2)];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
};

/**
 * Hand-drawn red marker loop around (x, y), radii rx/ry. progress 0..1 draws the stroke.
 * The loop overshoots its start like a real marker circle.
 */
export const MarkerCircle: React.FC<{
  x: number;
  y: number;
  rx: number;
  ry?: number;
  rot?: number;
  progress?: number;
  strokeWidth?: number;
  seed?: number;
}> = ({ x, y, rx, ry = rx * 0.75, rot = -6, progress = 1, strokeWidth = 7, seed = 1 }) => {
  if (progress <= 0) return null;
  const pts: Pt[] = [];
  const n = 40;
  const a0 = -Math.PI * 1.08;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = a0 + t * Math.PI * 2.22;
    const k = 1 + 0.05 * Math.sin(3 * a + seed) - 0.07 * t;
    pts.push([rx * 1.3 + Math.cos(a) * rx * k, ry * 1.3 + Math.sin(a) * ry * k * (1 + 0.04 * t)]);
  }
  const d = smooth(pts);
  return (
    <svg
      width={rx * 2.6}
      height={ry * 2.6}
      style={{
        position: "absolute",
        left: x - rx * 1.3,
        top: y - ry * 1.3,
        overflow: "visible",
        transform: `rotate(${rot}deg)`,
        mixBlendMode: "multiply",
        pointerEvents: "none",
      }}
    >
      <path
        d={d}
        pathLength={1}
        fill="none"
        stroke={RED}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${clamp01(progress)} 2`}
        opacity={0.92}
      />
    </svg>
  );
};

/** Handwritten red note (Permanent Marker). progress 0..1 wipes it on left to right. */
export const MarkerNote: React.FC<{
  text: string;
  x: number;
  y: number;
  size?: number;
  rot?: number;
  progress?: number;
  color?: string;
}> = ({ text, x, y, size = 96, rot = -8, progress = 1, color = RED }) => {
  if (progress <= 0) return null;
  const p = clamp01(progress);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        fontFamily: MARKER,
        fontSize: size,
        lineHeight: 1.1,
        color,
        whiteSpace: "nowrap",
        transform: `rotate(${rot}deg)`,
        transformOrigin: "left center",
        textShadow: "0 2px 0 rgba(0,0,0,0.15)",
        mixBlendMode: "multiply",
        clipPath: p < 1 ? `inset(-20% ${(1 - p) * 100}% -20% -5%)` : undefined,
      }}
    >
      {text}
    </div>
  );
};

/**
 * Red marker arrow from -> to with a gentle bend. progress 0..1 draws the shaft, then the head.
 * dashed = a dotted "trajectory" arrow.
 */
export const MarkerArrow: React.FC<
  { from: Pt; to: Pt; bend?: number; progress?: number; dashed?: boolean; strokeWidth?: number } & Size
> = ({ from, to, bend = 0.18, progress = 1, dashed = false, strokeWidth = 6, w = W, h = H }) => {
  const id = useSvgId("arw");
  if (progress <= 0) return null;
  const [x0, y0] = from;
  const [x1, y1] = to;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const cx = (x0 + x1) / 2 - dy * bend;
  const cy = (y0 + y1) / 2 + dx * bend;
  const d = `M${x0},${y0} Q${cx},${cy} ${x1},${y1}`;
  const ang = Math.atan2(y1 - cy, x1 - cx);
  const hl = strokeWidth * 4;
  const head = `M${x1 - hl * Math.cos(ang - 0.5)},${y1 - hl * Math.sin(ang - 0.5)} L${x1},${y1} L${x1 - hl * Math.cos(ang + 0.5)},${y1 - hl * Math.sin(ang + 0.5)}`;
  const shaft = seg(progress, 0, 0.85);
  const headP = easeOutBack(seg(progress, 0.85, 1));
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none", mixBlendMode: "multiply" }}>
      <mask id={id} maskUnits="userSpaceOnUse" x={-w} y={-h} width={3 * w} height={3 * h}>
        <path d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth={strokeWidth * 3} strokeDasharray={`${shaft} 2`} />
      </mask>
      <path
        d={d}
        fill="none"
        stroke={RED}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? `${strokeWidth * 0.2} ${strokeWidth * 2.6}` : undefined}
        mask={`url(#${id})`}
        opacity={0.92}
      />
      {headP > 0 ? (
        <path
          d={head}
          fill="none"
          stroke={RED}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.92}
          transform={`translate(${x1},${y1}) scale(${headP}) translate(${-x1},${-y1})`}
        />
      ) : null}
    </svg>
  );
};
