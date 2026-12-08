import React from "react";
import { DeskStage, MarkerCircle, PHOTO, Print, progressAt, RiverbankBills, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
import { Bright } from "./parts/Bright";
import { billsRing } from "./parts/Rings";

const PR = { ...BIG_PRINT, rot: -1.3 }; // image area 880 x 682 (800:620): RIVERBANK_BILLS maps exactly
const TAG = { x: 250, y: 1165, w: 660, h: 140, rot: 1.6 };

/**
 * Beat 8: the February 1980 riverbank print slides in (paper cue): rotted bundles of bills half-buried
 * in the Columbia shore sand. On "a boy found" a tag types "1980 · $5,800 / SERIAL NUMBERS MATCH"
 * (typewriter cue), and as it finishes, on "the ransom money", the bills are ringed in red marker.
 * The tag states only what the record says (the serials matched), nothing about what it proves.
 * No figure, no boy shown. Caption keyword RANSOM.
 */
export const Beat08Ransom: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(8, "paper"); // 0
  const tw = sfxLocal(8, "typewriter"); // 63
  const enter = progressAt(f, paper, 24);
  const tagIn = progressAt(f, tw - 12, 12);
  const tagType = progressAt(f, tw, 44);
  const ring = progressAt(f, tw + 50, 18); // ~local 113-131, into "ransom money"
  const r = billsRing(PR, 16);
  const t = slideIn(tagIn, "right");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.4}>
      <DeskBase />
      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT G · RIVERBANK, 1980" scene={<RiverbankBills drift={f / d} />} />
      {enter >= 1 ? (
        <Bright>
          <MarkerCircle x={r.x} y={r.y} rx={r.rx} ry={r.ry} rot={-5} progress={ring} strokeWidth={9} seed={4} />
        </Bright>
      ) : null}
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed lines={["1980 · $5,800", "SERIAL NUMBERS MATCH"]} x={30} y={14} size={42} lh={1.3} progress={tagType} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
