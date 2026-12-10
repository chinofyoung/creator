// Ep01's compositions: the episode (Ep01) and its three Shorts, all Shorts 1080x1920. Root.tsx renders
// <Ep01Compositions />; a new episode adds its own src/EpNNCompositions.tsx the same way.
// This file sits in src/ (not src/ep01/) on purpose: the dashboard (dashboard/lib/manifest.ts compositionExists)
// looks for each manifest composition as a literal id="..." in the .ts/.tsx files next to the entry (src/index.ts).
// Shorts 2 and 3 take {"cover": true} for their cover stills (frame 0). The Ep01 thumbnail is drawn by
// D/channel-art/channel-art-gen.py (thumbnail-ep01.html), so its lettering matches the channel art and the
// Short 1 cover exactly.
import React from "react";
import { Composition } from "remotion";
import { Ep01 } from "./ep01/Ep01";
import { Ep01Short, SHORT1_FRAMES } from "./ep01/Short";
import { Ep01Short3, SHORT3_FRAMES } from "./ep01/ShortMemoryVerse";
import { Ep01Short2, SHORT2_FRAMES } from "./ep01/ShortPipAsks";
import { TOTAL_FRAMES } from "./ep01/timeline";

export const Ep01Compositions: React.FC = () => (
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
  </>
);
