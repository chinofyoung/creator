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
  MARKER,
  PHOTO,
  Pin,
  Print,
  RED,
  RedString,
  Sheet,
  Stamp,
  TYPE,
  Typed,
} from "../noir/kit";
import { CabinScene, RailScene } from "../noir/scenes";

const LAMP = { cx: 560, cy: 900 };

// pin positions in frame coordinates
const P_LOG: [number, number] = [560, 318];
const P_CABIN: [number, number] = [740, 652];
const P_RAIL: [number, number] = [250, 950];

export const NoirBeat: React.FC = () => (
  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
    <Desk {...LAMP} />

    <Folder x={-30} y={300} w={1140} h={1420} rot={1.2} tabX={640} tabW={420}>
      {null}
    </Folder>

    {/* redacted sheet corner peeking in at the bottom (no legible type in the UI zone) */}
    <Sheet x={-80} y={1620} w={560} h={480} rot={-8} id="redacted" color="#d9d2c2">
      {[60, 110, 160, 210, 260, 310].map((y, i) => (
        <div
          key={y}
          style={{
            position: "absolute",
            left: 110,
            top: y,
            width: [380, 300, 420, 260, 360, 320][i],
            height: 22,
            background: i % 2 ? "rgba(18,20,23,0.25)" : INK,
          }}
        />
      ))}
    </Sheet>
    <CoffeeRing x={830} y={1600} r={92} opacity={0.4} />

    {/* ship's log card */}
    <Sheet x={70} y={300} w={600} h={380} rot={-4} id="logcard" color={PHOTO}>
      {/* index-card rules */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 86, height: 3, background: RED, opacity: 0.75 }} />
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          style={{ position: "absolute", left: 0, right: 0, top: 140 + i * 46, height: 1.5, background: "#7c93a8", opacity: 0.45 }}
        />
      ))}
      <div style={{ position: "absolute", left: 34, top: 36 }}>
        <Typed size={34} lines={["SHIP'S LOG · MARY CELESTE"]} />
      </div>
      <div style={{ position: "absolute", left: 34, top: 104 }}>
        <Typed
          size={38}
          lh={1.21}
          lines={["25 NOV 1872 · 8 A.M.", "EASTERN POINT OF STA.", "MARIA BORE S.S.W.,", "6 MILES DISTANT."]}
        />
      </div>
      <Stamp x={190} y={322} rot={-6} text="LAST ENTRY" size={40} id="stampL" />
    </Sheet>

    {/* cabin photo */}
    <Print
      x={420}
      y={640}
      w={590}
      h={560}
      rot={3.5}
      id="cabinprint"
      border={22}
      bottom={74}
      footer={
        <div style={{ fontFamily: TYPE, fontSize: 30, color: INK, letterSpacing: 2, marginLeft: "auto", paddingRight: 6 }}>
          EXHIBIT B · CAPTAIN'S CABIN
        </div>
      }
    >
      <CabinScene />
    </Print>

    {/* rail photo */}
    <Print
      x={60}
      y={936}
      w={420}
      h={430}
      rot={-5}
      id="railprint"
      border={20}
      bottom={70}
      footer={<div style={{ fontFamily: TYPE, fontSize: 27, color: INK, letterSpacing: 1.5, paddingLeft: 4 }}>EXHIBIT C · THE RAIL</div>}
    >
      <RailScene />
    </Print>

    {/* marker circle on the rail gap */}
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <path
        d="M188,1152 C182,1110 242,1088 292,1096 C348,1104 364,1156 332,1186 C298,1216 212,1210 192,1170 C186,1156 198,1140 214,1134"
        fill="none"
        stroke={RED}
        strokeWidth={7}
        strokeLinecap="round"
        opacity={0.9}
      />
    </svg>

    {/* red string between clues */}
    <RedString pts={[P_LOG, P_CABIN, P_RAIL]} sag={30} />
    <Pin x={P_LOG[0]} y={P_LOG[1]} />
    <Pin x={P_CABIN[0]} y={P_CABIN[1]} />
    <Pin x={P_RAIL[0]} y={P_RAIL[1]} />

    {/* handwritten annotation */}
    <div
      style={{
        position: "absolute",
        left: 86,
        top: 724,
        fontFamily: MARKER,
        fontSize: 116,
        color: RED,
        transform: "rotate(-9deg)",
        textShadow: "0 2px 0 rgba(0,0,0,0.15)",
        mixBlendMode: "multiply",
      }}
    >
      WHY?
    </div>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none", mixBlendMode: "multiply" }}>
      <path d="M372,846 Q410,856 452,844" stroke={RED} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M432,830 L455,843 L434,858" stroke={RED} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>

    {/* chapter tag top-left */}
    <div
      style={{
        position: "absolute",
        left: 70,
        top: 190,
        fontFamily: TYPE,
        fontSize: 34,
        letterSpacing: 5,
        color: MANILA,
        opacity: 0.85,
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}
    >
      <span style={{ width: 16, height: 16, borderRadius: 8, background: RED, display: "inline-block" }} />
      EVIDENCE 02 / 05
    </div>

    <CaptionPill text="THE [LIFEBOAT] WAS GONE." y={1400} />

    <LampAndVignette {...LAMP} />
    <Grain seed={5} />
  </AbsoluteFill>
);
