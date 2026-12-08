import React from "react";
import { HalftoneDefs } from "../kit/Halftone";
import { titleFont } from "../kit/fonts";
import { ink } from "../kit/palette";
import { PaperWide } from "./kit/PaperWide";
import { LH, LW } from "./kit/frame";
import { MacGregor, MacGregorOutfit, MacGregorPose } from "./figures/MacGregor";
import { MosquitoKing } from "./figures/MosquitoKing";
import { Settler1820, Settler1820Pose, Settler1820Variant, Trunk, Investor, Shoemaker, Clerk, Reporter } from "./figures/Regency";
import { Banknote, Bond, Guidebook, GrantScroll, Passport, PoyaisFlag } from "./figures/Poyais";
import { SailingShip } from "./figures/Ships";
import { BlackRiverJungle, BondBoard, LandOffice, PrintingPress, RuinedHut, StJosephFantasy } from "./figures/Places";
import { Txt } from "./figures/lfShared";

/** LF01 (Poyais) design-review sheets, 1920×1080: a = MacGregor + the Mosquito King, b = people, c = props + ships, d = places. */

const Sheet: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <PaperWide>
    <svg width={LW} height={LH} viewBox={`0 0 ${LW} ${LH}`} style={{ position: "absolute", left: 0, top: 0 }}>
      <HalftoneDefs />
      <text x={70} y={96} fontFamily={titleFont} fontSize={48} fill={ink.brick}>
        CAST SHEET
      </text>
      <Txt x={1850} y={92} size={24} anchor="end" spacing={2}>
        {`WEIRD HISTORY · LF01 POYAIS · ${title}`}
      </Txt>
      {children}
    </svg>
  </PaperWide>
);

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; color?: string }> = ({ x, y, children, color }) => (
  <Txt x={x} y={y} size={19} spacing={1.5} fill={color}>
    {children}
  </Txt>
);
const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.4} />;

const OUTFITS: MacGregorOutfit[] = ["redcoat", "general", "cazique", "civilian", "old"];
const POSES: { pose: MacGregorPose; outfit: MacGregorOutfit; dx: number }[] = [
  { pose: "gesture", outfit: "cazique", dx: 150 },
  { pose: "salute", outfit: "redcoat", dx: 380 },
  { pose: "tiphat", outfit: "civilian", dx: 590 },
  { pose: "ride", outfit: "general", dx: 860 },
  { pose: "tiphat", outfit: "old", dx: 1150 },
  { pose: "gesture", outfit: "general", dx: 1340 },
  { pose: "swim", outfit: "general", dx: 1640 },
];

export const CastSheetLF01a: React.FC = () => (
  <Sheet title="A · MACGREGOR & THE KING">
    <Ground x0={70} x1={1850} y={540} />
    {OUTFITS.map((o, i) => (
      <g key={o}>
        <MacGregor x={180 + i * 250} y={540} scale={0.98} outfit={o} />
        <Label x={180 + i * 250} y={572}>{o.toUpperCase()}</Label>
      </g>
    ))}
    <MosquitoKing x={1460} y={540} scale={0.98} />
    <MosquitoKing x={1700} y={540} scale={0.98} pose="sign" />
    <Label x={1580} y={572} color={ink.brick}>MOSQUITO KING · STAND / SIGN</Label>
    <Ground x0={70} x1={1850} y={985} />
    {POSES.map((p, i) => (
      <g key={i}>
        <MacGregor x={p.dx} y={985} scale={p.pose === "ride" ? 0.82 : p.pose === "swim" ? 1 : 0.86} outfit={p.outfit} pose={p.pose} phase={0.2} />
        <Label x={p.dx} y={p.pose === "swim" ? 1040 : 1018} color={ink.brick}>{`${p.pose.toUpperCase()} · ${p.outfit.toUpperCase()}`}</Label>
      </g>
    ))}
  </Sheet>
);

const SETTLERS: { v: Settler1820Variant; p: Settler1820Pose }[] = [
  { v: "man", p: "stand" },
  { v: "woman", p: "stand" },
  { v: "child", p: "stand" },
  { v: "man", p: "telescope" },
  { v: "woman", p: "wave" },
  { v: "man", p: "look" },
  { v: "woman", p: "read" },
  { v: "man", p: "holdNote" },
  { v: "child", p: "wave" },
];

export const CastSheetLF01b: React.FC = () => (
  <Sheet title="B · PEOPLE OF THE 1820S">
    <Ground x0={70} x1={1850} y={520} />
    {SETTLERS.map((s, i) => (
      <g key={i}>
        <Settler1820 x={150 + i * 196} y={520} scale={0.95} variant={s.v} pose={s.p} />
        <Label x={150 + i * 196} y={552}>{`${s.v.toUpperCase()} · ${s.p.toUpperCase()}`}</Label>
      </g>
    ))}
    <Ground x0={70} x1={1850} y={985} />
    <Investor x={140} y={985} scale={0.9} />
    <Investor x={300} y={985} scale={0.9} tint="brick" pose="holdBond" spectacles />
    <Investor x={470} y={985} scale={0.9} tint="khaki" pose="cheer" />
    <Investor x={620} y={985} scale={0.9} french pose="queue" facing="left" />
    <Label x={380} y={1018}>INVESTOR · STAND / HOLDBOND / CHEER / FRENCH QUEUE</Label>
    <Shoemaker x={810} y={985} scale={0.9} />
    <Label x={810} y={1018}>SHOEMAKER · PROUD</Label>
    <Clerk x={1000} y={985} scale={0.9} pose="write" />
    <Clerk x={1160} y={985} scale={0.9} pose="shrug" tint="khaki" />
    <Clerk x={1310} y={985} scale={0.9} pose="puzzled" />
    <Label x={1160} y={1018}>CLERK · WRITE / SHRUG / PUZZLED</Label>
    <Reporter x={1480} y={985} scale={0.9} />
    <Label x={1480} y={1018}>REPORTER · NOTE</Label>
    <Trunk x={1700} y={985} scale={0.9} label="POYAIS" />
    <Trunk x={1690} y={880} scale={0.6} />
    <Label x={1700} y={1018}>TRUNK</Label>
  </Sheet>
);

export const CastSheetLF01c: React.FC = () => (
  <Sheet title="C · PROPS & SHIPS">
    <Banknote x={280} y={250} scale={0.75} />
    <Label x={280} y={378}>BANKNOTE</Label>
    <Banknote x={280} y={500} scale={0.6} stamp="DOES NOT EXIST" />
    <Banknote x={280} y={700} scale={0.5} wet={1} rot={-6} />
    <Label x={280} y={790}>STAMP · WET</Label>
    <Guidebook x={680} y={300} scale={0.55} />
    <Guidebook x={980} y={300} scale={0.55} open={0.35} />
    <Guidebook x={1400} y={300} scale={0.55} open={1} />
    <Label x={1000} y={420}>GUIDEBOOK · OPEN 0 / 0.35 / 1 (EN)</Label>
    <Guidebook x={680} y={620} scale={0.5} open={1} lang="fr" />
    <Label x={680} y={730}>GUIDEBOOK · FR</Label>
    <Bond x={1000} y={620} scale={0.42} />
    <Label x={1000} y={745}>BOND</Label>
    <GrantScroll x={1330} y={620} scale={0.55} />
    <Label x={1330} y={720}>GRANT SCROLL</Label>
    <Passport x={1680} y={640} scale={0.38} stack={4} query="?" />
    <Label x={1680} y={745}>PASSPORT · STACK</Label>
    <PoyaisFlag x={1780} y={420} scale={0.62} wave={0.3} />
    <Label x={1730} y={450}>FLAG</Label>
    <SailingShip x={560} y={960} scale={0.42} name="HONDURAS PACKET" crowd={5} />
    <SailingShip x={1060} y={960} scale={0.42} name="KENNERSLEY CASTLE" sails="furled" />
    <Label x={810} y={1018}>SAILING SHIP (1820S BRIG) · SET / FURLED</Label>
    <SailingShip x={1520} y={960} scale={0.24} pitch={0.25} facing="left" />
    <Label x={1520} y={1018}>SMALL · FACING LEFT</Label>
  </Sheet>
);

const Thumb: React.FC<{ x: number; y: number; w: number; children: React.ReactNode }> = ({ x, y, w, children }) => (
  <svg x={x} y={y} width={w} height={(w * 1080) / 1920} viewBox="0 0 1920 1080">
    {children}
    <rect width={1920} height={1080} fill="none" stroke={ink.outline} strokeWidth={12} />
  </svg>
);

export const CastSheetLF01d: React.FC = () => (
  <Sheet title="D · PLACES">
    <StJosephFantasy x={360} y={500} scale={0.33} />
    <Label x={360} y={530}>ST JOSEPH (AS PROMISED) · 4</Label>
    <StJosephFantasy x={360} y={840} scale={0.33} buildings={1.5} />
    <Label x={360} y={870}>BUILDINGS 1.5</Label>
    <Thumb x={680} y={130} w={600}>
      <BlackRiverJungle width={1920} height={1080} t={0.2} />
    </Thumb>
    <Label x={980} y={490}>BLACK RIVER (REAL)</Label>
    <Thumb x={1290} y={130} w={560}>
      <BlackRiverJungle width={1920} height={1080} sunset t={0.4} />
    </Thumb>
    <Label x={1570} y={470}>SUNSET</Label>
    <Thumb x={680} y={520} w={380}>
      <BlackRiverJungle width={1920} height={1080} rain t={0.3} />
    </Thumb>
    <Label x={870} y={760}>RAIN</Label>
    <RuinedHut x={870} y={960} scale={0.6} />
    <Label x={870} y={1000}>RUINED HUT</Label>
    <LandOffice x={1210} y={760} scale={0.38} />
    <LandOffice x={1210} y={1000} scale={0.3} closed sign="POYAIS LAND OFFICE" />
    <PrintingPress x={1530} y={1000} scale={0.5} phase={0.5} />
    <Label x={1530} y={1030}>PRINTING PRESS</Label>
    <BondBoard x={1640} y={640} scale={0.3} slot={0.6} />
    <Label x={1640} y={720}>BOND BOARD · SLOT 0.6</Label>
  </Sheet>
);
