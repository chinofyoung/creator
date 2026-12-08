import React from "react";
import { Composition, Still } from "remotion";
import { KitSheetWide } from "./KitSheetWide";
import { LFPS, LH, LW } from "./kit/frame";
import { CastSheetLF01a, CastSheetLF01b } from "./figures/CastSheetLF01";
import { DBC } from "./dbc/DBC";
import { DBC_THUMB_H, DBC_THUMB_W, DBCThumb } from "./dbc/Thumb";
import { TOTAL_FRAMES as DBC_FRAMES } from "./dbc/timeline";

/** Root for the Still Unsolved 16:9 longform videos (separate entry: src/longform/index.ts). */
export const LongformRoot: React.FC = () => (
  <>
    <Still id="KitSheetWide" component={KitSheetWide} width={LW} height={LH} defaultProps={{}} />
    <Still id="CastSheetLF01a" component={CastSheetLF01a} width={LW} height={LH} defaultProps={{}} />
    <Still id="CastSheetLF01b" component={CastSheetLF01b} width={LW} height={LH} defaultProps={{}} />
    <Still id="DBCThumb" component={DBCThumb} width={DBC_THUMB_W} height={DBC_THUMB_H} defaultProps={{}} />
    <Composition id="DBC" component={DBC} durationInFrames={DBC_FRAMES} fps={LFPS} width={LW} height={LH} />
  </>
);
