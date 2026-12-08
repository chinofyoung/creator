import React from "react";
import { Paper } from "./kit/Paper";
import { HalftoneDefs } from "./kit/Halftone";
import { SafeAreaGuide } from "./kit/SafeAreaGuide";
import { bodyFont, titleFont } from "./kit/fonts";
import { ink } from "./kit/palette";
import { BreweryFacade, Vat, VatRow } from "./kit/figures/Brewery";
import { BeerPool, BeerWave } from "./kit/figures/BeerWave";
import { MolassesPool, MolassesWave } from "./kit/figures/MolassesWave";
import { GeorgianHouse, Plaque, PubFront, TheatreFacade } from "./kit/figures/Georgian";
import { Londoner, LondonerPose, LondonerVariant } from "./kit/figures/Londoner";
import { CoinPouch, InquestDoc, LedgerPage } from "./kit/figures/Ledger";

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; color?: string }> = ({ x, y, children, size = 20, color = ink.outline }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={color}>
    {children}
  </text>
);

const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
);

const R1A = 440;
const R1B = 735;
const R2A = 975;
const R2B = 1075;
const R3 = 1345;
const R4A = 1590;
const R4B = 1835;

const LINEUP: [LondonerVariant, LondonerPose][] = [
  ["worker", "stand"],
  ["worker", "shrug"],
  ["worker", "note"],
  ["worker", "stroll"],
  ["worker", "point"],
  ["woman", "stand"],
  ["woman", "stroll"],
  ["woman", "note"],
  ["man", "stand"],
  ["man", "stroll"],
  ["man", "point"],
];

/** Ep 7 design-review sheet: the London Beer Flood, St Giles, 1814. */
export const CastSheetEp07: React.FC = () => {
  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
          CAST SHEET
        </text>
        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
          WEIRD HISTORY · EP07
        </text>

        {/* Row 1a: one vat at rest, hoop slipped, bowing, bursting */}
        <Ground x0={50} x1={1030} y={R1A} />
        <Vat x={col(0, 4)} y={R1A} scale={0.5} />
        <Label x={col(0, 4)} y={R1A + 32}>VAT · AT REST</Label>
        <Vat x={col(1, 4)} y={R1A} scale={0.5} hoopSlip={1} />
        <Label x={col(1, 4)} y={R1A + 32}>HOOP SLIPPED</Label>
        <Vat x={col(2, 4)} y={R1A} scale={0.5} hoopSlip={1} burst={0.36} />
        <Label x={col(2, 4)} y={R1A + 32}>BURST 0.36</Label>
        <Vat x={col(3, 4)} y={R1A} scale={0.5} hoopSlip={1} burst={0.55} />
        <Label x={col(3, 4)} y={R1A + 32}>BURST 0.55</Label>

        {/* Row 1b: the vat house row with a worker for scale, and the brewery front */}
        <Ground x0={50} x1={1030} y={R1B} />
        <VatRow x={270} y={R1B} scale={0.42} count={3} />
        <Londoner x={150} y={R1B} scale={0.17} variant="worker" pose="stand" />
        <Label x={270} y={R1B + 32}>VAT ROW · WORKER FOR SCALE</Label>
        <BreweryFacade x={690} y={R1B} scale={0.46} />
        <Label x={690} y={R1B + 32}>BREWERY FACADE</Label>

        {/* Row 2a: the porter wave rolling, then Ep 4's molasses wave for contrast */}
        <Ground x0={50} x1={1030} y={R2A} />
        {[0, 0.5, 1].map((p, i) => (
          <g key={p}>
            <BeerWave x={col(i, 4) - 20} y={R2A} scale={0.24} progress={p} />
            <Label x={col(i, 4)} y={R2A + 28} size={18}>{`BEER WAVE · ${p}`}</Label>
          </g>
        ))}
        <MolassesWave x={col(3, 4) - 20} y={R2A} scale={0.24} progress={0.5} />
        <Label x={col(3, 4)} y={R2A + 28} size={18} color={ink.brick}>
          EP04 MOLASSES · 0.5
        </Label>

        {/* Row 2b: pools */}
        <BeerPool x={360} y={R2B} width={560} level={30} />
        <Label x={360} y={R2B + 28} size={18}>BEER POOL</Label>
        <MolassesPool x={820} y={R2B} width={260} level={30} />
        <Label x={820} y={R2B + 28} size={18} color={ink.brick}>
          EP04 MOLASSES POOL
        </Label>

        {/* Row 3: houses whole and collapsed, the pub whole and breached, the theatre, the plaque */}
        <Ground x0={50} x1={1030} y={R3} />
        <GeorgianHouse x={100} y={R3} scale={0.4} variant={0} />
        <GeorgianHouse x={182} y={R3} scale={0.4} variant={1} />
        <Label x={140} y={R3 + 30} size={16}>HOUSES 0 · 1</Label>
        <GeorgianHouse x={262} y={R3} scale={0.4} variant={2} collapse={0.45} />
        <Label x={262} y={R3 + 30} size={16}>FOLDING</Label>
        <GeorgianHouse x={350} y={R3} scale={0.4} variant={0} collapse={1} />
        <Label x={350} y={R3 + 30} size={16}>COLLAPSED</Label>
        <PubFront x={500} y={R3} scale={0.36} />
        <Label x={480} y={R3 + 30} size={16}>PUB</Label>
        <PubFront x={680} y={R3} scale={0.36} breach={0.8} />
        <Label x={660} y={R3 + 30} size={16}>BREACHED</Label>
        <TheatreFacade x={870} y={R3} scale={0.27} lights={1} />
        <Label x={870} y={R3 + 30} size={16}>THEATRE</Label>
        <Plaque x={985} y={R3 - 60} scale={0.5} glint={0.6} />
        <Label x={985} y={R3 + 30} size={16}>PLAQUE</Label>

        {/* Row 4a: Londoners: the worker in every pose, then the woman and the man */}
        <Ground x0={50} x1={1030} y={R4A} />
        {LINEUP.map(([v, p], i) => {
          const cx = 92 + i * 86 + (v === "woman" ? 14 : v === "man" ? 28 : 0);
          return (
            <g key={`${v}${p}`}>
              <Londoner x={cx} y={R4A} scale={0.5} variant={v} pose={p} phase={0.25} />
              <Label x={cx} y={R4A + 24} size={14}>{p.toUpperCase()}</Label>
            </g>
          );
        })}
        <Label x={92 + 2 * 86} y={R4A + 46} size={17} color={ink.brick}>WORKER</Label>
        <Label x={92 + 6 * 86 + 14} y={R4A + 46} size={17} color={ink.brick}>WOMAN</Label>
        <Label x={92 + 9 * 86 + 28} y={R4A + 46} size={17} color={ink.brick}>MAN</Label>

        {/* Row 4b: the paperwork and the purse */}
        <Ground x0={50} x1={1030} y={R4B} />
        <LedgerPage x={170} y={R4B} scale={0.5} />
        <Label x={170} y={R4B + 30} size={16}>LEDGER</Label>
        <LedgerPage x={340} y={R4B} scale={0.5} stamp />
        <Label x={340} y={R4B + 30} size={16}>LEDGER · STAMPED</Label>
        <InquestDoc x={530} y={R4B} scale={0.5} />
        <Label x={530} y={R4B + 30} size={16}>INQUEST</Label>
        <InquestDoc x={700} y={R4B} scale={0.5} stamp />
        <Label x={700} y={R4B + 30} size={16}>INQUEST · STAMPED</Label>
        <CoinPouch x={880} y={R4B} scale={0.75} />
        <Label x={880} y={R4B + 30} size={16}>COIN POUCH</Label>
      </svg>
      <SafeAreaGuide />
    </Paper>
  );
};
