import React from "react";
import { Composition, Still } from "remotion";
import { KitSheetWide } from "./KitSheetWide";
import { CastSheetLF01a, CastSheetLF01b, CastSheetLF01c, CastSheetLF01d } from "./CastSheetLF01";
import { CastSheetLF02a, CastSheetLF02b, CastSheetLF02c } from "./CastSheetLF02";
import { LH, LW, LFPS } from "./kit/frame";
import { LF01 } from "./lf01/LF01";
import { LF01Thumb, THUMB_H, THUMB_W } from "./lf01/Thumb";
import { TOTAL_FRAMES as LF01_FRAMES } from "./lf01/timeline";
import { LF02 } from "./lf02/LF02";
import { LF02_THUMB_H, LF02_THUMB_W, LF02Thumb } from "./lf02/Thumb";
import { TOTAL_FRAMES as LF02_FRAMES } from "./lf02/timeline";

/** Root for the 16:9 longform videos (separate entry: src/longform/index.ts). */
export const LongformRoot: React.FC = () => (
  <>
    <Composition id="LF01" component={LF01} durationInFrames={LF01_FRAMES} fps={LFPS} width={LW} height={LH} defaultProps={{}} />
    <Composition id="LF02" component={LF02} durationInFrames={LF02_FRAMES} fps={LFPS} width={LW} height={LH} defaultProps={{}} />
    <Still id="LF02Thumb" component={LF02Thumb} width={LF02_THUMB_W} height={LF02_THUMB_H} defaultProps={{}} />
    <Still id="LF01Thumb" component={LF01Thumb} width={THUMB_W} height={THUMB_H} defaultProps={{}} />
    <Still id="KitSheetWide" component={KitSheetWide} width={LW} height={LH} defaultProps={{}} />
    <Still id="CastSheetLF01a" component={CastSheetLF01a} width={LW} height={LH} defaultProps={{}} />
    <Still id="CastSheetLF01b" component={CastSheetLF01b} width={LW} height={LH} defaultProps={{}} />
    <Still id="CastSheetLF01c" component={CastSheetLF01c} width={LW} height={LH} defaultProps={{}} />
    <Still id="CastSheetLF01d" component={CastSheetLF01d} width={LW} height={LH} defaultProps={{}} />
    <Still id="CastSheetLF02a" component={CastSheetLF02a} width={LW} height={LH} defaultProps={{}} />
    <Still id="CastSheetLF02b" component={CastSheetLF02b} width={LW} height={LH} defaultProps={{}} />
    <Still id="CastSheetLF02c" component={CastSheetLF02c} width={LW} height={LH} defaultProps={{}} />
  </>
);
