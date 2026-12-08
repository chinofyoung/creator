import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CoatHooks,
  coatCentre,
  Desk,
  EmptySeaCliffs,
  Grain,
  HebridesMap,
  INK,
  KeepersKitchen,
  LampAndVignette,
  LighthouseBeamDusk,
  LighthouseStorm,
  MANILA,
  MarkerCircle,
  MarkerNote,
  Print,
  ReliefShipSeas,
  SteamerDarkLight,
  StencilTitle,
  Typed,
  WEST_LANDING_CREVICE,
  WestLanding,
} from "./kit";

export const KIT04_W = 2160;
export const KIT04_H = 3360;

const SCENES: [string, React.ReactNode][] = [
  ["LIGHTHOUSE STORM", <LighthouseStorm />],
  ["HEBRIDES MAP · FLANNAN", <HebridesMap />],
  ["HEBRIDES MAP · LEWIS", <HebridesMap highlight="lewis" />],
  ["STEAMER DARK LIGHT", <SteamerDarkLight />],
  ["RELIEF SHIP SEAS", <ReliefShipSeas />],
  ["KEEPERS KITCHEN", <KeepersKitchen />],
  ["COAT HOOKS · 0", <CoatHooks coats={0} />],
  ["COAT HOOKS · 1", <CoatHooks coats={1} />],
  ["COAT HOOKS · 3", <CoatHooks coats={3} />],
  ["WEST LANDING", <WestLanding />],
  ["EMPTY SEA CLIFFS", <EmptySeaCliffs />],
  ["LIGHTHOUSE BEAM DUSK", <LighthouseBeamDusk drift={0.5} />],
];

const COLS = 3;
const PW = 680;
const PH = 540;
const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });

/** Ep04 (Flannan Isles) evidence art: every new scene, mid-states and two overlay-anchor checks. */
export const KitSheetEp04: React.FC = () => {
  const bw = 640;
  const bh = (bw * 620) / 800;
  const slot = (i: number) => ({ x: 50 + (i % COLS) * 710 + 20, y: 300 + Math.floor(i / COLS) * 600 + 10 });
  const a = slot(12);
  const b = slot(13);
  const coat = coatCentre(2);
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <Desk cx={1080} cy={1700} w={KIT04_W} h={KIT04_H * 1.15} />
      <StencilTitle lines={["CASE 04 · FLANNAN ISLES"]} x={60} y={70} size={110} />
      <Typed text="EP04 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
      {SCENES.map(([name, scene], i) => {
        const { x, y } = cell(i);
        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
      })}
      {/* anchor check 1: the left-behind coat circled, with "?" */}
      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
        <CoatHooks w={bw} h={bh} coats={1} />
        <MarkerCircle x={coat.x * bw} y={coat.y * bh} rx={coat.rx * bw + 30} ry={coat.ry * bh + 10} />
        <MarkerNote text="?" x={coat.x * bw - 250} y={coat.y * bh - 120} size={90} />
      </div>
      {/* anchor check 2: the emptied crevice at the west landing */}
      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
        <WestLanding w={bw} h={bh} />
        <MarkerCircle x={WEST_LANDING_CREVICE.x * bw} y={WEST_LANDING_CREVICE.y * bh} rx={WEST_LANDING_CREVICE.r * bw + 10} />
      </div>
      <LampAndVignette cx={1080} cy={1700} w={KIT04_W} h={KIT04_H * 1.15} />
      <Grain seed={7} w={KIT04_W} h={KIT04_H} />
    </AbsoluteFill>
  );
};
