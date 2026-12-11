// Ep04's compositions: the episode (Ep04) and its three Shorts, all Shorts 1080x1920. Root.tsx renders
// <Ep04Compositions />. This file sits in src/ (not src/ep04/) on purpose: the dashboard (dashboard/lib/manifest.ts
// compositionExists) looks for each manifest composition as a literal id="..." in the files next to src/index.ts.
// Shorts 2 and 3 take {"cover": true} for their cover stills (frame 0; scripts/render_covers.sh ep04). Short 1's
// cover is drawn by D/channel-art/channel-art-gen.py (build_short_ep04) and matches its first frame.
import React from "react";
import { Composition } from "remotion";
import { Ep04 } from "./ep04/Ep04";
import { Ep04Short, SHORT1_FRAMES } from "./ep04/Short";
import { Ep04Short3, SHORT3_FRAMES } from "./ep04/ShortMemoryVerse";
import { Ep04Short2, SHORT2_FRAMES } from "./ep04/ShortPipAsks";
import { TOTAL_FRAMES } from "./ep04/timeline";

export const Ep04Compositions: React.FC = () => (
  <>
    <Composition
      id="Ep04"
      component={Ep04}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ muteVo: false, guides: false }}
    />
    <Composition
      id="Ep04Short"
      component={Ep04Short}
      durationInFrames={SHORT1_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false }}
    />
    <Composition
      id="Ep04Short2"
      component={Ep04Short2}
      durationInFrames={SHORT2_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false, cover: false }}
    />
    <Composition
      id="Ep04Short3"
      component={Ep04Short3}
      durationInFrames={SHORT3_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false, cover: false }}
    />
  </>
);
