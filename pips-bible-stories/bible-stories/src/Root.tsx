import React from "react";
import { Composition, Still } from "remotion";
import { Ep01Compositions } from "./Ep01Compositions";
import { Ep02Compositions } from "./Ep02Compositions";
import { Ep03Compositions } from "./Ep03Compositions";
import { Ep04Compositions } from "./Ep04Compositions";
import { Sp01Compositions } from "./Sp01Compositions";
import { Placeholder } from "./Placeholder";
import { AdamEveClipTest, AdamEveKeyShot, AdamEveSheet } from "./sheets/AdamEveSheet";
import { PipSheet, PipTest } from "./sheets/PipSheet";
import { KIT_SHEET_H, KitRebuild, KitScenes, KitSheet } from "./sheets/WorldSheet";
import { EP02_SHEET_H, Ep02KeyFigLeaves, Ep02KeyGarden, Ep02KeyHiding, Ep02KeyLeaving, Ep02KeySerpent, Ep02KeyDust, Ep02Pieces } from "./sheets/Ep02DesignSheet";
import { SP01_SHEET_H, Sp01KeyAngel, Sp01KeyHillside, Sp01KeyHost, Sp01KeyManger, Sp01KeyTown, Sp01People, Sp01Pieces } from "./sheets/Sp01DesignSheet";
import { EP03_SHEET_H, Ep03Family, Ep03KeyBuild, Ep03KeyCubit, Ep03KeyCutaway, Ep03KeyField, Ep03KeyLand, Ep03KeyLight, Ep03KeyReady, Ep03KeyStages, Ep03Pieces } from "./sheets/Ep03DesignSheet";
import { EP04_SHEET_H, Ep04KeyArarat, Ep04KeyBirds, Ep04KeyCards, Ep04KeyDoor, Ep04KeyEvening, Ep04KeyInside, Ep04KeyNight, Ep04KeyOut, Ep04KeySea, Ep04KeyWind, Ep04KeyWindow, Ep04Pieces } from "./sheets/Ep04DesignSheet";

// Each episode registers its own compositions in src/EpNNCompositions.tsx (see src/Ep01Compositions.tsx).
// To add an episode: import { Ep02Compositions } from "./Ep02Compositions"; and render <Ep02Compositions /> below Ep01's.
export const RemotionRoot: React.FC = () => (
  <>
    <Ep01Compositions />
    <Ep02Compositions />
    <Ep03Compositions />
    <Ep04Compositions />
    <Sp01Compositions />
    <Still id="Placeholder" component={Placeholder} width={1920} height={1080} />
    <Still id="PipSheet" component={PipSheet} width={1920} height={1080} />
    <Composition id="PipTest" component={PipTest} durationInFrames={90} fps={30} width={1920} height={1080} />
    <Still id="AdamEveSheet" component={AdamEveSheet} width={1920} height={1620} />
    <Still id="AdamEveKeyShot" component={AdamEveKeyShot} width={1920} height={1080} defaultProps={{ zoom: 1 }} />
    <Still id="AdamEveClipTest" component={AdamEveClipTest} width={1920} height={1080} />
    <Still id="KitSheet" component={KitSheet} width={3000} height={KIT_SHEET_H} />
    <Still id="KitRebuild" component={KitRebuild} width={1920} height={1080} />
    <Still id="KitScenes" component={KitScenes} width={1920} height={1080} />
    <Still id="Ep02Pieces" component={Ep02Pieces} width={3000} height={EP02_SHEET_H} />
    <Still id="Ep02KeyGarden" component={Ep02KeyGarden} width={1920} height={1080} />
    <Still id="Ep02KeySerpent" component={Ep02KeySerpent} width={1920} height={1080} />
    <Still id="Ep02KeyHiding" component={Ep02KeyHiding} width={1920} height={1080} />
    <Still id="Ep02KeyLeaving" component={Ep02KeyLeaving} width={1920} height={1080} />
    <Still id="Ep02KeyFigLeaves" component={Ep02KeyFigLeaves} width={1920} height={1080} />
    <Still id="Ep02KeyDust" component={Ep02KeyDust} width={1920} height={1080} />
    <Still id="Sp01Pieces" component={Sp01Pieces} width={1920} height={SP01_SHEET_H} />
    <Still id="Sp01People" component={Sp01People} width={1920} height={1080} />
    <Still id="Sp01KeyTown" component={Sp01KeyTown} width={1920} height={1080} />
    <Still id="Sp01KeyManger" component={Sp01KeyManger} width={1920} height={1080} />
    <Still id="Sp01KeyHillside" component={Sp01KeyHillside} width={1920} height={1080} />
    <Still id="Sp01KeyAngel" component={Sp01KeyAngel} width={1920} height={1080} />
    <Still id="Sp01KeyHost" component={Sp01KeyHost} width={1920} height={1080} />
    <Still id="Ep03Pieces" component={Ep03Pieces} width={1920} height={EP03_SHEET_H} />
    <Still id="Ep03Family" component={Ep03Family} width={1920} height={1080} />
    <Still id="Ep03KeyLand" component={Ep03KeyLand} width={1920} height={1080} />
    <Still id="Ep03KeyLight" component={Ep03KeyLight} width={1920} height={1080} />
    <Still id="Ep03KeyCubit" component={Ep03KeyCubit} width={1920} height={1080} />
    <Still id="Ep03KeyField" component={Ep03KeyField} width={1920} height={1080} />
    <Still id="Ep03KeyCutaway" component={Ep03KeyCutaway} width={1920} height={1080} />
    <Still id="Ep03KeyStages" component={Ep03KeyStages} width={1920} height={1080} />
    <Still id="Ep03KeyBuild" component={Ep03KeyBuild} width={1920} height={1080} />
    <Still id="Ep03KeyReady" component={Ep03KeyReady} width={1920} height={1080} />
    <Still id="Ep04Pieces" component={Ep04Pieces} width={1920} height={EP04_SHEET_H} />
    <Still id="Ep04KeySea" component={Ep04KeySea} width={1920} height={1080} />
    <Still id="Ep04KeyDoor" component={Ep04KeyDoor} width={1920} height={1080} />
    <Still id="Ep04KeyInside" component={Ep04KeyInside} width={1920} height={1080} />
    <Still id="Ep04KeyNight" component={Ep04KeyNight} width={1920} height={1080} />
    <Still id="Ep04KeyWind" component={Ep04KeyWind} width={1920} height={1080} />
    <Still id="Ep04KeyArarat" component={Ep04KeyArarat} width={1920} height={1080} />
    <Still id="Ep04KeyWindow" component={Ep04KeyWindow} width={1920} height={1080} />
    <Still id="Ep04KeyBirds" component={Ep04KeyBirds} width={1920} height={1080} />
    <Still id="Ep04KeyEvening" component={Ep04KeyEvening} width={1920} height={1080} />
    <Still id="Ep04KeyOut" component={Ep04KeyOut} width={1920} height={1080} />
    <Still id="Ep04KeyCards" component={Ep04KeyCards} width={1920} height={1080} />
  </>
);
