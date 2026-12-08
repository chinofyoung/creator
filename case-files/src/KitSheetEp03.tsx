import React from "react";
import { AbsoluteFill } from "remotion";
import {
  ClosedVellumBook,
  CodebreakerDesk,
  CrownLetter,
  Desk,
  FrequencyChart,
  GLYPH_LINE_WORD,
  GlyphLine,
  Grain,
  INK,
  LampAndVignette,
  LibraryVault,
  MANILA,
  ManuscriptSpread,
  MarkerCircle,
  MarkerNote,
  NewsSlips,
  OddPlant,
  PipesPools,
  Print,
  StarChart,
  StencilTitle,
  Typed,
} from "./kit";

export const KIT03_W = 2160;
export const KIT03_H = 3360;

const SCENES: [string, React.ReactNode][] = [
  ["MANUSCRIPT SPREAD", <ManuscriptSpread />],
  ["CLOSED VELLUM BOOK", <ClosedVellumBook />],
  ["GLYPH LINE · 0.5", <GlyphLine reveal={0.5} />],
  ["GLYPH LINE · 1", <GlyphLine />],
  ["ODD PLANT", <OddPlant />],
  ["STAR CHART", <StarChart />],
  ["PIPES POOLS", <PipesPools />],
  ["CROWN LETTER", <CrownLetter />],
  ["CODEBREAKER DESK", <CodebreakerDesk />],
  ["FREQUENCY CHART · 0.5", <FrequencyChart progress={0.5} />],
  ["FREQUENCY CHART", <FrequencyChart />],
  ["NEWS SLIPS · 3", <NewsSlips count={3} />],
  ["NEWS SLIPS", <NewsSlips />],
  ["LIBRARY VAULT", <LibraryVault />],
];

// Print geometry used for the overlay checks (image area inside the 26 px border, 800:620 slice).
const COLS = 3;
const PW = 680;
const PH = 540;
const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });

/** Ep03 (Voynich) evidence art: every new scene, plus mid-states and two overlay-anchor checks. */
export const KitSheetEp03: React.FC = () => {
  // Anchor check: an unrotated standalone GlyphLine with the circled word and "?" in the bottom-right slot.
  const bw = 640;
  const bh = (bw * 620) / 800;
  const gx = 50 + 2 * 710 + 20;
  const gy = 300 + 4 * 600 + 10;
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <Desk cx={1080} cy={1700} w={KIT03_W} h={KIT03_H * 1.15} />
      <StencilTitle lines={["CASE 03 · VOYNICH"]} x={60} y={70} size={110} />
      <Typed text="EP03 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
      {SCENES.map(([name, scene], i) => {
        const { x, y } = cell(i);
        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
      })}
      <div style={{ position: "absolute", left: gx, top: gy, width: bw, height: bh, overflow: "hidden" }}>
        <GlyphLine w={bw} h={bh} />
        <MarkerCircle
          x={GLYPH_LINE_WORD.x * bw}
          y={GLYPH_LINE_WORD.y * bh}
          rx={(GLYPH_LINE_WORD.w * bw) / 2 + 20}
          ry={(GLYPH_LINE_WORD.h * bh) / 2 + 14}
        />
        <MarkerNote text="?" x={GLYPH_LINE_WORD.x * bw + (GLYPH_LINE_WORD.w * bw) / 2 + 40} y={GLYPH_LINE_WORD.y * bh - 150} size={80} />
      </div>
      <LampAndVignette cx={1080} cy={1700} w={KIT03_W} h={KIT03_H * 1.15} />
      <Grain seed={7} w={KIT03_W} h={KIT03_H} />
    </AbsoluteFill>
  );
};
