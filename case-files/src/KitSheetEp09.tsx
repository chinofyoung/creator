import React from "react";
import { AbsoluteFill } from "remotion";
import {
  ARCHIVE_BOX,
  ArchiveShelves,
  BerlinClock,
  BuriedSpade,
  CipherDesk,
  CourtyardScreen,
  Desk,
  Grain,
  INK,
  KRYPTOS_BANDS,
  LampAndVignette,
  LetterTexture,
  MANILA,
  MarkerCircle,
  MarkerNote,
  PHOTO,
  Print,
  StencilTitle,
  TombDoorway,
  Typed,
} from "./kit";

export const KIT09_W = 2160;
export const KIT09_H = 3360;

const SCENES: [string, React.ReactNode][] = [
  ["COURTYARD SCREEN", <CourtyardScreen drift={0.2} />],
  ["LETTERS · BANDS 0", <LetterTexture />],
  ["LETTERS · BANDS 0.6", <LetterTexture bands={0.6} />],
  ["LETTERS · BANDS 1", <LetterTexture bands={1} />],
  ["LETTERS · FOCUS 1", <LetterTexture bands={1} focus={1} />],
  ["CIPHER DESK", <CipherDesk drift={0.3} />],
  ["BURIED SPADE", <BuriedSpade drift={0.3} />],
  ["TOMB DOORWAY", <TombDoorway drift={0.2} />],
  ["BERLIN CLOCK", <BerlinClock drift={0.2} />],
  ["ARCHIVE SHELVES", <ArchiveShelves />],
  ["ARCHIVE · LABELS OFF", <ArchiveShelves labels={false} drift={0.5} />],
  ["COURTYARD · DRIFT 0.7", <CourtyardScreen drift={0.7} />],
];

const COLS = 3;
const PW = 680;
const PH = 540;
const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });

/** Ep09 (Kryptos) evidence art: every new scene, mid-states and three overlay-anchor checks. */
export const KitSheetEp09: React.FC = () => {
  const bw = 640;
  const bh = (bw * 620) / 800;
  const slot = (i: number) => ({ x: cell(i).x + 20, y: cell(i).y + 10 });
  const a = slot(12);
  const b = slot(13);
  const c = slot(14);
  const k4 = KRYPTOS_BANDS[3];
  const ab = ARCHIVE_BOX;
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <Desk cx={1080} cy={1700} w={KIT09_W} h={KIT09_H * 1.15} />
      <StencilTitle lines={["CASE 09 · THE CODE NO ONE HAS BROKEN"]} x={60} y={70} size={100} />
      <Typed text="EP09 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
      {SCENES.map(([name, scene], i) => {
        const { x, y } = cell(i);
        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
      })}
      {/* anchor check 1: tags off, red loop round the K4 band, marker "97" */}
      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
        <LetterTexture w={bw} h={bh} bands={1} focus={1} labels={false} />
        <MarkerCircle x={((k4.x0 + k4.x1) / 2) * bw} y={k4.cy * bh} rx={((k4.x1 - k4.x0) / 2) * bw * 1.04} ry={((k4.y1 - k4.y0) / 2) * bh * 1.5} rot={-2} />
        <MarkerNote text="97" x={14} y={k4.y0 * bh - 92} size={64} rot={-8} />
      </div>
      {/* anchor check 2: world clock with the clue-board marker note */}
      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
        <BerlinClock w={bw} h={bh} />
        <MarkerNote text="WHAT DO THEY MEAN?" x={30} y={bh - 110} size={46} rot={-4} />
      </div>
      {/* anchor check 3: shelves, built-in tag off, typed tag and red loop on the box */}
      <div style={{ position: "absolute", left: c.x, top: c.y, width: bw, height: bh, overflow: "hidden" }}>
        <ArchiveShelves w={bw} h={bh} labels={false} />
        <MarkerCircle x={ab.x * bw} y={ab.y * bh} rx={58} ry={66} rot={-4} />
        <Typed text="SANBORN PAPERS" x={30} y={bh - 90} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
      </div>
      <LampAndVignette cx={1080} cy={1700} w={KIT09_W} h={KIT09_H * 1.15} />
      <Grain seed={12} w={KIT09_W} h={KIT09_H} />
    </AbsoluteFill>
  );
};
