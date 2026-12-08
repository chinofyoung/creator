import React from "react";
import { AbsoluteFill } from "remotion";
import {
  BigEarField,
  BigEarNight,
  Desk,
  EMPTY_FIELD_TAG,
  EmptyField,
  Grain,
  INK,
  LampAndVignette,
  MANILA,
  MarkerCircle,
  MarkerNote,
  PHOTO,
  Pin,
  Print,
  PrintoutStack,
  SAGITTARIUS_POINTS,
  SagittariusChart,
  SkySweep,
  StencilTitle,
  Typed,
  WOW_COLUMN,
  WowPrintout,
} from "./kit";

export const KIT06_W = 2160;
export const KIT06_H = 3360;

const SCENES: [string, React.ReactNode][] = [
  ["BIG EAR NIGHT", <BigEarNight />],
  ["BIG EAR FIELD", <BigEarField />],
  ["PRINTOUT STACK", <PrintoutStack />],
  ["PRINTOUT · BLANK", <WowPrintout circle={0} note={0} />],
  ["PRINTOUT · CIRCLE 0.5", <WowPrintout circle={0.5} note={0} />],
  ["WOW PRINTOUT", <WowPrintout />],
  ["SKY SWEEP · 0.2", <SkySweep sweep={0.2} />],
  ["SKY SWEEP · 0.5", <SkySweep />],
  ["SKY SWEEP · 1", <SkySweep sweep={1} />],
  ["SAGITTARIUS CHART", <SagittariusChart />],
  ["SGR · LINES 0.5, NO RING", <SagittariusChart lines={0.5} ring={false} drift={0.5} />],
  ["EMPTY FIELD", <EmptyField />],
];

const COLS = 3;
const PW = 680;
const PH = 540;
const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });

/** Ep06 (the Wow! signal) evidence art: every new scene, mid-states and three overlay-anchor checks. */
export const KitSheetEp06: React.FC = () => {
  const bw = 640;
  const bh = (bw * 620) / 800;
  const slot = (i: number) => ({ x: cell(i).x + 20, y: cell(i).y + 10 });
  const a = slot(12);
  const b = slot(13);
  const c = slot(14);
  const wc = WOW_COLUMN;
  const src = SAGITTARIUS_POINTS.source;
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <Desk cx={1080} cy={1700} w={KIT06_W} h={KIT06_H * 1.15} />
      <StencilTitle lines={["CASE 06 · THE WOW SIGNAL"]} x={60} y={70} size={110} />
      <Typed text="EP06 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
      {SCENES.map(([name, scene], i) => {
        const { x, y } = cell(i);
        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
      })}
      {/* anchor check 1: kit MarkerCircle and MarkerNote on the blank printout at WOW_COLUMN */}
      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
        <WowPrintout w={bw} h={bh} circle={0} note={0} />
        <MarkerCircle x={wc.x * bw} y={wc.y * bh} rx={wc.rx * bw} ry={wc.ry * bh} rot={-3} />
        <MarkerNote text="Wow!" x={wc.note.x * bw} y={wc.note.y * bh - 70} size={70} rot={-9} />
      </div>
      {/* anchor check 2: red pin at the signal's direction */}
      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
        <SagittariusChart w={bw} h={bh} />
        <Pin x={src.x * bw} y={src.y * bh} />
      </div>
      {/* anchor check 3: typed tag on the empty field */}
      <div style={{ position: "absolute", left: c.x, top: c.y, width: bw, height: bh, overflow: "hidden" }}>
        <EmptyField w={bw} h={bh} />
        <Typed text="DEMOLISHED 1998" x={EMPTY_FIELD_TAG.x * bw - 150} y={EMPTY_FIELD_TAG.y * bh - 20} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
      </div>
      <LampAndVignette cx={1080} cy={1700} w={KIT06_W} h={KIT06_H * 1.15} />
      <Grain seed={9} w={KIT06_W} h={KIT06_H} />
    </AbsoluteFill>
  );
};
