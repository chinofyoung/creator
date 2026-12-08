import React from "react";
import { colors } from "../theme";

const INK = colors.ink;
const SKIN = "#e9a77e";
const SKIN_SHADE = "#c98d63";
const DERMIS = "#ffc9bd";

// Friendly side-view cut of a fingertip, pointing right, pad (fingerprint side)
// on top, nail underneath. Local px: the cut face is at x = -380, the tip
// around x = +320; the finger is ~240 px tall, centred on y = 0.
const X0 = -300;
const XT = 190; // centre of the tip arc
const HH = 150; // half height
const EPI = 24; // epidermis thickness

export type FingertipProps = {
  frame: number;
  /** 0..1 nerve lit up. */
  nerve?: number;
  /** 0..1 position of the zap spark travelling along the nerve (<0 = none). */
  zap?: number;
  /** Vessel width multiplier (1 = relaxed, ~0.35 = squeezed). */
  vessel?: number;
  /** -1..1 squeeze arrows on the vessels (negative = inward). */
  vesselArrows?: number;
  /** 0..1 the soft inside shrinks a little. */
  shrink?: number;
  /** 0..1 the skin on top bunches into ridges. */
  wrinkle?: number;
  /** Water around the finger (0..1). */
  water?: number;
  id?: string;
};

/** Anchor points (local px) for labels. */
export const FT = {
  NERVE: { x: -120, y: 14 },
  VESSEL: { x: -20, y: -92 },
  SKIN_TOP: { x: 40, y: -152 },
  TIP: { x: 330, y: 0 },
};

const fmt = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;

/** Outline of the finger: top edge (wrinkled), tip arc, bottom edge. `inset` shrinks it inward. */
const outline = (half: number, inset: number, wrinkle: number, tipPull: number) => {
  const h = half - inset;
  const xt = XT - tipPull;
  const pts: string[] = [];
  const ridge = (x: number) => {
    if (x < X0 + 40) return 0;
    const fadeIn = Math.min(1, (x - X0 - 40) / 60);
    const fadeOut = x > xt - 30 ? Math.max(0, 1 - (x - (xt - 30)) / 80) : 1;
    return wrinkle * 22 * fadeIn * fadeOut * Math.pow(Math.abs(Math.sin(((x - X0) / 58) * Math.PI)), 0.7);
  };
  for (let x = X0; x <= xt; x += 4) pts.push(fmt(x, -h - ridge(x)));
  for (let i = 1; i < 30; i++) {
    const a = -Math.PI / 2 + (i / 30) * Math.PI;
    const r = h + (i < 10 ? ridge(xt + 1) * (1 - i / 10) : 0);
    pts.push(fmt(xt + Math.cos(a) * r, Math.sin(a) * r));
  }
  for (let x = xt; x >= X0; x -= 8) pts.push(fmt(x, h));
  return `M ${pts.join(" L ")} Z`;
};

export const FingertipCrossSection: React.FC<FingertipProps> = ({
  frame, nerve = 0, zap = -1, vessel = 1, vesselArrows = 0, shrink = 0, wrinkle = 0, water = 1, id = "ft",
}) => {
  const half = HH * (1 - 0.1 * shrink);
  const pull = 18 * shrink;
  const outer = outline(half, 0, wrinkle, pull);
  const inner = outline(half, EPI, wrinkle * 0.9, pull);
  const vy = -half + EPI + 34; // upper vessel just under the skin
  const vy2 = half - EPI - 40; // lower vessel
  const vw = 30 * vessel;
  const flow = frame * (1.2 + 3 * vessel);
  // nerve: wavy line from the cut face toward the tip, between the vessels
  const nervePts: { x: number; y: number }[] = [];
  for (let x = X0 + 4; x <= XT + 60 - pull; x += 8) nervePts.push({ x, y: 14 + Math.sin((x - X0) / 45) * 9 });
  const nervePath = `M ${nervePts.map((p) => fmt(p.x, p.y)).join(" L ")}`;
  const branches = [-170, -30, 100].map((bx) => ({ x: bx, y0: 14 + Math.sin((bx - X0) / 45) * 9 }));
  const lit = Math.min(1, nerve);
  const spark = zap >= 0 && zap <= 1 ? nervePts[Math.round(zap * (nervePts.length - 1))] : null;
  const vesselPath = (y: number) => `M ${X0} ${y} L ${XT - 40 - pull} ${y} Q ${XT + 50 - pull} ${y} ${XT + 70 - pull} ${y * 0.4}`;

  return (
    <g>
      <defs>
        <clipPath id={`${id}-inner`}>
          <path d={inner} />
        </clipPath>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor={colors.sunLight} stopOpacity={0.95} />
          <stop offset="1" stopColor={colors.sunLight} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* water the finger has been soaking in */}
      {water > 0 && (
        <g opacity={water}>
          {Array.from({ length: 10 }).map((_, i) => {
            const t = ((frame / 70 + i / 10) % 1 + 1) % 1;
            const x = X0 + 60 + ((i * 97) % 640);
            const y = 200 - t * 420;
            return <circle key={i} cx={x + Math.sin(t * 8 + i) * 10} cy={y} r={8 + (i % 3) * 4} fill="none" stroke={colors.white} strokeWidth={5} opacity={Math.sin(t * Math.PI)} />;
          })}
        </g>
      )}

      {/* nail underneath, near the tip */}
      <path d={`M ${30 - pull} ${half - 6} L ${XT + 30 - pull} ${half - 6} Q ${XT + 96 - pull} ${half - 20} ${XT + 104 - pull} ${half - 50} L ${XT + 70 - pull} ${half - 34} Q ${XT + 20 - pull} ${half + 16} ${30 - pull} ${half + 16} Z`}
        fill={colors.cream} stroke={INK} strokeWidth={6} strokeLinejoin="round" />

      {/* skin (epidermis) */}
      <path d={outer} fill={SKIN} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {/* soft inside (dermis) */}
      <path d={inner} fill={DERMIS} />
      <g clipPath={`url(#${id}-inner)`}>
        {/* bone */}
        <path d={`M ${X0 - 20} ${-18} L ${XT - 120 - pull} ${-12} Q ${XT - 50 - pull} ${-8} ${XT - 60 - pull} ${30} Q ${XT - 90 - pull} ${62} ${XT - 150 - pull} ${44} L ${X0 - 20} ${50} Z`}
          fill={colors.cream} stroke={SKIN_SHADE} strokeWidth={5} strokeLinejoin="round" opacity={0.9} />
        {/* blood vessels */}
        {[vy, vy2].map((y, k) => (
          <g key={k}>
            <path d={vesselPath(y)} fill="none" stroke={INK} strokeWidth={vw + 10} strokeLinecap="round" />
            <path d={vesselPath(y)} fill="none" stroke={colors.coralDeep} strokeWidth={vw} strokeLinecap="round" />
            <path d={vesselPath(y)} fill="none" stroke={colors.coral} strokeWidth={vw * 0.45} strokeLinecap="round" strokeDasharray="14 22" strokeDashoffset={-flow} />
          </g>
        ))}
        {/* nerve + branches to the vessels */}
        {lit > 0.02 && <path d={nervePath} fill="none" stroke={colors.sunLight} strokeWidth={26} strokeLinecap="round" opacity={0.6 * lit} />}
        <path d={nervePath} fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
        <path d={nervePath} fill="none" stroke={lit > 0.5 ? colors.sunLight : colors.sun} strokeWidth={6} strokeLinecap="round" />
        {branches.map((b, i) => (
          <g key={i}>
            <path d={`M ${b.x} ${b.y0} Q ${b.x + 14} ${(b.y0 + vy) / 2} ${b.x + 24} ${vy + vw / 2 + 4}`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
            <path d={`M ${b.x} ${b.y0} Q ${b.x + 14} ${(b.y0 + vy) / 2} ${b.x + 24} ${vy + vw / 2 + 4}`} fill="none" stroke={colors.sun} strokeWidth={4} strokeLinecap="round" />
            {lit > 0.5 && zap > 0.3 && (
              <path transform={`translate(${b.x + 26} ${vy + vw / 2 + 2})`} d="M -10 -4 L 2 -10 L -2 0 L 10 -2" fill="none" stroke={colors.sunLight} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"
                opacity={0.5 + 0.5 * Math.sin(frame * 1.3 + i)} />
            )}
          </g>
        ))}
      </g>
      {/* skin inner line (epidermis / dermis boundary) */}
      <path d={inner} fill="none" stroke={SKIN_SHADE} strokeWidth={4} />
      {/* cut face on the left */}
      <path d={`M ${X0} ${-half - 6} L ${X0} ${half + 4}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />

      {/* zap spark */}
      {spark && (
        <g transform={`translate(${spark.x} ${spark.y})`}>
          <circle r={46} fill={`url(#${id}-glow)`} />
          <path d="M -6 -34 L 14 -6 L 0 -4 L 10 30 L -16 -2 L -2 -4 Z" fill={colors.sun} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>
      )}

      {/* squeeze arrows on the upper vessel */}
      {Math.abs(vesselArrows) > 0.05 && (
        <g opacity={Math.min(1, Math.abs(vesselArrows))}>
          {[-190, -50, 80].map((x) => (
            <g key={x}>
              {[-1, 1].map((sd) => {
                const tipY = vy + sd * (vw / 2 + 8);
                const baseY = tipY + sd * 46;
                return (
                  <g key={sd}>
                    <path d={`M ${x} ${baseY} L ${x} ${tipY} M ${x - 12} ${tipY + sd * 14} L ${x} ${tipY} L ${x + 12} ${tipY + sd * 14}`} fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
                    <path d={`M ${x} ${baseY} L ${x} ${tipY} M ${x - 12} ${tipY + sd * 14} L ${x} ${tipY} L ${x + 12} ${tipY + sd * 14}`} fill="none" stroke={colors.white} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                );
              })}
            </g>
          ))}
        </g>
      )}
    </g>
  );
};
