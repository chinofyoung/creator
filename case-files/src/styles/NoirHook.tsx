import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CaptionPill,
  CoffeeRing,
  Desk,
  Folder,
  Grain,
  INK,
  LampAndVignette,
  MANILA,
  PaperClip,
  Print,
  RED,
  Sheet,
  Stamp,
  TabLabel,
  TITLE,
  TYPE,
  Typed,
} from "../noir/kit";
import { ShipScene } from "../noir/scenes";

const LAMP = { cx: 540, cy: 1000 };

export const NoirHook: React.FC = () => (
  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
    <Desk {...LAMP} />

    {/* desk props under the folder */}
    <CoffeeRing x={905} y={1690} r={95} opacity={0.45} />

    <Folder
      x={46}
      y={628}
      w={990}
      h={972}
      rot={-1.6}
      tabX={40}
      tabW={640}
      label={<TabLabel text="CASE NO. 1872-12 · MARY CELESTE" size={31} />}
    >
      {/* typed report sheet under the photo */}
      <Sheet x={56} y={40} w={860} h={880} rot={1.4} id="report">
        <div style={{ position: "absolute", left: 54, top: 606 }}>
          <Typed size={37} lh={1.4} lines={["FOUND ADRIFT ...... 4 DEC 1872", "CREW OF 10 ........ NEVER SEEN AGAIN"]} />
        </div>
        <div style={{ position: "absolute", left: 50, right: 50, top: 592, height: 2, background: "rgba(18,20,23,0.25)" }} />
      </Sheet>

      {/* main evidence photo */}
      <Print x={70} y={18} w={820} h={580} rot={-2.2} id="shipprint" border={24}>
        <ShipScene />
      </Print>
      <PaperClip x={112} y={-14} rot={-6} scale={1.0} />

      <Stamp x={590} y={548} rot={-9} text="UNSOLVED" size={96} id="stampU" />
    </Folder>

    {/* fountain pen on the desk */}
    <div
      style={{
        position: "absolute",
        left: -60,
        top: 1730,
        width: 560,
        height: 34,
        borderRadius: 17,
        transform: "rotate(-14deg)",
        background: "linear-gradient(180deg, #3a3f46 0%, #0c0d0f 55%, #000 100%)",
        boxShadow: "0 18px 22px rgba(0,0,0,0.7)",
      }}
    >
      <div style={{ position: "absolute", right: 120, top: 0, width: 16, height: 34, background: "linear-gradient(180deg,#d9c79c,#7d6a44)" }} />
      <div style={{ position: "absolute", right: -70, top: 7, width: 80, height: 20, clipPath: "polygon(0 0, 100% 50%, 0 100%)", background: "linear-gradient(180deg,#d9c79c,#6d5a36)" }} />
    </div>

    {/* coffee ring also bleeding onto the folder corner */}
    <CoffeeRing x={140} y={1560} r={70} opacity={0.32} />

    {/* hook title on the desk, above the file */}
    <div style={{ position: "absolute", left: 70, top: 168, width: 880 }}>
      <div
        style={{
          fontFamily: TYPE,
          fontSize: 34,
          letterSpacing: 6,
          color: MANILA,
          opacity: 0.8,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <span style={{ width: 16, height: 16, borderRadius: 8, background: RED, display: "inline-block" }} />
        COLD CASE · 1872
      </div>
      <div
        style={{
          fontFamily: TITLE,
          fontWeight: 800,
          color: MANILA,
          fontSize: 120,
          lineHeight: 0.9,
          letterSpacing: 1,
          marginTop: 14,
          textShadow: "0 6px 24px rgba(0,0,0,0.7)",
        }}
      >
        THE SHIP THAT
        <br />
        <span style={{ fontSize: 168, letterSpacing: 0 }}>SAILED ITSELF</span>
      </div>
    </div>

    <CaptionPill text="NOT [ONE] PERSON ON BOARD." y={1398} />

    <LampAndVignette {...LAMP} />
    <Grain seed={3} />
  </AbsoluteFill>
);
