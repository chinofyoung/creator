import React from "react";
import { bodyFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";
import { W } from "../../../ep01/scenes/parts/Backdrop";

/** A drafting office wall: paper with a khaki halftone, a tall window with daylight, a navy floor. */
export const OfficeWall: React.FC<{ floor: number }> = ({ floor }) => (
  <g>
    <rect x={0} y={0} width={W} height={floor} fill={ink.paper} />
    <rect x={0} y={0} width={W} height={floor} fill="url(#ht-khaki)" opacity={0.3} />
    {/* window */}
    <g transform="translate(90,220) scale(0.9)">
      <rect x={10} y={12} width={360} height={520} fill={ink.outline} />
      <rect x={0} y={0} width={360} height={520} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} />
      <rect x={0} y={0} width={360} height={520} fill="url(#ht-paper)" opacity={0.35} />
      <path d="M180,0 L180,520 M0,260 L360,260" stroke={ink.outline} strokeWidth={10} />
      <path d="M40,470 L40,330 L110,330 L110,470 M210,470 L210,300 L300,300 L300,470" fill="none" stroke={ink.navy} strokeWidth={6} opacity={0.6} />
    </g>
    <rect x={0} y={floor} width={W} height={1920 - floor} fill={ink.navy} />
    <rect x={0} y={floor} width={W} height={1920 - floor} fill="url(#ht-ink)" opacity={0.3} />
    <path d={`M0,${floor} L${W},${floor}`} stroke={ink.outline} strokeWidth={8} />
  </g>
);

/**
 * A drafting table seen from the front: an A-frame of khaki legs from the floor `y`, a tilted
 * board with a pencil ledge, and a small version of the plan sheet pinned to it. The board's
 * face spans x0..x1 and top..bottom.
 */
export const DraftingTable: React.FC<{ x0: number; x1: number; top: number; bottom: number; y: number }> = ({ x0, x1, top, bottom, y }) => {
  const cx = (x0 + x1) / 2;
  return (
    <g>
      <g stroke={ink.outline} strokeLinecap="round">
        {[-1, 1].map((s) => (
          <g key={s}>
            <path d={`M${cx + s * 120},${bottom} L${cx + s * 240},${y}`} strokeWidth={28} />
            <path d={`M${cx + s * 120},${bottom} L${cx + s * 240},${y}`} strokeWidth={16} stroke={ink.khaki} />
          </g>
        ))}
        <path d={`M${cx - 190},${y - 160} L${cx + 190},${y - 160}`} strokeWidth={20} />
        <path d={`M${cx - 190},${y - 160} L${cx + 190},${y - 160}`} strokeWidth={10} stroke={ink.khaki} />
      </g>
      {/* board */}
      <rect x={x0 + 12} y={top + 14} width={x1 - x0} height={bottom - top} fill={ink.outline} />
      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={ink.khaki} stroke={ink.outline} strokeWidth={7} />
      {/* the sheet */}
      <rect x={x0 + 34} y={top + 30} width={x1 - x0 - 68} height={(bottom - top) * 0.62} fill={ink.navy2} stroke={ink.outline} strokeWidth={4} />
      <rect x={x0 + 34} y={top + 30 + (bottom - top) * 0.62} width={x1 - x0 - 68} height={(bottom - top) * 0.3} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
      <g stroke={ink.paper} strokeWidth={3} opacity={0.5}>
        {Array.from({ length: 6 }).map((_, i) => (
          <path key={i} d={`M${x0 + 60},${top + 70 + i * 30} L${x1 - 60 - (i % 3) * 60},${top + 70 + i * 30}`} />
        ))}
      </g>
      {/* pencil ledge and T-square */}
      <rect x={x0 - 10} y={bottom - 6} width={x1 - x0 + 20} height={22} fill={ink.navy} stroke={ink.outline} strokeWidth={5} />
      <rect x={x0 - 30} y={top + 160} width={x1 - x0 - 40} height={18} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
      <rect x={x0 - 40} y={top + 130} width={24} height={80} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
      {/* lamp */}
      <path d={`M${x1 - 20},${top} L${x1 - 70},${top - 150} L${x1 - 180},${top - 190}`} stroke={ink.outline} strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d={`M${x1 - 180},${top - 190} l-70,40 l40,50 Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};

/** The plan sheet in close-up. Navy2 drawing field on top, a pasted paper approval panel below. */
export const SHEET = { x0: 90, x1: 920, top: 170, fieldBottom: 830, bottom: 1320 };
export const SIG = { x0: 300, x1: 780, y: 1210 };

/** A point on the engineer's signature at t (0..1): cursive loops of varying size along the line. */
export const sigPoint = (t: number): [number, number] => {
  const u = t * 7;
  const amp = 14 + 22 * Math.abs(Math.sin(t * 9 + 0.6)) + (t < 0.14 ? 26 : 0); // a tall capital first
  const x = SIG.x0 + 20 + (SIG.x1 - SIG.x0 - 70) * t + 16 * Math.cos(2 * Math.PI * u) - 16;
  const y = SIG.y - 34 - amp * Math.sin(2 * Math.PI * u) - 12 * Math.sin(Math.PI * t * 3);
  return [x, y];
};

/** The signature drawn up to `t`, plus a closing underline flourish from t 0.92. */
export const Signature: React.FC<{ t: number }> = ({ t }) => {
  if (t <= 0) return null;
  const n = Math.max(2, Math.round(160 * Math.min(1, t)));
  const pts = Array.from({ length: n }).map((_, i) => sigPoint((i / (n - 1)) * Math.min(1, t)));
  const d = `M${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L")}`;
  const fl = Math.max(0, Math.min(1, (t - 0.92) / 0.08));
  return (
    <g fill="none" stroke={ink.navy} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} strokeWidth={7} />
      {fl > 0 && <path d={`M${SIG.x1 - 40},${SIG.y - 18} Q${SIG.x0 + 200},${SIG.y - 2} ${SIG.x0 + 20},${SIG.y - 12}`} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - fl} />}
    </g>
  );
};

/**
 * The engineer's writing hand: a brick sleeve with a paper cuff coming in from the lower right,
 * a skin hand gripping a fountain pen whose nib is at (x, y).
 */
export const WritingHand: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y}) rotate(-8)`} strokeLinejoin="round" strokeLinecap="round">
    {/* sleeve */}
    <path d="M70,120 L420,560 L620,420 L190,40 Z" fill={ink.outline} transform="translate(10,12)" />
    <path d="M70,120 L420,560 L620,420 L190,40 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={8} />
    <path d="M70,120 L420,560 L620,420 L190,40 Z" fill="url(#ht-navy)" opacity={0.35} />
    <path d="M70,120 L118,180 L240,96 L190,40 Z" fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
    {/* hand */}
    <path d="M20,40 Q34,14 70,22 L120,40 Q156,58 140,100 Q120,140 84,132 L40,108 Q10,86 20,40 Z" fill={ink.skin} stroke={ink.outline} strokeWidth={7} />
    <path d="M40,64 Q62,58 86,72 M46,86 Q70,82 92,96" fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.6} />
    {/* pen */}
    <path d="M0,0 L14,-6 L74,54 L60,68 Z" fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
    <path d="M0,0 L14,-6 L22,2 L8,8 Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
    <path d="M52,46 L66,60" stroke={ink.mustard} strokeWidth={6} />
    {/* thumb over the pen */}
    <path d="M30,28 Q44,8 66,18 Q74,30 58,40 Q42,46 30,28 Z" fill={ink.skin} stroke={ink.outline} strokeWidth={6} />
  </g>
);

/** Small paper label text on the approval panel. */
export const PanelLabel: React.FC<{ x: number; y: number; text: string; size?: number; anchor?: "start" | "middle" }> = ({ x, y, text, size = 30, anchor = "start" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={3} fill={ink.navy}>
    {text}
  </text>
);

/**
 * The new, sturdy tank, drawn on in paper line (`p` 0..1): a broad, squat cylinder with a doubled
 * (thick) wall, heavy stiffening rings, close rivet seams, a wide footing, then dimension lines.
 * Centre-bottom of the footing at (cx, base).
 */
export const SturdyTank: React.FC<{ cx: number; base: number; p: number }> = ({ cx, base, p }) => {
  const hw = 300; // half width: wider than tall, like the real thing
  const wallTop = base - 340;
  const foot = base - 40;
  const seg = (a: number, b: number) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  const line = (d: string, a: number, b: number, sw = 7, key?: string) => {
    const q = seg(a, b);
    if (q <= 0) return null;
    return <path key={key ?? d} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - q} strokeWidth={sw} />;
  };
  const rings = [0.2, 0.4, 0.6, 0.8].map((k) => wallTop + (foot - wallTop) * k);
  const rivets = seg(0.62, 0.8);
  return (
    <g stroke={ink.paper} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* footing */}
      {line(`M${cx - hw - 50},${base} L${cx + hw + 50},${base} L${cx + hw + 30},${foot} L${cx - hw - 30},${foot} Z`, 0, 0.16, 8)}
      {/* outer and inner wall: a thick shell */}
      {line(`M${cx - hw},${foot} L${cx - hw},${wallTop} Q${cx},${wallTop + 36} ${cx + hw},${wallTop} L${cx + hw},${foot}`, 0.1, 0.36, 9)}
      {line(`M${cx - hw + 18},${foot} L${cx - hw + 18},${wallTop + 14} M${cx + hw - 18},${foot} L${cx + hw - 18},${wallTop + 14}`, 0.28, 0.42, 4)}
      {/* roof */}
      {line(`M${cx - hw - 10},${wallTop} L${cx},${wallTop - 90} L${cx + hw + 10},${wallTop}`, 0.34, 0.48, 8)}
      {/* stiffening rings, heavy */}
      {rings.map((ry, i) => line(`M${cx - hw},${ry} Q${cx},${ry + 36} ${cx + hw},${ry}`, 0.44 + i * 0.05, 0.56 + i * 0.05, 7, `r${i}`))}
      {/* close rivet seams */}
      {rivets > 0 && (
        <g fill={ink.paper} stroke="none" opacity={rivets}>
          {[-200, -100, 0, 100, 200].flatMap((sx) =>
            Array.from({ length: 9 }).map((_, j) => <circle key={`${sx}-${j}`} cx={cx + sx} cy={wallTop + 40 + j * ((foot - wallTop - 60) / 8)} r={5} />),
          )}
        </g>
      )}
      {/* dimension lines */}
      {line(`M${cx - hw},${base + 34} L${cx + hw},${base + 34} M${cx - hw},${base + 22} L${cx - hw},${base + 46} M${cx + hw},${base + 22} L${cx + hw},${base + 46}`, 0.78, 0.92, 4)}
      {line(`M${cx + hw + 50},${foot} L${cx + hw + 50},${wallTop} M${cx + hw + 38},${foot} L${cx + hw + 62},${foot} M${cx + hw + 38},${wallTop} L${cx + hw + 62},${wallTop}`, 0.84, 1, 4)}
    </g>
  );
};
