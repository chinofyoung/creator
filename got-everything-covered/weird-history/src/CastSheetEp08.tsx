import React from "react";
import { Paper } from "./kit/Paper";
import { HalftoneDefs } from "./kit/Halftone";
import { SafeAreaGuide } from "./kit/SafeAreaGuide";
import { bodyFont, titleFont } from "./kit/fonts";
import { ink } from "./kit/palette";
import { Pig, PigPose } from "./kit/figures/Pig";
import { Farmer, FarmerPose, HbcMan, HbcManPose } from "./kit/figures/Settler";
import { Admiral, AdmiralPose, Side, Soldier1859, Soldier1859Pose } from "./kit/figures/Soldier1859";
import { Warship } from "./kit/figures/Warship";
import { Kaiser } from "./kit/figures/Kaiser";
import { Cannon, CampTable, Fence, FlagPin, FramedPortrait, IslandMap, MAP_ISLAND, PotatoPatch, RowBoat, ROWBOAT_FLOOR, Tent } from "./kit/figures/PigWarProps";

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; color?: string }> = ({ x, y, children, size = 20, color = ink.outline }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={color}>
    {children}
  </text>
);

const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
);

const R1 = 330;
const R2A = 730;
const R2B = 985;
const R2C = 1235;
const R3 = 1500;
const R4 = 1835;

const PIG_POSES: PigPose[] = ["stand", "munch", "sit", "smug"];
const POSE_STRIP: ({ who: "farmer"; pose: FarmerPose } | { who: "hbc"; pose: HbcManPose } | { who: "admiral"; pose: AdmiralPose })[] = [
  { who: "farmer", pose: "glare" },
  { who: "farmer", pose: "aim" },
  { who: "farmer", pose: "offer" },
  { who: "hbc", pose: "armsCrossed" },
  { who: "hbc", pose: "toast" },
  { who: "admiral", pose: "lower" },
  { who: "admiral", pose: "shakeHead" },
];
const SOLDIER_POSES: Soldier1859Pose[] = ["row", "march", "toast", "play", "plantFlag"];

/** Ep 8 design-review sheet: the Pig War, San Juan Island, 1859. */
export const CastSheetEp08: React.FC = () => {
  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
          CAST SHEET
        </text>
        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
          WEIRD HISTORY · EP08
        </text>

        {/* Row 1: the pig in every pose, then with the laurel */}
        <Ground x0={50} x1={1030} y={R1} />
        {PIG_POSES.map((p, i) => (
          <g key={p}>
            <Pig x={col(i, 5)} y={R1} scale={0.72} pose={p} phase={0.2} />
            <Label x={col(i, 5)} y={R1 + 30}>{p.toUpperCase()}</Label>
          </g>
        ))}
        <Pig x={col(4, 5)} y={R1} scale={0.72} pose="smug" laurel />
        <Label x={col(4, 5)} y={R1 + 30}>SMUG · LAUREL</Label>

        {/* Row 2a: the principals */}
        <Ground x0={50} x1={1030} y={R2A} />
        <Farmer x={col(0, 5)} y={R2A} scale={0.92} pose="stand" />
        <Label x={col(0, 5)} y={R2A + 30}>FARMER · CUTLAR</Label>
        <HbcMan x={col(1, 5)} y={R2A} scale={0.92} pose="stand" />
        <Label x={col(1, 5)} y={R2A + 30}>HBC · GRIFFIN</Label>
        <Soldier1859 x={col(2, 5) - 10} y={R2A} scale={0.92} side="us" pose="stand" />
        <Label x={col(2, 5)} y={R2A + 30} color={ink.navy}>US INFANTRY</Label>
        <Soldier1859 x={col(3, 5) - 10} y={R2A} scale={0.92} side="british" pose="stand" />
        <Label x={col(3, 5)} y={R2A + 30} color={ink.brick}>ROYAL MARINE</Label>
        <Admiral x={col(4, 5) - 20} y={R2A} scale={0.92} pose="telescope" />
        <Label x={col(4, 5)} y={R2A + 30}>ADMIRAL BAYNES</Label>

        {/* Row 2b: civilian and admiral poses */}
        <Ground x0={50} x1={1030} y={R2B} />
        {POSE_STRIP.map((e, i) => {
          const cx = 100 + i * 134 - (e.pose === "aim" ? 30 : 0);
          const s = 0.56;
          return (
            <g key={`${e.who}${e.pose}`}>
              {e.who === "farmer" && <Farmer x={cx} y={R2B} scale={s} pose={e.pose} />}
              {e.who === "hbc" && <HbcMan x={cx} y={R2B} scale={s} pose={e.pose} />}
              {e.who === "admiral" && <Admiral x={cx} y={R2B} scale={s} pose={e.pose} phase={0.25} />}
              <Label x={100 + i * 134} y={R2B + 26} size={15}>{e.pose.toUpperCase()}</Label>
            </g>
          );
        })}

        {/* Row 2c: soldier poses, US then British */}
        <Ground x0={50} x1={1030} y={R2C} />
        {(["us", "british"] as Side[]).flatMap((side, si) =>
          SOLDIER_POSES.map((p, i) => {
            const cx = 90 + (si * 5 + i) * 90;
            return (
              <g key={`${side}${p}`}>
                <Soldier1859 x={cx} y={R2C} scale={0.46} side={side} pose={p} phase={p === "play" ? 0.15 : 0.3} />
                <Label x={cx + 6} y={R2C + 26} size={14} color={side === "us" ? ink.navy : ink.brick}>
                  {p.toUpperCase()}
                </Label>
              </g>
            );
          }),
        )}

        {/* Row 3: warship, the Kaiser, the map at two border states, the potato patch with its fence */}
        <Ground x0={50} x1={1030} y={R3} />
        <Warship x={200} y={R3 - 10} scale={0.36} bob={0.2} />
        <Label x={200} y={R3 + 30}>WARSHIP · 1850s</Label>
        <Kaiser x={395} y={R3} scale={0.6} pose="tap" />
        <Label x={395} y={R3 + 30}>KAISER · TAP</Label>
        <IslandMap x={592} y={R3 - 90} scale={0.27} border={0.5} />
        <FlagPin x={592 + MAP_ISLAND[0] * 0.27 - 8} y={R3 - 90 + MAP_ISLAND[1] * 0.27} scale={0.32} side="us" />
        <FlagPin x={592 + MAP_ISLAND[0] * 0.27 + 10} y={R3 - 90 + MAP_ISLAND[1] * 0.27 + 4} scale={0.32} side="british" wave={0.4} />
        <Label x={592} y={R3 + 30} size={14}>MAP · BORDER 0.5 · PINS</Label>
        <IslandMap x={778} y={R3 - 90} scale={0.27} border={1} owner="us" />
        <Label x={778} y={R3 + 30} size={14}>BORDER 1 · OWNER US</Label>
        <Fence x={945} y={R3 - 16} scale={0.36} width={380} />
        <PotatoPatch x={945} y={R3} scale={0.36} rustle={0.6} phase={0.1} />
        <Label x={945} y={R3 + 30} size={16}>PATCH · FENCE</Label>

        {/* Row 4: tents, cannon, camp table, rowboat, and the framed portrait with the pig */}
        <Ground x0={50} x1={1030} y={R4} />
        <Tent x={110} y={R4} scale={0.5} side="us" />
        <Label x={120} y={R4 + 30} size={16} color={ink.navy}>TENT · US</Label>
        <Tent x={250} y={R4} scale={0.5} side="british" />
        <Label x={250} y={R4 + 30} size={16} color={ink.brick}>TENT · BRITISH</Label>
        <Cannon x={385} y={R4} scale={0.48} />
        <Label x={390} y={R4 + 30} size={16}>CANNON</Label>
        <CampTable x={545} y={R4} scale={0.4} bats />
        <Label x={545} y={R4 + 30} size={16}>CAMP TABLE · BATS</Label>
        <RowBoat x={700} y={R4 - 6} scale={0.3}>
          <Soldier1859 x={-60} y={ROWBOAT_FLOOR[1]} scale={1} side="us" pose="row" phase={0.1} />
          <Soldier1859 x={70} y={ROWBOAT_FLOOR[1]} scale={1} side="us" pose="row" phase={0.1} />
        </RowBoat>
        <Label x={700} y={R4 + 30} size={16}>ROWBOAT</Label>
        <FramedPortrait x={885} y={R4} scale={0.6}>
          <Pig x={-6} y={-12} scale={1.15} pose="smug" laurel />
        </FramedPortrait>
        <Label x={885} y={R4 + 30} size={16}>PORTRAIT · LAUREL PIG</Label>
        <Pig x={985} y={R4} scale={0.22} pose="stand" />
      </svg>
      <SafeAreaGuide />
    </Paper>
  );
};
