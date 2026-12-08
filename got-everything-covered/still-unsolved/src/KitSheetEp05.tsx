import React from "react";
import { AbsoluteFill } from "remotion";
import {
  AirstairForest,
  BriefcaseSeat,
  Desk,
  Grain,
  INK,
  JetNightStairs,
  LampAndVignette,
  MANILA,
  MarkerCircle,
  MarkerNote,
  MoneyParachutes,
  Print,
  RIVERBANK_BILLS,
  RiverbankBills,
  StencilTitle,
  TarmacFuelTruck,
  TICKET_FIELDS,
  TicketStub,
  Typed,
  WA_MAP_POINTS,
  WashingtonSearchMap,
} from "./kit";

export const KIT05_W = 2160;
export const KIT05_H = 3360;

const SCENES: [string, React.ReactNode][] = [
  ["JET NIGHT STAIRS", <JetNightStairs />],
  ["JET · STAIRS 0.5", <JetNightStairs stairs={0.5} drift={0.5} />],
  ["JET · STAIRS 0", <JetNightStairs stairs={0} />],
  ["TICKET STUB", <TicketStub />],
  ["BRIEFCASE SEAT", <BriefcaseSeat />],
  ["MONEY PARACHUTES", <MoneyParachutes />],
  ["TARMAC FUEL TRUCK", <TarmacFuelTruck />],
  ["AIRSTAIR FOREST", <AirstairForest />],
  ["AIRSTAIR · NO FIGURE", <AirstairForest figure={false} drift={0.5} />],
  ["WA SEARCH MAP", <WashingtonSearchMap />],
  ["WA MAP · TENA BAR", <WashingtonSearchMap tena />],
  ["RIVERBANK BILLS", <RiverbankBills />],
];

const COLS = 3;
const PW = 680;
const PH = 540;
const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });

/** Ep05 (D.B. Cooper) evidence art: every new scene, mid-states and three overlay-anchor checks. */
export const KitSheetEp05: React.FC = () => {
  const bw = 640;
  const bh = (bw * 620) / 800;
  const slot = (i: number) => ({ x: 50 + (i % COLS) * 710 + 20, y: 300 + Math.floor(i / COLS) * 600 + 10 });
  const a = slot(12);
  const b = slot(13);
  const c = slot(14);
  const sa = WA_MAP_POINTS.search;
  const tn = TICKET_FIELDS.name;
  const tf = TICKET_FIELDS.from;
  const tt = TICKET_FIELDS.to;
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <Desk cx={1080} cy={1700} w={KIT05_W} h={KIT05_H * 1.15} />
      <StencilTitle lines={["CASE 05 · D.B. COOPER"]} x={60} y={70} size={110} />
      <Typed text="EP05 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
      {SCENES.map(([name, scene], i) => {
        const { x, y } = cell(i);
        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
      })}
      {/* anchor check 1: the search area ringed in red marker */}
      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
        <WashingtonSearchMap w={bw} h={bh} />
        <MarkerCircle x={sa.x * bw} y={sa.y * bh} rx={sa.rx * bw + 10} ry={sa.ry * bh + 10} />
      </div>
      {/* anchor check 2: typed passenger and route in the blank ticket fields */}
      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
        <TicketStub w={bw} h={bh} />
        <Typed text="DAN COOPER" x={tn.x * bw + 10} y={tn.y * bh + 6} size={34} caret={false} />
        <Typed text="PORTLAND" x={tf.x * bw + 6} y={tf.y * bh + 6} size={26} caret={false} />
        <Typed text="SEATTLE" x={tt.x * bw + 6} y={tt.y * bh + 6} size={26} caret={false} />
      </div>
      {/* anchor check 3: the bills circled, with "?" */}
      <div style={{ position: "absolute", left: c.x, top: c.y, width: bw, height: bh, overflow: "hidden" }}>
        <RiverbankBills w={bw} h={bh} />
        <MarkerCircle x={RIVERBANK_BILLS.x * bw} y={RIVERBANK_BILLS.y * bh} rx={RIVERBANK_BILLS.r * bw} />
        <MarkerNote text="?" x={RIVERBANK_BILLS.x * bw + 150} y={RIVERBANK_BILLS.y * bh - 230} size={90} />
      </div>
      <LampAndVignette cx={1080} cy={1700} w={KIT05_W} h={KIT05_H * 1.15} />
      <Grain seed={8} w={KIT05_W} h={KIT05_H} />
    </AbsoluteFill>
  );
};
