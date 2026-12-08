import React from "react";
import { Composition, Still } from "remotion";
import StylePoster from "./styles/StylePoster";
import { KitSheet } from "./KitSheet";
import { CastSheet } from "./CastSheet";
import { CastSheetEp02 } from "./CastSheetEp02";
import { CastSheetEp03 } from "./CastSheetEp03";
import { CastSheetEp04 } from "./CastSheetEp04";
import { CastSheetEp05 } from "./CastSheetEp05";
import { CastSheetEp06 } from "./CastSheetEp06";
import { CastSheetEp07 } from "./CastSheetEp07";
import { CastSheetEp08 } from "./CastSheetEp08";
import { CastSheetEp09 } from "./CastSheetEp09";
import { CastSheetEp10 } from "./CastSheetEp10";
import { Ep01 } from "./episodes/ep01/Ep01";
import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
import { Ep02 } from "./episodes/ep02/Ep02";
import { timeline as ep02Timeline } from "./episodes/ep02/timeline";
import { Ep03 } from "./episodes/ep03/Ep03";
import { timeline as ep03Timeline } from "./episodes/ep03/timeline";
import { Ep04 } from "./episodes/ep04/Ep04";
import { timeline as ep04Timeline } from "./episodes/ep04/timeline";
import { Ep05 } from "./episodes/ep05/Ep05";
import { timeline as ep05Timeline } from "./episodes/ep05/timeline";
import { Ep06 } from "./episodes/ep06/Ep06";
import { timeline as ep06Timeline } from "./episodes/ep06/timeline";
import { Ep07 } from "./episodes/ep07/Ep07";
import { timeline as ep07Timeline } from "./episodes/ep07/timeline";
import { Ep08 } from "./episodes/ep08/Ep08";
import { timeline as ep08Timeline } from "./episodes/ep08/timeline";
import { Ep09 } from "./episodes/ep09/Ep09";
import { timeline as ep09Timeline } from "./episodes/ep09/timeline";
import { Ep10 } from "./episodes/ep10/Ep10";
import { timeline as ep10Timeline } from "./episodes/ep10/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Still id="StylePoster" component={StylePoster} width={1080} height={1920} />
      <Still id="KitSheet" component={KitSheet} width={1080} height={1920} />
      <Still id="CastSheet" component={CastSheet} width={1080} height={1920} />
      <Still id="CastSheetEp02" component={CastSheetEp02} width={1080} height={1920} />
      <Still id="CastSheetEp03" component={CastSheetEp03} width={1080} height={1920} />
      <Still id="CastSheetEp04" component={CastSheetEp04} width={1080} height={1920} />
      <Still id="CastSheetEp05" component={CastSheetEp05} width={1080} height={1920} />
      <Still id="CastSheetEp06" component={CastSheetEp06} width={1080} height={1920} />
      <Still id="CastSheetEp07" component={CastSheetEp07} width={1080} height={1920} />
      <Still id="CastSheetEp08" component={CastSheetEp08} width={1080} height={1920} />
      <Still id="CastSheetEp09" component={CastSheetEp09} width={1080} height={1920} />
      <Still id="CastSheetEp10" component={CastSheetEp10} width={1080} height={1920} />
      <Composition
        id="Ep01"
        component={Ep01}
        durationInFrames={ep01Timeline.totalFrames}
        fps={ep01Timeline.fps}
        width={ep01Timeline.width}
        height={ep01Timeline.height}
      />
      <Composition
        id="Ep02"
        component={Ep02}
        durationInFrames={ep02Timeline.totalFrames}
        fps={ep02Timeline.fps}
        width={ep02Timeline.width}
        height={ep02Timeline.height}
      />
      <Composition
        id="Ep03"
        component={Ep03}
        durationInFrames={ep03Timeline.totalFrames}
        fps={ep03Timeline.fps}
        width={ep03Timeline.width}
        height={ep03Timeline.height}
      />
      <Composition
        id="Ep04"
        component={Ep04}
        durationInFrames={ep04Timeline.totalFrames}
        fps={ep04Timeline.fps}
        width={ep04Timeline.width}
        height={ep04Timeline.height}
      />
      <Composition
        id="Ep05"
        component={Ep05}
        durationInFrames={ep05Timeline.totalFrames}
        fps={ep05Timeline.fps}
        width={ep05Timeline.width}
        height={ep05Timeline.height}
      />
      <Composition
        id="Ep06"
        component={Ep06}
        durationInFrames={ep06Timeline.totalFrames}
        fps={ep06Timeline.fps}
        width={ep06Timeline.width}
        height={ep06Timeline.height}
      />
      <Composition
        id="Ep07"
        component={Ep07}
        durationInFrames={ep07Timeline.totalFrames}
        fps={ep07Timeline.fps}
        width={ep07Timeline.width}
        height={ep07Timeline.height}
      />
      <Composition
        id="Ep08"
        component={Ep08}
        durationInFrames={ep08Timeline.totalFrames}
        fps={ep08Timeline.fps}
        width={ep08Timeline.width}
        height={ep08Timeline.height}
      />
      <Composition
        id="Ep09"
        component={Ep09}
        durationInFrames={ep09Timeline.totalFrames}
        fps={ep09Timeline.fps}
        width={ep09Timeline.width}
        height={ep09Timeline.height}
      />
      <Composition
        id="Ep10"
        component={Ep10}
        durationInFrames={ep10Timeline.totalFrames}
        fps={ep10Timeline.fps}
        width={ep10Timeline.width}
        height={ep10Timeline.height}
      />
    </>
  );
};
