import React from "react";
import { ClosedVellumBook, DeskStage, INK, PHOTO, Print, progressAt, RED, Sheet, slideIn, Stamp, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { BOOK_PRINT, DeskBase } from "./parts/DeskBase";

const CARD = { x: 100, y: 850, w: 820, h: 440, rot: 1.6 };

/**
 * Beat 3: the lab-report card slides in over the resting book print (paper cue). Its header is
 * pre-typed; the typewriter cue types "RADIOCARBON · VELLUM" and a big "1404–1438". On
 * "fourteen-hundreds" the red DATED stamp lands (stamp cue).
 */
export const Beat03Dated: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(3, "paper"); // 3
  const tw = sfxLocal(3, "typewriter"); // 27
  const thud = sfxLocal(3, "stamp"); // 69
  const enter = progressAt(f, paper - 3, 22);
  const type = progressAt(f, tw, 34);
  const stamp = progressAt(f, thud - 7, 12);
  const s = slideIn(enter, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={2.3}>
      <DeskBase />
      <Print {...BOOK_PRINT} pin={{ x: 410, y: 18 }} label="EXHIBIT A · MS 408" scene={<ClosedVellumBook drift={0.5 + f / d / 2} />} />
      {enter > 0 ? (
        <Sheet {...CARD} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
          <Typed text="LAB REPORT · UNIV. OF ARIZONA · 2009" x={40} y={34} size={32} color={INK} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 90, height: 3, background: RED, opacity: 0.75 }} />
          <Typed text="RADIOCARBON · VELLUM" x={40} y={120} size={52} progress={Math.min(1, type * 1.8)} style={{ letterSpacing: 2 }} />
          <Typed text="1404–1438" x={34} y={210} size={120} progress={Math.max(0, type * 1.8 - 0.8)} style={{ letterSpacing: 4 }} />
          <Stamp x={590} y={370} rot={-7} text="DATED" size={92} progress={stamp} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
