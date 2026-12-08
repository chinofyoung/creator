import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Fern } from "../../characters/Fern";
import { PlasticCup } from "../../props/TableItems";
import { colors, displayFont } from "../../theme";

const clampI = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const INK = colors.ink;
const outline = (px: number) => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" as const });

/** Beat-1 hook: the episode question at the top, "KNOCK" in tumbling letters. */
export const HookTitle: React.FC<{ until: number }> = ({ until }) => {
  const frame = useCurrentFrame();
  if (frame >= until) return null;
  const pop = interpolate(frame, [0, 4, 8], [0.6, 1.08, 1], clampI);
  const out = interpolate(frame, [until - 6, until], [1, 0], clampI);
  const word = "KNOCK";
  return (
    <div style={{ position: "absolute", left: 60, width: 880, top: 236, transform: `scale(${pop})`, transformOrigin: "50% 0", opacity: out, textAlign: "center", fontFamily: displayFont, fontWeight: 800, lineHeight: 0.98 }}>
      <div style={{ fontSize: 76, color: colors.white, ...outline(13), textShadow: `0 6px 0 ${INK}` }}>Why do cats</div>
      <div style={{ fontSize: 140, color: colors.sun, ...outline(18), textShadow: `0 8px 0 ${INK}`, margin: "4px 0 0" }}>
        {word.split("").map((ch, i) => {
          // each letter teeters, the last one tips over the edge
          const tip = i === word.length - 1 ? interpolate(frame, [60, 75], [0, 24], clampI) : 0;
          return (
            <span key={i} style={{ display: "inline-block", transformOrigin: "50% 100%", transform: `translateY(${Math.sin(frame * 0.3 + i * 1.1) * 6 + tip * 0.6}px) rotate(${Math.sin(frame * 0.25 + i) * 6 + tip}deg)` }}>{ch}</span>
          );
        })}
      </div>
      <div style={{ fontSize: 76, color: colors.white, ...outline(13), textShadow: `0 6px 0 ${INK}` }}>things off tables?</div>
    </div>
  );
};

/** Little onomatopoeia text (no star), e.g. the slow scrape. Screen px. */
export const SmallSfx: React.FC<{ text: string; x: number; y: number; t: number; dur: number; color?: string; size?: number; rotate?: number }> = ({ text, x, y, t, dur, color = colors.white, size = 46, rotate = -6 }) => {
  if (t < 0 || t > dur) return null;
  const e = Math.min(4, dur / 3);
  const o = interpolate(t, [0, e, dur - e, dur], [0, 1, 1, 0], clampI);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${rotate}deg)`, opacity: o, fontFamily: displayFont, fontWeight: 800, fontStyle: "italic", fontSize: size, color, ...outline(size * 0.18), whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
};

/** "!" pop above a head (screen px). */
export const Exclaim: React.FC<{ x: number; y: number; t: number; dur?: number }> = ({ x, y, t, dur = 24 }) => {
  if (t < 0 || t > dur) return null;
  const s = interpolate(t, [0, 3, 6], [0.3, 1.25, 1], clampI) * interpolate(t, [dur - 4, dur], [1, 0], clampI);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${s}) rotate(8deg)`, fontFamily: displayFont, fontWeight: 800, fontSize: 130, color: colors.coral, ...outline(18), lineHeight: 1 }}>!</div>
  );
};

/** Beat 3: "last Tuesday": a calendar page with a side-eye face. */
export const CalendarCard: React.FC<{ at: number; end: number; x: number; y: number }> = ({ at, end, x, y }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at || frame >= end) return null;
  const p = spring({ frame: frame - at, fps, config: { damping: 11 } }) * interpolate(frame, [end - 6, end], [1, 0], clampI);
  const circle = interpolate(frame, [at + 8, at + 20], [0, 1], clampI);
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      <g transform={`rotate(-6) scale(${p})`}>
        <rect x={-150} y={-150} width={300} height={300} rx={26} fill={colors.white} stroke={INK} strokeWidth={9} />
        <path d="M -150 -88 L -150 -124 Q -150 -150 -124 -150 L 124 -150 Q 150 -150 150 -124 L 150 -88 Z" fill={colors.coral} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <text x={0} y={-104} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={44} fill={colors.white} stroke={INK} strokeWidth={2}>TUESDAY</text>
        {[-90, 90].map((cx) => <rect key={cx} x={cx - 9} y={-172} width={18} height={44} rx={9} fill={colors.skyLight} stroke={INK} strokeWidth={6} />)}
        {/* side-eye face */}
        <circle cx={0} cy={14} r={74} fill={colors.sunLight} stroke={INK} strokeWidth={7} />
        <path d="M -44 -6 L -14 -6 M 14 -6 L 44 -6" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <circle cx={-18} cy={4} r={8} fill={INK} />
        <circle cx={40} cy={4} r={8} fill={INK} />
        <path d="M -24 50 Q 4 40 30 50" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        {/* scribbled circle */}
        <ellipse cx={0} cy={14} rx={110} ry={96} fill="none" stroke={colors.coralDeep} strokeWidth={9} strokeLinecap="round"
          pathLength={1} strokeDasharray={`${circle} 1`} transform="rotate(-10)" />
      </g>
    </svg>
  );
};

/** Beat 8: Jess pictures her cup as a mouse. Thought bubble (screen px), dots trailing toward (tx, ty). */
export const MouseCupBubble: React.FC<{ at: number; end: number; x: number; y: number; tx: number; ty: number }> = ({ at, end, x, y, tx, ty }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at || frame >= end) return null;
  const t = frame - at;
  const p = 1.1 * spring({ frame: t, fps, config: { damping: 11 } }) * interpolate(frame, [end - 6, end], [1, 0], clampI);
  const scurry = Math.sin(t * 0.8) * 6;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      {[0, 1, 2].map((i) => {
        const k = (i + 1) / 4;
        return <circle key={i} cx={x + (tx - x) * (0.55 + k * 0.4)} cy={y + 150 + (ty - y - 150) * (0.3 + k * 0.6)} r={(24 - i * 6) * p} fill={colors.white} stroke={INK} strokeWidth={6} />;
      })}
      <g transform={`translate(${x} ${y}) scale(${p})`}>
        <path d="M -230 40 C -280 -10 -230 -110 -150 -100 C -130 -170 -20 -190 20 -130 C 70 -190 200 -160 200 -80 C 270 -60 270 60 200 80 C 200 150 80 170 30 130 C -10 180 -140 170 -160 110 C -240 120 -270 70 -230 40 Z"
          fill={colors.white} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {/* the cup lying on its side, scurrying like a mouse: base = head (right), opening = back (left) */}
        <g transform={`translate(${-10 + scurry} 40) scale(1.55)`}>
          <path d="M -54 8 C -80 12 -84 40 -112 36" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <path d="M -54 8 C -80 12 -84 40 -112 36" fill="none" stroke={colors.coralLight} strokeWidth={3} strokeLinecap="round" />
          <g transform="translate(0 55)"><PlasticCup rot={-90} straw={false} /></g>
          <circle cx={38} cy={-40} r={16} fill={colors.coralLight} stroke={INK} strokeWidth={5} />
          <circle cx={60} cy={-30} r={14} fill={colors.coralLight} stroke={INK} strokeWidth={5} />
          <circle cx={40} cy={-8} r={5} fill={INK} />
          <circle cx={52} cy={-6} r={5} fill={INK} />
          <circle cx={60} cy={4} r={6} fill={colors.coral} stroke={INK} strokeWidth={3} />
          <path d="M 62 6 L 92 -2 M 62 8 L 92 14" stroke={INK} strokeWidth={3} strokeLinecap="round" />
          <path d={`M -30 30 L ${-36 + Math.sin(t) * 6} 46 M 20 30 L ${24 - Math.sin(t) * 6} 46`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </g>
        <text x={-120} y={-50} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={44} fill={colors.skyDeep} stroke={INK} strokeWidth={2}>SQUEAK?</text>
      </g>
    </svg>
  );
};

/** Pill title near the top (screen px). */
export const TitlePill: React.FC<{ text: string; color: string; t: number; top?: number }> = ({ text, color, t, top = 236 }) => {
  if (t < 0) return null;
  const s = interpolate(t, [0, 4, 8], [0.5, 1.1, 1], clampI);
  return (
    <div style={{ position: "absolute", top, left: 0, width: 1000, textAlign: "center", transform: `scale(${s})` }}>
      <span style={{ display: "inline-block", fontFamily: displayFont, fontWeight: 800, fontSize: 62, lineHeight: 1, padding: "18px 40px 10px", borderRadius: 999, background: color, color: INK, border: `8px solid ${INK}`, boxShadow: `0 8px 0 rgba(13,42,68,0.35)` }}>
        {text}
      </span>
    </div>
  );
};

/** Small pill label that pops in (screen px, centred). */
export const PopLabel: React.FC<{ text: string; x: number; y: number; t: number; color?: string; size?: number }> = ({ text, x, y, t, color = colors.white, size = 48 }) => {
  if (t < 0) return null;
  const s = interpolate(t, [0, 4, 7], [0.4, 1.1, 1], clampI);
  return (
    <div style={{ position: "absolute", left: x - 300, width: 600, top: y, textAlign: "center", transform: `translateY(-50%) scale(${s})` }}>
      <span style={{ display: "inline-block", fontFamily: displayFont, fontWeight: 800, fontSize: size, lineHeight: 1, padding: "14px 30px 8px", borderRadius: 999, background: color, color: INK, border: `7px solid ${INK}`, whiteSpace: "nowrap" }}>
        {text}
      </span>
    </div>
  );
};

/**
 * Beats 6-7 "hunting view": the room dims to a soft spotlight on the pen with a
 * bobbing "?" (no crosshairs). `amount` 0..1 dims; spotlight centre and radius in screen px.
 */
export const HuntingSpotlight: React.FC<{ amount: number; cx: number; cy: number; r: number; question: number }> = ({ amount, cx, cy, r, question }) => {
  const frame = useCurrentFrame();
  if (amount <= 0.001) return null;
  const pulse = 1 + Math.sin(frame * 0.25) * 0.04;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <radialGradient id="hunt-hole">
          <stop offset="0.72" stopColor="#000" />
          <stop offset="1" stopColor="#fff" />
        </radialGradient>
        <mask id="hunt-mask">
          <rect width={1080} height={1920} fill="#fff" />
          <circle cx={cx} cy={cy} r={r * pulse} fill="url(#hunt-hole)" />
        </mask>
      </defs>
      <rect width={1080} height={1920} fill={INK} opacity={0.62 * amount} mask="url(#hunt-mask)" />
      <circle cx={cx} cy={cy} r={r * pulse * 0.86} fill="none" stroke={colors.sunLight} strokeWidth={6} strokeDasharray="4 26" strokeLinecap="round" opacity={amount} transform={`rotate(${frame * 1.5} ${cx} ${cy})`} />
      {question > 0 && (
        <g transform={`translate(${cx + 20} ${cy - r * 0.62 + Math.sin(frame * 0.3) * 8}) scale(${question}) rotate(${Math.sin(frame * 0.2) * 8})`} opacity={amount}>
          <text x={0} y={0} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={120} fill={colors.sun} stroke={INK} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">?</text>
        </g>
      )}
    </svg>
  );
};

/** Fern narrating from a corner (cutaway style, as in Eps 3-4). */
export const FernPiP: React.FC<{ mouth: number; x: number; y: number; facing?: "left" | "right"; t: number }> = ({ mouth, x, y, facing = "left", t }) => {
  const { fps } = useVideoConfig();
  const p = spring({ frame: t, fps, config: { damping: 12 } });
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${(1 - p) * 300}px, 0)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <circle cx={x} cy={y - 120} r={150} fill={colors.white} stroke={INK} strokeWidth={8} opacity={0.92} />
      </svg>
      <Fern x={x} y={y} scale={0.5} facing={facing} expression="explaining" pose="explain" mouthOpen={mouth} autoYawn={false} shadow={false} />
    </div>
  );
};
