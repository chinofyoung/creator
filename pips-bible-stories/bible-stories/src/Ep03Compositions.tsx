// Ep03's compositions: the episode (Ep03) and its three Shorts, all Shorts 1080x1920. Root.tsx renders
// <Ep03Compositions />. This file sits in src/ (not src/ep03/) on purpose: the dashboard (dashboard/lib/manifest.ts
// compositionExists) looks for each manifest composition as a literal id="..." in the files next to src/index.ts.
// Shorts 2 and 3 take {"cover": true} for their cover stills (frame 0; scripts/render_covers.sh ep03). Short 1's
// cover is drawn by D/channel-art/channel-art-gen.py (build_short_ep03) and matches its first frame.
import React from "react";
import { Composition } from "remotion";
import { Ep03 } from "./ep03/Ep03";
import { Ep03Short, SHORT1_FRAMES } from "./ep03/Short";
import { Ep03Short3, SHORT3_FRAMES } from "./ep03/ShortMemoryVerse";
import { Ep03Short2, SHORT2_FRAMES } from "./ep03/ShortPipAsks";
import { TOTAL_FRAMES } from "./ep03/timeline";

export const Ep03Compositions: React.FC = () => (
  <>
    <Composition
      id="Ep03"
      component={Ep03}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ muteVo: false, guides: false }}
    />
    <Composition
      id="Ep03Short"
      component={Ep03Short}
      durationInFrames={SHORT1_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false }}
    />
    <Composition
      id="Ep03Short2"
      component={Ep03Short2}
      durationInFrames={SHORT2_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false, cover: false }}
    />
    <Composition
      id="Ep03Short3"
      component={Ep03Short3}
      durationInFrames={SHORT3_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false, cover: false }}
    />
  </>
);
