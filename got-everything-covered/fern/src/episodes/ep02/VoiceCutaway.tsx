import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Fern } from "../../characters/Fern";
import { ProfileHead, PROFILE_EAR, PROFILE_MOUTH } from "../../props/XrayHead";
import { colors, displayFont } from "../../theme";

const clampI = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const INK = colors.ink;

type P = { x: number; y: number };
type Seg = [P, P, P, P];

const bez = (s: Seg, t: number): P => {
  const u = 1 - t;
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return { x: a * s[0].x + b * s[1].x + c * s[2].x + d * s[3].x, y: a * s[0].y + b * s[1].y + c * s[2].y + d * s[3].y };
};
const along = (segs: Seg[], u: number) => {
  const k = Math.min(segs.length - 1, Math.floor(u * segs.length));
  const t = u * segs.length - k;
  const p = bez(segs[k], Math.min(1, t));
  const q = bez(segs[k], Math.min(1, t + 0.01));
  return { p, ang: Math.atan2(q.y - p.y, q.x - p.x) };
};

// Diagram head (screen px).
const H = { x: 440, y: 860, s: 1.4 };
const toScreen = (p: P): P => ({ x: H.x + p.x * H.s, y: H.y + p.y * H.s });
const MOUTH = toScreen(PROFILE_MOUTH);
const EAR = toScreen(PROFILE_EAR);
const ARROW_TIP = toScreen({ x: PROFILE_EAR.x - 6, y: PROFILE_EAR.y - 26 });

/** Air route (head-local px): out of the mouth, up and around over the head, down to the ear. */
const AIR: Seg[] = (
  [
    [{ x: 212, y: 96 }, { x: 320, y: 96 }, { x: 352, y: -150 }, { x: 240, y: -252 }],
    [{ x: 240, y: -252 }, { x: 150, y: -334 }, { x: -40, y: -344 }, { x: -110, y: -252 }],
    [{ x: -110, y: -252 }, { x: -160, y: -180 }, { x: -100, y: -60 }, { x: PROFILE_EAR.x - 6, y: PROFILE_EAR.y - 26 }],
  ] as Seg[]
).map((seg) => seg.map(toScreen) as Seg);
/** Bone route: from the mouth back along the jaw to the inner ear. */
const BONE: P[] = [PROFILE_MOUTH, { x: 100, y: 118 }, { x: 30, y: 70 }, PROFILE_EAR].map(toScreen);

const polyAlong = (pts: P[], n: number): P[] => {
  const lens = pts.slice(1).map((p, i) => Math.hypot(p.x - pts[i].x, p.y - pts[i].y));
  const tot = lens.reduce((a, b) => a + b, 0);
  return Array.from({ length: n + 1 }, (_, j) => {
    let d = (j / n) * tot;
    let i = 0;
    while (i < lens.length - 1 && d > lens[i]) d -= lens[i++];
    const t = Math.min(1, d / lens[i]);
    return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * t, y: pts[i].y + (pts[i + 1].y - pts[i].y) * t };
  });
};

const Title: React.FC<{ text: string; color: string; t: number }> = ({ text, color, t }) => {
  const s = interpolate(t, [0, 4, 8], [0.5, 1.1, 1], clampI);
  return (
    <div style={{ position: "absolute", top: 262, left: 0, width: 1000, textAlign: "center", transform: `scale(${s})` }}>
      <span style={{ display: "inline-block", fontFamily: displayFont, fontWeight: 800, fontSize: 62, lineHeight: 1, padding: "18px 40px 10px", borderRadius: 999, background: color, color: INK, border: `8px solid ${INK}`, boxShadow: `0 8px 0 rgba(13,42,68,0.35)` }}>
        {text}
      </span>
    </div>
  );
};

const Listener: React.FC<{ x: number; y: number; c: string; s: number; frame: number; i: number }> = ({ x, y, c, s, frame, i }) => (
  <g transform={`translate(${x} ${y + Math.sin(frame * 0.25 + i) * 5}) scale(${s})`}>
    <circle cx={-44} cy={0} r={14} fill={c} stroke={INK} strokeWidth={6} />
    <circle cx={44} cy={0} r={14} fill={c} stroke={INK} strokeWidth={6} />
    <circle r={50} fill={c} stroke={INK} strokeWidth={7} />
    <circle cx={-16} cy={-6} r={6} fill={INK} />
    <circle cx={16} cy={-6} r={6} fill={INK} />
    <path d="M -12 14 Q 0 24 12 14" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/**
 * Beats 8-9 cutaway (frame 0 = beat 8 start). Beat 8: sound waves leave the
 * mouth, loop round through the air to the ear (and reach other listeners).
 * Beat 9 (from `boneAt`): the head turns into a friendly x-ray; low wavy lines
 * vibrate through the jaw/skull to the inner ear; "deeper + richer", "only you".
 */
export const VoiceCutaway: React.FC<{
  mouth: number; twoWaysAt: number; airAt: number; everyoneAt: number; boneAt: number; deeperAt: number; onlyAt: number; inAt?: number;
}> = ({ mouth, twoWaysAt, airAt, everyoneAt, boneAt, deeperAt, onlyAt, inAt = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - inAt;
  if (t < 0) return null;
  const irisR = interpolate(t, [0, 10], [0, 1500], clampI);
  const xray = interpolate(frame, [boneAt - 4, boneAt + 10], [0, 1], clampI);
  const air = interpolate(frame, [airAt - 4, airAt + 6], [0, 1], clampI) * (1 - interpolate(frame, [boneAt - 6, boneAt + 4], [0, 1], clampI) * 0.85);
  const talking = frame < boneAt + 140 ? Math.abs(Math.sin(frame * 0.45)) * 0.9 : 0;
  const crowd = frame >= everyoneAt ? spring({ frame: frame - everyoneAt, fps, config: { damping: 11 } }) : 0;
  const hum = xray > 0.5 ? 1 : 0;
  const jx = hum * Math.sin(frame * 2.3) * 2;
  const jy = hum * Math.cos(frame * 1.9) * 1.5;
  const earGlowAir = air > 0.5 ? 0.5 + 0.5 * Math.sin(frame * 0.4) : 0;
  const onlyP = frame >= onlyAt ? spring({ frame: frame - onlyAt, fps, config: { damping: 10 } }) : 0;
  const earGlow = Math.max(earGlowAir * (1 - xray), xray * (0.6 + 0.4 * Math.sin(frame * 0.5)), onlyP);
  const deeperP = frame >= deeperAt ? spring({ frame: frame - deeperAt, fps, config: { damping: 11 } }) * (1 - interpolate(frame, [onlyAt - 4, onlyAt + 2], [0, 1], clampI)) : 0;

  // packets travelling the air route
  const packets = Array.from({ length: 5 }, (_, i) => ((frame - airAt) / 70 + i / 5) % 1).filter(() => frame >= airAt);
  // bone wave lines
  const bonePts = polyAlong(BONE, 60);
  const boneLine = (off: number, amp: number) =>
    bonePts
      .map((p, j) => {
        const q = bonePts[Math.min(bonePts.length - 1, j + 1)];
        const pr = bonePts[Math.max(0, j - 1)];
        const ang = Math.atan2(q.y - pr.y, q.x - pr.x);
        const w = Math.sin(j * 0.42 + frame * 0.5) * amp + off;
        return `${j ? "L" : "M"} ${p.x - Math.sin(ang) * w} ${p.y + Math.cos(ang) * w}`;
      })
      .join(" ");

  return (
    <AbsoluteFill style={{ clipPath: `circle(${irisR}px at 560px 860px)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="vc-bg" cx="0.5" cy="0.42" r="0.75">
            <stop offset="0" stopColor={colors.skyPale} />
            <stop offset="1" stopColor={colors.skyLight} />
          </radialGradient>
          <radialGradient id="vc-xray" cx="0.45" cy="0.42" r="0.7">
            <stop offset="0" stopColor={colors.inkSoft} />
            <stop offset="1" stopColor={INK} />
          </radialGradient>
          <pattern id="vc-grid" width={60} height={60} patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 L 0 60" fill="none" stroke={colors.skyLight} strokeWidth={2} opacity={0.18} />
          </pattern>
        </defs>
        <rect width={1080} height={1920} fill="url(#vc-bg)" />
        {Array.from({ length: 12 }).map((_, i) => (
          <circle key={i} cx={(i * 233) % 1080} cy={(i * 389) % 1920} r={16 + (i % 4) * 9} fill={colors.white} opacity={0.5} />
        ))}
        <g opacity={xray}>
          <rect width={1080} height={1920} fill="url(#vc-xray)" />
          <rect width={1080} height={1920} fill="url(#vc-grid)" />
        </g>

        {/* listeners (everyone else hears the air version) */}
        {crowd > 0 && (
          <g opacity={1 - xray}>
            <Listener x={860} y={1140} c={colors.sun} s={crowd * 0.9} frame={frame} i={0} />
            <Listener x={750} y={1250} c={colors.coralLight} s={crowd * 0.8} frame={frame} i={1} />
          </g>
        )}

        {/* air route */}
        {air > 0 && (
          <g opacity={air}>
            <path d={AIR.map((s, i) => `${i ? "" : `M ${s[0].x} ${s[0].y}`} C ${s[1].x} ${s[1].y} ${s[2].x} ${s[2].y} ${s[3].x} ${s[3].y}`).join(" ")}
              fill="none" stroke={colors.skyDeep} strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" />
            {/* arrowhead at the ear */}
            <g transform={`translate(${ARROW_TIP.x} ${ARROW_TIP.y}) rotate(70)`}>
              <path d="M 0 0 L -26 -16 L -20 0 L -26 16 Z" fill={colors.skyDeep} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            </g>
            {/* rings spreading out of the mouth toward the room */}
            {[0, 1, 2, 3].map((i) => {
              const r = 40 + (((frame - airAt) * 4 + i * 50) % 200 + 200) % 200;
              return (
                <path key={i} d={`M ${MOUTH.x + 24 + r * Math.cos(-0.6)} ${MOUTH.y + r * Math.sin(-0.6)} A ${r} ${r} 0 0 1 ${MOUTH.x + 24 + r * Math.cos(0.6)} ${MOUTH.y + r * Math.sin(0.6)}`}
                  fill="none" stroke={colors.sky} strokeWidth={10} strokeLinecap="round" opacity={(1 - (r - 40) / 200) * 0.9} />
              );
            })}
            {packets.map((u, i) => {
              const { p, ang } = along(AIR, u);
              return (
                <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${(ang * 180) / Math.PI})`} opacity={u < 0.08 ? u / 0.08 : u > 0.94 ? (1 - u) / 0.06 : 1}>
                  {[0, 1, 2].map((k) => (
                    <path key={k} d={`M ${-k * 13} -22 Q ${10 - k * 13} 0 ${-k * 13} 22`} fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
                  ))}
                  {[0, 1, 2].map((k) => (
                    <path key={`c${k}`} d={`M ${-k * 13} -22 Q ${10 - k * 13} 0 ${-k * 13} 22`} fill="none" stroke={colors.sky} strokeWidth={6} strokeLinecap="round" />
                  ))}
                </g>
              );
            })}
          </g>
        )}

        {/* the head */}
        <g transform={`translate(${H.x + jx} ${H.y + jy}) scale(${H.s})`}>
          <ProfileHead xray={xray} talk={talking} earGlow={earGlow} frame={frame} />
        </g>

        {/* bone conduction: low, wide waves through the jaw to the inner ear */}
        {xray > 0.3 && (
          <g opacity={interpolate(xray, [0.3, 1], [0, 1], clampI)}>
            {[-16, 0, 16].map((off, i) => (
              <g key={i}>
                <path d={boneLine(off, 13)} fill="none" stroke={colors.sun} strokeWidth={20} strokeLinecap="round" opacity={0.25} />
                <path d={boneLine(off, 13)} fill="none" stroke={i === 1 ? colors.coral : colors.sun} strokeWidth={7} strokeLinecap="round" />
              </g>
            ))}
          </g>
        )}

        {/* "deeper + richer" badge */}
        {deeperP > 0.01 && (
          <g transform={`translate(770 1225) scale(${deeperP})`}>
            <rect x={-170} y={-90} width={340} height={180} rx={36} fill={colors.white} stroke={INK} strokeWidth={8} />
            <path d={Array.from({ length: 41 }, (_, i) => `${i ? "L" : "M"} ${-130 + i * 6.5} ${-24 + Math.sin(i * 0.32 + frame * 0.35) * 26}`).join(" ")} fill="none" stroke={colors.coral} strokeWidth={10} strokeLinecap="round" />
            <text x={0} y={62} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={40} fill={INK}>DEEPER + RICHER</text>
          </g>
        )}
        {/* "only you" pointer to the ear */}
        {onlyP > 0.01 && (
          <g transform={`translate(770 1225) scale(${onlyP})`}>
            <rect x={-170} y={-60} width={340} height={120} rx={60} fill={colors.sun} stroke={INK} strokeWidth={8} />
            <text x={0} y={18} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={52} fill={INK}>ONLY YOU!</text>
          </g>
        )}
      </svg>

      {frame >= twoWaysAt && frame < airAt && <Title text="2 WAYS TO YOUR EARS" color={colors.white} t={frame - twoWaysAt} />}
      {frame >= airAt && frame < boneAt && <Title text="1. THROUGH THE AIR" color={colors.skyLight} t={frame - airAt} />}
      {frame >= boneAt && <Title text="2. THROUGH YOUR BONES" color={colors.sun} t={frame - boneAt} />}

      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
        <Fern x={135} y={1250} scale={0.55} facing="right" expression="happy" pose="explain" mouthOpen={mouth} autoYawn={false} shadow={false} />
      </div>
    </AbsoluteFill>
  );
};
