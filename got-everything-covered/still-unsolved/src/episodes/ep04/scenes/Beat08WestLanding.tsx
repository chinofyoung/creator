import React from "react";
import { coatCentre, CoatHooks, DeskStage, MarkerCircle, PHOTO, Pin, Print, printPoint, progressAt, RedString, Sheet, slideIn, Typed, WEST_LANDING_CREVICE, WestLanding } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";

const PR = { ...BIG_PRINT, rot: 1 };
// The beat 7 coat print, small, parked lower left (image area 226 x 174 ~ 800:620, so coatCentre maps).
const COAT_PR = { x: 96, y: 1138, w: 262, h: 210, rot: -4, border: 18 };
const COAT = coatCentre(2);
const TAG = { x: 470, y: 1160, w: 440, h: 152, rot: 2 };

/**
 * Beat 8: the west landing print slides in (paper cue): stair, bent railings, the emptied crevice high
 * on the cliff (its own dashed ring marks it; no red circle stacked on it). The beat 7 coat print sits
 * small at lower left, still circled. On "railings" the tag types "WEST LANDING / 110 FT UP"
 * (typewriter cue). From "heavy box" red string runs from the coat up to the crevice and is pinned on
 * "high on the cliff" (pin cue). Storm bed under beats 8-9.
 */
export const Beat08WestLanding: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(8, "paper"); // 0
  const tw = sfxLocal(8, "typewriter", 0, 39); // 39, on "railings"
  const pin = sfxLocal(8, "pin", 0, 124); // 124, on "high"
  const enter = progressAt(f, paper, 24);
  const coatIn = progressAt(f, paper + 6, 20);
  const tagIn = progressAt(f, tw - 9, 10);
  const t = slideIn(tagIn, "right");
  const from = printPoint(COAT_PR, COAT.x, COAT.y - COAT.ry * 0.55);
  const to = printPoint(PR, WEST_LANDING_CREVICE.x, WEST_LANDING_CREVICE.y);
  const [cx, cy] = printPoint(COAT_PR, COAT.x, COAT.y);
  const imgW = COAT_PR.w - 2 * COAT_PR.border;
  const imgH = COAT_PR.h - 2 * COAT_PR.border;
  const stringStart = pin - 34; // "heavy box"
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.2}>
      <DeskBase />
      <Print {...PR} enter={enter} from="right" pin={{ x: 466, y: 18 }} label="EXHIBIT F · WEST LANDING" scene={<WestLanding drift={f / d} />} />
      <Print {...COAT_PR} enter={coatIn} from="left" scene={<CoatHooks coats={1} />} />
      {coatIn >= 1 ? <MarkerCircle x={cx} y={cy} rx={COAT.rx * imgW + 8} ry={COAT.ry * imgH + 4} strokeWidth={4} seed={3} /> : null}
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed lines={["WEST LANDING", "110 FT UP"]} x={36} y={18} size={46} lh={1.3} progress={progressAt(f, tw, 26)} />
        </Sheet>
      ) : null}
      <Pin x={from[0]} y={from[1]} size={28} progress={progressAt(f, stringStart - 3, 4)} />
      <RedString from={from} to={to} sag={40} progress={progressAt(f, stringStart, pin - 2 - stringStart)} />
      <Pin x={to[0]} y={to[1]} size={32} progress={progressAt(f, pin - 3, 5)} />
    </DeskStage>
  );
};
