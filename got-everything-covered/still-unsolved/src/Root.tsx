import React from "react";
import { Composition, Still } from "remotion";
import { NoirHook } from "./styles/NoirHook";
import { NoirBeat } from "./styles/NoirBeat";
import { KitSheet, KIT_W, KIT_H } from "./KitSheet";
import { KitSheetEp02, KIT02_W, KIT02_H } from "./KitSheetEp02";
import { KitSheetEp03, KIT03_W, KIT03_H } from "./KitSheetEp03";
import { KitSheetEp04, KIT04_W, KIT04_H } from "./KitSheetEp04";
import { KitSheetEp05, KIT05_W, KIT05_H } from "./KitSheetEp05";
import { KitSheetEp06, KIT06_W, KIT06_H } from "./KitSheetEp06";
import { KitSheetEp07, KIT07_W, KIT07_H } from "./KitSheetEp07";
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
import { KitSheetEp08, KIT08_W, KIT08_H } from "./KitSheetEp08";
import { KitSheetEp09, KIT09_W, KIT09_H } from "./KitSheetEp09";
import { KitSheetEp10, KIT10_W, KIT10_H } from "./KitSheetEp10";

export const RemotionRoot: React.FC = () => (
  <>
    <Still id="KitSheetEp08" component={KitSheetEp08} width={KIT08_W} height={KIT08_H} />
    <Still id="KitSheetEp09" component={KitSheetEp09} width={KIT09_W} height={KIT09_H} />
    <Still id="KitSheetEp10" component={KitSheetEp10} width={KIT10_W} height={KIT10_H} />
    <Still id="NoirHook" component={NoirHook} width={1080} height={1920} />
    <Still id="NoirBeat" component={NoirBeat} width={1080} height={1920} />
    <Still id="KitSheet" component={KitSheet} width={KIT_W} height={KIT_H} />
    <Still id="KitSheetEp02" component={KitSheetEp02} width={KIT02_W} height={KIT02_H} />
    <Still id="KitSheetEp03" component={KitSheetEp03} width={KIT03_W} height={KIT03_H} />
    <Still id="KitSheetEp04" component={KitSheetEp04} width={KIT04_W} height={KIT04_H} />
    <Still id="KitSheetEp05" component={KitSheetEp05} width={KIT05_W} height={KIT05_H} />
    <Still id="KitSheetEp06" component={KitSheetEp06} width={KIT06_W} height={KIT06_H} />
    <Still id="KitSheetEp07" component={KitSheetEp07} width={KIT07_W} height={KIT07_H} />
    <Composition
      id="Ep01"
      component={Ep01}
      durationInFrames={ep01Timeline.totalFrames}
      fps={ep01Timeline.fps}
      width={ep01Timeline.width}
      height={ep01Timeline.height}
      defaultProps={{ guides: false }}
    />
    <Composition
      id="Ep02"
      component={Ep02}
      durationInFrames={ep02Timeline.totalFrames}
      fps={ep02Timeline.fps}
      width={ep02Timeline.width}
      height={ep02Timeline.height}
      defaultProps={{ guides: false }}
    />
    <Composition
      id="Ep03"
      component={Ep03}
      durationInFrames={ep03Timeline.totalFrames}
      fps={ep03Timeline.fps}
      width={ep03Timeline.width}
      height={ep03Timeline.height}
      defaultProps={{ guides: false }}
    />
    <Composition
      id="Ep04"
      component={Ep04}
      durationInFrames={ep04Timeline.totalFrames}
      fps={ep04Timeline.fps}
      width={ep04Timeline.width}
      height={ep04Timeline.height}
      defaultProps={{ guides: false }}
    />
    <Composition
      id="Ep05"
      component={Ep05}
      durationInFrames={ep05Timeline.totalFrames}
      fps={ep05Timeline.fps}
      width={ep05Timeline.width}
      height={ep05Timeline.height}
      defaultProps={{ guides: false }}
    />
    <Composition
      id="Ep06"
      component={Ep06}
      durationInFrames={ep06Timeline.totalFrames}
      fps={ep06Timeline.fps}
      width={ep06Timeline.width}
      height={ep06Timeline.height}
      defaultProps={{ guides: false }}
    />
    <Composition
      id="Ep07"
      component={Ep07}
      durationInFrames={ep07Timeline.totalFrames}
      fps={ep07Timeline.fps}
      width={ep07Timeline.width}
      height={ep07Timeline.height}
      defaultProps={{ guides: false }}
    />
    <Composition
      id="Ep08"
      component={Ep08}
      durationInFrames={ep08Timeline.totalFrames}
      fps={ep08Timeline.fps}
      width={ep08Timeline.width}
      height={ep08Timeline.height}
      defaultProps={{ guides: false }}
    />
    <Composition
      id="Ep09"
      component={Ep09}
      durationInFrames={ep09Timeline.totalFrames}
      fps={ep09Timeline.fps}
      width={ep09Timeline.width}
      height={ep09Timeline.height}
      defaultProps={{ guides: false }}
    />
    <Composition
      id="Ep10"
      component={Ep10}
      durationInFrames={ep10Timeline.totalFrames}
      fps={ep10Timeline.fps}
      width={ep10Timeline.width}
      height={ep10Timeline.height}
      defaultProps={{ guides: false }}
    />
  </>
);
