import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CarvedStone,
  Desk,
  FloodedShaft,
  Grain,
  Headframe,
  INK,
  IslandFog,
  LampAndVignette,
  LogShaftSection,
  MANILA,
  MarkerCircle,
  MarkerNote,
  NS_MAP_POINTS,
  NovaScotiaMap,
  OAK_HOLLOW,
  OakHollow,
  PHOTO,
  Print,
  SinkholeSection,
  StencilTitle,
  Typed,
  floodedWaterY,
} from "./kit";

export const KIT10_W = 2160;
export const KIT10_H = 3360;

const SCENES: [string, React.ReactNode][] = [
  ["ISLAND FOG", <IslandFog drift={0.2} />],
  ["NOVA SCOTIA MAP", <NovaScotiaMap />],
  ["MAP · RING & LABELS OFF", <NovaScotiaMap highlight={false} labels={false} drift={0.5} />],
  ["OAK HOLLOW", <OakHollow drift={0.3} />],
  ["LOG SHAFT · LAYERS 0.4", <LogShaftSection layers={0.4} />],
  ["LOG SHAFT · LAYERS 1", <LogShaftSection layers={1} />],
  ["CARVED STONE", <CarvedStone />],
  ["HEADFRAME", <Headframe drift={0.2} />],
  ["SINKHOLE SECTION", <SinkholeSection drift={0.3} />],
  ["FLOODED · WATER 0.15", <FloodedShaft water={0.15} drift={0.2} />],
  ["FLOODED · WATER 1", <FloodedShaft water={1} drift={0.6} />],
  ["LOG SHAFT · LABELS OFF", <LogShaftSection layers={1} labels={false} />],
];

const COLS = 3;
const PW = 680;
const PH = 540;
const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });

/** Ep10 (Oak Island) evidence art: every new scene, mid-states and three overlay-anchor checks. */
export const KitSheetEp10: React.FC = () => {
  const bw = 640;
  const bh = (bw * 620) / 800;
  const slot = (i: number) => ({ x: cell(i).x + 20, y: cell(i).y + 10 });
  const a = slot(12);
  const b = slot(13);
  const c = slot(14);
  const oak = NS_MAP_POINTS.oakIsland;
  const hol = OAK_HOLLOW;
  const wy = floodedWaterY(0.6) * bh;
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <Desk cx={1080} cy={1700} w={KIT10_W} h={KIT10_H * 1.15} />
      <StencilTitle lines={["CASE 10 · THE MONEY PIT"]} x={60} y={70} size={100} />
      <Typed text="EP10 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
      {SCENES.map(([name, scene], i) => {
        const { x, y } = cell(i);
        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
      })}
      {/* anchor check 1: map ring and tags off, red loop on Oak Island, typed tag */}
      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
        <NovaScotiaMap w={bw} h={bh} highlight={false} labels={false} />
        <MarkerCircle x={oak.x * bw} y={oak.y * bh} rx={oak.rx * bw} ry={oak.ry * bh} rot={-4} />
        <Typed text="MAHONE BAY · NOVA SCOTIA" x={24} y={bh - 90} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
      </div>
      {/* anchor check 2: flooded shaft at water 0.6, marker note beside the surface */}
      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
        <FloodedShaft w={bw} h={bh} water={0.6} />
        <MarkerNote text="WHY?" x={30} y={wy - 40} size={64} rot={-8} />
      </div>
      {/* anchor check 3: red loop on the hollow, typed tag */}
      <div style={{ position: "absolute", left: c.x, top: c.y, width: bw, height: bh, overflow: "hidden" }}>
        <OakHollow w={bw} h={bh} />
        <MarkerCircle x={hol.x * bw} y={hol.y * bh} rx={hol.rx * bw * 1.15} ry={hol.ry * bh * 1.8} rot={-3} />
        <Typed text="THE STORY · 1795" x={bw - 330} y={40} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
      </div>
      <LampAndVignette cx={1080} cy={1700} w={KIT10_W} h={KIT10_H * 1.15} />
      <Grain seed={13} w={KIT10_W} h={KIT10_H} />
    </AbsoluteFill>
  );
};
