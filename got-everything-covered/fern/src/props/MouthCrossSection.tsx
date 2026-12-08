import React from "react";
import { colors } from "../theme";
import { MOUTH_DARK, TONGUE } from "../characters/cast";

const INK = colors.ink;
const SKIN = "#ffd6b5";
const SKIN_SHADE = "#f2b48c";
const st = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };

// Local px: head centre ~ (0, 0), facing right; ~620 x 760 overall.
/** Anchor points (local px) for labels and effects. */
export const XS = {
  PALATE: { x: 165, y: 84 },
  VESSEL: { x: 120, y: 86 },
  COLD: { x: 186, y: 126 },
  FOREHEAD: { x: 236, y: -182 },
  BRAIN: { x: -10, y: -190 },
  NERVE_MID: { x: 205, y: -50 },
  TONGUE: { x: 150, y: 160 },
};

const HEAD = `M -170 400 C -190 250 -300 150 -290 -40 C -280 -260 -120 -360 40 -350 C 180 -340 252 -250 256 -130 L 262 -64
  C 300 -24 334 22 326 52 C 316 70 296 76 282 82 L 292 116 C 298 134 286 144 276 146 L 290 170 C 292 196 276 210 262 214
  C 272 262 240 300 180 304 C 120 310 60 302 44 330 L 44 400 Z`;
const NERVE = "M 150 80 C 176 24 198 -14 205 -56 C 212 -104 226 -140 236 -180";

const bezPt = (t: number) => {
  // sample NERVE (two cubic segments) at t in 0..1
  const segs = [
    [{ x: 150, y: 80 }, { x: 176, y: 24 }, { x: 198, y: -14 }, { x: 205, y: -56 }],
    [{ x: 205, y: -56 }, { x: 212, y: -104 }, { x: 226, y: -140 }, { x: 236, y: -180 }],
  ];
  const k = Math.min(1, Math.floor(t * 2));
  const u = Math.min(1, t * 2 - k);
  const s = segs[k];
  const a = (1 - u) ** 3, b = 3 * (1 - u) ** 2 * u, c = 3 * (1 - u) * u * u, d = u ** 3;
  return { x: a * s[0].x + b * s[1].x + c * s[2].x + d * s[3].x, y: a * s[0].y + b * s[1].y + c * s[2].y + d * s[3].y };
};

const Snowflake: React.FC<{ x: number; y: number; r: number; rot: number }> = ({ x, y, r, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 20})`}>
    {[0, 60, 120].map((d) => (
      <path key={d} transform={`rotate(${d})`} d="M 0 -20 L 0 20 M -6 -14 L 0 -9 L 6 -14 M -6 14 L 0 9 L 6 14" fill="none" stroke={colors.white} strokeWidth={5} strokeLinecap="round" />
    ))}
  </g>
);

/**
 * Friendly cartoon side-profile head, cut away to show the mouth and a little brain.
 * - `cold` 0..1: an icy scoop pressed against the roof of the mouth (frost waves)
 * - `vessel`: blood-vessel width multiplier (1 normal, <1 squeezed, >1 widened)
 * - `vesselArrows`: -1 squeeze arrows, +1 widen arrows, 0 none (fades by magnitude)
 * - `nerve` 0..1: the nerve lights up from the palate to the forehead
 * - `pain` 0..1: forehead pain burst; `confused` 0..1: brain looks puzzled with a "?"
 * - `tongueUp` 0..1: tongue presses up against the roof; `warm` 0..1: warm glow + heat waves
 */
export const MouthCrossSection: React.FC<{
  frame: number; cold?: number; vessel?: number; vesselArrows?: number; nerve?: number; pain?: number; confused?: number;
  tongueUp?: number; warm?: number; id?: string;
}> = ({ frame, cold = 0, vessel = 1, vesselArrows = 0, nerve = 0, pain = 0, confused = 0, tongueUp = 0, warm = 0, id = "xs" }) => {
  const tu = Math.max(0, Math.min(1, tongueUp));
  const tTop = 148 - 44 * tu;
  const tongue = `M 258 192 Q 226 ${tTop + 2} 160 ${tTop} Q 92 ${tTop + 2} 70 ${190 - 20 * tu} L 70 232 Q 150 232 258 198 Z`;
  const vw = 24 * vessel;
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.5);
  const lit = Math.max(0, Math.min(1, nerve));
  // nerve sparks travelling up while lit
  const sparks = lit > 0 ? [0, 1, 2].map((i) => ((frame / 22 + i / 3) % 1) * lit) : [];
  return (
    <g>
      <defs>
        <clipPath id={`${id}-head`}>
          <path d={HEAD} />
        </clipPath>
        <radialGradient id={`${id}-warm`}>
          <stop offset="0" stopColor={colors.sun} stopOpacity={0.95} />
          <stop offset="0.55" stopColor={colors.coral} stopOpacity={0.45} />
          <stop offset="1" stopColor={colors.coral} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-cold`}>
          <stop offset="0" stopColor={colors.white} stopOpacity={0.95} />
          <stop offset="0.5" stopColor={colors.skyLight} stopOpacity={0.6} />
          <stop offset="1" stopColor={colors.sky} stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* head */}
      <path d={HEAD} fill={SKIN} {...st} strokeWidth={9} />
      <g clipPath={`url(#${id}-head)`}>
        {/* cut-away interior tint */}
        <path d="M -230 -40 C -220 -250 -100 -320 40 -312 C 160 -300 222 -230 226 -130 L 232 -40 L 248 60 L 252 260 L 30 330 L -150 330 C -170 220 -236 140 -230 -40 Z" fill="#ffe6d2" opacity={0.9} />
        {/* palate band (roof of the mouth) */}
        <path d="M 268 132 Q 175 88 70 110 L 64 78 Q 175 54 264 100 Z" fill={colors.coralLight} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {/* mouth cavity + throat */}
        <path d="M 268 132 Q 175 90 70 110 Q 30 120 26 170 L 26 340 L 70 340 L 70 232 Q 150 232 258 198 Z" fill={MOUTH_DARK} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {/* tongue */}
        <path d={tongue} fill={TONGUE} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M 120 ${tTop + 18} Q 160 ${tTop + 10} 200 ${tTop + 20}`} fill="none" stroke={colors.coralDeep} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
        {/* teeth */}
        <rect x={244} y={118} width={20} height={20} rx={5} fill={colors.white} stroke={INK} strokeWidth={4} />
        <rect x={240} y={180} width={20} height={18} rx={5} fill={colors.white} stroke={INK} strokeWidth={4} />
        {/* warm glow from the tongue */}
        {warm > 0 && (
          <g opacity={warm}>
            <circle cx={170} cy={100} r={150 + pulse * 10} fill={`url(#${id}-warm)`} />
          </g>
        )}
        {/* blood vessel along the roof */}
        <path d="M 252 106 Q 170 72 72 92" fill="none" stroke={INK} strokeWidth={vw + 10} strokeLinecap="round" />
        <path d="M 252 106 Q 170 72 72 92" fill="none" stroke={colors.coralDeep} strokeWidth={vw} strokeLinecap="round" />
        <path d="M 236 98 Q 170 72 90 88" fill="none" stroke={colors.coralLight} strokeWidth={Math.max(2, vw * 0.3)} strokeLinecap="round" strokeDasharray="8 14" strokeDashoffset={-frame * 4} />
        {/* the icy scoop pressed on the roof */}
        {cold > 0 && (
          <g opacity={Math.min(1, cold * 1.5)}>
            <circle cx={XS.COLD.x} cy={XS.COLD.y} r={110 * cold} fill={`url(#${id}-cold)`} />
            <path d="M 150 140 Q 140 110 166 100 Q 186 86 210 100 Q 232 112 222 140 Q 200 154 176 150 Q 156 152 150 140 Z" fill={colors.skyPale} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d="M 166 112 Q 180 104 196 110" fill="none" stroke={colors.white} strokeWidth={6} strokeLinecap="round" />
            <Snowflake x={210} y={74 - (frame % 30)} r={11} rot={frame * 4} />
            <Snowflake x={140} y={86 - ((frame + 15) % 30)} r={9} rot={-frame * 4} />
          </g>
        )}
        {/* the brain */}
        <g transform={`translate(${XS.BRAIN.x} ${XS.BRAIN.y})`}>
          <path d="M -160 20 C -176 -50 -120 -104 -60 -100 C -30 -128 40 -128 70 -100 C 130 -104 170 -50 156 10 C 166 60 120 96 70 88 C 30 108 -40 108 -76 86 C -130 96 -170 66 -160 20 Z"
            fill={colors.coralLight} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M -110 -50 Q -80 -30 -100 0 M -40 -90 Q -20 -60 -50 -40 M 40 -96 Q 30 -70 60 -56 M 110 -40 Q 80 -20 100 10 M -120 40 Q -90 30 -70 50 M 90 60 Q 70 40 40 56"
            fill="none" stroke={colors.coralDeep} strokeWidth={6} strokeLinecap="round" />
          {/* face */}
          <circle cx={-26} cy={-6} r={9} fill={INK} />
          <circle cx={30} cy={-6} r={9} fill={INK} />
          <circle cx={-23} cy={-9} r={3} fill={colors.white} />
          <circle cx={33} cy={-9} r={3} fill={colors.white} />
          {confused > 0.5 ? (
            <>
              <path d="M -40 -30 L -12 -24 M 18 -34 Q 32 -42 46 -32" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
              <path d="M -16 30 Q -8 22 0 30 Q 8 38 16 28" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            </>
          ) : (
            <path d="M -14 22 Q 2 34 18 22" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          )}
        </g>
        {/* nerve: palate -> forehead (+ a branch into the brain) */}
        <path d={NERVE} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" opacity={0.5} />
        <path d={NERVE} fill="none" stroke={colors.sunLight} strokeWidth={7} strokeLinecap="round" />
        {lit > 0 && (
          <>
            <path d={NERVE} fill="none" stroke={colors.sun} strokeWidth={26} strokeLinecap="round" opacity={0.35 + 0.25 * pulse} pathLength={1} strokeDasharray={`${lit} 1`} />
            <path d={NERVE} fill="none" stroke={colors.white} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${lit} 1`} />
            {sparks.map((t, i) => {
              const p = bezPt(t);
              return <circle key={i} cx={p.x} cy={p.y} r={11} fill={colors.white} stroke={colors.sunDeep} strokeWidth={4} />;
            })}
          </>
        )}
        {/* heat waves rising off the tongue */}
        {warm > 0 &&
          [0, 1, 2].map((i) => {
            const t = ((frame / 30 + i / 3) % 1 + 1) % 1;
            const x = 130 + i * 40;
            const y = 210 - t * 70;
            return (
              <path key={i} d={`M ${x} ${y} q 8 -10 0 -20 q -8 -10 0 -20`} fill="none" stroke={colors.sun} strokeWidth={7} strokeLinecap="round" opacity={warm * Math.sin(t * Math.PI)} />
            );
          })}
      </g>
      {/* ear, eye, brow, hair (outside detail) */}
      <ellipse cx={-120} cy={-10} rx={36} ry={52} fill={SKIN} {...st} />
      <path d="M -126 -34 Q -100 -10 -124 18" fill="none" stroke={SKIN_SHADE} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={186} cy={-92} rx={22} ry={28} fill={colors.white} stroke={INK} strokeWidth={6} />
      <circle cx={196} cy={-90} r={12} fill={colors.skyDeep} />
      <circle cx={198} cy={-90} r={6} fill={INK} />
      <circle cx={201} cy={-95} r={3} fill={colors.white} />
      <path d={pain > 0.3 ? "M 156 -138 L 216 -122" : "M 158 -132 Q 186 -146 214 -132"} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M -288 -60 C -304 -244 -140 -368 40 -360 C 172 -352 246 -278 260 -196 C 230 -258 150 -318 40 -322 C -100 -326 -244 -232 -262 -60 Z"
        fill={colors.inkSoft} {...st} />
      <ellipse cx={256} cy={20} rx={22} ry={12} fill={colors.coral} opacity={0.45} />
      {/* forehead pain burst */}
      {pain > 0 && (
        <g transform={`translate(${XS.FOREHEAD.x + 30} ${XS.FOREHEAD.y - 6}) scale(${pain * (0.9 + 0.12 * pulse)})`}>
          <polygon points={Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const r = i % 2 ? 34 : 70;
            return `${Math.cos(a) * r},${Math.sin(a) * r}`;
          }).join(" ")} fill={colors.sun} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <polygon points={Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2 + 0.2;
            const r = i % 2 ? 18 : 40;
            return `${Math.cos(a) * r},${Math.sin(a) * r}`;
          }).join(" ")} fill={colors.coral} />
        </g>
      )}
      {/* vessel arrows: in = squeeze, out = widen */}
      {vesselArrows !== 0 &&
        [-1, 1].map((sd) => {
          const out = vesselArrows > 0;
          const y0 = XS.VESSEL.y + sd * (vw / 2 + 30);
          const dir = out ? sd : -sd;
          return (
            <g key={sd} transform={`translate(${XS.VESSEL.x + 20} ${y0}) rotate(${dir > 0 ? 90 : -90})`} opacity={Math.min(1, Math.abs(vesselArrows))}>
              <path d="M -18 0 L 10 0" stroke={INK} strokeWidth={16} strokeLinecap="round" />
              <path d="M 4 -18 L 26 0 L 4 18 Z" fill={colors.white} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <path d="M -18 0 L 8 0" stroke={colors.white} strokeWidth={7} strokeLinecap="round" />
            </g>
          );
        })}
      {/* "?" over the confused brain */}
      {confused > 0 && (
        <g transform={`translate(-215 ${-330 + Math.sin(frame * 0.2) * 6}) scale(${confused}) rotate(${Math.sin(frame * 0.15) * 8})`}>
          <circle r={56} fill={colors.white} {...st} />
          <text x={0} y={30} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={84} fill={colors.coral} stroke={INK} strokeWidth={5} paintOrder="stroke fill">?</text>
        </g>
      )}
    </g>
  );
};
