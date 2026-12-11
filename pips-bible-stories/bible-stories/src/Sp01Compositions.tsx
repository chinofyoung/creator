// sp01's compositions: the Christmas special (Sp01) and its three Shorts (Sp01Short, Sp01Short2, Sp01Short3, all
// 1080x1920). Root.tsx renders <Sp01Compositions />. This file sits in src/ (not src/sp01/) on purpose: the dashboard
// (dashboard/lib/manifest.ts compositionExists) looks for each manifest composition as a literal id="..." in the files
// next to src/index.ts.
// Shorts 2 and 3 take {"cover": true} for their cover stills (frame 0; scripts/render_covers.sh sp01). Short 1's
// cover is drawn by D/channel-art/channel-art-gen.py (build_short_sp01) and matches its first frame.
import React from "react";
import { Composition } from "remotion";
import { Sp01 } from "./sp01/Sp01";
import { Sp01Short, SHORT1_FRAMES } from "./sp01/Short";
import { Sp01Short3, SHORT3_FRAMES } from "./sp01/ShortMemoryVerse";
import { Sp01Short2, SHORT2_FRAMES } from "./sp01/ShortPipAsks";
import { TOTAL_FRAMES } from "./sp01/timeline";

export const Sp01Compositions: React.FC = () => (
  <>
    <Composition
      id="Sp01"
      component={Sp01}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ muteVo: false, guides: false }}
    />
    <Composition
      id="Sp01Short"
      component={Sp01Short}
      durationInFrames={SHORT1_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false }}
    />
    <Composition
      id="Sp01Short2"
      component={Sp01Short2}
      durationInFrames={SHORT2_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false, cover: false }}
    />
    <Composition
      id="Sp01Short3"
      component={Sp01Short3}
      durationInFrames={SHORT3_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ muteVo: false, cover: false }}
    />
  </>
);
