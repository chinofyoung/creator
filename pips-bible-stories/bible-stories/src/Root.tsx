import React from "react";
import { Composition, Still } from "remotion";
import { Ep01Compositions } from "./Ep01Compositions";
import { Ep02Compositions } from "./Ep02Compositions";
import { Placeholder } from "./Placeholder";
import { AdamEveClipTest, AdamEveKeyShot, AdamEveSheet } from "./sheets/AdamEveSheet";
import { PipSheet, PipTest } from "./sheets/PipSheet";
import { KIT_SHEET_H, KitRebuild, KitScenes, KitSheet } from "./sheets/WorldSheet";
import { EP02_SHEET_H, Ep02KeyFigLeaves, Ep02KeyGarden, Ep02KeyHiding, Ep02KeyLeaving, Ep02KeySerpent, Ep02KeyDust, Ep02Pieces } from "./sheets/Ep02DesignSheet";
import { SP01_SHEET_H, Sp01KeyAngel, Sp01KeyHillside, Sp01KeyHost, Sp01KeyManger, Sp01KeyTown, Sp01People, Sp01Pieces } from "./sheets/Sp01DesignSheet";

// Each episode registers its own compositions in src/EpNNCompositions.tsx (see src/Ep01Compositions.tsx).
// To add an episode: import { Ep02Compositions } from "./Ep02Compositions"; and render <Ep02Compositions /> below Ep01's.
export const RemotionRoot: React.FC = () => (
  <>
    <Ep01Compositions />
    <Ep02Compositions />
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
  </>
);
