import React from "react";
import { interpolate } from "remotion";
import { ink } from "../../../../kit/palette";
import { titleFont } from "../../../../kit/fonts";
import { Envelope } from "./Bits";

/** A banded bundle of franc notes, centred at (x, y), about 170 x 74 at scale 1. */
export const NoteBundle: React.FC<{ x: number; y: number; rotateDeg?: number; scale?: number }> = ({ x, y, rotateDeg = 0, scale = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${scale})`}>
    <rect x={-85 + 6} y={-37 + 7} width={170} height={74} rx={5} fill={ink.outline} />
    {[10, 5, 0].map((o) => (
      <rect key={o} x={-85 + o * 0.6} y={-37 - o} width={170} height={74} rx={5} fill={o ? ink.khaki : ink.paper} stroke={ink.outline} strokeWidth={5} />
    ))}
    <rect x={-85} y={-37} width={170} height={74} rx={5} fill="url(#ht-khaki)" opacity={0.45} />
    <rect x={-75} y={-28} width={150} height={56} rx={3} fill="none" stroke={ink.khaki} strokeWidth={3} />
    <circle cx={-46} cy={0} r={18} fill="none" stroke={ink.outline} strokeWidth={3} />
    <text x={-46} y={9} textAnchor="middle" fontFamily={titleFont} fontSize={26} fill={ink.outline}>
      F
    </text>
    <rect x={-12} y={-40} width={30} height={80} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
    <circle cx={50} cy={0} r={13} fill={ink.khaki} opacity={0.6} />
  </g>
);

/** Inside-the-case slots for the dropped bundles, case-local: [x, y, rotate]. */
const SLOTS: [number, number, number][] = [
  [-150, -300, -6],
  [10, -305, 4],
  [160, -296, -3],
  [-80, -336, 8],
  [90, -342, -7],
  [-10, -372, 3],
];

/**
 * A brick leather briefcase stuffed with banknotes, front view from slightly above. (x, y) is
 * the bottom centre. `dropAt` gives the beat-local frame each bundle falls in; `envelopeAt`
 * drops a bribe envelope on top; `shutAt` snaps the lid shut (about 4 frames), after which a
 * few note corners still poke out of the seam.
 */
export const Briefcase: React.FC<{ f: number; x: number; y: number; scale?: number; dropAt: number[]; envelopeAt: number; shutAt: number }> = ({
  f,
  x,
  y,
  scale = 1,
  dropAt,
  envelopeAt,
  shutAt,
}) => {
  const close = interpolate(f, [shutAt - 4, shutAt], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shut = close >= 1;
  // squash on the snap
  const t = f - shutAt;
  const squash = t >= 0 && t < 12 ? Math.sin(t * 0.9) * (12 - t) * 0.006 : 0;
  const lidH = 250 * (1 - close);
  const drop = (at: number) => {
    const k = interpolate(f, [at, at + 7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (q) => q * q });
    return (1 - k) * -700;
  };
  const front = "M-262,-262 L262,-262 L262,-18 Q262,0 244,0 L-244,0 Q-262,0 -262,-18 Z";
  const opening = "M-262,-262 L262,-262 L240,-312 L-240,-312 Z";
  return (
    <g transform={`translate(${x},${y}) scale(${scale * (1 + squash)},${scale * (1 - squash)})`}>
      {/* ground shadow */}
      <ellipse cx={10} cy={4} rx={290} ry={18} fill={ink.outline} opacity={0.5} />
      {!shut && (
        <g>
          {/* the open lid, lining toward us, folding down as it closes */}
          <path d={`M-240,-312 L240,-312 L240,${-312 - lidH} L-240,${-312 - lidH} Z`} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
          {lidH > 60 && (
            <path d={`M-200,${-312 - lidH * 0.35} L200,${-312 - lidH * 0.35}`} stroke={ink.mustard} strokeWidth={6} opacity={0.8} />
          )}
          <path d={`M-240,-312 L240,-312 L240,${-312 - lidH} L-240,${-312 - lidH} Z`} fill="url(#ht-navy)" opacity={0.4} />
          {/* the dark inside */}
          <path d={opening} fill={ink.outline} />
          <path d={opening} fill="url(#ht-navy)" opacity={0.6} />
          {SLOTS.map(([sx, sy, r], i) =>
            i < dropAt.length && f >= dropAt[i] ? <NoteBundle key={i} x={sx} y={sy + drop(dropAt[i])} rotateDeg={r} /> : null,
          )}
          {f >= envelopeAt && <Envelope x={40} y={-392 + drop(envelopeAt)} rotateDeg={-10} />}
        </g>
      )}
      {/* body */}
      <path d={front} fill={ink.outline} transform="translate(10,10)" />
      <path d={front} fill={ink.brick} />
      <path d={front} fill="url(#ht-ink)" opacity={0.18} />
      <path d="M-262,-150 L262,-150" stroke={ink.outline} strokeWidth={4} opacity={0.4} />
      <path d={front} fill="none" stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
      {/* mustard corner caps */}
      {[-1, 1].map((s) => (
        <path key={s} d={`M${s * 262},-60 L${s * 262},-18 Q${s * 262},0 ${s * 244},0 L${s * 200},0`} fill="none" stroke={ink.mustard} strokeWidth={12} />
      ))}
      {shut && (
        <g>
          {/* the closed lid seen from above, with the handle */}
          <path d={opening} fill={ink.brick} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
          <path d={opening} fill="url(#ht-ink)" opacity={0.25} />
          <path d="M-80,-300 L-80,-350 Q-80,-370 -60,-370 L60,-370 Q80,-370 80,-350 L80,-300" fill="none" stroke={ink.outline} strokeWidth={26} strokeLinecap="round" />
          <path d="M-80,-300 L-80,-350 Q-80,-370 -60,-370 L60,-370 Q80,-370 80,-350 L80,-300" fill="none" stroke={ink.khaki} strokeWidth={12} strokeLinecap="round" />
          {/* notes and the envelope still poking out of the seam: it is stuffed */}
          <NoteBundle x={-190} y={-282} rotateDeg={-18} scale={0.8} />
          <NoteBundle x={190} y={-286} rotateDeg={14} scale={0.75} />
          <Envelope x={-10} y={-276} rotateDeg={7} scale={0.72} />
        </g>
      )}
      {/* clasps */}
      {[-150, 150].map((cx) => (
        <g key={cx}>
          <rect x={cx - 26} y={-280} width={52} height={44} rx={6} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
          <rect x={cx - 8} y={shut ? -276 : -262} width={16} height={18} fill={ink.outline} />
        </g>
      ))}
    </g>
  );
};
