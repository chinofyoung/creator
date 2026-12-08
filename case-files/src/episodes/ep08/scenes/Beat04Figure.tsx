import React from "react";
import { BlankFigureTv, DeskStage, easeInOutCubic, NewsDeskTv, PHOTO, Print, progressAt, Sheet, slideIn, SLATE, TV_SCREEN, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { FIGURE_LABEL, FIGURE_PRINT, NEWS_LABEL, NEWS_PRINT } from "./parts/Prints";

// Pre-typed slip that slides on with the second paper cue (22 chars ~ 542 px at 44 px).
const TAG = { x: 290, y: 1172, w: 620, h: 100, rot: 1.6 };

// BlankFigureTv draws its set at translate(400,300) scale(1.36); this is the same tube face (copied
// from intrusion-shapes' SCREEN_D) so the black cover sits exactly on the glass.
const S = TV_SCREEN;
const SCREEN_D = `M${S.x + 34},${S.y} Q${S.x + S.w / 2},${S.y - 8} ${S.x + S.w - 34},${S.y} Q${S.x + S.w},${S.y} ${S.x + S.w},${S.y + 34}
  Q${S.x + S.w + 7},${S.y + S.h / 2} ${S.x + S.w},${S.y + S.h - 34} Q${S.x + S.w},${S.y + S.h} ${S.x + S.w - 34},${S.y + S.h}
  Q${S.x + S.w / 2},${S.y + S.h + 8} ${S.x + 34},${S.y + S.h} Q${S.x},${S.y + S.h} ${S.x},${S.y + S.h - 34}
  Q${S.x - 7},${S.y + S.h / 2} ${S.x},${S.y + 34} Q${S.x},${S.y} ${S.x + 34},${S.y} Z`;

/** The blank-figure TV with its tube still black (cover 1) fading up to the figure (cover 0). */
const FadingFigure: React.FC<{ drift: number; cover: number }> = ({ drift, cover }) => (
  <>
    <BlankFigureTv drift={drift} />
    {cover > 0 ? (
      <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }}>
        {/* the room glow is still dead while the tube is black */}
        <rect width={800} height={620} fill={SLATE} opacity={0.4 * cover} />
        <path d={SCREEN_D} transform="translate(400,300) scale(1.36)" fill={SLATE} opacity={cover} />
      </svg>
    ) : null}
  </>
);

/**
 * Beat 4: a second print of the same set slides in over the resting (black) news print (paper cue),
 * its tube still black. On "appeared" the blank, featureless head-and-shoulders silhouette fades up
 * in front of the vertical metal stripes (frames 28-54) and sways slightly with drift. No face, no
 * mask detail, no glasses: the kit art is a plain dark shape. On the second paper cue (72, after
 * "appeared,") a pre-typed slip "MASKED FIGURE · ON AIR" slides on. Caption keyword MASKED.
 * TV static bed under this beat.
 */
export const Beat04Figure: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(4, "paper", 0); // 0
  const paper2 = sfxLocal(4, "paper", 1, 72); // 72
  const enter = progressAt(f, paper, 22);
  const cover = 1 - easeInOutCubic(progressAt(f, 28, 26));
  const tagIn = progressAt(f, paper2 - 2, 14);
  const t = slideIn(tagIn, "right");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={3.4}>
      <DeskBase />
      {enter < 1 ? <Print {...NEWS_PRINT} label={NEWS_LABEL} scene={<NewsDeskTv drift={1} black={1} />} /> : null}
      <Print {...FIGURE_PRINT} enter={enter} from="left" pin={{ x: 426, y: 18 }} label={FIGURE_LABEL} scene={<FadingFigure drift={f / d} cover={cover} />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="MASKED FIGURE · ON AIR" x={40} y={24} size={44} caret={false} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
