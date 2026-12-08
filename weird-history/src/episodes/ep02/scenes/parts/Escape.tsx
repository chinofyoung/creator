import React from "react";
import { ink } from "../../../../kit/palette";

/**
 * A tufted brick swivel chair, front view, standing on the floor at (x, y). `spin` is the
 * swivel angle in radians: the back narrows and swings round (showing its plain navy rear
 * when turned away), and `blur` adds curved motion arcs. Seat height 120 px at scale 1.
 */
export const SwivelChair: React.FC<{ x: number; y: number; scale?: number; spin?: number; blur?: number }> = ({ x, y, scale = 1, spin = 0, blur = 0 }) => {
  const c = Math.cos(spin);
  const sx = Math.sin(spin);
  const bw = Math.max(0.12, Math.abs(c));
  const front = c >= 0;
  const back = (
    <g transform={`translate(${sx * 60},0) scale(${bw},1)`}>
      <path d="M-86,-130 L-86,-330 Q-86,-384 0,-388 Q86,-384 86,-330 L86,-130 Z" fill={ink.outline} transform="translate(8,8)" />
      <path d="M-86,-130 L-86,-330 Q-86,-384 0,-388 Q86,-384 86,-330 L86,-130 Z" fill={front ? ink.brick : ink.navy2} stroke={ink.outline} strokeWidth={8 * scale} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path d="M-86,-130 L-86,-330 Q-86,-384 0,-388 Q86,-384 86,-330 L86,-130 Z" fill="url(#ht-ink)" opacity={0.2} />
      {front &&
        [
          [-40, -320],
          [40, -320],
          [0, -270],
          [-40, -220],
          [40, -220],
          [0, -170],
        ].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={3 * scale} vectorEffect="non-scaling-stroke" />)}
    </g>
  );
  const seat = (
    <g>
      <ellipse cx={6} cy={-114} rx={104} ry={28} fill={ink.outline} />
      <ellipse cx={0} cy={-120} rx={104} ry={28} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
      <ellipse cx={0} cy={-126} rx={80} ry={14} fill={ink.mustard} opacity={0.35} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* post and five-star base with casters */}
      <path d="M0,-110 L0,-24" stroke={ink.outline} strokeWidth={18} />
      <path d="M0,-110 L0,-24" stroke={ink.khaki} strokeWidth={8} />
      {[-1, -0.45, 0.45, 1].map((k) => (
        <g key={k}>
          <path d={`M0,-24 L${k * 92},-6`} stroke={ink.outline} strokeWidth={12} strokeLinecap="round" />
          <circle cx={k * 92} cy={-2} r={9} fill={ink.outline} />
        </g>
      ))}
      {front ? (
        <>
          {back}
          {seat}
        </>
      ) : (
        <>
          {seat}
          {back}
        </>
      )}
      {blur > 0.05 && (
        <g stroke={ink.outline} strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.min(1, blur)}>
          <path d="M-140,-300 Q-170,-230 -140,-160" />
          <path d="M140,-300 Q170,-230 140,-160" />
          <path d="M-120,-60 Q0,-20 120,-60" />
        </g>
      )}
    </g>
  );
};

/** Lustig's navy fedora with its brick band, centred on the brim at (x, y); about 170 px wide at scale 1. */
export const Fedora: React.FC<{ x: number; y: number; scale?: number; rotateDeg?: number }> = ({ x, y, scale = 1, rotateDeg = 0 }) => {
  const crown = "M-52,-6 L-44,-74 Q-20,-62 0,-80 Q20,-62 44,-74 L52,-6 Z";
  return (
    <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${scale})`}>
      <ellipse cx={6} cy={8} rx={86} ry={20} fill={ink.outline} />
      <path d={crown} fill={ink.outline} transform="translate(6,6)" />
      <ellipse cx={0} cy={0} rx={86} ry={20} fill={ink.navy2} stroke={ink.outline} strokeWidth={7} />
      <path d={crown} fill={ink.navy2} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
      <path d={crown} fill="url(#ht-navy)" opacity={0.5} />
      <path d="M-50,-24 L50,-24 L51,-8 L-51,-8 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={5} />
    </g>
  );
};
