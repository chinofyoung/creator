import React from "react";
import { ink } from "../../../../kit/palette";
import { W } from "../../../ep01/scenes/parts/Backdrop";
import { FarRooftops, Smoke } from "./London";

/**
 * Ep07 interiors: the inquest's jury box (beat 9), and the brewery's counting house (beat 10):
 * panelled wall, a window onto the brewery chimney, the owner's desk and a clerk's arm.
 */

/** A panelled wooden jury box front from x0 to x1, its rail at `top`, down to `bottom`. */
export const JuryBox: React.FC<{ x0: number; x1: number; top: number; bottom: number }> = ({ x0, x1, top, bottom }) => {
  const n = Math.max(1, Math.round((x1 - x0) / 150));
  const pw = (x1 - x0) / n;
  return (
    <g>
      <rect x={x0 + 10} y={top + 12} width={x1 - x0} height={bottom - top} fill={ink.outline} opacity={0.85} />
      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill="url(#ht-navy)" opacity={0.5} />
      {Array.from({ length: n }).map((_, i) => (
        <rect key={i} x={x0 + i * pw + 22} y={top + 50} width={pw - 44} height={bottom - top - 80} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.6} />
      ))}
      {/* the rail */}
      <rect x={x0 - 14} y={top - 8} width={x1 - x0 + 28} height={28} rx={6} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
      <path d={`M${x0 - 4},${top} L${x1 + 4},${top}`} stroke={ink.mustard} strokeWidth={3} opacity={0.6} />
    </g>
  );
};

/**
 * The counting house: a khaki-washed plaster wall over a navy dado, and one tall sash window
 * (x0..x1, top..sill) looking out on the far rooftops and the brewery's smoking chimney.
 */
export const CountingRoom: React.FC<{ dado: number; win: { x0: number; x1: number; top: number; sill: number }; f: number }> = ({ dado, win, f }) => {
  const { x0, x1, top, sill } = win;
  const ww = x1 - x0;
  const cx = (x0 + x1) / 2;
  return (
    <g>
      <rect x={0} y={0} width={W} height={1920} fill={ink.paper} />
      <rect x={0} y={0} width={W} height={1920} fill="url(#ht-khaki)" opacity={0.45} />
      <rect x={0} y={0} width={W} height={260} fill="url(#ht-navy)" opacity={0.16} />
      {/* window: the view, then the frame and glazing bars */}
      <defs>
        <clipPath id="ep07-counting-win">
          <rect x={x0} y={top} width={ww} height={sill - top} />
        </clipPath>
      </defs>
      <rect x={x0 + 12} y={top + 12} width={ww} height={sill - top} fill={ink.outline} opacity={0.85} />
      <g clipPath="url(#ep07-counting-win)">
        <rect x={x0} y={top} width={ww} height={sill - top} fill={ink.paper} />
        <rect x={x0} y={top} width={ww} height={sill - top} fill="url(#ht-navy)" opacity={0.18} />
        <FarRooftops y={sill + 20} spireX={x0 + ww * 0.25} seed={95} />
        {/* the brewery chimney */}
        <rect x={cx + 40} y={top + 120} width={46} height={sill - top} fill={ink.brick} stroke={ink.outline} strokeWidth={5} />
        <rect x={cx + 40} y={top + 120} width={46} height={sill - top} fill="url(#ht-brick)" opacity={0.5} />
        <rect x={cx + 34} y={top + 112} width={58} height={16} fill={ink.navy} stroke={ink.outline} strokeWidth={4} />
        <Smoke x={cx + 63} y={top + 104} t={f} scale={0.9} />
      </g>
      <rect x={x0} y={top} width={ww} height={sill - top} fill="none" stroke={ink.outline} strokeWidth={14} />
      <rect x={x0} y={top} width={ww} height={sill - top} fill="none" stroke={ink.paper} strokeWidth={5} />
      <path
        d={`M${cx},${top} L${cx},${sill} M${x0},${top + (sill - top) / 2} L${x1},${top + (sill - top) / 2} M${x0},${top + (sill - top) / 4} L${x1},${top + (sill - top) / 4} M${x0},${top + (3 * (sill - top)) / 4} L${x1},${top + (3 * (sill - top)) / 4}`}
        stroke={ink.navy}
        strokeWidth={7}
      />
      <rect x={x0 - 24} y={sill} width={ww + 48} height={24} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
      {/* dado */}
      <rect x={0} y={dado} width={W} height={1920 - dado} fill={ink.navy} />
      <rect x={0} y={dado} width={W} height={1920 - dado} fill="url(#ht-ink)" opacity={0.2} />
      <path d={`M0,${dado} L${W},${dado}`} stroke={ink.outline} strokeWidth={10} />
      <path d={`M0,${dado + 9} L${W},${dado + 9}`} stroke={ink.mustard} strokeWidth={3} opacity={0.6} />
    </g>
  );
};

/** The owner's broad desk seen from the front: a khaki-leather top edge and a panelled brick front. */
export const Desk: React.FC<{ x0: number; x1: number; top: number; bottom: number }> = ({ x0, x1, top, bottom }) => (
  <g>
    <rect x={x0 + 12} y={top + 14} width={x1 - x0} height={bottom - top} fill={ink.outline} opacity={0.85} />
    <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
    <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill="url(#ht-navy)" opacity={0.45} />
    {[0, 1, 2].map((i) => {
      const pw = (x1 - x0 - 80) / 3;
      return <rect key={i} x={x0 + 40 + i * pw + 14} y={top + 70} width={pw - 28} height={bottom - top - 110} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.55} />;
    })}
    <rect x={x0 - 20} y={top - 6} width={x1 - x0 + 40} height={40} rx={6} fill={ink.khaki} stroke={ink.outline} strokeWidth={7} />
    <rect x={x0 - 20} y={top - 6} width={x1 - x0 + 40} height={40} rx={6} fill="url(#ht-navy)" opacity={0.25} />
    <path d={`M${x0 - 10},${top + 2} L${x1 + 10},${top + 2}`} stroke={ink.paper} strokeWidth={3} opacity={0.5} />
  </g>
);

/** A clerk's arm reaching in from the right edge, the hand at (hx, hy): navy sleeve, paper cuff. */
export const ClerkArm: React.FC<{ hx: number; hy: number }> = ({ hx, hy }) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <path d={`M1200,${hy - 60} L${hx + 70},${hy - 6}`} stroke={ink.outline} strokeWidth={64} />
    <path d={`M1200,${hy - 60} L${hx + 70},${hy - 6}`} stroke={ink.navy} strokeWidth={50} />
    <path d={`M${hx + 86},${hy - 26} L${hx + 70},${hy + 14}`} stroke={ink.outline} strokeWidth={30} />
    <path d={`M${hx + 86},${hy - 26} L${hx + 70},${hy + 14}`} stroke={ink.paper} strokeWidth={18} />
    <ellipse cx={hx + 34} cy={hy} rx={40} ry={24} fill={ink.skin} stroke={ink.outline} strokeWidth={7} />
    <path d={`M${hx + 10},${hy - 8} L${hx + 34},${hy - 8} M${hx + 8},${hy + 6} L${hx + 30},${hy + 6}`} stroke={ink.outline} strokeWidth={3} opacity={0.6} />
  </g>
);
