import React from "react";
import { colors } from "../theme";

// ---------------------------------------------------------------------------
// Kitchen set (world px, 1080 x 1920 vertical). Reusable across episodes:
// <KitchenBack/> (wall, window + sill, fridge, shelf) goes behind characters,
// <KitchenCounter/> (counter + cutting board) in front of them, so anyone
// standing "behind the counter" is cut at the waist and can duck out of view.
// ---------------------------------------------------------------------------

export const KITCHEN = {
  W: 1080,
  H: 1920,
  /** Front edge of the counter top: characters behind it are hidden below this. */
  COUNTER_TOP: 1345,
  /** Back of the counter surface (props sit between this and COUNTER_TOP). */
  COUNTER_BACK: 1290,
  /** Windowsill top surface (Fern's pot bottom sits here). */
  SILL_Y: 700,
  WINDOW: { x: 375, y: 200, w: 370, h: 470 },
  /** Fridge body and its upper (chiller) door. */
  FRIDGE: { x: 22, y: 330, w: 270, h: 1015, topDoorH: 300 },
  /** Cutting board on the counter. */
  BOARD: { x: 232, y: 1296, w: 380, h: 44 },
};

const INK = colors.ink;
const K = KITCHEN;

export const Fridge: React.FC<{ topDoorOpen?: number; glow?: number }> = ({ topDoorOpen = 0, glow = 0 }) => {
  const F = K.FRIDGE;
  const tdh = F.topDoorH;
  // Door swings on the left hinge: projected width shrinks, then flips to show its inside.
  const open = Math.min(1, Math.max(0, topDoorOpen));
  const dw = F.w * Math.cos(open * Math.PI * 0.62);
  return (
    <g>
      <rect x={F.x} y={F.y} width={F.w} height={F.h} rx={26} fill={colors.white} stroke={INK} strokeWidth={8} />
      {/* interior of the top compartment (visible when open) */}
      <rect x={F.x + 14} y={F.y + 14} width={F.w - 28} height={tdh - 28} rx={14} fill={colors.skyPale} stroke={INK} strokeWidth={5} />
      <rect x={F.x + 14} y={F.y + 14} width={F.w - 28} height={tdh - 28} rx={14} fill={colors.sunLight} opacity={0.35 * glow} />
      <path d={`M ${F.x + 22} ${F.y + tdh * 0.55} L ${F.x + F.w - 22} ${F.y + tdh * 0.55}`} stroke={colors.skyLight} strokeWidth={8} strokeLinecap="round" />
      {/* a milk carton and a jar living in the fridge */}
      <g transform={`translate(${F.x + 190} ${F.y + tdh * 0.55})`}>
        <path d="M -22 0 L -22 -70 L 0 -92 L 22 -70 L 22 0 Z" fill={colors.white} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-22} y={-52} width={44} height={22} fill={colors.sky} />
      </g>
      <g transform={`translate(${F.x + 60} ${F.y + tdh - 18})`}>
        <rect x={-24} y={-56} width={48} height={56} rx={10} fill={colors.coralLight} stroke={INK} strokeWidth={5} />
        <rect x={-26} y={-66} width={52} height={14} rx={5} fill={colors.coral} stroke={INK} strokeWidth={4} />
      </g>
      {/* top door */}
      {open < 0.999 && (
        <g>
          <rect x={dw >= 0 ? F.x : F.x + dw} y={F.y} width={Math.abs(dw)} height={tdh} rx={22}
            fill={dw >= 0 ? colors.white : colors.skyPale} stroke={INK} strokeWidth={8} />
          {dw > 60 && (
            <rect x={F.x + dw - 40} y={F.y + tdh - 120} width={18} height={90} rx={9} fill={colors.skyLight} stroke={INK} strokeWidth={5} />
          )}
        </g>
      )}
      {/* split line + bottom door handle */}
      <path d={`M ${F.x} ${F.y + tdh} L ${F.x + F.w} ${F.y + tdh}`} stroke={INK} strokeWidth={8} />
      <rect x={F.x + F.w - 40} y={F.y + tdh + 30} width={18} height={150} rx={9} fill={colors.skyLight} stroke={INK} strokeWidth={5} />
      <path d={`M ${F.x + 26} ${F.y + tdh + 40} L ${F.x + 26} ${F.y + F.h - 40}`} stroke={colors.skyPale} strokeWidth={12} strokeLinecap="round" />
      {/* fridge magnets */}
      <circle cx={F.x + 80} cy={F.y + tdh + 110} r={16} fill={colors.coral} stroke={INK} strokeWidth={4} />
      <rect x={F.x + 110} y={F.y + tdh + 150} width={56} height={70} rx={4} fill={colors.white} stroke={INK} strokeWidth={4} transform={`rotate(-6 ${F.x + 138} ${F.y + tdh + 185})`} />
      <path d={`M ${F.x + 122} ${F.y + tdh + 172} l 30 -3 M ${F.x + 123} ${F.y + tdh + 188} l 26 -3`} stroke={colors.skyDeep} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

export const KitchenWindow: React.FC = () => {
  const W = K.WINDOW;
  return (
    <g>
      <rect x={W.x - 18} y={W.y - 18} width={W.w + 36} height={W.h + 36} rx={20} fill={colors.white} stroke={INK} strokeWidth={8} />
      <rect x={W.x} y={W.y} width={W.w} height={W.h} rx={10} fill={colors.sky} stroke={INK} strokeWidth={6} />
      <circle cx={W.x + W.w - 80} cy={W.y + 100} r={50} fill={colors.sunLight} />
      <g fill={colors.white} opacity={0.9}>
        <circle cx={W.x + 90} cy={W.y + 200} r={34} />
        <circle cx={W.x + 130} cy={W.y + 186} r={42} />
        <circle cx={W.x + 172} cy={W.y + 204} r={30} />
        <rect x={W.x + 90} y={W.y + 200} width={84} height={34} />
      </g>
      {/* green hills outside */}
      <path d={`M ${W.x} ${W.y + W.h - 120} Q ${W.x + 120} ${W.y + W.h - 190} ${W.x + 240} ${W.y + W.h - 130} T ${W.x + W.w} ${W.y + W.h - 150} L ${W.x + W.w} ${W.y + W.h} L ${W.x} ${W.y + W.h} Z`}
        fill={colors.leafLight} />
      {/* frame cross bars */}
      <path d={`M ${W.x + W.w / 2} ${W.y} L ${W.x + W.w / 2} ${W.y + W.h} M ${W.x} ${W.y + W.h * 0.45} L ${W.x + W.w} ${W.y + W.h * 0.45}`} stroke={colors.white} strokeWidth={16} />
      <path d={`M ${W.x + W.w / 2} ${W.y} L ${W.x + W.w / 2} ${W.y + W.h} M ${W.x} ${W.y + W.h * 0.45} L ${W.x + W.w} ${W.y + W.h * 0.45}`} stroke={INK} strokeWidth={4} opacity={0.25} />
      {/* glass glints */}
      <path d={`M ${W.x + 30} ${W.y + 60} L ${W.x + 70} ${W.y + 20} M ${W.x + 30} ${W.y + 100} L ${W.x + 100} ${W.y + 30}`} stroke={colors.white} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      {/* sill */}
      <rect x={W.x - 44} y={K.SILL_Y} width={W.w + 88} height={30} rx={10} fill={colors.white} stroke={INK} strokeWidth={8} />
      <path d={`M ${W.x - 28} ${K.SILL_Y + 10} L ${W.x + W.w - 40} ${K.SILL_Y + 10}`} stroke={colors.skyPale} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

export const KitchenShelf: React.FC = () => (
  <g>
    <rect x={826} y={520} width={260} height={24} rx={8} fill={colors.sunDeep} stroke={INK} strokeWidth={7} />
    {/* jars */}
    {[
      [870, colors.coralLight, 90],
      [946, colors.sunLight, 70],
      [1016, colors.leafLight, 100],
    ].map(([x, c, h], i) => (
      <g key={i}>
        <rect x={(x as number) - 28} y={520 - (h as number)} width={56} height={h as number} rx={12} fill={c as string} stroke={INK} strokeWidth={6} />
        <rect x={(x as number) - 31} y={520 - (h as number) - 14} width={62} height={18} rx={6} fill={colors.white} stroke={INK} strokeWidth={5} />
      </g>
    ))}
  </g>
);

/** Back wall, backsplash tiles, window + sill, fridge, shelf. */
export const KitchenBack: React.FC<{ fridgeTopDoor?: number; fridgeGlow?: number }> = ({ fridgeTopDoor = 0, fridgeGlow = 0 }) => (
  <svg width={K.W} height={K.H} viewBox={`0 0 ${K.W} ${K.H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <defs>
      <pattern id="kitchen-tiles" width={72} height={72} patternUnits="userSpaceOnUse">
        <rect width={72} height={72} fill={colors.skyPale} />
        <rect x={3} y={3} width={66} height={66} rx={8} fill={colors.white} opacity={0.55} />
      </pattern>
    </defs>
    {/* overscan: extend beyond the frame so camera shake never shows an edge */}
    <rect x={-200} y={-200} width={K.W + 400} height={K.H + 400} fill={colors.cream} />
    <rect x={-200} y={960} width={K.W + 400} height={K.COUNTER_TOP - 960} fill="url(#kitchen-tiles)" />
    <path d={`M -200 960 L ${K.W + 200} 960`} stroke={INK} strokeWidth={6} opacity={0.25} />
    {/* soft wall dots */}
    {[[340, 180], [880, 150], [160, 1880], [960, 760], [330, 660]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={10} fill={colors.sunLight} opacity={0.6} />
    ))}
    <KitchenWindow />
    <KitchenShelf />
    <Fridge topDoorOpen={fridgeTopDoor} glow={fridgeGlow} />
  </svg>
);

/** Counter (front layer) with the cutting board. */
export const KitchenCounter: React.FC<{ board?: boolean }> = ({ board = true }) => {
  const B = K.BOARD;
  return (
    <svg width={K.W} height={K.H} viewBox={`0 0 ${K.W} ${K.H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {/* worktop surface */}
      <rect x={-200} y={K.COUNTER_BACK} width={K.W + 400} height={K.COUNTER_TOP - K.COUNTER_BACK + 4} fill={colors.white} />
      <path d={`M -200 ${K.COUNTER_BACK} L ${K.W + 200} ${K.COUNTER_BACK}`} stroke={INK} strokeWidth={6} />
      {/* front edge band */}
      <rect x={-200} y={K.COUNTER_TOP} width={K.W + 400} height={44} fill={colors.sun} stroke={INK} strokeWidth={8} />
      <path d={`M -200 ${K.COUNTER_TOP + 14} L ${K.W + 200} ${K.COUNTER_TOP + 14}`} stroke={colors.sunLight} strokeWidth={6} />
      {/* cabinets */}
      <rect x={-200} y={K.COUNTER_TOP + 44} width={K.W + 400} height={K.H - K.COUNTER_TOP + 200} fill={colors.skyLight} />
      {[30, 380, 730].map((x) => (
        <g key={x}>
          <rect x={x} y={K.COUNTER_TOP + 76} width={320} height={460} rx={22} fill={colors.sky} stroke={INK} strokeWidth={7} />
          <rect x={x + 22} y={K.COUNTER_TOP + 98} width={276} height={416} rx={14} fill="none" stroke={colors.skyPale} strokeWidth={6} opacity={0.7} />
          <rect x={x + 130} y={K.COUNTER_TOP + 110} width={60} height={16} rx={8} fill={colors.sun} stroke={INK} strokeWidth={5} />
        </g>
      ))}
      {board && (
        <g>
          <rect x={B.x} y={B.y} width={B.w} height={B.h} rx={20} fill={colors.sunDeep} stroke={INK} strokeWidth={7} />
          <rect x={B.x + 10} y={B.y + 6} width={B.w - 20} height={B.h - 22} rx={14} fill={colors.sun} />
          <circle cx={B.x + 34} cy={B.y + B.h / 2 - 4} r={8} fill={colors.sunDeep} stroke={INK} strokeWidth={4} />
        </g>
      )}
    </svg>
  );
};
