import React from "react";
import { AbsoluteFill } from "remotion";
import {
  ArmadaHorizon,
  CarvedPost,
  CradleQuill,
  CroatoanShoreDusk,
  Desk,
  DigTrench,
  DismantledClearing,
  EmptyPalisade,
  Grain,
  INK,
  LampAndVignette,
  MANILA,
  OuterBanksMap,
  Print,
  RED,
  ShipDeparting,
  StencilTitle,
  StormShip,
  Typed,
} from "./kit";

export const KIT02_W = 2160;
export const KIT02_H = 3360;

const SCENES: [string, React.ReactNode][] = [
  ["EMPTY PALISADE", <EmptyPalisade />],
  ["OUTER BANKS · ROANOKE", <OuterBanksMap highlight="roanoke" />],
  ["CRADLE QUILL", <CradleQuill />],
  ["SHIP DEPARTING", <ShipDeparting />],
  ["ARMADA HORIZON", <ArmadaHorizon />],
  ["DISMANTLED CLEARING", <DismantledClearing />],
  ["CARVED POST · 0.3", <CarvedPost reveal={0.3} />],
  ["CARVED POST · 0.6", <CarvedPost reveal={0.6} />],
  ["CARVED POST · 1", <CarvedPost reveal={1} />],
  ["OUTER BANKS · CROATOAN", <OuterBanksMap highlight="croatoan" route routeColor={RED} />],
  ["CROATOAN SHORE DUSK", <CroatoanShoreDusk />],
  ["STORM SHIP", <StormShip />],
  ["DIG TRENCH", <DigTrench />],
];

/** Ep02 (Roanoke) evidence art: every new scene at rest, plus CarvedPost mid-reveal and both map states. */
export const KitSheetEp02: React.FC = () => (
  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
    <Desk cx={1080} cy={1700} w={KIT02_W} h={KIT02_H * 1.15} />
    <StencilTitle lines={["CASE 02 · ROANOKE"]} x={60} y={70} size={110} />
    <Typed text="EP02 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
    {SCENES.map(([name, scene], i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      return (
        <Print
          key={name}
          x={50 + col * 710}
          y={300 + row * 600}
          w={680}
          h={540}
          rot={i % 2 ? 1 : -1}
          scene={scene}
          label={name}
          labelSize={34}
          pin={i % 3 === 1}
        />
      );
    })}
    <LampAndVignette cx={1080} cy={1700} w={KIT02_W} h={KIT02_H * 1.15} />
    <Grain seed={5} w={KIT02_W} h={KIT02_H} />
  </AbsoluteFill>
);
