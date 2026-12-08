import React from "react";
import { CARVED_POST_WORD, CarvedPost, DeskStage, easeInOutCubic, IndexCard, lerp, Pin, Print, printPoint, progressAt, RedString, rotPt, Stamp } from "../../../kit";
import { beat, BeatProps, chunkLocal, sfxLocal } from "../timeline";
import { CarryCamera } from "./parts/CarryCamera";
import { DeskBase } from "./parts/DeskBase";
import { MarkerCross } from "./parts/MarkerCross";
import { POST_LABEL, POST_PRINT } from "./parts/PostPrint";

// The post print eases from its beat 6 spot to the top right (image area 648 x 502, ~800:620).
const POST_SMALL = { ...POST_PRINT, x: 240, y: 344, w: 700, h: 600, rot: 1.5 };
const CARD = { x: 80, y: 962, w: 830, h: 368, rot: -2 };
const CARD_PIN: [number, number] = [770, 26];
const TITLE = "THE AGREEMENT · 1587";
const LINES = ["IF IN DISTRESS:", "CARVE A CROSS"];
// Beat 6's camera (see Beat06Croatoan): held over the cut so CROATOAN doesn't jump.
const B6 = { push: 0.045, seed: 5.0 };
const B7 = { seed: 6.4 };

/**
 * Beat 7: opens on beat 6's last framing, the post print with CROATOAN whole. The print eases up to
 * the top right as the agreement card slides in and types "IF IN DISTRESS: CARVE A CROSS"
 * (typewriter cue). On "they'd carve a cross" the marker draws a cross; on "no cross" NONE is stamped
 * (stamp cue); red string runs from the card to the word on the post and is pinned (pin cue).
 */
export const Beat07NoCross: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(7, "typewriter"); // 0
  const stamp = sfxLocal(7, "stamp"); // 153
  const pin = sfxLocal(7, "pin"); // 164
  const move = easeInOutCubic(progressAt(f, 6, 26));
  const post = {
    ...POST_SMALL,
    x: lerp(POST_PRINT.x, POST_SMALL.x, move),
    y: lerp(POST_PRINT.y, POST_SMALL.y, move),
    w: lerp(POST_PRINT.w, POST_SMALL.w, move),
    h: lerp(POST_PRINT.h, POST_SMALL.h, move),
    rot: lerp(POST_PRINT.rot, POST_SMALL.rot, move),
  };
  const enter = progressAt(f, 8, 22);
  const type = progressAt(f, tw + 10, 42);
  const cross = progressAt(f, chunkLocal(7, 2) + 10, 18);
  const stampP = progressAt(f, stamp - 7, 12); // impact at progress 0.6 -> on the cue
  const string = progressAt(f, pin - 14, 14);
  const from = rotPt([CARD.x + CARD_PIN[0], CARD.y + CARD_PIN[1]], [CARD.x + CARD.w / 2, CARD.y + CARD.h / 2], CARD.rot);
  // pinned just under the word's right half, so the string never crosses the letters
  const to = printPoint(POST_SMALL, CARVED_POST_WORD.x + CARVED_POST_WORD.w * 0.72, CARVED_POST_WORD.y + CARVED_POST_WORD.h + 0.07);
  const b6 = beat(6).durationInFrames;
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 800 + 60 * move }} seed={B7.seed}>
      <CarryCamera prev={{ ...B6, frame: b6 - 1, duration: b6 }} cur={{ ...B7, frame: f, duration: d }} release={move}>
        <DeskBase />
        <Print {...post} pin={{ x: post.w / 2, y: 18 }} label={POST_LABEL} scene={<CarvedPost />} />
        <IndexCard {...CARD} title={TITLE} lines={LINES} size={50} titleSize={36} typeProgress={type} enter={enter} from="left" pin={{ x: CARD_PIN[0], y: CARD_PIN[1] }}>
          <MarkerCross x={700} y={140} size={110} progress={cross} />
          <Stamp x={560} y={296} text="NONE" size={96} rot={-8} dropScale={1.4} progress={stampP} />
        </IndexCard>
        <RedString from={from} to={to} sag={40} progress={string} />
        <Pin x={to[0]} y={to[1]} size={34} progress={progressAt(f, pin - 3, 5)} />
      </CarryCamera>
    </DeskStage>
  );
};
