import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Fern } from "../../characters/Fern";
import { Burst } from "../../components/Burst";
import { MouthCrossSection, XS } from "../../props/MouthCrossSection";
import { colors, displayFont } from "../../theme";

const clampI = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const INK = colors.ink;

// Diagram head placement (screen px).
const H = { x: 450, y: 860, s: 1.35 };
type P = { x: number; y: number };
const toScreen = (p: P): P => ({ x: H.x + p.x * H.s, y: H.y + p.y * H.s });
const LABEL = { x: 760, y: 1312 };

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

/** A pill label with a leader line to a point on the diagram. */
const Label: React.FC<{ text: string; to: P; t: number; color?: string }> = ({ text, to, t, color = colors.white }) => {
  const s = interpolate(t, [0, 4, 7], [0.4, 1.08, 1], clampI);
  const tgt = toScreen(to);
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, t / 4) }}>
        <path d={`M ${LABEL.x - 60} ${LABEL.y - 30} L ${tgt.x} ${tgt.y}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
        <path d={`M ${LABEL.x - 60} ${LABEL.y - 30} L ${tgt.x} ${tgt.y}`} stroke={colors.white} strokeWidth={5} strokeLinecap="round" />
        <circle cx={tgt.x} cy={tgt.y} r={11} fill={colors.white} stroke={INK} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: LABEL.x - 200, width: 400, top: LABEL.y - 40, textAlign: "center", transform: `scale(${s})` }}>
        <span style={{ display: "inline-block", fontFamily: displayFont, fontWeight: 800, fontSize: 44, lineHeight: 1, padding: "14px 28px 8px", borderRadius: 999, background: color, color: INK, border: `7px solid ${INK}`, whiteSpace: "nowrap" }}>
          {text}
        </span>
      </div>
    </>
  );
};

export type WhyCues = { mode: "why"; coldAt: number; roofAt: number; squeezeAt: number; openAt: number; b8At: number; nerveAt: number; brainAt: number; painAt: number };
export type FixCues = { mode: "fix"; tongueAt: number; warmAt: number; slowAt: number };

/**
 * Brain-freeze cutaway (frame 0 = cutaway start). Mode "why" (beats 7-8): an icy
 * scoop on the roof of the mouth, the blood vessel squeezes then widens, then a
 * nerve lights up to the forehead and the little brain gets confused. Mode "fix"
 * (beat 12): the tongue presses up and warms the roof of the mouth.
 */
export const MouthCutaway: React.FC<{ mouth: number; cues: WhyCues | FixCues }> = ({ mouth, cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const irisR = interpolate(frame, [0, 10], [0, 1500], clampI);
  const sp = (at: number, damping = 11) => (frame >= at ? spring({ frame: frame - at, fps, config: { damping } }) : 0);

  let props: React.ComponentProps<typeof MouthCrossSection> = { frame };
  let title: { text: string; color: string; at: number } = { text: "", color: colors.white, at: 0 };
  let label: { text: string; to: P; at: number; color?: string } | null = null;
  let burst: { text: string; at: number; color?: string } | null = null;

  if (cues.mode === "why") {
    const c = cues;
    const cold = interpolate(frame, [c.coldAt - 4, c.coldAt + 8], [0, 1], clampI) * (1 - interpolate(frame, [c.b8At + 20, c.b8At + 40], [0, 0.6], clampI));
    const squeeze = interpolate(frame, [c.squeezeAt - 2, c.squeezeAt + 8], [0, 1], clampI);
    const open = sp(c.openAt, 7);
    const vessel = 1 - 0.68 * squeeze * (1 - Math.min(1, open)) + open * 0.95 - interpolate(frame, [c.b8At, c.b8At + 30], [0, 0.6], clampI);
    const arrows = frame >= c.openAt ? 1 - interpolate(frame, [c.openAt + 30, c.openAt + 40], [0, 1], clampI) : frame >= c.squeezeAt - 2 ? -squeeze : 0;
    props = {
      frame, cold, vessel, vesselArrows: arrows,
      nerve: interpolate(frame, [c.nerveAt - 2, c.nerveAt + 22], [0, 1], clampI),
      pain: sp(c.painAt, 9),
      confused: sp(c.brainAt, 10),
    };
    title = frame < c.b8At ? { text: "INSIDE YOUR MOUTH", color: colors.skyLight, at: 0 } : { text: "A PAIN MIX-UP!", color: colors.sun, at: c.b8At };
    if (frame >= c.painAt) label = { text: "FOREHEAD?!", to: XS.FOREHEAD, at: c.painAt, color: colors.sunLight };
    else if (frame >= c.nerveAt) label = { text: "NERVE", to: XS.NERVE_MID, at: c.nerveAt, color: colors.sunLight };
    else if (frame >= c.squeezeAt - 2) label = { text: "BLOOD VESSEL", to: XS.VESSEL, at: c.squeezeAt - 2, color: colors.coralLight };
    else if (frame >= c.roofAt) label = { text: "ROOF OF MOUTH", to: XS.PALATE, at: c.roofAt };
    if (frame >= c.openAt) burst = { text: "WHOOSH!", at: c.openAt, color: colors.coral };
    else if (frame >= c.squeezeAt) burst = { text: "SQUEEZE!", at: c.squeezeAt, color: colors.skyLight };
    else if (frame >= c.coldAt) burst = { text: "BRRR!", at: c.coldAt, color: colors.skyLight };
  } else {
    const c = cues;
    const warm = interpolate(frame, [c.warmAt - 4, c.warmAt + 14], [0, 1], clampI);
    props = {
      frame, tongueUp: interpolate(frame, [c.tongueAt - 2, c.tongueAt + 12], [0, 1], clampI), warm,
      cold: 0.55 * (1 - warm), vessel: 1.15 - 0.15 * warm,
    };
    title = { text: "HOW TO STOP IT", color: colors.leafLight, at: 0 };
    label = frame >= c.warmAt ? { text: "WARMS IT UP!", to: XS.PALATE, at: c.warmAt, color: colors.sunLight } : frame >= c.tongueAt ? { text: "TONGUE UP", to: XS.TONGUE, at: c.tongueAt, color: colors.coralLight } : null;
    if (frame >= c.slowAt) burst = { text: "SLOW DOWN!", at: c.slowAt, color: colors.leafLight };
  }

  return (
    <AbsoluteFill style={{ clipPath: `circle(${irisR}px at 540px 900px)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id={`mc-bg-${cues.mode}`} cx="0.5" cy="0.42" r="0.75">
            <stop offset="0" stopColor={cues.mode === "fix" ? colors.sunLight : colors.skyPale} />
            <stop offset="1" stopColor={cues.mode === "fix" ? colors.sun : colors.skyLight} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill={`url(#mc-bg-${cues.mode})`} />
        {Array.from({ length: 12 }).map((_, i) => (
          <circle key={i} cx={(i * 233) % 1080} cy={(i * 389) % 1920} r={16 + (i % 4) * 9} fill={colors.white} opacity={0.5} />
        ))}
        <g transform={`translate(${H.x} ${H.y}) scale(${H.s})`}>
          <MouthCrossSection {...props} id={`mc-${cues.mode}`} />
        </g>
      </svg>

      {burst && <Burst text={burst.text} x={345} y={505} t={frame - burst.at} dur={40} size={60} color={burst.color} rotate={-8} />}
      {label && <Label text={label.text} to={label.to} t={frame - label.at} color={label.color} />}
      {title.text && <Title text={title.text} color={title.color} t={frame - title.at} />}

      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
        <Fern x={135} y={1250} scale={0.55} facing="right" expression="happy" pose="explain" mouthOpen={mouth} autoYawn={false} shadow={false} />
      </div>
    </AbsoluteFill>
  );
};
