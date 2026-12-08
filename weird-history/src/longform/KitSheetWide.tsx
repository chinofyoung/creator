import React from "react";
import { AbsoluteFill } from "remotion";
import { HalftoneDefs } from "../kit/Halftone";
import { Sunburst } from "../kit/Sunburst";
import { bodyFont, titleFont } from "../kit/fonts";
import { ink } from "../kit/palette";
import { Camera } from "./kit/Camera";
import { ChapterCard } from "./kit/ChapterCard";
import { DocStamp } from "./kit/DocStamp";
import { LongformEndCard } from "./kit/LongformEndCard";
import { LongformTitle } from "./kit/LongformTitle";
import { PaperWide } from "./kit/PaperWide";
import { PlainCard } from "./kit/PlainCard";
import { Tag } from "./kit/Tag";
import { LH, LW, SAFE } from "./kit/frame";

const SETTLED = -120; // enterFrame far enough back that every spring has settled at frame 0

/** A 1920x1080 demo world: sky, sun, sea, a coast with a little fort. */
const DemoWorld: React.FC = () => (
  <PaperWide>
    <svg width={LW} height={LH} viewBox={`0 0 ${LW} ${LH}`} style={{ position: "absolute", left: 0, top: 0 }}>
      <HalftoneDefs />
      <rect width={LW} height={LH} fill={ink.paper} />
      <rect width={LW} height={520} fill="url(#ht-mustard)" opacity={0.5} />
      <circle cx={1380} cy={360} r={150} fill={ink.mustard} stroke={ink.outline} strokeWidth={8} />
      <path d="M0,640 C300,560 520,600 760,560 C1000,520 1200,600 1420,560 L1920,600 L1920,1080 L0,1080Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={8} />
      <path d="M0,640 C300,560 520,600 760,560 C1000,520 1200,600 1420,560 L1920,600 L1920,1080 L0,1080Z" fill="url(#ht-navy)" opacity={0.35} />
      <rect x={0} y={760} width={LW} height={320} fill={ink.navy} stroke={ink.outline} strokeWidth={8} />
      <path d="M0,790 Q60,770 120,790 T240,790 T360,790 T480,790 T600,790 T720,790 T840,790 T960,790 T1080,790 T1200,790 T1320,790 T1440,790 T1560,790 T1680,790 T1800,790 T1920,790" fill="none" stroke={ink.paper} strokeWidth={5} opacity={0.7} />
      <g transform="translate(1180,430)" stroke={ink.outline} strokeWidth={7} strokeLinejoin="round">
        <rect x={0} y={60} width={300} height={150} fill={ink.brick} />
        <rect x={110} y={0} width={80} height={90} fill={ink.brick} />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={i * 66} y={40} width={36} height={26} fill={ink.brick} />
        ))}
        <path d="M150,0 L150,-90" />
        <path d="M150,-90 L230,-70 L150,-50Z" fill={ink.mustard} />
      </g>
    </svg>
  </PaperWide>
);

const TagsScene: React.FC = () => (
  <AbsoluteFill>
    <DemoWorld />
    <Tag text="PORTO BELLO, 1819" x={560} y={200} enterFrame={SETTLED} />
    <DocStamp text="BANK OF POYAIS" x={620} y={430} rotate={-9} enterFrame={SETTLED} />
  </AbsoluteFill>
);

const camFrom = { x: 960, y: 540, scale: 1 };
const camTo = { x: 1330, y: 470, scale: 2 };
/** Camera demo. `done` shifts the move into the past so frame 0 shows the end pose. */
const CameraDemo: React.FC<{ done: boolean }> = ({ done }) => (
  <Camera from={camFrom} to={camTo} start={done ? -90 : 0} end={done ? 0 : 90}>
    <DemoWorld />
  </Camera>
);

/** Title-safe guide (x 96-1824, y 54-1026) drawn as a dashed box. */
const SafeBox: React.FC = () => (
  <svg width={LW} height={LH} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
    <rect
      x={SAFE.x0}
      y={SAFE.y0}
      width={SAFE.x1 - SAFE.x0}
      height={SAFE.y1 - SAFE.y0}
      fill="none"
      stroke="#00b3ff"
      strokeWidth={3}
      strokeDasharray="18 12"
    />
  </svg>
);

export type KitPiece = "title" | "chapter" | "chapterLong" | "end" | "plain" | "tags" | "camFrom" | "camTo";

const piece = (p: KitPiece): React.ReactNode => {
  switch (p) {
    case "title":
      return <LongformTitle title="The Prince of a Country That Didn't Exist" ribbon="Weird History" enterFrame={SETTLED} />;
    case "chapter":
      return <ChapterCard number="Chapter One" word="I" title="The Soldier" enterFrame={SETTLED} />;
    case "chapterLong":
      return <ChapterCard number="Chapter Two" word="II" title="Inventing a Country" enterFrame={SETTLED} />;
    case "end":
      return <LongformEndCard enterFrame={SETTLED} />;
    case "plain":
      return (
        <PlainCard
          lines={["A plain card for the sober beats.", "Sample text only: no stamp, no sunburst."]}
          enterFrame={SETTLED}
        />
      );
    case "tags":
      return <TagsScene />;
    case "camFrom":
      return <CameraDemo done={false} />;
    case "camTo":
      return <CameraDemo done />;
  }
};

const LABELS: Record<KitPiece, string> = {
  title: "LongformTitle",
  chapter: "ChapterCard",
  chapterLong: "ChapterCard (2-line)",
  end: "LongformEndCard",
  plain: "PlainCard",
  tags: "Tag + DocStamp",
  camFrom: "Camera: from (f0)",
  camTo: "Camera: to (f90, 2x)",
};

const ORDER: KitPiece[] = ["title", "chapter", "chapterLong", "end", "plain", "tags", "camFrom", "camTo"];
const S = 0.232;
const CW = LW * S;
const CH = LH * S;
const GAP = 22;
const X0 = (LW - (4 * CW + 3 * GAP)) / 2;

/**
 * Contact sheet of the widescreen longform kit. With `solo`, renders that one piece full size
 * (with the title-safe box when `guides` is set) for close inspection.
 */
export const KitSheetWide: React.FC<{ solo?: KitPiece; guides?: boolean }> = ({ solo, guides }) => {
  if (solo) {
    return (
      <AbsoluteFill>
        {piece(solo)}
        {guides && <SafeBox />}
      </AbsoluteFill>
    );
  }
  return (
    <PaperWide>
      <svg width={LW} height={LH} viewBox={`0 0 ${LW} ${LH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <rect x={0} y={0} width={LW} height={150} fill={ink.navy} />
        <rect x={0} y={150} width={LW} height={8} fill={ink.outline} />
        <g>
          <Sunburst cx={LW / 2} cy={75} rays={40} color={ink.navy} altColor={ink.navy2} radius={1100} />
        </g>
        <rect x={0} y={150} width={LW} height={LH - 150} fill={ink.paper} />
        <text x={LW / 2} y={112} textAnchor="middle" fontFamily={titleFont} fontSize={84} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} paintOrder="stroke" letterSpacing={3}>
          WEIRD HISTORY · LONGFORM KIT 16:9
        </text>
      </svg>
      {ORDER.map((p, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = X0 + col * (CW + GAP);
        const y = 220 + row * (CH + 140);
        return (
          <div key={p} style={{ position: "absolute", left: x, top: y }}>
            <div style={{ position: "absolute", left: 8, top: 9, width: CW, height: CH, background: ink.outline }} />
            <div style={{ position: "absolute", left: 0, top: 0, width: CW, height: CH, overflow: "hidden", border: `4px solid ${ink.outline}`, boxSizing: "content-box", marginLeft: -4, marginTop: -4 }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, transform: `scale(${S})`, transformOrigin: "0 0" }}>
                {piece(p)}
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                top: CH + 22,
                left: 0,
                width: CW,
                textAlign: "center",
                fontFamily: bodyFont,
                fontWeight: 700,
                fontSize: 32,
                letterSpacing: 1,
                color: ink.brick,
              }}
            >
              {LABELS[p]}
            </div>
          </div>
        );
      })}
    </PaperWide>
  );
};
