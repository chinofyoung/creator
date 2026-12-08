import React from "react";
import { AbsoluteFill } from "remotion";
import {
  Desk,
  ElectraOverSea,
  Grain,
  HOWLAND_POINT,
  HowlandSpeck,
  INK,
  ItascaCutter,
  LampAndVignette,
  MANILA,
  MarkerCircle,
  MarkerNote,
  NikumaroroAtoll,
  PHOTO,
  Print,
  RadioSet,
  SONAR_BLOB,
  SearchPlaneSea,
  SonarStrip,
  StencilTitle,
  Typed,
  WORLD_ROUTE_POINTS,
  WorldRouteMap,
} from "./kit";

export const KIT07_W = 2160;
export const KIT07_H = 3360;

const SCENES: [string, React.ReactNode][] = [
  ["ELECTRA OVER SEA", <ElectraOverSea />],
  ["WORLD ROUTE · 0.4", <WorldRouteMap progress={0.4} />],
  ["WORLD ROUTE · TO LAE", <WorldRouteMap />],
  ["HOWLAND SPECK", <HowlandSpeck />],
  ["ITASCA CUTTER", <ItascaCutter />],
  ["RADIO SET", <RadioSet />],
  ["RADIO SET · DIM 0.5", <RadioSet dim={0.5} />],
  ["RADIO SET · DIM 1", <RadioSet dim={1} />],
  ["SEARCH PLANE SEA", <SearchPlaneSea />],
  ["NIKUMARORO ATOLL", <NikumaroroAtoll />],
  ["SONAR STRIP", <SonarStrip />],
  ["ROUTE · LAE TAG ONLY, NO RING", <WorldRouteMap howlandLabel={false} ring={false} planned={false} />],
];

const COLS = 3;
const PW = 680;
const PH = 540;
const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });

/** Ep07 (Amelia Earhart) evidence art: every new scene, mid-states and three overlay-anchor checks. */
export const KitSheetEp07: React.FC = () => {
  const bw = 640;
  const bh = (bw * 620) / 800;
  const slot = (i: number) => ({ x: cell(i).x + 20, y: cell(i).y + 10 });
  const a = slot(12);
  const b = slot(13);
  const c = slot(14);
  const hp = HOWLAND_POINT;
  const hw = WORLD_ROUTE_POINTS.howland;
  const lae = WORLD_ROUTE_POINTS.lae;
  const sb = SONAR_BLOB;
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <Desk cx={1080} cy={1700} w={KIT07_W} h={KIT07_H * 1.15} />
      <StencilTitle lines={["CASE 07 · AMELIA EARHART"]} x={60} y={70} size={110} />
      <Typed text="EP07 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
      {SCENES.map(([name, scene], i) => {
        const { x, y } = cell(i);
        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
      })}
      {/* anchor check 1: red MarkerCircle on the speck at HOWLAND_POINT */}
      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
        <HowlandSpeck w={bw} h={bh} />
        <MarkerCircle x={hp.x * bw} y={hp.y * bh} rx={hp.r * bw * 1.6} ry={hp.r * bw * 1.6} rot={-6} />
        <MarkerNote text="Howland" x={hp.x * bw - 250} y={hp.y * bh + 60} size={56} rot={-6} />
      </div>
      {/* anchor check 2: route map, built-ins off, red loop at Howland and a typed tag at Lae */}
      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
        <WorldRouteMap w={bw} h={bh} labels={false} ring={false} />
        <MarkerCircle x={hw.x * bw} y={hw.y * bh} rx={30} ry={26} rot={-6} />
        <Typed text="7,000 MI TO GO" x={lae.x * bw - 330} y={lae.y * bh + 40} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
      </div>
      {/* anchor check 3: red loop on the sonar blob, typed tag above */}
      <div style={{ position: "absolute", left: c.x, top: c.y, width: bw, height: bh, overflow: "hidden" }}>
        <SonarStrip w={bw} h={bh} />
        <MarkerCircle x={sb.x * bw} y={sb.y * bh} rx={sb.rx * bw * 1.25} ry={sb.ry * bh * 1.3} rot={-4} />
        <Typed text="2024 SONAR TARGET" x={40} y={30} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
      </div>
      <LampAndVignette cx={1080} cy={1700} w={KIT07_W} h={KIT07_H * 1.15} />
      <Grain seed={10} w={KIT07_W} h={KIT07_H} />
    </AbsoluteFill>
  );
};
