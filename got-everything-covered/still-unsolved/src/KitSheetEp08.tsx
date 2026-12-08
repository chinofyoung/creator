import React from "react";
import { AbsoluteFill } from "remotion";
import {
  BLANK_FIGURE_HEAD,
  BlankFigureTv,
  BroadcastTower,
  CHICAGO_ANTENNAS,
  ChicagoTowers,
  CrtStatic,
  Desk,
  Grain,
  INK,
  LampAndVignette,
  LivingRoomTv,
  MANILA,
  MICROWAVE_DISH,
  MarkerCircle,
  MarkerNote,
  MicrowaveDish,
  NewsDeskTv,
  PHOTO,
  Print,
  StencilTitle,
  SwitchRack,
  Typed,
} from "./kit";

export const KIT08_W = 2160;
export const KIT08_H = 3360;

const SCENES: [string, React.ReactNode][] = [
  ["CRT STATIC", <CrtStatic drift={0.3} />],
  ["CHICAGO TOWERS", <ChicagoTowers />],
  ["NEWS DESK TV", <NewsDeskTv />],
  ["NEWS DESK · BLACK 0.6", <NewsDeskTv black={0.6} />],
  ["NEWS DESK · BLACK 1", <NewsDeskTv black={1} />],
  ["BLANK FIGURE TV", <BlankFigureTv drift={0.2} />],
  ["SWITCH RACK · FLIP 0", <SwitchRack drift={0.2} />],
  ["SWITCH RACK · FLIP 0.5", <SwitchRack drift={0.4} flip={0.5} />],
  ["SWITCH RACK · FLIP 1", <SwitchRack drift={0.6} flip={1} />],
  ["LIVING ROOM TV", <LivingRoomTv drift={0.5} />],
  ["BROADCAST TOWER", <BroadcastTower />],
  ["MICROWAVE · BEAM 0.4", <MicrowaveDish beam={0.4} />],
];

const COLS = 3;
const PW = 680;
const PH = 540;
const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });

/** Ep08 (broadcast intrusion) evidence art: every new scene, mid-states and three overlay-anchor checks. */
export const KitSheetEp08: React.FC = () => {
  const bw = 640;
  const bh = (bw * 620) / 800;
  const slot = (i: number) => ({ x: cell(i).x + 20, y: cell(i).y + 10 });
  const a = slot(12);
  const b = slot(13);
  const c = slot(14);
  const hd = BLANK_FIGURE_HEAD;
  const md = MICROWAVE_DISH;
  const ca = CHICAGO_ANTENNAS;
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <Desk cx={1080} cy={1700} w={KIT08_W} h={KIT08_H * 1.15} />
      <StencilTitle lines={["CASE 08 · THE NIGHT TV WAS HIJACKED"]} x={60} y={70} size={100} />
      <Typed text="EP08 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
      {SCENES.map(([name, scene], i) => {
        const { x, y } = cell(i);
        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
      })}
      {/* anchor check 1: red loop round the blank figure's head */}
      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
        <BlankFigureTv w={bw} h={bh} />
        <MarkerCircle x={hd.x * bw} y={hd.y * bh} rx={hd.r * bw * 1.5} ry={hd.r * bw * 1.7} rot={-6} />
      </div>
      {/* anchor check 2: dish at full beam, red loop on the receiving tower, marker note */}
      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
        <MicrowaveDish w={bw} h={bh} />
        <MarkerCircle x={md.tower.x * bw} y={md.tower.y * bh + 40} rx={46} ry={80} rot={-4} />
        <MarkerNote text="WHO HAD THE GEAR?" x={30} y={30} size={52} rot={-5} />
      </div>
      {/* anchor check 3: skyline, built-in tag off, typed tag and red loops on the antenna tips */}
      <div style={{ position: "absolute", left: c.x, top: c.y, width: bw, height: bh, overflow: "hidden" }}>
        <ChicagoTowers w={bw} h={bh} labels={false} />
        <MarkerCircle x={ca.left.x * bw - 6} y={ca.left.y * bh + 40} rx={34} ry={50} rot={-4} />
        <MarkerCircle x={ca.right.x * bw - 6} y={ca.right.y * bh + 30} rx={30} ry={44} rot={4} />
        <Typed text="WGN-TV · CHICAGO" x={30} y={bh - 90} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
      </div>
      <LampAndVignette cx={1080} cy={1700} w={KIT08_W} h={KIT08_H * 1.15} />
      <Grain seed={11} w={KIT08_W} h={KIT08_H} />
    </AbsoluteFill>
  );
};
