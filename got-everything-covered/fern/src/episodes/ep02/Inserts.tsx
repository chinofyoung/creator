import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../../characters/Character";
import { TimedChunk } from "../../components/Captions";
import { PhoneGlyph } from "../../props/Phone";
import { bodyFont, colors, displayFont } from "../../theme";

const clampI = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const INK = colors.ink;
const outline = (px: number) => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" as const });

/** Beat-1 hook: the episode question at the top of the frame. */
export const HookTitle: React.FC<{ until: number }> = ({ until }) => {
  const frame = useCurrentFrame();
  if (frame >= until) return null;
  const pop = interpolate(frame, [0, 4, 8], [0.6, 1.08, 1], clampI);
  const out = interpolate(frame, [until - 6, until], [1, 0], clampI);
  const wob = Math.sin(frame * 0.5) * 3;
  return (
    <div style={{ position: "absolute", left: 60, width: 880, top: 300, transform: `scale(${pop})`, transformOrigin: "50% 0", opacity: out, textAlign: "center", fontFamily: displayFont, fontWeight: 800, lineHeight: 0.98 }}>
      <div style={{ fontSize: 76, color: colors.white, ...outline(13), textShadow: `0 6px 0 ${INK}` }}>Why does your voice</div>
      <div style={{ fontSize: 112, color: colors.white, ...outline(16), textShadow: `0 8px 0 ${INK}` }}>
        sound <span style={{ display: "inline-block", color: colors.sun, transform: `rotate(${wob}deg) scale(${1 + Math.abs(wob) * 0.02})` }}>WEIRD</span>
      </div>
      <div style={{ fontSize: 76, color: colors.white, ...outline(13), textShadow: `0 6px 0 ${INK}` }}>on recordings?</div>
    </div>
  );
};

/** Phone-camera viewfinder: corner brackets + blinking REC badge with a timer. */
export const RecOverlay: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  const t = frame - from;
  const a = interpolate(t, [0, 4], [0, 1], clampI);
  const blink = Math.floor(t / 12) % 2 === 0;
  const secs = Math.floor(t / 30);
  const L = 70, R = 930, T = 205, B = 1320, len = 70;
  const corner = (x: number, y: number, sx: number, sy: number) => `M ${x} ${y + sy * len} L ${x} ${y} L ${x + sx * len} ${y}`;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
      {[corner(L, T, 1, 1), corner(R, T, -1, 1), corner(L, B, 1, -1), corner(R, B, -1, -1)].map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={0.5} />
          <path d={d} fill="none" stroke={colors.white} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <g transform={`translate(${L + 30} ${T + 50})`}>
        <rect x={-10} y={-30} width={250} height={60} rx={30} fill={INK} opacity={0.75} />
        <circle cx={22} cy={0} r={14} fill={colors.coral} opacity={blink ? 1 : 0.25} />
        <text x={46} y={13} fontFamily={displayFont} fontWeight={800} fontSize={38} fill={colors.white}>REC</text>
        <text x={128} y={12} fontFamily={bodyFont} fontWeight={700} fontSize={30} fill={colors.white}>{`0:0${secs}`}</text>
      </g>
    </svg>
  );
};

const Speaker: React.FC<{ level: number; color?: string; size?: number }> = ({ level, color = INK, size = 1 }) => (
  <g transform={`scale(${size})`}>
    <path d="M -22 -9 L -10 -9 L 4 -22 L 4 22 L -10 9 L -22 9 Z" fill={color} stroke={color} strokeWidth={3} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${12 + i * 10} ${-10 - i * 5} Q ${18 + i * 13} 0 ${12 + i * 10} ${10 + i * 5}`} fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round"
        opacity={level > i * 0.25 + 0.05 ? 1 : 0.25} />
    ))}
  </g>
);

/**
 * Beat 2: the phone pops out (top-right) playing back Jess's video. Tiny Jess's
 * mouth follows the phone audio; the speaker icon pulses with it.
 */
export const PlaybackInsert: React.FC<{ start: number; end: number; voStart: number; voFrames: number; level: number; anchor: { x: number; y: number } }> = ({
  start, end, voStart, voFrames, level, anchor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < start || frame >= end) return null;
  const inS = spring({ frame: frame - start, fps, config: { damping: 12, mass: 0.6 } });
  const outS = interpolate(frame, [end - 7, end], [1, 0], clampI);
  const s = inS * outS;
  const W = 330, H = 620, CX = 772, CY = 548;
  const bz = 18;
  const sw = W - bz * 2, sh = H - bz * 2;
  const prog = interpolate(frame, [voStart, voStart + voFrames], [0, 1], clampI);
  const vidH = 380;
  const vf = frame - voStart;
  const wave = 16 + Math.sin(frame * 0.42) * 18;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      {/* tail to the real phone */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: s }}>
        <path d={`M ${CX - 46} ${CY + H / 2 - 20} L ${anchor.x} ${anchor.y} L ${CX + 46} ${CY + H / 2 - 20} Z`} fill={colors.white} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", left: CX - W / 2, top: CY - H / 2, width: W, height: H, transform: `scale(${s}) rotate(${(1 - s) * 8}deg)`, transformOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 56, background: INK, boxShadow: `0 14px 0 rgba(13,42,68,0.35)` }} />
        <div style={{ position: "absolute", left: bz, top: bz, width: sw, height: sh, borderRadius: 40, overflow: "hidden", background: colors.white }}>
          {/* app bar */}
          <div style={{ position: "absolute", left: 0, top: 0, width: sw, height: 70, background: colors.white, fontFamily: displayFont, fontWeight: 800, fontSize: 30, color: INK, display: "flex", alignItems: "center", paddingLeft: 26, paddingTop: 14, boxSizing: "border-box" }}>
            <span style={{ color: colors.coral, marginRight: 10 }}>●</span> My Video
          </div>
          {/* the video: mini bedroom + tiny Jess */}
          <div style={{ position: "absolute", left: 0, top: 70, width: sw, height: vidH, overflow: "hidden", background: colors.skyPale }}>
            <svg width={sw} height={vidH} style={{ position: "absolute", left: 0, top: 0 }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <rect key={i} x={i * 56} y={0} width={24} height={vidH} fill={colors.white} opacity={0.6} />
              ))}
              <path d={`M 0 40 Q ${sw / 4} 80 ${sw / 2} 40 T ${sw} 40`} fill="none" stroke={INK} strokeWidth={3} />
              {Array.from({ length: 7 }).map((_, i) => (
                <circle key={i} cx={20 + i * 44} cy={40 + Math.sin((i * 44 / sw) * Math.PI * 2) * 20 + 10} r={8}
                  fill={[colors.sun, colors.coral, colors.leafLight, colors.skyLight][i % 4]} stroke={INK} strokeWidth={2.5} />
              ))}
              <rect x={sw - 90} y={120} width={70} height={90} rx={4} fill={colors.skyDeep} stroke={INK} strokeWidth={3} />
              <circle cx={sw - 55} cy={165} r={20} fill={colors.sun} stroke={INK} strokeWidth={3} />
            </svg>
            <Character id="jess" x={sw / 2 - 6} y={vidH + 210} scale={0.92} facing="right" pose="idle" expression="happy" mouthOpen={level}
              armOverrides={{ back: { shoulder: 130, elbow: wave, hand: "open" } }} look={{ x: 2, y: 2 }} shadow={false} />
            {/* play overlay flashes at the start */}
            <svg width={sw} height={vidH} style={{ position: "absolute", left: 0, top: 0, opacity: interpolate(frame, [start, start + 4, voStart + 6, voStart + 12], [0, 1, 1, 0], clampI) }}>
              <circle cx={sw / 2} cy={vidH / 2} r={56} fill={INK} opacity={0.6} />
              <path d={`M ${sw / 2 - 18} ${vidH / 2 - 28} L ${sw / 2 + 30} ${vidH / 2} L ${sw / 2 - 18} ${vidH / 2 + 28} Z`} fill={colors.white} />
            </svg>
          </div>
          {/* controls */}
          <svg width={sw} height={sh - 70 - vidH} style={{ position: "absolute", left: 0, top: 70 + vidH }}>
            <rect x={24} y={22} width={sw - 48} height={12} rx={6} fill={colors.skyLight} />
            <rect x={24} y={22} width={(sw - 48) * prog} height={12} rx={6} fill={colors.coral} />
            <circle cx={24 + (sw - 48) * prog} cy={28} r={13} fill={colors.coral} stroke={INK} strokeWidth={4} />
            <text x={24} y={72} fontFamily={bodyFont} fontWeight={700} fontSize={22} fill={colors.inkSoft}>{`0:0${Math.min(2, Math.max(0, Math.floor(vf / 30)))}`}</text>
            <text x={sw - 24} y={72} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={22} fill={colors.inkSoft}>0:02</text>
            {/* pause button + speaker */}
            <g transform={`translate(${sw / 2 - 50} 112)`}>
              <circle r={30} fill={colors.coral} stroke={INK} strokeWidth={5} />
              <rect x={-11} y={-13} width={8} height={26} rx={3} fill={colors.white} />
              <rect x={4} y={-13} width={8} height={26} rx={3} fill={colors.white} />
            </g>
            <g transform={`translate(${sw / 2 + 50} 112)`}>
              <Speaker level={level} />
            </g>
          </svg>
        </div>
        <div style={{ position: "absolute", left: W / 2 - 44, top: bz + 4, width: 88, height: 18, borderRadius: 9, background: INK }} />
      </div>
      {/* tinny sound marks coming off the phone */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: s * Math.min(1, level * 3) }}>
        {[0, 1, 2].map((i) => {
          const r = 40 + ((frame * 3 + i * 26) % 78);
          return <path key={i} d={`M ${CX - W / 2 - 14} ${CY - r * 0.6} Q ${CX - W / 2 - 14 - r * 0.5} ${CY} ${CX - W / 2 - 14} ${CY + r * 0.6}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" opacity={1 - (r - 40) / 78} />;
        })}
      </svg>
    </div>
  );
};

/** Caption for the phone-speaker playback: italic text inside a landscape phone-shaped bubble. */
export const PhoneCaption: React.FC<{ chunks: TimedChunk[] }> = ({ chunks }) => {
  const frame = useCurrentFrame();
  const chunk = chunks.find((c) => frame >= c.start && frame < c.end);
  if (!chunk) return null;
  const pop = interpolate(frame - chunk.start, [0, 3, 6], [0.85, 1.05, 1], { extrapolateRight: "clamp" });
  const fontSize = 84;
  return (
    <div style={{ position: "absolute", left: 90, width: 820, top: 1480, transform: `translateY(-50%) scale(${pop})`, textAlign: "center", fontFamily: displayFont }}>
      <div style={{ marginBottom: 12 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 34, fontWeight: 800, lineHeight: 1, padding: "8px 22px 4px", borderRadius: 999, background: colors.skyLight, color: INK, border: `5px solid ${INK}`, letterSpacing: 2 }}>
          <svg width={34} height={30} viewBox="-24 -24 56 48" style={{ marginTop: -4 }}><Speaker level={1} /></svg>
          PHONE PLAYBACK
        </span>
      </div>
      <div style={{ display: "inline-block", position: "relative", padding: "26px 64px 30px", borderRadius: 54, background: colors.skyPale, border: `12px solid ${INK}`, boxShadow: `0 10px 0 rgba(13,42,68,0.4)` }}>
        <div style={{ position: "absolute", left: 16, top: "50%", width: 14, height: 46, marginTop: -23, borderRadius: 7, background: INK }} />
        <div style={{ position: "absolute", right: 14, top: "50%", width: 20, height: 20, marginTop: -10, borderRadius: 10, border: `4px solid ${INK}` }} />
        {chunk.words.map((w, i) => {
          const active = frame >= w.start && frame < w.end;
          return (
            <span key={i} style={{ display: "inline-block", margin: "0 10px", fontStyle: "italic", fontWeight: 700, fontSize, lineHeight: 1.05, color: active ? colors.coralDeep : INK, transform: active ? "scale(1.06) skewX(-4deg)" : "skewX(-4deg)" }}>
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Beat 11: "recording = what everyone else hears" panel. */
export const ListenersPanel: React.FC<{ phoneAt: number; crowdAt: number; end: number }> = ({ phoneAt, crowdAt, end }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < phoneAt || frame >= end) return null;
  const out = interpolate(frame, [end - 6, end], [1, 0], clampI);
  const sP = spring({ frame: frame - phoneAt, fps, config: { damping: 12 } }) * out;
  const sC = frame >= crowdAt ? spring({ frame: frame - crowdAt, fps, config: { damping: 11 } }) * out : 0;
  const heads = [
    { x: -70, y: -40, c: colors.sky }, { x: 0, y: -60, c: colors.sun }, { x: 70, y: -40, c: colors.coralLight },
    { x: -40, y: 30, c: colors.leafLight }, { x: 40, y: 30, c: colors.skyLight },
  ];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <g transform={`translate(500 460) scale(${sP})`}>
        <rect x={-410} y={-200} width={820} height={400} rx={46} fill={colors.white} stroke={INK} strokeWidth={10} />
        {/* phone with air waves */}
        <g transform="translate(-250 -20)">
          <PhoneGlyph w={110} h={200} side="front" stroke={6} clipId="listeners-phone"
            screen={
              <g>
                <rect width={98} height={188} fill={colors.skyPale} />
                <circle cx={49} cy={80} r={26} fill={colors.coral} stroke={INK} strokeWidth={4} />
                <rect x={41} y={60} width={16} height={30} rx={8} fill={colors.white} />
                <text x={49} y={150} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={22} fill={INK}>REC</text>
              </g>
            } />
          {[0, 1, 2].map((i) => {
            const r = 70 + ((frame * 2 + i * 22) % 66);
            return <path key={i} d={`M ${-r * 0.55 - 40} ${-r * 0.6} Q ${-r - 40} 0 ${-r * 0.55 - 40} ${r * 0.6}`} fill="none" stroke={colors.skyDeep} strokeWidth={8} strokeLinecap="round" opacity={1 - (r - 70) / 66} />;
          })}
        </g>
        <text x={-250} y={160} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={40} fill={INK}>RECORDING</text>
        {/* equals */}
        <g opacity={sC > 0.01 ? 1 : 0} transform={`scale(${Math.max(0.01, sC)})`}>
          <rect x={-42} y={-38} width={84} height={22} rx={11} fill={colors.sun} stroke={INK} strokeWidth={6} />
          <rect x={-42} y={4} width={84} height={22} rx={11} fill={colors.sun} stroke={INK} strokeWidth={6} />
        </g>
        {/* crowd of tiny listeners */}
        <g transform={`translate(230 -10) scale(${Math.max(0.01, sC)})`}>
          {heads.map((h, i) => {
            const bob = Math.sin(frame * 0.3 + i) * 4;
            return (
              <g key={i} transform={`translate(${h.x} ${h.y + bob})`}>
                <circle cx={-34} cy={0} r={11} fill={h.c} stroke={INK} strokeWidth={5} />
                <circle cx={34} cy={0} r={11} fill={h.c} stroke={INK} strokeWidth={5} />
                <circle r={38} fill={h.c} stroke={INK} strokeWidth={6} />
                <circle cx={-12} cy={-4} r={5} fill={INK} />
                <circle cx={12} cy={-4} r={5} fill={INK} />
                <path d="M -9 12 Q 0 19 9 12" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
              </g>
            );
          })}
        </g>
        <text x={230} y={160} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={40} fill={INK} opacity={sC > 0.5 ? 1 : 0}>EVERYONE ELSE</text>
      </g>
    </svg>
  );
};
