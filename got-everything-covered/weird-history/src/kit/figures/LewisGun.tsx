import React from "react";
import { ink } from "../palette";
import { ell, offFor, Plate, strokeFor, useScreenScale } from "./shared";

export type LewisGunProps = {
  /** Ground point under the tripod's centre, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 340 px long, 190 px tall. */
  scale?: number;
  /**
   * Barrel direction in degrees: 0 = pointing right, 90 = straight up, 180 = pointing left.
   * Past vertical the gun is mirrored so the pan magazine always stays on top.
   */
  angleDeg?: number;
};

/** Pivot height of the gun above the ground (gun-local units). */
export const LEWIS_PIVOT_H = 118;

/** Lewis gun on a tripod: fat finned barrel jacket, flat pan magazine on top, wooden butt. */
export const LewisGun: React.FC<LewisGunProps> = ({ x, y, scale = 1, angleDeg = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const a = ((angleDeg % 360) + 360) % 360;
  const mirrored = a > 90 && a < 270;
  const elev = mirrored ? 180 - a : a; // elevation in the un-mirrored drawing
  const fins = [];
  for (let fx = 14; fx <= 132; fx += 13) fins.push(`M${fx},-19 L${fx},15`);
  const spokes = [];
  for (let i = 0; i < 10; i++) {
    const t = (i / 10) * Math.PI * 2;
    spokes.push(`M${-46 + Math.cos(t) * 10},${-33 + Math.sin(t) * 3} L${-46 + Math.cos(t) * 40},${-33 + Math.sin(t) * 11}`);
  }
  return (
    <g transform={`translate(${x},${y}) scale(${scale * (mirrored ? -1 : 1)},${scale})`}>
      {/* tripod */}
      <g strokeLinecap="round">
        <path d={`M0,${-LEWIS_PIVOT_H} L-70,0 M0,${-LEWIS_PIVOT_H} L72,0 M0,${-LEWIS_PIVOT_H} L12,-10`} stroke={ink.outline} strokeWidth={9 + 2 * w} />
        <path d={`M0,${-LEWIS_PIVOT_H} L-70,0 M0,${-LEWIS_PIVOT_H} L72,0 M0,${-LEWIS_PIVOT_H} L12,-10`} stroke={ink.navy2} strokeWidth={9} />
        <path d="M-80,0 L-60,0 M62,0 L82,0 M4,-10 L20,-10" stroke={ink.outline} strokeWidth={w * 1.4} />
      </g>
      <Plate d={`M-14,${-LEWIS_PIVOT_H - 6} L14,${-LEWIS_PIVOT_H - 6} L18,${-LEWIS_PIVOT_H + 22} L-18,${-LEWIS_PIVOT_H + 22}Z`} fill={ink.brick} w={w} off={off} />
      <g transform={`translate(0,${-LEWIS_PIVOT_H}) rotate(${-elev})`}>
        {/* wooden butt stock */}
        <Plate d="M-150,-6 L-86,-10 L-86,10 L-150,26 Q-158,10 -150,-6Z" fill={ink.khaki} w={w} off={off} />
        {/* pistol grip + trigger guard */}
        <Plate d="M-82,6 L-64,6 L-70,34 L-88,32Z" fill={ink.khaki} w={w * 0.9} off={off} />
        <path d="M-64,8 Q-54,20 -66,22" stroke={ink.outline} strokeWidth={w * 0.7} fill="none" />
        {/* receiver */}
        <Plate d="M-90,-14 L0,-14 L0,12 L-90,12Z" fill={ink.navy2} w={w} off={off} />
        {/* fat finned barrel jacket */}
        <Plate d="M-2,-21 L136,-21 L136,17 L-2,17Z" fill={ink.navy2} ht="ht-navy" htOpacity={0.6} w={w} off={off} />
        {!lod && <path d={fins.join(" ")} stroke={ink.outline} strokeWidth={w * 0.5} />}
        {lod && <path d="M40,-19 L40,15 M80,-19 L80,15 M120,-19 L120,15" stroke={ink.outline} strokeWidth={w * 0.5} />}
        <path d="M4,-15 L132,-15" stroke={ink.paper} strokeWidth={3.5} opacity={0.65} />
        {/* jacket nose cone + muzzle */}
        <Plate d="M134,-21 L170,-9 L170,5 L134,17Z" fill={ink.navy2} w={w} off={off} />
        <Plate d="M168,-6 L192,-6 L192,2 L168,2Z" fill={ink.outline} w={w * 0.7} off={0} />
        {/* pan magazine: flat drum on top */}
        <Plate d="M-88,-33 L-4,-33 L-4,-24 Q-46,-12 -88,-24Z" fill={ink.khaki} ht="ht-navy" htOpacity={0.55} w={w} off={off} />
        <Plate d={ell(-46, -33, 42, 12)} fill={ink.khaki} w={w} off={off} />
        {!lod && <path d={spokes.join(" ")} stroke={ink.outline} strokeWidth={w * 0.4} />}
        <path d={ell(-46, -33, 9, 3.4)} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
      </g>
    </g>
  );
};
