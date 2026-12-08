import React from "react";
import { Paper } from "./kit/Paper";
import { HalftoneDefs } from "./kit/Halftone";
import { SafeAreaGuide } from "./kit/SafeAreaGuide";
import { bodyFont, titleFont } from "./kit/fonts";
import { ink } from "./kit/palette";
import { Onoda, OnodaPose } from "./kit/figures/Onoda";
import { Suzuki } from "./kit/figures/Suzuki";
import { Taniguchi } from "./kit/figures/Taniguchi";
import { Hut, JungleLayer, Leaflet, Newspaper, OrdersCard, PhilippinesMap, ShoreMemorial, Sword } from "./kit/figures/JungleProps";

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; color?: string }> = ({ x, y, children, size = 20, color = ink.outline }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={color}>
    {children}
  </text>
);

const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
);

const R1 = 500;
const R1B = 780;
const R1C = 1050;
const R2 = 1410;
const R3 = 1830;

const POSES: OnodaPose[] = ["salute", "watch", "read", "crumple", "stand", "shake", "handOver"];
const AGES = [0, 0.33, 0.66, 1];

/** Ep 9 design-review sheet: Hiroo Onoda, Lubang Island, 1944–1974. */
export const CastSheetEp09: React.FC = () => {
  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
          CAST SHEET
        </text>
        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
          WEIRD HISTORY · EP09
        </text>

        {/* Row 1: Onoda ageing 1944 → 1974 */}
        <Ground x0={50} x1={1030} y={R1} />
        {AGES.map((a, i) => (
          <g key={a}>
            <Onoda x={col(i, 4) - 10} y={R1} scale={0.9} age={a} pose="stand" />
            <Label x={col(i, 4)} y={R1 + 30}>AGE {a.toFixed(2)} · {Math.round(1944 + a * 30)}</Label>
          </g>
        ))}

        {/* Row 1b/1c: every pose at age 0 and age 1 */}
        {[0, 1].map((a, ri) => {
          const gy = ri === 0 ? R1B : R1C;
          return (
            <g key={a}>
              <Ground x0={50} x1={1030} y={gy} />
              {POSES.map((p, i) => {
                const cx = 96 + i * 136 - (p === "handOver" || p === "read" ? 20 : 0);
                return (
                  <g key={p}>
                    <Onoda x={cx} y={gy} scale={0.56} age={a} pose={p} phase={0.25} />
                    <Label x={96 + i * 136} y={gy + 26} size={15}>
                      {p.toUpperCase()} · {a}
                    </Label>
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Row 2: Suzuki, Taniguchi, the hut, the jungle layers */}
        <Ground x0={50} x1={1030} y={R2} />
        <Suzuki x={95} y={R2} scale={0.72} pose="walk" phase={0.2} />
        <Label x={95} y={R2 + 30} size={14}>SUZUKI · WALK</Label>
        <Suzuki x={220} y={R2} scale={0.72} pose="stand" />
        <Label x={220} y={R2 + 30} size={14}>SUZUKI · STAND</Label>
        <Taniguchi x={342} y={R2} scale={0.72} pose="read" />
        <Label x={350} y={R2 + 30} size={13}>TANIGUCHI · READ</Label>
        <Taniguchi x={482} y={R2} scale={0.72} pose="stand" />
        <Label x={492} y={R2 + 30} size={13}>TANIGUCHI · STAND</Label>
        <Hut x={655} y={R2} scale={0.5} fire={0.3} />
        <Label x={685} y={R2 + 30} size={16}>HUT · FIRE</Label>
        <JungleLayer x={895} y={R2 - 150} width={300} depth={1} sway={0.2} scale={0.5} seed={3} />
        <JungleLayer x={895} y={R2 - 80} width={300} depth={0.5} sway={0.2} scale={0.5} seed={5} />
        <JungleLayer x={895} y={R2} width={300} depth={0} sway={0.2} scale={0.5} seed={1} />
        <Label x={895} y={R2 + 30} size={16}>JUNGLE · DEPTH 1 / .5 / 0</Label>

        {/* Row 3: map, newspaper, orders card, leaflets, memorial, sword */}
        <Ground x0={50} x1={1030} y={R3} />
        <PhilippinesMap x={160} y={R3 - 150} scale={0.4} highlight={1} />
        <Label x={160} y={R3 + 30} size={16}>MAP · LUBANG</Label>
        <Newspaper x={355} y={R3 - 130} scale={0.42} headline="WAR ENDS" rot={-4} />
        <Label x={355} y={R3 + 30} size={16}>NEWSPAPER</Label>
        <OrdersCard x={540} y={R3 - 230} scale={0.5} rot={3} />
        <Label x={540} y={R3 - 160} size={16}>ORDERS CARD</Label>
        <Leaflet x={490} y={R3 - 70} scale={0.55} rot={-14} />
        <Leaflet x={545} y={R3 - 60} scale={0.55} rot={8} />
        <Leaflet x={600} y={R3 - 80} scale={0.55} rot={22} />
        <Label x={545} y={R3 + 30} size={16}>LEAFLETS</Label>
        <ShoreMemorial x={790} y={R3 - 120} width={280} flicker={0.3} />
        <Label x={790} y={R3 - 90} size={16}>SHORE MEMORIAL</Label>
        <Sword x={790} y={R3 - 30} scale={0.75} rot={-4} />
        <Label x={790} y={R3 + 30} size={16}>SWORD</Label>
      </svg>
      <SafeAreaGuide />
    </Paper>
  );
};
