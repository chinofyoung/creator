import React from "react";
import { interpolate } from "remotion";
import { ink } from "../../../../kit/palette";
import { LewisGun, LEWIS_PIVOT_H } from "../../../../kit/figures/LewisGun";
import { Soldier, SoldierExpression, SoldierPose } from "../../../../kit/figures/Soldier";
import { TRUCK_BED } from "../../../../kit/figures/Truck";
import { Dust } from "./Backdrop";

/** Truck-local gun placement (same spot as the Truck's built-in gun). */
const GUN = { x: -180, y: -236, s: 0.7 };

/** Truck-local muzzle point for a barrel angle (deg, 0 = forward/right in truck-local space). */
export const gunMuzzle = (angleDeg: number, along = 1): [number, number] => {
  const a = (angleDeg * Math.PI) / 180;
  const len = 192 * GUN.s * along;
  return [GUN.x + Math.cos(a) * len, GUN.y - LEWIS_PIVOT_H * GUN.s - Math.sin(a) * len];
};

/**
 * Crew for the Truck's bed (truck-local coordinates, drawn as if facing right): the gunner
 * plus a Lewis gun whose angle we control, so jolts can knock it up at the empty sky.
 * `puffs` are frames when a smoke puff left the muzzle; `popAt` flashes a starburst behind the gun.
 */
export const GunnerRig: React.FC<{
  f: number;
  pose: SoldierPose;
  expression: SoldierExpression;
  flip?: boolean;
  gunAngle: number;
  puffs?: number[];
  popAt?: number;
}> = ({ f, pose, expression, flip, gunAngle, puffs = [], popAt }) => {
  const flash = popAt === undefined ? 0 : interpolate(f - popAt, [0, 3, 12], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const star: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = i % 2 ? 60 : 130;
    star.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
  }
  const [px, py] = gunMuzzle(gunAngle, 0.35);
  return (
    <g>
      {flash > 0.01 && (
        <g transform={`translate(${px},${py}) scale(${0.6 + flash * 0.8})`} opacity={flash}>
          <path d={`M${star.join(" L")}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
        </g>
      )}
      <Soldier
        x={TRUCK_BED.gunnerX}
        y={TRUCK_BED.floorY}
        scale={0.62}
        facing={flip ? "right" : "left"}
        pose={pose}
        expression={expression}
        hat="slouch"
      />
      <LewisGun x={GUN.x} y={GUN.y} scale={GUN.s} angleDeg={gunAngle} />
      {puffs.map((t, i) => {
        const age = (f - t) / 14;
        const [mx, my] = gunMuzzle(gunAngle, 1.15 + age * 0.9);
        return <Dust key={i} x={mx} y={my - age * 20} r={16 + age * 22} opacity={1 - age} />;
      })}
    </g>
  );
};
