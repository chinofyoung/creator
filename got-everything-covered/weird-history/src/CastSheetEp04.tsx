import React from "react";
import { Paper } from "./kit/Paper";
import { HalftoneDefs } from "./kit/Halftone";
import { SafeAreaGuide } from "./kit/SafeAreaGuide";
import { bodyFont, titleFont } from "./kit/fonts";
import { ink } from "./kit/palette";
import { MolassesTank } from "./kit/figures/MolassesTank";
import { MolassesPool, MolassesWave } from "./kit/figures/MolassesWave";
import { ElevatedRailway, Tenements, Wagon, WoodenBuilding } from "./kit/figures/Boston1919";
import { Rescuer, RESCUER_KNEE_Y } from "./kit/figures/Rescuer";
import { Bostonian } from "./kit/figures/Bostonian";
import { BENCH_TOP, Blueprint, Judge, JudgeBench } from "./kit/figures/Courtroom";
import { Gentleman } from "./kit/figures/Gentleman";

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number }> = ({ x, y, children, size = 20 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={ink.outline}>
    {children}
  </text>
);

const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
);

const R1A = 430;
const R1B = 700;
const R2A = 975;
const R2B = 1215;
const R3 = 1505;
const R4 = 1838;

/** Ep 4 design-review sheet: Boston, January 1919. */
export const CastSheetEp04: React.FC = () => {
  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
  const benchX = 180;
  const benchS = 0.38;
  const fS = 0.6;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
          CAST SHEET
        </text>
        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
          WEIRD HISTORY · EP04
        </text>

        {/* Row 1a: the tank leaking, being painted, bursting */}
        <Ground x0={50} x1={1030} y={R1A} />
        <MolassesTank x={col(0, 3)} y={R1A} scale={0.5} leak={0.85} />
        <Label x={col(0, 3)} y={R1A + 32}>TANK · LEAK 0.85</Label>
        <MolassesTank x={col(1, 3)} y={R1A} scale={0.5} leak={0.85} paint={0.55} />
        <Label x={col(1, 3)} y={R1A + 32}>TANK · PAINT 0.55</Label>
        <MolassesTank x={col(2, 3)} y={R1A} scale={0.5} paint={1} burst={0.8} />
        <Label x={col(2, 3)} y={R1A + 32}>TANK · BURST 0.8</Label>

        {/* Row 1b: the wave rolling */}
        <Ground x0={50} x1={1030} y={R1B} />
        {[0, 0.5, 1].map((p, i) => (
          <g key={p}>
            <MolassesWave x={col(i, 3) - 10} y={R1B} scale={0.33} progress={p} />
            <Label x={col(i, 3)} y={R1B + 32}>{`WAVE · PROGRESS ${p}`}</Label>
          </g>
        ))}

        {/* Row 2a: tenements, elevated railway straight and bent */}
        <Ground x0={50} x1={1030} y={R2A} />
        <Tenements x={col(0, 3)} y={R2A} scale={0.34} variant={0} />
        <Label x={col(0, 3)} y={R2A + 32}>TENEMENTS · V0</Label>
        <ElevatedRailway x={col(1, 3)} y={R2A} scale={0.34} span={820} train />
        <Label x={col(1, 3)} y={R2A + 32}>ELEVATED · TRAIN</Label>
        <ElevatedRailway x={col(2, 3)} y={R2A} scale={0.34} span={820} bend={1} train />
        <Label x={col(2, 3)} y={R2A + 32}>ELEVATED · BEND 1</Label>

        {/* Row 2b: wooden building whole and flattened, wagon, flooded street */}
        <Ground x0={50} x1={1030} y={R2B} />
        <WoodenBuilding x={col(0, 4)} y={R2B} scale={0.4} />
        <Label x={col(0, 4)} y={R2B + 32}>WOODEN · WHOLE</Label>
        <WoodenBuilding x={col(1, 4)} y={R2B} scale={0.4} collapse={1} />
        <WoodenBuilding x={col(1, 4) + 70} y={R2B - 118} scale={0.18} collapse={0.4} />
        <Ground x0={col(1, 4) + 30} x1={col(1, 4) + 110} y={R2B - 118} />
        <Label x={col(1, 4)} y={R2B + 32}>COLLAPSE 1 · (0.4)</Label>
        <Wagon x={col(2, 4) - 20} y={R2B} scale={0.42} />
        <Label x={col(2, 4)} y={R2B + 32}>WAGON</Label>
        <Tenements x={col(3, 4)} y={R2B} scale={0.3} variant={1} />
        <MolassesPool x={col(3, 4)} y={R2B + 4} width={230} level={34} />
        <Label x={col(3, 4)} y={R2B + 32}>POOL · LEVEL 34</Label>

        {/* Row 3: rescuers, runners at 25%, a stroller */}
        <Ground x0={50} x1={1030} y={R3} />
        <Rescuer x={140} y={R3} scale={fS} variant="firefighter" pose="wade" phase={0.25} />
        <MolassesPool x={150} y={R3 + 4} width={200} level={-RESCUER_KNEE_Y * fS + 4} />
        <Label x={140} y={R3 + 32}>FIREFIGHTER · WADE</Label>
        <Rescuer x={340} y={R3} scale={fS} variant="sailor" pose="pullRope" phase={0.5} ropeLength={180} />
        <Label x={360} y={R3 + 32}>SAILOR · PULLROPE</Label>
        <Rescuer x={560} y={R3} scale={fS} variant="sailor" pose="stand" facing="left" />
        <Label x={560} y={R3 + 32}>SAILOR · STAND</Label>
        {[0, 0.33, 0.66].map((ph, i) => (
          <Bostonian key={ph} x={680 + i * 52} y={R3} scale={0.25} variant={i === 1 ? "woman" : "man"} tint={i === 2 ? "khaki" : undefined} pose="run" phase={ph} />
        ))}
        <Label x={732} y={R3 + 32}>RUNNERS · 25%</Label>
        <Bostonian x={920} y={R3} scale={0.6} variant="woman" pose="stroll" phase={0.2} facing="left" tint="navy2" />
        <Label x={920} y={R3 + 32}>STROLL</Label>

        {/* Row 4: the court */}
        <Ground x0={50} x1={1030} y={R4} />
        <JudgeBench x={benchX} y={R4} scale={benchS} />
        <Judge x={benchX} y={R4 - BENCH_TOP * benchS} scale={benchS} gavel={0.2} />
        <Label x={benchX + 90} y={R4 + 32}>JUDGE · GAVEL 0.2 / 1</Label>
        <JudgeBench x={benchX + 190} y={R4} scale={0.22} />
        <Judge x={benchX + 190} y={R4 - BENCH_TOP * 0.22} scale={0.22} gavel={1} />
        <Gentleman x={560} y={R4} scale={0.55} variant="dealer" tint="navy2" pose="point" expression="smug" />
        <Label x={580} y={R4 + 32}>COMPANY MAN · POINT</Label>
        <Blueprint x={860} y={R4 - 20} scale={0.56} stamp />
        <Label x={860} y={R4 + 32}>BLUEPRINT · UNSAFE</Label>
      </svg>
      <SafeAreaGuide />
    </Paper>
  );
};
