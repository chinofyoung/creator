import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { WrinklyFinger, WrinklyHand } from "../../props/WrinklyHand";
import { Burst } from "../../components/Burst";
import { colors, displayFont } from "../../theme";

const clampI = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const INK = colors.ink;
const outline = (px: number) => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" as const });

/** Beat-1 hook: the episode question at the top, "WRINKLE" in wavy letters. */
export const HookTitle: React.FC<{ until: number }> = ({ until }) => {
  const frame = useCurrentFrame();
  if (frame >= until) return null;
  const pop = interpolate(frame, [0, 4, 8], [0.6, 1.08, 1], clampI);
  const out = interpolate(frame, [until - 6, until], [1, 0], clampI);
  const word = "WRINKLE";
  return (
    <div style={{ position: "absolute", left: 60, width: 880, top: 240, transform: `scale(${pop})`, transformOrigin: "50% 0", opacity: out, textAlign: "center", fontFamily: displayFont, fontWeight: 800, lineHeight: 0.98 }}>
      <div style={{ fontSize: 74, color: colors.white, ...outline(13), textShadow: `0 6px 0 ${INK}` }}>Why do your fingers</div>
      <div style={{ fontSize: 128, color: colors.skyLight, ...outline(17), textShadow: `0 8px 0 ${INK}`, margin: "6px 0 2px" }}>
        {word.split("").map((ch, i) => (
          <span key={i} style={{ display: "inline-block", transform: `translateY(${Math.sin(frame * 0.35 + i * 0.9) * 9}px) rotate(${Math.sin(frame * 0.3 + i) * 5}deg)` }}>{ch}</span>
        ))}
      </div>
      <div style={{ fontSize: 74, color: colors.white, ...outline(13), textShadow: `0 6px 0 ${INK}` }}>in water?</div>
    </div>
  );
};

/** Beat 2: full-screen close-up of Jess's wrinkly fingertips (frame 0 = insert start). */
export const HandCloseUp: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame >= dur) return null;
  const inP = spring({ frame, fps, config: { damping: 13, mass: 0.7 } });
  const iris = interpolate(frame, [0, 8], [0, 1500], clampI);
  const wiggle = Math.sin(frame * 0.5) * 3;
  // a magnifier ring pulses on the fingertips
  const zoomRing = interpolate(frame, [10, 18], [0, 1], clampI);
  return (
    <AbsoluteFill style={{ clipPath: `circle(${iris}px at 540px 900px)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="hand-bg" cx="0.5" cy="0.4" r="0.8">
            <stop offset="0" stopColor={colors.skyLight} />
            <stop offset="1" stopColor={colors.sky} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#hand-bg)" />
        {Array.from({ length: 14 }).map((_, i) => (
          <path key={i} d={`M ${(i * 211) % 1080} ${(i * 337) % 1920} q 30 -14 60 0 t 60 0`} fill="none" stroke={colors.white} strokeWidth={8} strokeLinecap="round" opacity={0.5} />
        ))}
        <g transform={`translate(520 ${1080 + (1 - inP) * 700}) rotate(${-4 + wiggle}) scale(1.55)`}>
          <WrinklyHand wrinkle={1} frame={frame} />
        </g>
        {zoomRing > 0 && (
          <g transform={`translate(470 560) scale(${zoomRing})`}>
            <circle r={150} fill="none" stroke={INK} strokeWidth={18} />
            <circle r={150} fill="none" stroke={colors.white} strokeWidth={8} />
          </g>
        )}
      </svg>
      <div style={{ position: "absolute", left: 620, top: 330, transform: `rotate(8deg) scale(${zoomRing})`, fontFamily: displayFont, fontWeight: 800, fontSize: 70, color: colors.sun, ...outline(12) }}>
        WRINKLY!
      </div>
      <Burst text="EW!" x={250} y={420} t={frame - 3} dur={40} size={86} color={colors.leafLight} rotate={-10} />
    </AbsoluteFill>
  );
};

/** Beat 3: Max's (wrong) idea in a thought bubble: a fingertip slurping the pool through a straw. */
export const ThoughtBubble: React.FC<{ at: number; end: number; x: number; y: number }> = ({ at, end, x, y }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at || frame >= end) return null;
  const t = frame - at;
  const p = 1.15 * spring({ frame: t, fps, config: { damping: 11 } }) * interpolate(frame, [end - 6, end], [1, 0], clampI);
  const puff = 1 + Math.min(1, t / 60) * 0.35;
  const slurp = Math.sin(t * 0.6) * 4;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      {/* trailing thought dots toward Max (bottom right) */}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 230 + i * 50} cy={y + 190 + i * 55} r={(22 - i * 6) * p} fill={colors.white} stroke={INK} strokeWidth={6} />
      ))}
      <g transform={`translate(${x} ${y}) scale(${p})`}>
        <path d="M -230 40 C -280 -10 -230 -110 -150 -100 C -130 -170 -20 -190 20 -130 C 70 -190 200 -160 200 -80 C 270 -60 270 60 200 80 C 200 150 80 170 30 130 C -10 180 -140 170 -160 110 C -240 120 -270 70 -230 40 Z"
          fill={colors.white} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {/* pool water */}
        <path d="M -190 70 Q -120 50 -40 70 T 120 70 T 200 66 L 190 110 Q 0 150 -180 110 Z" fill={colors.sky} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {/* the fingertip puffing up as it "drinks" */}
        <g transform={`translate(-20 80) scale(${0.62 * puff} 0.62)`}>
          <WrinklyFinger len={250} w={80} wrinkle={0} frame={frame} stroke={10} />
          {/* little face */}
          <circle cx={-14} cy={-190} r={7} fill={INK} />
          <circle cx={14} cy={-190} r={7} fill={INK} />
          <ellipse cx={0} cy={-168} rx={9} ry={7 + slurp * 0.5} fill={colors.coralDeep} stroke={INK} strokeWidth={4} />
        </g>
        {/* bendy straw from the water to the fingertip's mouth */}
        <path d="M 110 96 L 110 -60 Q 110 -96 74 -96 L 0 -96" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 110 96 L 110 -60 Q 110 -96 74 -96 L 0 -96" fill="none" stroke={colors.coral} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="16 12" strokeDashoffset={-t * 3} />
        <text x={-130} y={-40} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={44} fill={colors.skyDeep} stroke={INK} strokeWidth={2}>SLURP</text>
      </g>
    </svg>
  );
};

/** Beat 9: two fingertips after a swim: healthy nerves (wrinkly) vs nerve damage (smooth). */
export const NerveCard: React.FC<{ at: number; rightAt: number; end: number }> = ({ at, rightAt, end }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at || frame >= end) return null;
  const out = interpolate(frame, [end - 6, end], [1, 0], clampI);
  const p = spring({ frame: frame - at, fps, config: { damping: 12 } }) * out;
  const r = frame >= rightAt ? spring({ frame: frame - rightAt, fps, config: { damping: 11 } }) * out : 0;
  const zap = Math.sin(frame * 0.9) > 0;
  const col = (cx: number, label: [string, string], sub: string, wrinkle: number, ok: boolean, s: number) => (
    <g transform={`translate(${cx} 0) scale(${Math.max(0.01, s)})`} opacity={s > 0.02 ? 1 : 0}>
      <g transform="translate(0 150)">
        <WrinklyFinger len={250} w={92} wrinkle={wrinkle} frame={frame} stroke={9} />
      </g>
      {/* nerve icon */}
      <g transform="translate(0 -150)">
        {ok ? (
          <path d="M -40 0 L -16 -14 L -4 10 L 14 -12 L 40 0" fill="none" stroke={zap ? colors.sun : colors.sunLight} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <g>
            <path d="M -44 0 L -22 -12 L -10 6" fill="none" stroke={colors.inkSoft} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 12 -6 L 22 8 L 44 -4" fill="none" stroke={colors.inkSoft} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M -8 -26 L 10 20 M 10 -26 L -8 20" stroke={colors.coralDeep} strokeWidth={8} strokeLinecap="round" />
          </g>
        )}
      </g>
      <text x={0} y={-222} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={32} fill={INK}>{label[0]}</text>
      <text x={0} y={-190} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={32} fill={INK}>{label[1]}</text>
      <text x={0} y={210} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={40} fill={ok ? colors.skyDeep : colors.coralDeep}>{sub}</text>
    </g>
  );
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <g transform={`translate(745 560) scale(${p})`}>
        <rect x={-190} y={-270} width={380} height={520} rx={40} fill={colors.white} stroke={INK} strokeWidth={9} />
        <path d="M 0 -220 L 0 220" stroke={colors.skyLight} strokeWidth={5} strokeDasharray="14 12" />
        {col(-95, ["HEALTHY", "NERVES"], "WRINKLY", 1, true, 1)}
        {col(95, ["NERVE", "DAMAGE"], "SMOOTH", 0, false, r)}
      </g>
    </svg>
  );
};
