import React from "react";
import { Paper } from "./kit/Paper";
import { HalftoneDefs } from "./kit/Halftone";
import { SafeAreaGuide } from "./kit/SafeAreaGuide";
import { bodyFont, titleFont } from "./kit/fonts";
import { ink } from "./kit/palette";
import { ParentScale } from "./kit/figures/shared";
import { Bazalgette, Gentleman1858, MP, MPPose, Worker } from "./kit/figures/Victorian";
import { Chamber, Westminster } from "./kit/figures/Westminster";
import { Bridge, Curtain, Debris, OUTFLOW_DROP, SewerCrossSection, SewerOutflow, StinkRibbon, Thames, Thermometer, VictorianSkyline, WaterGlass } from "./kit/figures/StinkProps";

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; color?: string }> = ({ x, y, children, size = 16, color = ink.outline }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.2} fill={color}>
    {children}
  </text>
);

const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
);

const R1A = 330;
const R1B = 570;
const R2 = 880;
const RIVER = 965;
const R3 = 1205;
const SKY = 1888;

const MP_POSES: MPPose[] = ["cough", "fan", "gesture", "vote"];

/** Ep 10 design-review sheet: The Great Stink, London 1858. */
export const CastSheetEp10: React.FC = () => (
  <Paper>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
      <HalftoneDefs />
      <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
        CAST SHEET
      </text>
      <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
        WEIRD HISTORY · EP10
      </text>

      {/* Row 1a: the gentleman's three poses, the worker, stink ribbons */}
      <Ground x0={50} x1={1030} y={R1A} />
      {(["pinch", "reel", "relief"] as const).map((p, i) => (
        <g key={p}>
          <Gentleman1858 x={100 + i * 140} y={R1A} scale={0.5} pose={p} />
          <Label x={100 + i * 140} y={R1A + 24}>GENT · {p.toUpperCase()}</Label>
        </g>
      ))}
      <Worker x={560} y={R1A} scale={0.5} pose="hang" />
      <path d="M535,152 L600,150" stroke={ink.outline} strokeWidth={7} strokeLinecap="round" />
      <Label x={560} y={R1A + 24}>WORKER · HANG</Label>
      <Worker x={680} y={R1A} scale={0.5} pose="dig" />
      <Label x={700} y={R1A + 24}>WORKER · DIG</Label>
      {[0, 0.33, 0.66].map((ph, i) => (
        <StinkRibbon key={ph} x={845 + i * 66} y={R1A} scale={0.8} phase={ph} length={200 - i * 20} />
      ))}
      <Label x={910} y={R1A + 24}>STINK RIBBONS</Label>

      {/* Row 1b: an MP in each pose (three looks), Bazalgette */}
      <Ground x0={50} x1={1030} y={R1B} />
      {MP_POSES.map((p, i) => (
        <g key={p}>
          <MP x={95 + i * 130} y={R1B} scale={0.5} pose={p} variant={(i % 3) as 0 | 1 | 2} phase={0.25} />
          <Label x={95 + i * 130} y={R1B + 24}>MP · {p.toUpperCase()}</Label>
        </g>
      ))}
      <Bazalgette x={690} y={R1B} scale={0.5} pose="proud" />
      <Label x={690} y={R1B + 24}>BAZALGETTE · PROUD</Label>
      <Bazalgette x={870} y={R1B} scale={0.5} pose="plans" />
      <Label x={890} y={R1B + 24}>BAZALGETTE · PLANS</Label>

      {/* Row 2: Westminster, the chamber, the Thames clean and murky with debris and the outfall */}
      <Westminster x={262} y={R2} scale={0.42} />
      <Chamber x={862} y={R2} width={290} />
      <Thames x={285} y={RIVER} width={450} height={100} murk={0} />
      <SewerOutflow x={600} y={RIVER - OUTFLOW_DROP * 0.32} scale={0.32} flow={1} phase={0.2} />
      <Thames x={785} y={RIVER} width={450} height={100} murk={1} bubble phase={0.3} />
      <Debris x={700} y={RIVER + 4} kind="boot" scale={0.6} bob={0.2} />
      <Debris x={960} y={RIVER + 4} kind="bottle" scale={0.6} bob={0.6} />
      {[790, 860].map((sx, i) => (
        <StinkRibbon key={sx} x={sx} y={RIVER - 4} scale={0.45} phase={i * 0.4} length={150} />
      ))}
      <Label x={262} y={RIVER + 128}>WESTMINSTER · THAMES MURK 0</Label>
      <Label x={785} y={RIVER + 128}>CHAMBER · OUTFLOW · MURK 1 + BUBBLE · BOOT · BOTTLE</Label>

      {/* Row 3: the cross-section at reveal 1 and 0.5, thermometer, curtain, glass */}
      <Label x={265} y={R3 - 30}>SEWER CROSS-SECTION · REVEAL 1</Label>
      <SewerCrossSection x={265} y={R3 + 88} width={400} reveal={1} />
      <Label x={855} y={R3 - 30}>REVEAL 0.5</Label>
      <SewerCrossSection x={855} y={R3 + 64} width={300} reveal={0.5} />
      <Thermometer x={690} y={1690} scale={0.38} level={1} />
      <Label x={690} y={1712}>THERMO · 1</Label>
      <Curtain x={830} y={1568} scale={0.34} wet phase={0.3} />
      <Label x={830} y={1745}>CURTAIN · WET</Label>
      <WaterGlass x={970} y={1690} scale={0.38} murk={1} />
      <Label x={970} y={1712}>GLASS · MURK 1</Label>

      {/* The bridge (unscaled prop), shown at 0.35 inside a ParentScale so its outlines stay right */}
      <g transform="translate(535,1200) scale(0.35)">
        <ParentScale.Provider value={0.35}>
          <Bridge x={0} y={0} width={400} />
        </ParentScale.Provider>
      </g>
      <Label x={535} y={1222} size={13}>BRIDGE</Label>

      {/* Bottom: both skylines */}
      <VictorianSkyline x={265} y={SKY} width={360} modern />
      <VictorianSkyline x={800} y={SKY} width={400} />
      <Label x={265} y={SKY + 22} size={14}>SKYLINE · MODERN</Label>
      <Label x={800} y={SKY + 22} size={14}>SKYLINE 1858</Label>
    </svg>
    <SafeAreaGuide />
  </Paper>
);
