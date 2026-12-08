import React from "react";
import { AbsoluteFill } from "remotion";
import {
  AtlanticRoute,
  BarrelGlyph,
  BarrelVapour,
  CabinScene,
  CaptionPill,
  CoffeeRing,
  Desk,
  EmptyDeck,
  EmptySeaDusk,
  Folder,
  Grain,
  Hull,
  IndexCard,
  INK,
  LampAndVignette,
  LifeboatGlyph,
  MANILA,
  MarkerArrow,
  MarkerCircle,
  MarkerNote,
  PaperClip,
  Pin,
  Print,
  PumpParts,
  RailScene,
  RedString,
  SAFE,
  SeaChest,
  Sheet,
  ShipScene,
  Stamp,
  StencilTitle,
  StockedHold,
  TabLabel,
  Typed,
  TwoShipsFog,
  Waterspout,
} from "./kit";

export const KIT_W = 2160;
export const KIT_H = 4320;

const Note: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
  <Typed text={text} x={x} y={y} size={30} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
);

const SCENES: [string, React.ReactNode][] = [
  ["SHIP SCENE", <ShipScene />],
  ["CABIN SCENE", <CabinScene />],
  ["RAIL SCENE", <RailScene />],
  ["ATLANTIC ROUTE", <AtlanticRoute />],
  ["TWO SHIPS FOG", <TwoShipsFog />],
  ["STOCKED HOLD", <StockedHold />],
  ["SEA CHEST", <SeaChest />],
  ["HULL", <Hull />],
  ["EMPTY DECK", <EmptyDeck />],
  ["BARREL VAPOUR", <BarrelVapour />],
  ["PUMP PARTS", <PumpParts />],
  ["WATERSPOUT", <Waterspout />],
  ["EMPTY SEA DUSK", <EmptySeaDusk />],
];

/** Every kit component and scene at rest, plus a few mid-animation states. */
export const KitSheet: React.FC = () => (
  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
    <Desk cx={1080} cy={2300} w={KIT_W} h={KIT_H * 1.15} />

    {/* ---- folders ---- */}
    <Note x={60} y={120} text="FOLDER open=1 · clip · stamp" />
    <Folder x={60} y={300} w={600} h={760} rot={-1} label={<TabLabel text="CASE NO. 1872-12" size={30} />}>
      <Sheet x={30} y={30} w={540} h={690} rot={1.2} />
      <Print x={40} y={40} w={520} h={420} rot={-2} scene={<ShipScene />} clip label="EXHIBIT A · 4 DEC 1872" />
      <Stamp x={380} y={520} rot={-9} text="UNSOLVED" size={70} />
    </Folder>
    <Note x={780} y={120} text="FOLDER open=0.3 (closing)" />
    <Folder x={780} y={300} w={600} h={760} open={0.3} label={<TabLabel text="CASE NO. 1872-12" size={30} />}>
      <Sheet x={30} y={30} w={540} h={690} rot={1.2} />
    </Folder>
    <Note x={1500} y={120} text="FOLDER open=0 · cover" />
    <Folder x={1500} y={300} w={600} h={760} open={0} label={<TabLabel text="CASE NO. 1872-12" size={30} />}>
      <Sheet x={30} y={30} w={540} h={690} />
    </Folder>
    <Stamp x={1800} y={700} rot={-8} text="CASE OPEN" size={96} />

    {/* ---- paper + marks ---- */}
    <Note x={60} y={1150} text="INDEX CARD · TYPED progress=0.6 · STENCIL TITLE" />
    <IndexCard
      x={60}
      y={1220}
      w={600}
      h={400}
      rot={-3}
      title="SHIP'S LOG · MARY CELESTE"
      lines={["25 NOV 1872 · 8 A.M.", "6 MILES OFF SANTA MARIA", "LAST ENTRY"]}
      pin
    />
    <Sheet x={740} y={1230} w={560} h={190} rot={1.5}>
      <Typed text="FOUND ADRIFT · 4 DEC 1872" x={30} y={30} size={34} progress={0.6} />
      <Typed text="+ 7 CREW" x={30} y={100} size={34} />
    </Sheet>
    <StencilTitle lines={["THE SHIP THAT", { text: "SAILED ITSELF", size: 150 }]} x={1380} y={1200} size={104} />
    <StencilTitle lines={["STILL UNSOLVED"]} x={1380} y={1500} size={90} progress={0.5} />
    <Note x={1700} y={1450} text="progress=0.5" />

    <Note x={60} y={1700} text="STAMP 1 / 0.5 · RED STRING 1 / 0.5 · PINS · MARKER" />
    <Stamp x={300} y={1880} rot={-8} text="UNPROVEN" size={80} />
    <Stamp x={300} y={2060} rot={-8} text="UNPROVEN" size={80} progress={0.5} />
    <Pin x={640} y={1800} />
    <Pin x={1000} y={1900} />
    <RedString from={[640, 1800]} to={[1000, 1900]} w={KIT_W} h={KIT_H} />
    <Pin x={640} y={2000} />
    <Pin x={1000} y={2100} progress={0.5} />
    <RedString from={[640, 2000]} to={[1000, 2100]} progress={0.5} w={KIT_W} h={KIT_H} />
    <Sheet x={1080} y={1780} w={420} h={360} rot={2}>
      <MarkerCircle x={210} y={120} rx={120} ry={60} />
      <MarkerNote text="9 DAYS" x={60} y={210} size={84} />
    </Sheet>
    <Sheet x={1560} y={1760} w={540} h={380} rot={-1.5}>
      <div style={{ position: "absolute", left: 40, top: 60 }}>
        <BarrelGlyph />
      </div>
      <div style={{ position: "absolute", left: 360, top: 250 }}>
        <LifeboatGlyph />
      </div>
      <MarkerArrow from={[150, 130]} to={[350, 270]} dashed w={540} h={380} />
      <MarkerCircle x={430} y={110} rx={60} progress={0.5} seed={3} />
    </Sheet>
    <PaperClip x={1530} y={1730} rot={8} />
    <CoffeeRing x={1950} y={1250} r={90} opacity={0.45} />

    {/* ---- caption pills, in 1080-wide frames with the 130 / 950 guides ---- */}
    {[
      ["NOT [ONE] PERSON ON BOARD.", "Some think fumes from the [alcohol] made the captain fear an explosion, so everyone fled into the lifeboat."],
      ["But the [lifeboat] was gone.", "To this day, no one knows what happened on the [Mary Celeste]."],
    ].map(([a, b], i) => (
      <div key={i} style={{ position: "absolute", left: i * 1080, top: 2200, width: 1080, height: 440 }}>
        <div style={{ position: "absolute", left: SAFE.left, top: 0, bottom: 0, width: 2, background: "rgba(176,38,28,0.6)" }} />
        <div style={{ position: "absolute", left: SAFE.right, top: 0, bottom: 0, width: 2, background: "rgba(176,38,28,0.6)" }} />
        <CaptionPill text={a} y={30} />
        <CaptionPill text={b} y={190} />
      </div>
    ))}

    {/* ---- scenes ---- */}
    {SCENES.map(([name, scene], i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      return (
        <Print
          key={name}
          x={50 + col * 528}
          y={2700 + row * 400}
          w={500}
          h={380}
          rot={i % 2 ? 1.2 : -1.2}
          scene={scene}
          label={name}
          labelSize={32}
          pin={i % 3 === 0}
        />
      );
    })}

    <LampAndVignette cx={1080} cy={2300} w={KIT_W} h={KIT_H * 1.15} />
    <Grain seed={3} w={KIT_W} h={KIT_H} />
  </AbsoluteFill>
);
