import React from "react";
import { Paper } from "./kit/Paper";
import { HalftoneDefs } from "./kit/Halftone";
import { SafeAreaGuide } from "./kit/SafeAreaGuide";
import { bodyFont, titleFont } from "./kit/fonts";
import { ink } from "./kit/palette";
import { Emu, EmuExpression, EmuPose } from "./kit/figures/Emu";
import { Soldier, SoldierExpression, SoldierPose } from "./kit/figures/Soldier";
import { Truck, TRUCK_BED } from "./kit/figures/Truck";
import { LewisGun } from "./kit/figures/LewisGun";

const EMUS: [EmuPose, EmuExpression][] = [
  ["run", "smug"],
  ["stand", "neutral"],
  ["peck", "chewing"],
  ["lookBack", "alert"],
  ["heroic", "smug"],
];

const SOLDIERS: [SoldierPose, SoldierExpression, "slouch" | "peaked"][] = [
  ["stand", "neutral", "slouch"],
  ["salute", "proud", "peaked"],
  ["panic", "shocked", "slouch"],
  ["gunner", "gritted", "slouch"],
  ["slump", "glum", "slouch"],
  ["spin", "shocked", "slouch"],
];

const HERO_EMU = 0.82;
const HERO_SOLDIER = 0.74;

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number }> = ({ x, y, children, size = 22 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={ink.outline}>
    {children}
  </text>
);

const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
);

/** Design-review sheet for every figure pose, at hero size and at 25% (phone-distance) size. */
export const CastSheet: React.FC = () => {
  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
          CAST SHEET
        </text>
        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
          WEIRD HISTORY · EP01
        </text>

        {/* Row 1: emu poses at hero scale */}
        <Ground x0={50} x1={1030} y={500} />
        {EMUS.map(([pose, ex], i) => (
          <g key={pose}>
            <Emu x={col(i, 5) - (pose === "peck" ? 60 : 0)} y={500} scale={HERO_EMU} facing="right" pose={pose} expression={ex} cycle={0.15} />
            <Label x={col(i, 5)} y={536}>{`${pose.toUpperCase()} · ${ex}`}</Label>
          </g>
        ))}

        {/* Row 2: the same poses at 25% */}
        <Ground x0={50} x1={1030} y={660} />
        {EMUS.map(([pose, ex], i) => (
          <Emu key={pose} x={col(i, 5)} y={660} scale={HERO_EMU * 0.25} facing="right" pose={pose} expression={ex} cycle={0.15} />
        ))}
        <Label x={540} y={694} size={20}>
          25% SCALE
        </Label>

        {/* Row 3: soldier poses */}
        <Ground x0={50} x1={1030} y={1010} />
        {SOLDIERS.map(([pose, ex, hat], i) => (
          <g key={pose}>
            <Soldier x={col(i, 6)} y={1010} scale={HERO_SOLDIER} facing="right" pose={pose} expression={ex} hat={hat} />
            <Label x={col(i, 6)} y={1044} size={20}>{`${pose.toUpperCase()}`}</Label>
            <Label x={col(i, 6)} y={1066} size={18}>{ex}</Label>
          </g>
        ))}

        {/* Row 4: the truck at bounce 0 and 0.5, plus the gun alone */}
        <Ground x0={50} x1={620} y={1400} />
        <Truck
          x={330}
          y={1400}
          scale={0.66}
          facing="right"
          bounce={0}
          withGun
          crew={<Soldier x={TRUCK_BED.gunnerX} y={TRUCK_BED.floorY} scale={0.62} facing="left" pose="gunner" expression="gritted" />}
        />
        <Label x={330} y={1436}>TRUCK · BOUNCE 0</Label>
        <Ground x0={50} x1={620} y={1800} />
        <Truck
          x={330}
          y={1800}
          scale={0.66}
          facing="right"
          bounce={0.5}
          withGun
          crew={<Soldier x={TRUCK_BED.gunnerX} y={TRUCK_BED.floorY} scale={0.62} facing="left" pose="panic" expression="shocked" />}
        />
        <Label x={330} y={1836}>TRUCK · BOUNCE 0.5</Label>
        <Ground x0={680} x1={1030} y={1400} />
        <LewisGun x={840} y={1400} scale={0.9} angleDeg={12} />
        <Label x={840} y={1436}>LEWIS GUN · 12°</Label>
        <Ground x0={680} x1={1030} y={1800} />
        <LewisGun x={850} y={1800} scale={0.9 * 0.25 * 2} angleDeg={168} />
        <Emu x={960} y={1800} scale={0.3} facing="left" pose="run" expression="smug" cycle={0.6} />
        <Soldier x={720} y={1800} scale={0.3} facing="right" pose="panic" expression="shocked" />
        <Label x={850} y={1836} size={20}>SMALL MIX · 30%</Label>
      </svg>
      <SafeAreaGuide />
    </Paper>
  );
};
