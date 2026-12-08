import React from "react";
import { INK, MANILA_SHADE, PHOTO, RED, SLATE } from "./inks";
import { Fibres } from "./desk";
import { Typed } from "./type";
import { clamp01, easeInOutCubic, easeOutBack, seg, slideIn, SlideFrom, useSvgId } from "./anim";

export * from "./marks";

// ---- folder ------------------------------------------------------------------------
/**
 * Manila case folder. (x, y) is the top-left of the body (the tab sits above y).
 * open 1 = open (contents visible, as in the style test); animate open 1 -> 0 and the
 * front cover swings over from the left spine and closes. `cover` renders on the
 * cover's face (e.g. a stencilled title); stamps that land after closing can be
 * placed in frame coords above the folder.
 */
export const Folder: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  tabX?: number;
  tabW?: number;
  open?: number;
  label?: React.ReactNode;
  cover?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ x, y, w, h, rot = 0, tabX = 40, tabW, open = 1, label, cover, children }) => {
  const tw = tabW ?? Math.min(640, w - 2 * tabX);
  const tabH = 74;
  const gid = useSvgId("fold");
  const d = `M0,${tabH} L${tabX},${tabH} L${tabX + 18},6 Q${tabX + 22},0 ${tabX + 34},0 L${tabX + tw - 34},0 Q${tabX + tw - 22},0 ${tabX + tw - 18},6 L${tabX + tw},${tabH} L${w},${tabH} L${w},${h + tabH} L0,${h + tabH} Z`;
  const o = clamp01(open);
  const angle = -180 * easeInOutCubic(o); // 0 = closed flat, -180 = folded open to the left
  const shade = o < 1 ? (1 - o) * 0.45 * (angle > -90 ? 1 : 0.4) : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y - tabH,
        width: w,
        height: h + tabH,
        transform: `rotate(${rot}deg)`,
        filter: "drop-shadow(0 26px 30px rgba(0,0,0,0.7)) drop-shadow(0 4px 6px rgba(0,0,0,0.5))",
      }}
    >
      <svg width={w} height={h + tabH} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id={`${gid}c`}>
            <path d={d} />
          </clipPath>
          <linearGradient id={`${gid}g`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ecdfc1" />
            <stop offset="1" stopColor="#dccba4" />
          </linearGradient>
        </defs>
        <path d={d} fill={`url(#${gid}g)`} />
        <g clipPath={`url(#${gid}c)`}>
          <rect x={0} y={h + tabH - 26} width={w} height={26} fill={MANILA_SHADE} />
          <rect x={0} y={h + tabH - 27} width={w} height={2} fill="#a8946b" opacity={0.7} />
          <rect x={0} y={tabH} width={w} height={3} fill="#fff7e2" opacity={0.6} />
        </g>
      </svg>
      <div style={{ position: "absolute", inset: 0, clipPath: `path('${d}')` }}>
        <Fibres w={w} h={h + tabH} strength={0.55} />
      </div>
      {label ? <div style={{ position: "absolute", left: tabX + 30, top: 14, width: tw - 60, height: tabH - 22 }}>{label}</div> : null}
      <div style={{ position: "absolute", left: 0, top: tabH, width: w, height: h }}>{children}</div>
      {shade > 0 ? <div style={{ position: "absolute", left: 0, top: tabH, width: w, height: h, background: `rgba(10,10,12,${shade})` }} /> : null}
      {o < 1 ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: tabH,
            width: w,
            height: h,
            transformOrigin: "left center",
            transform: `perspective(${Math.max(2600, w * 3)}px) rotateY(${angle}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          {/* outer face */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              background: "linear-gradient(180deg, #ebdec0 0%, #dccaa3 100%)",
              boxShadow: "inset 0 3px 0 rgba(255,247,226,0.6), inset -6px 0 0 rgba(168,148,107,0.35), 0 8px 18px rgba(0,0,0,0.45)",
              overflow: "hidden",
            }}
          >
            <Fibres w={w} h={h} strength={0.55} />
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 10, background: "rgba(168,148,107,0.35)" }} />
            {cover}
          </div>
          {/* inside face (seen while the cover is still folded back) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              background: "linear-gradient(180deg, #d9c8a2 0%, #c8b48a 100%)",
              overflow: "hidden",
            }}
          >
            <Fibres w={w} h={h} strength={0.5} />
          </div>
        </div>
      ) : null}
    </div>
  );
};

/** White sticker label with typed text, for the folder tab. progress types it on. */
export const TabLabel: React.FC<{ text: string; size?: number; progress?: number }> = ({ text, size = 30, progress = 1 }) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      background: PHOTO,
      boxShadow: "0 1px 2px rgba(0,0,0,0.35)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderTop: `4px solid ${RED}`,
    }}
  >
    <Typed text={text} size={size} lh={1.2} progress={progress} style={{ letterSpacing: 1 }} />
  </div>
);

// ---- sheets, photos, clips -----------------------------------------------------------
export const Sheet: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  color?: string;
  shadow?: number;
  id?: string;
  /** extra transform applied before the resting rotation (used by enter animations) */
  transform?: string;
  opacity?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ x, y, w, h, rot = 0, color = PHOTO, shadow = 1, transform = "", opacity, children, style }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      transform: `${transform} rotate(${rot}deg)`,
      opacity,
      background: color,
      boxShadow: `0 ${10 * shadow}px ${18 * shadow}px rgba(0,0,0,${0.45 * Math.min(1, shadow)}), 0 1px 2px rgba(0,0,0,0.4)`,
      ...style,
    }}
  >
    <Fibres w={w} h={h} strength={0.35} />
    {children}
  </div>
);

/** Fine rotated dot screen, multiplied over a photo so tones read as print. */
export const HalftoneScreen: React.FC<{ w: number; h: number; id?: string }> = ({ w, h }) => {
  const id = useSvgId("ht");
  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", opacity: 0.16 }}>
      <defs>
        <pattern id={id} width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <circle cx={3.5} cy={3.5} r={1.7} fill={SLATE} />
        </pattern>
      </defs>
      <rect width={w} height={h} fill={`url(#${id})`} />
    </svg>
  );
};

export const PaperClip: React.FC<{ x: number; y: number; rot?: number; scale?: number }> = ({ x, y, rot = 0, scale = 1 }) => {
  const id = useSvgId("clip");
  return (
    <svg
      width={60 * scale}
      height={150 * scale}
      viewBox="0 0 60 150"
      style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, filter: "drop-shadow(2px 5px 3px rgba(0,0,0,0.55))", overflow: "visible" }}
    >
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="#9aa3ab" />
          <stop offset="0.45" stopColor="#e9edf0" />
          <stop offset="1" stopColor="#7d868e" />
        </linearGradient>
      </defs>
      <path
        d="M18,40 L18,118 Q18,138 32,138 Q46,138 46,118 L46,22 Q46,6 30,6 Q12,6 12,22 L12,104 Q12,112 20,112 Q28,112 28,104 L28,40"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth={5.5}
        strokeLinecap="round"
      />
    </svg>
  );
};

/** Red push pin centred on (x, y). progress 0..1 presses it in (pop + shadow tighten). */
export const Pin: React.FC<{ x: number; y: number; size?: number; progress?: number }> = ({ x, y, size = 34, progress = 1 }) => {
  if (progress <= 0) return null;
  const s = progress >= 1 ? 1 : 1.5 - 0.5 * easeOutBack(progress);
  const lift = progress >= 1 ? 0 : 1 - progress;
  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle at 35% 30%, #e0645a 0%, ${RED} 45%, #5e120c 100%)`,
        boxShadow: `${4 + lift * 8}px ${8 + lift * 14}px ${7 + lift * 10}px rgba(0,0,0,${0.55 - lift * 0.2})`,
        transform: `scale(${s})`,
        opacity: clamp01(progress * 4),
      }}
    />
  );
};

/** Print / index-card label line in the bottom margin (Special Elite, >= 32 px). */
const PrintLabel: React.FC<{ text: string; size: number; progress: number; align: "left" | "right" }> = ({ text, size, progress, align }) => (
  <div style={{ marginLeft: align === "right" ? "auto" : 4, marginRight: align === "right" ? 6 : 0 }}>
    <Typed text={text} size={size} lh={1.1} progress={progress} style={{ letterSpacing: 1.5 }} />
  </div>
);

/**
 * White-bordered evidence print with a duotone scene inside.
 * enter 0..1: slides in from `from`, lifted, then settles; pin presses in at the end.
 * label: typed exhibit label in the bottom margin (>= 32 px). clip / pin: fasteners.
 * `scene` (or children) fills the image area; scenes size themselves to it.
 */
export const Print: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  scene?: React.ReactNode;
  children?: React.ReactNode;
  label?: string;
  labelSize?: number;
  labelAlign?: "left" | "right";
  labelProgress?: number;
  clip?: boolean | { x?: number; rot?: number };
  pin?: boolean | { x?: number; y?: number };
  enter?: number;
  from?: SlideFrom;
  border?: number;
  bottom?: number;
  id?: string;
  footer?: React.ReactNode;
}> = ({
  x,
  y,
  w,
  h,
  rot = 0,
  scene,
  children,
  label,
  labelSize = 34,
  labelAlign = "left",
  labelProgress = 1,
  clip,
  pin,
  enter = 1,
  from = "right",
  border = 26,
  bottom,
  footer,
}) => {
  if (enter <= 0) return null;
  labelSize = Math.max(32, labelSize); // exhibit labels are never under 32 px
  const b = border;
  const bb = bottom ?? (label ? Math.max(border, Math.round(labelSize * 2.1)) : border);
  const s = slideIn(enter, from);
  const foot = footer ?? (label ? <PrintLabel text={label} size={labelSize} progress={labelProgress} align={labelAlign} /> : null);
  const clipCfg = clip ? (typeof clip === "object" ? clip : {}) : null;
  const pinCfg = pin ? (typeof pin === "object" ? pin : {}) : null;
  return (
    <Sheet x={x} y={y} w={w} h={h} rot={rot} shadow={1.3 * s.lift} transform={s.transform} opacity={s.opacity}>
      <div
        style={{
          position: "absolute",
          left: b,
          top: b,
          width: w - 2 * b,
          height: h - b - bb,
          overflow: "hidden",
          background: SLATE,
          boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.35)",
        }}
      >
        {scene ?? children}
        <HalftoneScreen w={w - 2 * b} h={h - b - bb} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(18,20,23,0.45) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(214,190,140,0.12)", mixBlendMode: "multiply" }} />
      </div>
      {foot ? (
        <div style={{ position: "absolute", left: b, right: b, top: h - bb, height: bb, display: "flex", alignItems: "center" }}>{foot}</div>
      ) : null}
      {clipCfg ? <PaperClip x={clipCfg.x ?? 40} y={-32} rot={clipCfg.rot ?? -6} /> : null}
      {pinCfg ? <Pin x={pinCfg.x ?? w / 2} y={pinCfg.y ?? Math.max(16, b * 0.6)} progress={seg(enter, 0.86, 1)} /> : null}
    </Sheet>
  );
};

/**
 * Ruled index card: a typed title over the red rule, typed lines on the blue rules.
 * typeProgress 0..1 types title then lines; enter 0..1 slides it in like a print.
 */
export const IndexCard: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  title: string;
  lines?: string[];
  size?: number;
  titleSize?: number;
  typeProgress?: number;
  enter?: number;
  from?: SlideFrom;
  pin?: boolean | { x?: number; y?: number };
  children?: React.ReactNode;
}> = ({ x, y, w, h, rot = 0, title, lines = [], size = 38, titleSize = 34, typeProgress = 1, enter = 1, from = "left", pin, children }) => {
  if (enter <= 0) return null;
  const s = slideIn(enter, from);
  const titleTop = 34;
  const rule = titleTop + titleSize * 1.5;
  const linesTop = rule + 18;
  const lineH = size * 1.21;
  const firstRule = linesTop + lineH * 0.5 + size * 0.35;
  const nRules = Math.max(0, Math.floor((h - firstRule) / lineH) + 1);
  const tChars = title.length;
  const lChars = lines.reduce((n, l) => n + l.length, 0);
  const share = tChars + lChars > 0 ? tChars / (tChars + lChars) : 1;
  const pinCfg = pin ? (typeof pin === "object" ? pin : {}) : null;
  return (
    <Sheet x={x} y={y} w={w} h={h} rot={rot} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
      <div style={{ position: "absolute", left: 0, right: 0, top: rule, height: 3, background: RED, opacity: 0.75 }} />
      {Array.from({ length: nRules }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: firstRule + i * lineH, height: 1.5, background: "#7c93a8", opacity: 0.45 }} />
      ))}
      <Typed text={title} x={34} y={titleTop} size={titleSize} lh={1.2} progress={seg(typeProgress, 0, share)} color={INK} />
      {lines.length ? <Typed lines={lines} x={34} y={linesTop} size={size} lh={1.21} progress={seg(typeProgress, share, 1)} /> : null}
      {children}
      {pinCfg ? <Pin x={pinCfg.x ?? w - 44} y={pinCfg.y ?? 24} progress={seg(enter, 0.86, 1)} /> : null}
    </Sheet>
  );
};

/** Coffee ring stain (multiply). */
export const CoffeeRing: React.FC<{ x: number; y: number; r: number; opacity?: number }> = ({ x, y, r, opacity = 0.5 }) => {
  const id = useSvgId("cr");
  return (
    <svg
      width={r * 2 + 40}
      height={r * 2 + 40}
      style={{ position: "absolute", left: x - r - 20, top: y - r - 20, mixBlendMode: "multiply", opacity, overflow: "visible" }}
    >
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={3} />
        <feDisplacementMap in="SourceGraphic" scale={7} />
        <feGaussianBlur stdDeviation={0.8} />
      </filter>
      <g filter={`url(#${id})`}>
        <circle cx={r + 20} cy={r + 20} r={r} fill="none" stroke="#7a4a22" strokeWidth={7} opacity={0.75} />
        <circle cx={r + 20} cy={r + 20} r={r - 6} fill="none" stroke="#9a6534" strokeWidth={3} opacity={0.35} />
        <path
          d={`M${r + 20 - r * 0.9},${r + 20 + r * 0.5} A${r},${r} 0 0 0 ${r + 20 + r * 0.2},${r + 20 + r * 0.98}`}
          fill="none"
          stroke="#6a3c18"
          strokeWidth={11}
          opacity={0.45}
        />
      </g>
    </svg>
  );
};

