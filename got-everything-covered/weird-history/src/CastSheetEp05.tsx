import React from "react";
import { Paper } from "./kit/Paper";
import { HalftoneDefs } from "./kit/Halftone";
import { SafeAreaGuide } from "./kit/SafeAreaGuide";
import { bodyFont, titleFont } from "./kit/fonts";
import { ink } from "./kit/palette";
import { ItalianSoldier } from "./kit/figures/ItalianSoldier";
import { Bucket, Well } from "./kit/figures/Bucket";
import { CityWall, Ghirlandina, MuseumCase, TwoTowers } from "./kit/figures/ItalianCities";
import { Emperor, Pope } from "./kit/figures/PopeEmperor";
import { Poet } from "./kit/figures/Poet";

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; color?: string }> = ({ x, y, children, size = 20, color = ink.outline }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={color}>
    {children}
  </text>
);

const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
);

const R1A = 440;
const R1B = 772;
const R2 = 1080;
const R3 = 1470;
const R4 = 1840;

/** Ep 5 design-review sheet: Modena vs Bologna, 1325. */
export const CastSheetEp05: React.FC = () => {
  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
  const s = 0.55;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
          CAST SHEET
        </text>
        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
          WEIRD HISTORY · EP05
        </text>

        {/* Row 1a: Modena */}
        <Ground x0={50} x1={1030} y={R1A} />
        <ItalianSoldier x={col(0, 4) - 20} y={R1A} scale={s} city="modena" pose="tiptoe" phase={0} expression="sneaky" />
        <Label x={col(0, 4)} y={R1A + 32}>MODENA · TIPTOE</Label>
        <ItalianSoldier x={col(1, 4)} y={R1A} scale={s} city="modena" pose="carryBucket" phase={0.1} expression="sneaky" variant={1} />
        <Label x={col(1, 4)} y={R1A + 32}>CARRYBUCKET</Label>
        <ItalianSoldier x={col(2, 4)} y={R1A} scale={s} city="modena" pose="cheer" phase={0.25} expression="proud" variant={2} banner />
        <Label x={col(2, 4)} y={R1A + 32}>CHEER · BANNER</Label>
        <ItalianSoldier x={col(3, 4) - 20} y={R1A} scale={s} city="modena" pose="stand" expression="nervous" facing="left" />
        <Label x={col(3, 4)} y={R1A + 32}>STAND · NERVOUS</Label>

        {/* Row 1b: Bologna */}
        <Ground x0={50} x1={1030} y={R1B} />
        <ItalianSoldier x={col(0, 4) - 10} y={R1B} scale={s} city="bologna" pose="march" phase={0.1} expression="proud" banner />
        <Label x={col(0, 4)} y={R1B + 32}>BOLOGNA · MARCH</Label>
        <ItalianSoldier x={col(1, 4) - 70} y={R1B} scale={s} city="bologna" pose="charge" phase={0.1} variant={2} />
        <Label x={col(1, 4)} y={R1B + 32}>CHARGE</Label>
        <ItalianSoldier x={col(2, 4) - 30} y={R1B} scale={s} city="bologna" pose="herald" expression="neutral" variant={1} scrollText={["RETURN", "OUR", "BUCKET"]} />
        <Label x={col(2, 4)} y={R1B + 32}>HERALD</Label>
        <ItalianSoldier x={col(3, 4) - 30} y={R1B} scale={s} city="bologna" pose="sit" expression="glum" />
        <Label x={col(3, 4)} y={R1B + 32}>SIT · GLUM</Label>

        {/* Row 2: the bucket at three swings, the well with and without it */}
        <Ground x0={50} x1={1030} y={R2} />
        {[-1, 0, 1].map((sw, i) => (
          <g key={sw}>
            <Bucket x={120 + i * 150} y={R2 - 20} scale={0.55} swing={sw} ropeLength={110} />
            <Label x={120 + i * 150} y={R2 + 32}>{`SWING ${sw}`}</Label>
          </g>
        ))}
        <Well x={650} y={R2} scale={0.44} hasBucket />
        <Label x={650} y={R2 + 32}>WELL · BUCKET</Label>
        <Well x={885} y={R2} scale={0.44} hasBucket={false} />
        <Label x={885} y={R2 + 32}>WELL · EMPTY</Label>

        {/* Row 3: the two cities, the wall, the museum */}
        <Ground x0={50} x1={1030} y={R3} />
        <Ghirlandina x={140} y={R3} scale={0.33} />
        <Label x={140} y={R3 + 32} color={ink.navy}>GHIRLANDINA</Label>
        <TwoTowers x={340} y={R3} scale={0.32} />
        <Label x={340} y={R3 + 32} color={ink.brick}>TWO TOWERS</Label>
        <CityWall x={600} y={R3} scale={0.4} width={600} gate />
        <Label x={600} y={R3 + 32}>CITY WALL · GATE</Label>
        <MuseumCase x={880} y={R3} scale={0.5}>
          <Bucket x={0} y={0} scale={1} />
        </MuseumCase>
        <Label x={880} y={R3 + 32}>MUSEUM CASE</Label>

        {/* Row 4: the powers behind it, and the poet */}
        <Ground x0={50} x1={1030} y={R4} />
        <Pope x={170} y={R4} scale={0.45} />
        <Label x={170} y={R4 + 32}>POPE</Label>
        <Emperor x={450} y={R4} scale={0.45} />
        <Label x={450} y={R4 + 32}>EMPEROR</Label>
        <Poet x={740} y={R4} scale={0.8} writing={0.6} />
        <Label x={820} y={R4 + 32}>POET · WRITING 0.6</Label>
      </svg>
      <SafeAreaGuide />
    </Paper>
  );
};
