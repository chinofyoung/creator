import React from "react";
import { ink } from "../../../../kit/palette";
import { titleFont } from "../../../../kit/fonts";
import { EiffelTower } from "../../../../kit/figures/EiffelTower";
import { W } from "../../../ep01/scenes/parts/Backdrop";

/**
 * A grand hotel suite wall: striped mustard wallpaper, a tall window with navy drapes
 * (the tower small in it), navy wainscot from `dado` down, gilt crown moulding.
 * Needs HalftoneDefs and SkyDefs.
 */
export const HotelWall: React.FC<{ dado: number; floor: number; windowX?: number; winTop?: number; plaque?: string; towerInWindow?: boolean }> = ({
  dado,
  floor,
  windowX = 475,
  winTop = 330,
  plaque,
  towerInWindow = true,
}) => {
  const clipId = `hotel-window-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const stripes: React.ReactNode[] = [];
  for (let x = 0; x < W; x += 72) stripes.push(<rect key={x} x={x} y={0} width={30} height={dado} fill={ink.khaki} opacity={0.35} />);
  const wx0 = windowX - 130;
  const wx1 = windowX + 130;
  const wy0 = winTop;
  const wy1 = dado - 60;
  return (
    <g>
      <rect x={0} y={0} width={W} height={dado} fill={ink.mustard} />
      {stripes}
      <rect x={0} y={0} width={W} height={dado} fill="url(#ht-brick)" opacity={0.18} />
      {/* window: evening sky, a sliver of rooftops and the tower */}
      <defs>
        <clipPath id={clipId}>
          <path d={`M${wx0},${wy1} L${wx0},${wy0 + 80} Q${windowX},${wy0 - 50} ${wx1},${wy0 + 80} L${wx1},${wy1} Z`} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x={wx0} y={wy0 - 60} width={wx1 - wx0} height={wy1 - wy0 + 60} fill={ink.navy2} />
        <rect x={wx0} y={wy0 - 60} width={wx1 - wx0} height={wy1 - wy0 + 60} fill="url(#ht-paper)" opacity={0.18} />
        <circle cx={windowX + 70} cy={wy0 + 120} r={46} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
        {towerInWindow && <EiffelTower x={windowX - 20} y={wy1 - 30} scale={0.36} />}
        <rect x={wx0} y={wy1 - 40} width={wx1 - wx0} height={40} fill={ink.navy} />
      </g>
      <path d={`M${wx0},${wy1} L${wx0},${wy0 + 80} Q${windowX},${wy0 - 50} ${wx1},${wy0 + 80} L${wx1},${wy1} Z`} fill="none" stroke={ink.outline} strokeWidth={10} />
      <path d={`M${windowX},${wy0 + 16} L${windowX},${wy1} M${wx0},${(wy0 + wy1) / 2 + 40} L${wx1},${(wy0 + wy1) / 2 + 40}`} stroke={ink.paper} strokeWidth={10} />
      <path d={`M${windowX},${wy0 + 16} L${windowX},${wy1} M${wx0},${(wy0 + wy1) / 2 + 40} L${wx1},${(wy0 + wy1) / 2 + 40}`} stroke={ink.outline} strokeWidth={3} />
      <rect x={wx0 - 30} y={wy1} width={wx1 - wx0 + 60} height={22} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
      {/* drapes */}
      {[-1, 1].map((s) => {
        const ox = s < 0 ? wx0 - 10 : wx1 + 10;
        const d = `M${ox - s * 10},${wy0 - 90} L${ox + s * 120},${wy0 - 90} Q${ox + s * 90},${(wy0 + wy1) / 2} ${ox + s * 130},${dado} L${ox - s * 40},${dado} Q${ox + s * 10},${(wy0 + wy1) / 2} ${ox - s * 10},${wy0 - 90} Z`;
        return (
          <g key={s}>
            <path d={d} fill={ink.brick} />
            <path d={d} fill="url(#ht-navy)" opacity={0.35} />
            <path d={`M${ox + s * 40},${wy0 - 80} Q${ox + s * 30},${(wy0 + wy1) / 2} ${ox + s * 60},${dado - 10}`} stroke={ink.outline} strokeWidth={4} fill="none" opacity={0.6} />
            <path d={d} fill="none" stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
          </g>
        );
      })}
      <rect x={wx0 - 70} y={wy0 - 110} width={wx1 - wx0 + 140} height={26} rx={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
      {plaque && (
        <g>
          <rect x={windowX - 150} y={wy0 - 196} width={300} height={66} rx={10} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
          <rect x={windowX - 140} y={wy0 - 186} width={280} height={46} rx={6} fill="none" stroke={ink.mustard} strokeWidth={3} />
          <text x={windowX} y={wy0 - 148} textAnchor="middle" fontFamily={titleFont} fontSize={40} letterSpacing={3} fill={ink.mustard}>
            {plaque}
          </text>
        </g>
      )}
      {/* wainscot and floor */}
      <rect x={0} y={dado} width={W} height={floor - dado} fill={ink.navy2} />
      <rect x={0} y={dado} width={W} height={floor - dado} fill="url(#ht-navy)" opacity={0.5} />
      {[60, 330, 600, 870].map((x) => (
        <rect key={x} x={x} y={dado + 30} width={190} height={floor - dado - 60} fill="none" stroke={ink.mustard} strokeWidth={4} opacity={0.8} />
      ))}
      <rect x={0} y={dado - 8} width={W} height={20} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
      <rect x={0} y={floor} width={W} height={1920 - floor} fill={ink.brick} />
      <rect x={0} y={floor} width={W} height={1920 - floor} fill="url(#ht-ink)" opacity={0.25} />
      <path d={`M0,${floor} L${W},${floor}`} stroke={ink.outline} strokeWidth={7} />
    </g>
  );
};

/** A gilt chandelier hung from the ceiling at x by a chain of length `len`; swings by `deg`. */
export const Chandelier: React.FC<{ x: number; len: number; scale?: number; deg?: number }> = ({ x, len, scale = 1, deg = 0 }) => {
  const w = 5 / scale;
  const arms = [-1, -0.5, 0, 0.5, 1];
  return (
    <g transform={`translate(${x},0) rotate(${deg})`}>
      <path d={`M0,0 L0,${len}`} stroke={ink.outline} strokeWidth={6} />
      <g transform={`translate(0,${len}) scale(${scale})`}>
        <path d="M-150,40 Q-150,90 0,96 Q150,90 150,40" stroke={ink.outline} strokeWidth={w + 8} fill="none" />
        <path d="M-150,40 Q-150,90 0,96 Q150,90 150,40" stroke={ink.mustard} strokeWidth={8} fill="none" />
        <path d="M-90,30 Q-90,64 0,68 Q90,64 90,30" stroke={ink.outline} strokeWidth={w + 6} fill="none" />
        <path d="M-90,30 Q-90,64 0,68 Q90,64 90,30" stroke={ink.mustard} strokeWidth={6} fill="none" />
        <path d="M-26,0 L26,0 L40,96 Q0,140 -40,96 Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
        <path d="M-26,0 L26,0 L40,96 Q0,140 -40,96 Z" fill="url(#ht-brick)" opacity={0.35} />
        {/* candles and flames */}
        {arms.map((a) => {
          const cx = a * 150;
          const cy = 40 - Math.abs(a) * 4;
          return (
            <g key={a}>
              <rect x={cx - 9} y={cy - 46} width={18} height={44} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.8} />
              <path d={`M${cx},${cy - 76} Q${cx + 12},${cy - 56} ${cx},${cy - 48} Q${cx - 12},${cy - 56} ${cx},${cy - 76} Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
              <path d={`M${cx - 18},${cy} L${cx + 18},${cy}`} stroke={ink.outline} strokeWidth={w * 1.6} strokeLinecap="round" />
            </g>
          );
        })}
        {/* crystal drops */}
        {[-120, -60, 0, 60, 120].map((cx) => (
          <path key={cx} d={`M${cx},${cx === 0 ? 132 : 90 + Math.abs(cx) * -0.05} l-8,16 l8,16 l8,-16 Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.6} />
        ))}
      </g>
    </g>
  );
};

/**
 * The meeting table seen from the front: a table top `depth` deep from y, then the
 * tablecloth hanging down to `foot`, x0..x1.
 */
export const Table: React.FC<{ y: number; foot: number; x0: number; x1: number; depth?: number; fill?: string }> = ({ y, foot, x0, x1, depth = 46, fill = ink.paper }) => {
  const sl = Math.min(80, depth * 0.4);
  const top = `M${x0 + sl},${y} L${x1 - sl},${y} L${x1},${y + depth} L${x0},${y + depth} Z`;
  const cloth = `M${x0},${y + depth} L${x1},${y + depth} L${x1 + 10},${foot} Q${(x0 + x1) / 2},${foot + 16} ${x0 - 10},${foot} Z`;
  return (
    <g>
      <path d={cloth} fill={ink.outline} transform="translate(10,10)" />
      <path d={top} fill={fill} />
      <path d={top} fill="url(#ht-khaki)" opacity={0.5} />
      <path d={top} fill="none" stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
      <path d={cloth} fill={fill} />
      <path d={cloth} fill="url(#ht-khaki)" opacity={0.35} />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = x0 + ((x1 - x0) / 9) * (i + 0.5);
        return <path key={i} d={`M${x},${y + depth + 14} Q${x + 10},${(y + depth + foot) / 2} ${x - 4},${foot - 6}`} stroke={ink.outline} strokeWidth={3} opacity={0.35} fill="none" />;
      })}
      {foot - y - depth > 40 && <path d={`M${x0},${y + depth + 28} L${x1},${y + depth + 28}`} stroke={ink.brick} strokeWidth={10} />}
      <path d={cloth} fill="none" stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};
