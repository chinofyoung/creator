import React from "react";
import { Composition, Still } from "remotion";
import { Ep01 } from "./ep01/Ep01";
import { Ep01Short, SHORT1_FRAMES } from "./ep01/Short";
import { Ep01Short3, SHORT3_FRAMES } from "./ep01/ShortMemoryVerse";
import { Ep01Short2, SHORT2_FRAMES } from "./ep01/ShortPipAsks";
import { TOTAL_FRAMES } from "./ep01/timeline";
import { Placeholder } from "./Placeholder";
import { AdamEveClipTest, AdamEveKeyShot, AdamEveSheet } from "./sheets/AdamEveSheet";
import { PipSheet, PipTest } from "./sheets/PipSheet";
import { KIT_SHEET_H, KitRebuild, KitScenes, KitSheet } from "./sheets/WorldSheet";

// Ep01, Ep01Short (Short 1), Ep01Short2 (Pip Asks) and Ep01Short3 (Memory Verse), all Shorts 1080x1920.
// Shorts 2 and 3 take {"cover": true} for their cover stills (frame 0). The Ep01 thumbnail is drawn by D/channel-art/channel-art-gen.py
// (thumbnail-ep01.html), so its lettering matches the channel art and the Short 1 cover exactly.
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Ep01"
      component={Ep01}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ muteVo: false, guides: false }}
    />
    <Composition
      id="Ep01Short"
      component={Ep01Short}
      durationInFrames={SHORT1_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false }}
    />
    <Composition
      id="Ep01Short2"
      component={Ep01Short2}
      durationInFrames={SHORT2_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false, cover: false }}
    />
    <Composition
      id="Ep01Short3"
      component={Ep01Short3}
      durationInFrames={SHORT3_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false, cover: false }}
    />
    <Still id="Placeholder" component={Placeholder} width={1920} height={1080} />
    <Still id="PipSheet" component={PipSheet} width={1920} height={1080} />
    <Composition id="PipTest" component={PipTest} durationInFrames={90} fps={30} width={1920} height={1080} />
    <Still id="AdamEveSheet" component={AdamEveSheet} width={1920} height={1620} />
    <Still id="AdamEveKeyShot" component={AdamEveKeyShot} width={1920} height={1080} defaultProps={{ zoom: 1 }} />
    <Still id="AdamEveClipTest" component={AdamEveClipTest} width={1920} height={1080} />
    <Still id="KitSheet" component={KitSheet} width={3000} height={KIT_SHEET_H} />
    <Still id="KitRebuild" component={KitRebuild} width={1920} height={1080} />
    <Still id="KitScenes" component={KitScenes} width={1920} height={1080} />
  </>
);
