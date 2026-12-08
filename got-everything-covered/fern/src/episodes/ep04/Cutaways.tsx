import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Fern } from "../../characters/Fern";
import { Burst } from "../../components/Burst";
import { FingertipCrossSection, FT } from "../../props/FingertipCrossSection";
import { TireTread } from "../../props/TireTread";
import { WrinklyFinger, WrinklyHand } from "../../props/WrinklyHand";
import { colors, displayFont } from "../../theme";

const clampI = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const INK = colors.ink;
type P = { x: number; y: number };

const Title: React.FC<{ text: string; color: string; t: number }> = ({ text, color, t }) => {
  const s = interpolate(t, [0, 4, 8], [0.5, 1.1, 1], clampI);
  return (
    <div style={{ position: "absolute", top: 240, left: 0, width: 1000, textAlign: "center", transform: `scale(${s})` }}>
      <span style={{ display: "inline-block", fontFamily: displayFont, fontWeight: 800, fontSize: 62, lineHeight: 1, padding: "18px 40px 10px", borderRadius: 999, background: color, color: INK, border: `8px solid ${INK}`, boxShadow: `0 8px 0 rgba(13,42,68,0.35)` }}>
        {text}
      </span>
    </div>
  );
};

/** Pill label at `at` (screen px) with a leader line to `to` (screen px). */
const Label: React.FC<{ text: string; at: P; to: P; t: number; color?: string }> = ({ text, at, to, t, color = colors.white }) => {
  const s = interpolate(t, [0, 4, 7], [0.4, 1.08, 1], clampI);
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, t / 4) }}>
        <path d={`M ${at.x} ${at.y} L ${to.x} ${to.y}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
        <path d={`M ${at.x} ${at.y} L ${to.x} ${to.y}`} stroke={colors.white} strokeWidth={5} strokeLinecap="round" />
        <circle cx={to.x} cy={to.y} r={11} fill={colors.white} stroke={INK} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: at.x - 220, width: 440, top: at.y - 36, textAlign: "center", transform: `scale(${s})` }}>
        <span style={{ display: "inline-block", fontFamily: displayFont, fontWeight: 800, fontSize: 44, lineHeight: 1, padding: "14px 28px 8px", borderRadius: 999, background: color, color: INK, border: `7px solid ${INK}`, whiteSpace: "nowrap" }}>
          {text}
        </span>
      </div>
    </>
  );
};

/** Little stopwatch with a racing hand ("after a while in water"). */
const Stopwatch: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  if (t < 0) return null;
  const s = interpolate(t, [0, 5, 9], [0.3, 1.12, 1], clampI);
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      <g transform={`scale(${s})`}>
        <rect x={-14} y={-100} width={28} height={22} rx={6} fill={colors.coral} stroke={INK} strokeWidth={6} />
        <circle r={78} fill={colors.white} stroke={INK} strokeWidth={9} />
        <path d={`M 0 0 L 0 -78 A 78 78 0 ${(t * 12) % 360 > 180 ? 1 : 0} 1 ${Math.sin(((t * 12) % 360) * Math.PI / 180) * 78} ${-Math.cos(((t * 12) % 360) * Math.PI / 180) * 78} Z`} fill={colors.skyLight} opacity={0.8} />
        <path d={`M 0 0 L ${Math.sin((t * 12 * Math.PI) / 180) * 58} ${-Math.cos((t * 12 * Math.PI) / 180) * 58}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <circle r={9} fill={INK} />
      </g>
    </svg>
  );
};

const Backdrop: React.FC<{ id: string; a: string; b: string }> = ({ id, a, b }) => (
  <>
    <defs>
      <radialGradient id={id} cx="0.5" cy="0.42" r="0.75">
        <stop offset="0" stopColor={a} />
        <stop offset="1" stopColor={b} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill={`url(#${id})`} />
    {Array.from({ length: 12 }).map((_, i) => (
      <circle key={i} cx={(i * 233) % 1080} cy={(i * 389) % 1920} r={16 + (i % 4) * 9} fill={colors.white} opacity={0.45} />
    ))}
  </>
);

const FernPiP: React.FC<{ mouth: number }> = ({ mouth }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
    <Fern x={135} y={1270} scale={0.55} facing="right" expression="happy" pose="explain" mouthOpen={mouth} autoYawn={false} shadow={false} />
  </div>
);

// Fingertip diagram placement (screen px).
const H = { x: 490, y: 860, s: 1.28 };
const toScreen = (p: P): P => ({ x: H.x + p.x * H.s, y: H.y + p.y * H.s });

export type FingertipCues = {
  nerveAt: number; waterAt: number; zapAt: number; vesselAt: number; squeezeAt: number;
  b7At: number; shrinkAt: number; skinAt: number; bunchAt: number; wrinklesAt: number;
};

/** Beats 6-7: inside the fingertip (frame 0 = cutaway start). */
export const FingertipCutaway: React.FC<{ mouth: number; c: FingertipCues }> = ({ mouth, c }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const irisR = interpolate(frame, [0, 10], [0, 1500], clampI);
  const sp = (at: number, damping = 11) => (frame >= at ? spring({ frame: frame - at, fps, config: { damping } }) : 0);

  const nerve = interpolate(frame, [c.nerveAt - 2, c.nerveAt + 10], [0, 1], clampI);
  const zap = frame >= c.zapAt && frame < c.zapAt + 16 ? (frame - c.zapAt) / 15 : frame >= c.zapAt + 16 ? 2 : -1;
  const zapLive = zap >= 0 && zap <= 1 ? zap : zap > 1 ? 1 : -1;
  const squeeze = interpolate(frame, [c.squeezeAt - 2, c.squeezeAt + 10], [0, 1], clampI);
  const vessel = 1 - 0.62 * squeeze;
  const arrows = frame >= c.squeezeAt - 2 && frame < c.b7At + 30 ? -squeeze * (1 - interpolate(frame, [c.b7At + 20, c.b7At + 30], [0, 1], clampI)) : 0;
  const shrink = sp(c.shrinkAt, 14);
  const wrinkle = interpolate(frame, [c.bunchAt - 2, c.bunchAt + 18], [0, 1], clampI);

  const why = frame < c.b7At;
  const title = why ? { text: "INSIDE YOUR FINGERTIP", color: colors.skyLight, at: 0 } : { text: "SHRINK + SCRUNCH!", color: colors.sun, at: c.b7At };
  const LBL = { x: 700, y: 1160 };
  let label: { text: string; to: P; at: number; color?: string } | null = null;
  if (frame >= c.wrinklesAt) label = { text: "WRINKLES!", to: FT.SKIN_TOP, at: c.wrinklesAt, color: colors.sunLight };
  else if (frame >= c.skinAt) label = { text: "SKIN ON TOP", to: FT.SKIN_TOP, at: c.skinAt, color: colors.sunLight };
  else if (frame >= c.shrinkAt) label = { text: "SHRINKS A BIT", to: FT.TIP, at: c.shrinkAt, color: colors.coralLight };
  else if (frame >= c.vesselAt) label = { text: "BLOOD VESSELS", to: FT.VESSEL, at: c.vesselAt, color: colors.coralLight };
  else if (frame >= c.nerveAt) label = { text: "NERVE", to: FT.NERVE, at: c.nerveAt, color: colors.sunLight };

  let burst: { text: string; at: number; color?: string } | null = null;
  if (frame >= c.bunchAt) burst = { text: "SCRUNCH!", at: c.bunchAt, color: colors.sun };
  else if (frame >= c.squeezeAt && frame < c.b7At) burst = { text: "SQUEEZE!", at: c.squeezeAt, color: colors.coralLight };
  else if (frame >= c.zapAt && frame < c.squeezeAt) burst = { text: "ZAP!", at: c.zapAt, color: colors.sun };

  return (
    <AbsoluteFill style={{ clipPath: `circle(${irisR}px at 540px 900px)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <Backdrop id="ft-bg" a={colors.skyPale} b={colors.skyLight} />
        <g transform={`translate(${H.x} ${H.y}) scale(${H.s})`}>
          <FingertipCrossSection frame={frame} nerve={nerve} zap={zapLive} vessel={vessel} vesselArrows={arrows} shrink={shrink} wrinkle={wrinkle} id="ft-main" />
        </g>
      </svg>
      {why && frame < c.zapAt && <Stopwatch x={860} y={520} t={frame - c.waterAt} />}
      {burst && <Burst text={burst.text} x={790} y={510} t={frame - burst.at} dur={40} size={62} color={burst.color} rotate={8} />}
      {/* where we are: a little hand with the fingertip circled */}
      <svg width={1} height={1} style={{ position: "absolute", left: 165, top: 500, overflow: "visible" }}>
        <defs>
          <clipPath id="ft-badge"><circle r={100} /></clipPath>
        </defs>
        <g transform={`scale(${sp(4, 12)})`}>
          <circle r={100} fill={colors.white} />
          <g clipPath="url(#ft-badge)">
            <g transform="translate(14 70) scale(0.36)">
              <WrinklyHand wrinkle={0.6} frame={frame} drips={false} />
              <circle cx={-48} cy={-300} r={64} fill="none" stroke={INK} strokeWidth={26} />
              <circle cx={-48} cy={-300} r={64} fill="none" stroke={colors.coral} strokeWidth={13} />
            </g>
          </g>
          <circle r={100} fill="none" stroke={INK} strokeWidth={8} />
        </g>
      </svg>
      {label && <Label text={label.text} at={LBL} to={toScreen(label.to)} t={frame - label.at} color={label.color} />}
      <Title text={title.text} color={title.color} t={frame - title.at} />
      <FernPiP mouth={mouth} />
    </AbsoluteFill>
  );
};

export type TreadCues = { tireAt: number; gripAt: number };

/** Beat 11: side by side, a wrinkly fingertip and a tyre tread in the rain (frame 0 = start). */
export const TreadPanel: React.FC<{ mouth: number; c: TreadCues }> = ({ mouth, c }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const irisR = interpolate(frame, [0, 10], [0, 1500], clampI);
  const left = spring({ frame: frame - 2, fps, config: { damping: 12 } });
  const right = frame >= c.tireAt ? spring({ frame: frame - c.tireAt, fps, config: { damping: 12 } }) : 0;
  const grip = frame >= c.gripAt ? spring({ frame: frame - c.gripAt, fps, config: { damping: 9 } }) : 0;
  const spray = interpolate(frame, [c.gripAt - 4, c.gripAt + 6], [0.35, 1], clampI);
  const card = (x: number, s: number, label: string, children: React.ReactNode) => (
    <g transform={`translate(${x} 700) scale(${Math.max(0.01, s)})`} opacity={s > 0.02 ? 1 : 0}>
      <rect x={-190} y={-300} width={380} height={600} rx={44} fill={colors.white} stroke={INK} strokeWidth={10} />
      {children}
      <rect x={-130} y={208} width={260} height={66} rx={33} fill={colors.sunLight} stroke={INK} strokeWidth={7} />
      <text x={0} y={256} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={42} fill={INK}>{label}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{ clipPath: `circle(${irisR}px at 540px 900px)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <Backdrop id="tread-bg" a={colors.sunLight} b={colors.sun} />
        {card(250, left, "FINGERTIP", (
          <g>
            <defs>
              <clipPath id="tread-left">
                <rect x={-185} y={-295} width={370} height={590} rx={40} />
              </clipPath>
            </defs>
            <g clipPath="url(#tread-left)">
              <rect x={-200} y={60} width={400} height={240} fill={colors.skyLight} />
              <path d="M -200 60 Q -100 44 0 60 T 200 60" fill="none" stroke={colors.white} strokeWidth={8} />
            </g>
            <g transform="translate(0 150) scale(2.0)">
              <WrinklyFinger len={190} w={100} wrinkle={1} frame={frame} stroke={5} />
            </g>
            {/* water squeezed out sideways through the grooves */}
            {[-1, 1].map((sd) =>
              [0, 1, 2].map((i) => {
                const t = (((frame * 1.2 + i * 8) % 24) + 24) % 24 / 24;
                return <circle key={`${sd}${i}`} cx={sd * (104 + t * 70)} cy={-120 + i * 46 - Math.sin(t * Math.PI) * 26} r={9 * spray} fill={colors.skyLight} stroke={INK} strokeWidth={4} opacity={1 - t * 0.7} />;
              }),
            )}
          </g>
        ))}
        {/* equals sign */}
        <g transform={`translate(490 700) scale(${Math.max(0.01, right)})`}>
          <rect x={-26} y={-28} width={52} height={18} rx={9} fill={colors.white} stroke={INK} strokeWidth={6} />
          <rect x={-26} y={6} width={52} height={18} rx={9} fill={colors.white} stroke={INK} strokeWidth={6} />
        </g>
        {card(730, right, "TIRE TREAD", (
          <g>
            <defs>
              <clipPath id="tread-right">
                <rect x={-185} y={-295} width={370} height={590} rx={40} />
              </clipPath>
            </defs>
            <g clipPath="url(#tread-right)">
              <rect x={-200} y={-295} width={400} height={590} fill={colors.skyPale} />
              <path d="M -200 -170 Q -150 -230 -60 -200 Q -20 -260 60 -220 Q 140 -250 200 -190 L 200 -295 L -200 -295 Z" fill={colors.skyLight} stroke={INK} strokeWidth={5} />
              <g transform="translate(0 180) scale(0.8)">
                <TireTread frame={frame} roll={frame * 6} spray={spray} id="tread-tire" />
              </g>
            </g>
          </g>
        ))}
      </svg>
      {grip > 0 && <Burst text="GRIP!" x={540} y={1110} t={frame - c.gripAt} dur={60} size={84} color={colors.coral} rotate={-6} />}
      <Title text="LIKE TIRE TREADS!" color={colors.skyLight} t={frame} />
      <FernPiP mouth={mouth} />
    </AbsoluteFill>
  );
};
