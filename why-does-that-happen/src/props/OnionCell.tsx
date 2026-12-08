import React from "react";
import { colors } from "../theme";

const INK = colors.ink;
export const ENZYME_COLOR = colors.coral;
export const SULFUR_COLOR = colors.sun;

/**
 * One cartoon onion cell (SVG <g>) centred at (0, 0), ~ w x h px.
 * Two compartments hold an enzyme blob (coral) and a sulfur blob (yellow),
 * kept apart by a membrane. `crack` 0..1 splits the wall open; `mix` 0..1
 * slides the two blobs together into one (green-ish reaction blob).
 */
export const OnionCellGlyph: React.FC<{ w?: number; h?: number; crack?: number; mix?: number; frame?: number; faces?: boolean }> = ({
  w = 150,
  h = 110,
  crack = 0,
  mix = 0,
  frame = 0,
  faces = true,
}) => {
  const hw = w / 2;
  const hh = h / 2;
  const gap = crack * 14;
  const wob = Math.sin(frame * 0.2) * 2;
  const m = Math.min(1, Math.max(0, mix));
  const ex = -hw * 0.45 * (1 - m);
  const sx = hw * 0.45 * (1 - m);
  const blobR = Math.min(hw, hh) * 0.36;
  return (
    <g>
      {/* cell wall: two halves that separate when cracked */}
      <g transform={`translate(${-gap} ${gap * 0.3}) rotate(${-crack * 6})`}>
        <path d={`M 0 ${-hh} L ${-hw + 18} ${-hh} Q ${-hw} ${-hh} ${-hw} ${-hh + 18} L ${-hw} ${hh - 18} Q ${-hw} ${hh} ${-hw + 18} ${hh} L 0 ${hh}`}
          fill={colors.cream} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <g transform={`translate(${gap} ${-gap * 0.3}) rotate(${crack * 6})`}>
        <path d={`M 0 ${-hh} L ${hw - 18} ${-hh} Q ${hw} ${-hh} ${hw} ${-hh + 18} L ${hw} ${hh - 18} Q ${hw} ${hh} ${hw - 18} ${hh} L 0 ${hh}`}
          fill={colors.cream} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
      {/* jagged crack line, fading in */}
      {crack > 0.05 && (
        <path d={`M 0 ${-hh - 6} L -8 ${-hh * 0.5} L 7 ${-hh * 0.1} L -6 ${hh * 0.35} L 5 ${hh + 6}`} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" opacity={Math.min(1, crack * 2)} />
      )}
      {/* membrane between compartments (dissolves as they mix) */}
      {m < 0.6 && crack < 0.5 && (
        <path d={`M 0 ${-hh + 10} Q ${6 + wob} 0 0 ${hh - 10}`} fill="none" stroke={colors.sunDeep} strokeWidth={4} strokeDasharray="8 7" opacity={1 - m / 0.6} />
      )}
      {m < 0.95 ? (
        <>
          <g transform={`translate(${ex} ${wob})`}>
            <circle r={blobR} fill={ENZYME_COLOR} stroke={INK} strokeWidth={5} />
            {faces && (
              <>
                <circle cx={-blobR * 0.3} cy={-blobR * 0.15} r={3.5} fill={INK} />
                <circle cx={blobR * 0.3} cy={-blobR * 0.15} r={3.5} fill={INK} />
                <path d={`M ${-blobR * 0.25} ${blobR * 0.2} Q 0 ${blobR * 0.4} ${blobR * 0.25} ${blobR * 0.2}`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
              </>
            )}
          </g>
          <g transform={`translate(${sx} ${-wob})`}>
            <path d={`M 0 ${-blobR} L ${blobR * 0.95} ${-blobR * 0.3} L ${blobR * 0.6} ${blobR * 0.85} L ${-blobR * 0.6} ${blobR * 0.85} L ${-blobR * 0.95} ${-blobR * 0.3} Z`}
              fill={SULFUR_COLOR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            {faces && (
              <>
                <circle cx={-blobR * 0.3} cy={-blobR * 0.05} r={3.5} fill={INK} />
                <circle cx={blobR * 0.3} cy={-blobR * 0.05} r={3.5} fill={INK} />
                <path d={`M ${-blobR * 0.25} ${blobR * 0.35} Q 0 ${blobR * 0.5} ${blobR * 0.25} ${blobR * 0.35}`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
              </>
            )}
          </g>
        </>
      ) : null}
      {m > 0.5 && (
        <g opacity={Math.min(1, (m - 0.5) * 3)} transform={`scale(${0.7 + m * 0.4})`}>
          <circle r={blobR * 1.05} fill={colors.leafLight} stroke={INK} strokeWidth={5} />
          <path d={`M ${-blobR * 0.5} ${-blobR * 0.2} l 8 6 M ${blobR * 0.5} ${-blobR * 0.2} l -8 6`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <path d={`M ${-blobR * 0.35} ${blobR * 0.35} Q 0 ${blobR * 0.1} ${blobR * 0.35} ${blobR * 0.35}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
