import React from "react";
import { cast } from "../characters/cast";
import { colors } from "../theme";

const INK = colors.ink;
const J = cast.jess;

/** Ear position (local px) of the profile head, for aiming sound waves at it. */
export const PROFILE_EAR = { x: -12, y: 8 };
/** Mouth position (local px). */
export const PROFILE_MOUTH = { x: 184, y: 96 };

const HEAD_PATH = `M -92 166 C -214 86 -206 -186 -22 -204 C 122 -214 196 -122 188 -40 L 214 30 Q 206 48 184 52
  L 189 76 Q 178 92 172 94 Q 186 106 181 122 Q 178 160 140 170 Q 92 178 52 174 L 58 330 L -74 330 Z`;

/**
 * Big side-profile diagram head of Jess (faces +x, head centre at 0,0, ~420px tall),
 * for science cutaways. `xray` 0..1 cross-fades to a friendly x-ray: translucent
 * blue head, a cute round skull (big sparkly eye sockets, smiling teeth) and a
 * glowing inner-ear spiral. `talk` 0..1 opens the mouth.
 */
export const ProfileHead: React.FC<{ xray?: number; talk?: number; earGlow?: number; frame?: number }> = ({ xray = 0, talk = 0, earGlow = 0, frame = 0 }) => {
  const n = 1 - xray;
  return (
    <g>
      {/* ---- normal head ---- */}
      <g opacity={n}>
        {/* pigtail puff at the back */}
        <g transform="translate(-196 -96)">
          {Array.from({ length: 9 }).map((_, i) => {
            const a = (i / 9) * Math.PI * 2;
            return <circle key={i} cx={Math.cos(a) * 52} cy={Math.sin(a) * 52} r={34} fill={J.hair} stroke={INK} strokeWidth={7} />;
          })}
          <circle r={56} fill={J.hair} />
          <circle cx={-14} cy={-16} r={14} fill={J.hairShade} />
        </g>
        <rect x={-162} y={-118} width={36} height={46} rx={12} fill={colors.sun} stroke={INK} strokeWidth={6} transform="rotate(-20 -144 -95)" />
        <path d={HEAD_PATH} fill={J.skin} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {/* hair cap */}
        <path d="M 150 -120 C 120 -196 -10 -230 -120 -170 C -200 -120 -210 -10 -150 70 C -120 40 -100 0 -84 -30 C -40 -60 30 -80 80 -96 C 110 -104 140 -100 168 -84 Z"
          fill={J.hair} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d="M 168 -84 Q 150 -60 120 -64 Q 140 -40 100 -38" fill={J.hair} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -60 -160 Q 10 -190 90 -160" fill="none" stroke={J.hairShade} strokeWidth={10} strokeLinecap="round" />
        {/* star clip */}
        <g transform="translate(60 -128) rotate(12)">
          <polygon points="0,-22 6,-7 22,-7 9,3 14,19 0,9 -14,19 -9,3 -22,-7 -6,-7" fill={colors.coral} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
        {/* ear */}
        <ellipse cx={PROFILE_EAR.x} cy={PROFILE_EAR.y} rx={34} ry={50} fill={J.skin} stroke={INK} strokeWidth={7} />
        <path d={`M ${PROFILE_EAR.x + 12} ${PROFILE_EAR.y - 26} Q ${PROFILE_EAR.x - 18} ${PROFILE_EAR.y - 22} ${PROFILE_EAR.x - 12} ${PROFILE_EAR.y + 10} Q ${PROFILE_EAR.x - 4} ${PROFILE_EAR.y + 26} ${PROFILE_EAR.x + 10} ${PROFILE_EAR.y + 20}`}
          fill="none" stroke={J.skinShade} strokeWidth={7} strokeLinecap="round" />
        {earGlow > 0 && <ellipse cx={PROFILE_EAR.x} cy={PROFILE_EAR.y} rx={58} ry={74} fill="none" stroke={colors.sun} strokeWidth={10} opacity={earGlow} />}
        {/* eye, brow, blush */}
        <ellipse cx={128} cy={-34} rx={15} ry={22} fill={INK} />
        <circle cx={133} cy={-42} r={6} fill={colors.white} />
        <path d="M 112 -60 L 104 -72 M 122 -60 L 118 -74" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <path d="M 104 -78 Q 128 -92 154 -80" fill="none" stroke={J.hair} strokeWidth={9} strokeLinecap="round" />
        <ellipse cx={112} cy={30} rx={28} ry={14} fill={colors.coral} opacity={0.35} />
        {/* mouth */}
        {talk > 0.05 ? (
          <ellipse cx={170} cy={94} rx={12 + talk * 4} ry={6 + talk * 16} fill="#7c2a22" stroke={INK} strokeWidth={5} />
        ) : (
          <path d="M 160 92 Q 170 98 178 92" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        )}
      </g>

      {/* ---- x-ray ---- */}
      {xray > 0 && (
        <g opacity={xray}>
          <path d={HEAD_PATH} fill={colors.skyDeep} fillOpacity={0.45} stroke={colors.skyLight} strokeWidth={8} strokeLinejoin="round" />
          <path d={HEAD_PATH} fill="none" stroke={colors.white} strokeWidth={3} opacity={0.5} transform="translate(0 0) scale(0.97)" />
          {/* spine */}
          {[200, 250, 300].map((y) => (
            <rect key={y} x={-30} y={y} width={56} height={38} rx={14} fill={colors.skyPale} stroke={INK} strokeWidth={5} />
          ))}
          {/* cranium */}
          <path d="M -30 150 C -160 110 -170 -150 -10 -168 C 120 -178 172 -96 166 -20 L 172 40 Q 150 54 132 58 L 40 70 Q 10 110 -30 150 Z"
            fill={colors.skyPale} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M -80 -120 Q -20 -150 50 -140" fill="none" stroke={colors.white} strokeWidth={10} strokeLinecap="round" />
          {/* big friendly eye socket with sparkles */}
          <ellipse cx={108} cy={-30} rx={38} ry={42} fill={colors.inkSoft} stroke={INK} strokeWidth={6} />
          <circle cx={118} cy={-44} r={11} fill={colors.white} />
          <circle cx={98} cy={-18} r={5} fill={colors.white} />
          {/* nose (little heart) */}
          <path d="M 156 26 C 146 16 150 6 158 10 C 164 4 172 12 164 22 Z" fill={colors.inkSoft} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {/* upper teeth */}
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={112 + i * 16} y={58} width={15} height={20} rx={6} fill={colors.white} stroke={INK} strokeWidth={4} />
          ))}
          {/* jaw (smiling) */}
          <path d="M 20 70 Q 30 150 120 150 Q 168 148 178 108 L 176 92 Q 150 100 110 98 Q 70 96 52 76 Z" fill={colors.skyPale} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={110 + i * 16} y={84} width={15} height={17} rx={6} fill={colors.white} stroke={INK} strokeWidth={4} />
          ))}
          <path d="M 118 120 Q 140 128 160 118" fill="none" stroke={colors.skyLight} strokeWidth={6} strokeLinecap="round" />
          {/* inner ear (cochlea spiral) */}
          <g transform={`translate(${PROFILE_EAR.x} ${PROFILE_EAR.y})`}>
            <circle r={44 + earGlow * 10} fill={colors.sun} opacity={0.25 + 0.35 * earGlow} />
            <path d="M 0 0 m -4 0 a 4 4 0 1 1 8 0 a 9 9 0 1 1 -18 0 a 15 15 0 1 1 30 0 a 21 21 0 1 1 -42 0"
              fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
            <path d="M 0 0 m -4 0 a 4 4 0 1 1 8 0 a 9 9 0 1 1 -18 0 a 15 15 0 1 1 30 0 a 21 21 0 1 1 -42 0"
              fill="none" stroke={colors.sun} strokeWidth={5} strokeLinecap="round" transform={`rotate(${Math.sin(frame * 0.3) * 4})`} />
          </g>
        </g>
      )}
    </g>
  );
};
