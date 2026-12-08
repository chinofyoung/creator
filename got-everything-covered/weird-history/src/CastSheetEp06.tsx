import React from "react";
import { Paper } from "./kit/Paper";
import { HalftoneDefs } from "./kit/Halftone";
import { SafeAreaGuide } from "./kit/SafeAreaGuide";
import { bodyFont, titleFont } from "./kit/fonts";
import { ink } from "./kit/palette";
import { Napoleon } from "./kit/figures/Napoleon";
import { Rabbit, RabbitPose, RabbitSwarm } from "./kit/figures/Rabbit";
import { Berthier } from "./kit/figures/Berthier";
import { Hunter } from "./kit/figures/Hunter";
import { Carriage, CARRIAGE_BOX_SEAT, Coachman, Horse } from "./kit/figures/Coach";
import { Farmer, MemoirBook, RabbitCrate, TreatyScroll } from "./kit/figures/HuntProps";

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; color?: string }> = ({ x, y, children, size = 20, color = ink.outline }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={color}>
    {children}
  </text>
);

const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
);

const R1 = 540;
const R2A = 720;
const R2B = 880;
const R2C = 1090;
const R3 = 1420;
const R4 = 1830;

const RABBIT_POSES: RabbitPose[] = ["sit", "hop", "run", "climb", "smug"];

/** Ep 6 design-review sheet: Napoleon's rabbit hunt, 1807. */
export const CastSheetEp06: React.FC = () => {
  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
  const s = 0.78;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
          CAST SHEET
        </text>
        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
          WEIRD HISTORY · EP06
        </text>

        {/* Row 1: Napoleon */}
        <Ground x0={50} x1={1030} y={R1} />
        <Napoleon x={col(0, 4)} y={R1} scale={s} pose="handInCoat" expression="proud" />
        <Label x={col(0, 4)} y={R1 + 32}>HAND IN COAT</Label>
        <Napoleon x={col(1, 4) - 30} y={R1} scale={s} pose="sign" expression="smug" />
        <Label x={col(1, 4)} y={R1 + 32}>SIGN · SMUG</Label>
        <Napoleon x={col(2, 4)} y={R1} scale={s} pose="aghast" expression="shocked" facing="left" />
        <Label x={col(2, 4)} y={R1 + 32}>AGHAST</Label>
        <Napoleon x={col(3, 4)} y={R1} scale={s} pose="victory" expression="glum" hatRabbit />
        <Label x={col(3, 4)} y={R1 + 32}>VICTORY · HAT RABBIT</Label>

        {/* Row 2: rabbits in both tints, then a swarm strip */}
        <Ground x0={50} x1={1030} y={R2A} />
        <Ground x0={50} x1={1030} y={R2B} />
        {RABBIT_POSES.map((p, i) => (
          <g key={p}>
            <Rabbit x={col(i, 5) - 10} y={R2A} scale={0.8} pose={p} phase={p === "hop" ? 0.45 : p === "run" ? 0.4 : 0} tint="khaki" />
            <Label x={col(i, 5)} y={R2A + 30}>{p.toUpperCase()}</Label>
            <Rabbit x={col(i, 5) - 10} y={R2B} scale={0.8} pose={p} phase={p === "hop" ? 0.15 : p === "run" ? 0.8 : 0.5} tint="paper" facing={i % 2 ? "left" : "right"} />
            <Label x={col(i, 5)} y={R2B + 30}>{`${p.toUpperCase()} · PAPER`}</Label>
          </g>
        ))}
        <Ground x0={50} x1={1030} y={R2C} />
        <RabbitSwarm x={540} y={R2C} width={960} depth={110} count={90} progress={0.37} seed={6} rabbitScale={0.3} />
        <Label x={540} y={R2C + 30}>SWARM · 90 · 30%</Label>

        {/* Row 3: Berthier, a hunter, the carriage with horse and coachman, the crate shut and open */}
        <Ground x0={50} x1={1030} y={R3} />
        <Berthier x={110} y={R3} scale={0.62} pose="tick" phase={0.2} />
        <Label x={120} y={R3 + 32}>BERTHIER · TICK</Label>
        <Hunter x={235} y={R3} scale={0.62} pose="shoulder" variant={0} />
        <Hunter x={310} y={R3} scale={0.62} pose="ready" variant={2} />
        <Label x={275} y={R3 + 32}>HUNTERS</Label>
        <Carriage x={490} y={R3} scale={0.42} door={0.55} wheelPhase={0.1} passenger />
        <Coachman x={490 + CARRIAGE_BOX_SEAT[0] * 0.42} y={R3 + CARRIAGE_BOX_SEAT[1] * 0.42} scale={0.42} pose="whip" phase={0.72} reinsTo={[210, 120]} />
        <Horse x={490 + 380 * 0.42} y={R3} scale={0.42} phase={0.15} />
        <Label x={560} y={R3 + 32}>CARRIAGE · HORSE · COACHMAN</Label>
        <RabbitCrate x={810} y={R3} scale={0.5} open={0} />
        <Label x={810} y={R3 + 32}>CRATE · SHUT</Label>
        <RabbitCrate x={950} y={R3} scale={0.5} open={1} />
        <Label x={950} y={R3 + 32}>OPEN</Label>

        {/* Row 4: the treaty, the memoirs, the farmer */}
        <Ground x0={50} x1={1030} y={R4} />
        <TreatyScroll x={170} y={R4} scale={0.85} signed={1} />
        <Label x={170} y={R4 + 32}>TREATY SCROLL</Label>
        <MemoirBook x={390} y={R4} scale={0.62} open={0} />
        <Label x={390} y={R4 + 32}>MEMOIRS · SHUT</Label>
        <MemoirBook x={640} y={R4} scale={0.62} open={1} />
        <Label x={640} y={R4 + 32}>MEMOIRS · OPEN</Label>
        <Farmer x={880} y={R4} scale={0.78} carrying />
        <Label x={900} y={R4 + 32}>FARMER</Label>
      </svg>
      <SafeAreaGuide />
    </Paper>
  );
};
