// Ep02's compositions: the episode (Ep02) and its three Shorts, all Shorts 1080x1920. Root.tsx renders
// <Ep02Compositions />. This file sits in src/ (not src/ep02/) on purpose: the dashboard (dashboard/lib/manifest.ts
// compositionExists) looks for each manifest composition as a literal id="..." in the files next to src/index.ts.
// Shorts 2 and 3 take {"cover": true} for their cover stills (frame 0; scripts/render_covers.sh ep02). Short 1's
// cover is drawn by D/channel-art/channel-art-gen.py (build_short_ep02) and matches its first frame.
// `probe` (episode and Shorts 1/2) is review-only: magenta collarbone bars in the episode scenes.
import React from "react";
import { Composition } from "remotion";
import { Ep02 } from "./ep02/Ep02";
import { Ep02Short, SHORT1_FRAMES } from "./ep02/Short";
import { Ep02Short3, SHORT3_FRAMES } from "./ep02/ShortMemoryVerse";
import { Ep02Short2, SHORT2_FRAMES } from "./ep02/ShortPipAsks";
import { TOTAL_FRAMES } from "./ep02/timeline";

export const Ep02Compositions: React.FC = () => (
  <>
    <Composition
      id="Ep02"
      component={Ep02}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ muteVo: false, guides: false, probe: false }}
    />
    <Composition
      id="Ep02Short"
      component={Ep02Short}
      durationInFrames={SHORT1_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false, probe: false }}
    />
    <Composition
      id="Ep02Short2"
      component={Ep02Short2}
      durationInFrames={SHORT2_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false, cover: false, probe: false }}
    />
    <Composition
      id="Ep02Short3"
      component={Ep02Short3}
      durationInFrames={SHORT3_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false, cover: false }}
    />
  </>
);
