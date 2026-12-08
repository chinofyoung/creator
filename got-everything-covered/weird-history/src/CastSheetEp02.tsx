import React from "react";
import { Paper } from "./kit/Paper";
import { HalftoneDefs } from "./kit/Halftone";
import { SafeAreaGuide } from "./kit/SafeAreaGuide";
import { bodyFont, titleFont } from "./kit/fonts";
import { ink } from "./kit/palette";
import { DealerTint, Gentleman, GentlemanExpression, GentlemanPose } from "./kit/figures/Gentleman";
import { Lady } from "./kit/figures/Lady";
import { Gendarme } from "./kit/figures/Gendarme";
import { EiffelTower } from "./kit/figures/EiffelTower";
import { Train, TRAIN_WINDOW } from "./kit/figures/Train";

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number }> = ({ x, y, children, size = 20 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={ink.outline}>
    {children}
  </text>
);

const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
);

const LUSTIG: [GentlemanPose, GentlemanExpression][] = [
  ["tipHat", "wink"],
  ["shush", "smug"],
  ["whisper", "smug"],
  ["readPaper", "neutral"],
];

const DEALERS: [DealerTint, GentlemanExpression][] = [
  ["khaki", "neutral"],
  ["brick", "greedy"],
  ["navy2", "smug"],
];

const R1 = 520;
const R2 = 900;
const R3 = 1270;
const R4 = 1832;

/** Ep 2 design-review sheet: the Paris cast and props, at hero size and at 25% (phone-distance) size. */
export const CastSheetEp02: React.FC = () => {
  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
          CAST SHEET
        </text>
        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
          WEIRD HISTORY · EP02
        </text>

        {/* Row 1: Victor Lustig */}
        <Ground x0={50} x1={1030} y={R1} />
        {LUSTIG.map(([pose, ex], i) => (
          <g key={pose}>
            <Gentleman x={col(i, 4)} y={R1} scale={0.95} variant="lustig" pose={pose} expression={ex} />
            <Label x={col(i, 4)} y={R1 + 32}>{`LUSTIG · ${pose.toUpperCase()}`}</Label>
            <Label x={col(i, 4)} y={R1 + 54} size={17}>{ex}</Label>
          </g>
        ))}

        {/* Row 2: three dealers, then André Poisson */}
        <Ground x0={50} x1={1030} y={R2} />
        {DEALERS.map(([tint, ex], i) => (
          <g key={tint}>
            <Gentleman x={col(i, 5)} y={R2} scale={0.78} variant="dealer" tint={tint} pose="stand" expression={ex} />
            <Label x={col(i, 5)} y={R2 + 32}>{`DEALER · ${tint.toUpperCase()}`}</Label>
            <Label x={col(i, 5)} y={R2 + 54} size={17}>{ex}</Label>
          </g>
        ))}
        <Gentleman x={col(3, 5)} y={R2} scale={0.78} variant="poisson" pose="point" expression="eager" />
        <Label x={col(3, 5)} y={R2 + 32}>POISSON · POINT</Label>
        <Label x={col(3, 5)} y={R2 + 54} size={17}>eager</Label>
        <Gentleman x={col(4, 5)} y={R2} scale={0.78} variant="poisson" pose="hideFace" expression="embarrassed" />
        <Label x={col(4, 5)} y={R2 + 32}>POISSON · HIDEFACE</Label>
        <Label x={col(4, 5)} y={R2 + 54} size={17}>embarrassed</Label>

        {/* Row 3: Madame Poisson and the gendarme */}
        <Ground x0={50} x1={1030} y={R3} />
        <Lady x={col(0, 4)} y={R3} scale={0.9} pose="armsCrossed" expression="suspicious" />
        <Label x={col(0, 4)} y={R3 + 32}>LADY · ARMSCROSSED</Label>
        <Label x={col(0, 4)} y={R3 + 54} size={17}>suspicious</Label>
        <Lady x={col(1, 4)} y={R3} scale={0.9} pose="nod" expression="convinced" />
        <Label x={col(1, 4)} y={R3 + 32}>LADY · NOD</Label>
        <Label x={col(1, 4)} y={R3 + 54} size={17}>convinced</Label>
        <Gendarme x={col(2, 4)} y={R3} scale={0.85} pose="blowWhistle" expression="angry" />
        <Label x={col(2, 4)} y={R3 + 32}>GENDARME · WHISTLE</Label>
        <Label x={col(2, 4)} y={R3 + 54} size={17}>angry</Label>
        <Gendarme x={col(3, 4) - 10} y={R3} scale={0.85} pose="run" expression="shocked" />
        <Label x={col(3, 4)} y={R3 + 32}>GENDARME · RUN</Label>
        <Label x={col(3, 4)} y={R3 + 54} size={17}>shocked</Label>

        {/* Row 4: the tower (clean, rusty, 25%) and the train */}
        <Ground x0={50} x1={1030} y={R4} />
        <EiffelTower x={170} y={R4} scale={0.42} rust={0} />
        <Label x={170} y={R4 + 32}>TOWER · RUST 0</Label>
        <EiffelTower x={420} y={R4} scale={0.42} rust={0.7} flakePhase={0.3} />
        <Label x={420} y={R4 + 32}>TOWER · RUST 0.7</Label>
        <EiffelTower x={640} y={R4} scale={0.25} sign="NOT FOR SALE" />
        <Label x={640} y={R4 + 32}>25% · SIGN</Label>
        <Gentleman x={770} y={R4} scale={0.25} variant="lustig" pose="tipHat" expression="wink" />
        <Gendarme x={830} y={R4} scale={0.25} pose="run" expression="angry" facing="left" />
        <Lady x={890} y={R4} scale={0.25} pose="armsCrossed" expression="suspicious" />
        <Gentleman x={950} y={R4} scale={0.25} variant="poisson" pose="stand" expression="eager" />
        <Label x={860} y={R4 + 32}>PEOPLE · 25%</Label>
        <Ground x0={680} x1={1030} y={1560} />
        <Train
          x={850}
          y={1560}
          scale={0.36}
          progress={0.1}
          passenger={<Gentleman x={TRAIN_WINDOW.cx - 16} y={TRAIN_WINDOW.sill + 84} scale={0.55} variant="lustig" pose="wave" expression="wink" />}
        />
        <Label x={850} y={1592}>TRAIN · LUSTIG WAVING</Label>
      </svg>
      <SafeAreaGuide />
    </Paper>
  );
};
