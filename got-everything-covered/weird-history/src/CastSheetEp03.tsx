import React from "react";
import { Paper } from "./kit/Paper";
import { HalftoneDefs } from "./kit/Halftone";
import { SafeAreaGuide } from "./kit/SafeAreaGuide";
import { bodyFont, titleFont } from "./kit/fonts";
import { ink } from "./kit/palette";
import { Dancer } from "./kit/figures/Dancer";
import { Doctor } from "./kit/figures/Doctor";
import { Musician } from "./kit/figures/Musician";
import { HELD_SPACING, StrongMan } from "./kit/figures/StrongMan";
import { Cathedral, HillChapel, Stage, STAGE_TOP, TimberHouse } from "./kit/figures/MedievalTown";

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number }> = ({ x, y, children, size = 20 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={ink.outline}>
    {children}
  </text>
);

const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
);

const R1 = 540;
const R2 = 930;
const R3 = 1310;
const R4 = 1832;

/** Ep 3 design-review sheet: the Strasbourg 1518 cast and props. */
export const CastSheetEp03: React.FC = () => {
  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
  const heldX = 520;
  const heldS = 0.62;
  const stageX = 820;
  const stageS = 0.36;
  const deck = R4 - 260 - STAGE_TOP * stageS;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
          CAST SHEET
        </text>
        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
          WEIRD HISTORY · EP03
        </text>

        {/* Row 1: Frau Troffea's dance cycle */}
        <Ground x0={50} x1={1030} y={R1} />
        {[0, 0.25, 0.5, 0.75].map((ph, i) => (
          <g key={ph}>
            <Dancer x={col(i, 4)} y={R1} scale={0.92} variant="troffea" pose="dance" phase={ph} expression="weary" />
            <Label x={col(i, 4)} y={R1 + 32}>{`TROFFEA · DANCE ${ph}`}</Label>
            <Label x={col(i, 4)} y={R1 + 54} size={17}>weary</Label>
          </g>
        ))}

        {/* Row 2: the crowd, the held dancer, the red shoes */}
        <Ground x0={50} x1={1030} y={R2} />
        <Dancer x={120} y={R2} scale={0.66} variant="woman" tint="khaki" pose="dance" phase={0.5} expression="dazed" />
        <Label x={120} y={R2 + 32}>WOMAN · KHAKI</Label>
        <Label x={120} y={R2 + 54} size={17}>dance · dazed</Label>
        <Dancer x={262} y={R2} scale={0.66} variant="man" tint="brick" pose="dance" phase={0} expression="weary" />
        <Label x={262} y={R2 + 32}>MAN · BRICK</Label>
        <Label x={262} y={R2 + 54} size={17}>dance · weary</Label>
        <StrongMan x={heldX - HELD_SPACING * heldS} y={R2} scale={heldS} facing="right" pose="hold" />
        <StrongMan x={heldX + HELD_SPACING * heldS} y={R2} scale={heldS} facing="left" pose="hold" />
        <Dancer x={heldX} y={R2} scale={heldS} variant="woman" tint="navy2" pose="held" expression="weary" />
        <Label x={heldX} y={R2 + 32}>STRONGMEN · HOLD</Label>
        <Label x={heldX} y={R2 + 54} size={17}>dancer held · navy2 · weary</Label>
        <Dancer x={770} y={R2} scale={0.66} variant="man" tint="mustard" pose="walk" phase={0} expression="weary" shoes="red" />
        <Label x={770} y={R2 + 32}>WALK · RED SHOES</Label>
        <Label x={770} y={R2 + 54} size={17}>man · mustard</Label>
        <Dancer x={935} y={R2} scale={0.66} variant="woman" tint="brick" pose="sit" expression="relieved" facing="left" />
        <Label x={925} y={R2 + 32}>SIT · BRICK</Label>
        <Label x={925} y={R2 + 54} size={17}>relieved</Label>

        {/* Row 3: doctors and musicians */}
        <Ground x0={50} x1={1030} y={R3} />
        <Doctor x={col(0, 5)} y={R3} scale={0.74} pose="readScroll" spectacles />
        <Label x={col(0, 5)} y={R3 + 32}>DOCTOR</Label>
        <Label x={col(0, 5)} y={R3 + 54} size={17}>readScroll · brick</Label>
        <Doctor x={col(1, 5)} y={R3} scale={0.74} pose="scratchHead" tint="navy2" facing="left" />
        <Label x={col(1, 5)} y={R3 + 32}>DOCTOR</Label>
        <Label x={col(1, 5)} y={R3 + 54} size={17}>scratchHead · navy2</Label>
        <Musician x={col(2, 5)} y={R3} scale={0.74} instrument="drum" phase={0.25} />
        <Label x={col(2, 5)} y={R3 + 32}>MUSICIAN</Label>
        <Label x={col(2, 5)} y={R3 + 54} size={17}>drum</Label>
        <Musician x={col(3, 5) - 20} y={R3} scale={0.74} instrument="fife" phase={0.1} />
        <Label x={col(3, 5)} y={R3 + 32}>MUSICIAN</Label>
        <Label x={col(3, 5)} y={R3 + 54} size={17}>fife</Label>
        <Musician x={col(4, 5) + 10} y={R3} scale={0.74} instrument="bagpipe" phase={0.2} />
        <Label x={col(4, 5)} y={R3 + 32}>MUSICIAN</Label>
        <Label x={col(4, 5)} y={R3 + 54} size={17}>bagpipe</Label>

        {/* Row 4: the town */}
        <Ground x0={50} x1={1030} y={R4} />
        <TimberHouse x={160} y={R4} scale={0.44} variant={1} door={1} />
        <Dancer x={160 - 80 * 0.44} y={R4} scale={0.44} variant="troffea" pose="stand" expression="dazed" />
        <Label x={160} y={R4 + 32}>HOUSE · DOOR OPEN</Label>
        <Cathedral x={430} y={R4} scale={0.36} />
        <Label x={430} y={R4 + 32}>CATHEDRAL</Label>
        <HillChapel x={stageX} y={R4} scale={0.5} />
        <Label x={stageX} y={R4 + 32}>HILL CHAPEL</Label>
        {/* stage, with the band and the crowd at phone size (25–30%) */}
        <Ground x0={620} x1={1030} y={R4 - 260} />
        <Stage x={stageX} y={R4 - 260} scale={stageS} />
        <Musician x={stageX - 90} y={deck} scale={0.26} instrument="drum" phase={0.3} />
        <Musician x={stageX - 40} y={deck} scale={0.26} instrument="fife" phase={0.6} />
        <Musician x={stageX + 10} y={deck} scale={0.26} instrument="bagpipe" phase={0.1} />
        <Dancer x={stageX + 70} y={deck} scale={0.26} variant="troffea" pose="dance" phase={0} expression="weary" />
        {[0, 1, 2, 3, 4].map((i) => (
          <Dancer
            key={i}
            x={660 + i * 74}
            y={R4 - 260}
            scale={0.27}
            variant={i % 2 ? "man" : "woman"}
            tint={(["khaki", "brick", "navy2", "mustard", "brick"] as const)[i]}
            pose="dance"
            phase={(i * 0.37) % 1}
            expression={i % 2 ? "dazed" : "weary"}
          />
        ))}
        <Label x={stageX} y={R4 - 228}>STAGE · CROWD AT 27%</Label>
      </svg>
      <SafeAreaGuide />
    </Paper>
  );
};
