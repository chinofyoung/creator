import React from "react";
import { BarrelVapour, DeskStage, IndexCard, LifeboatGlyph, MarkerArrow, Print, progressAt, Stamp } from "../../../kit";
import { BeatProps, chunkLocal, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

const CARD = { x: 76, y: 430, w: 850, h: 850, rot: -1.5 };
// barrel print on the card (card coords); image area 478 x 458
const BARREL = { x: 40, y: 124, w: 530, h: 510, rot: -2.5, border: 26 };
const BOAT = { x: 610, y: 500, w: 210, h: 84 };

/**
 * Beat 8, theory 1. The theory card slides in (paper cue) and its title types (typewriter cue). It
 * carries a barrel print with faint vapour. On "so everyone fled into the lifeboat" a red dotted
 * arrow runs to a tiny lifeboat. UNPROVEN is stamped on the stamp cue: a theory, not a finding.
 */
export const Beat08Fumes: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(8, "paper"); // 0
  const tw = sfxLocal(8, "typewriter"); // 9
  const stamp = sfxLocal(8, "stamp"); // 166
  const fled = chunkLocal(8, 4); // "so everyone fled" (chunks are flattened: 4 one-liners, then 2)
  const enter = progressAt(f, paper - 2, 22);
  const type = progressAt(f, tw, 30);
  const arrow = progressAt(f, fled + 4, 26);
  const boat = progressAt(f, fled + 22, 8);
  const stampP = progressAt(f, stamp - 7, 12);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={7.7}>
      <DeskBase />
      <IndexCard {...CARD} title="THEORY 1 · FUMES" titleSize={44} typeProgress={type} enter={enter} from="right" pin={{ x: 790, y: 26 }}>
        <Print {...BARREL} scene={<BarrelVapour drift={f / d} />} />
        <MarkerArrow from={[560, 330]} to={[BOAT.x + 10, BOAT.y + 10]} bend={-0.25} dashed strokeWidth={7} progress={arrow} />
        <div style={{ position: "absolute", left: BOAT.x, top: BOAT.y, opacity: boat, transform: `translateY(${(1 - boat) * 10}px)` }}>
          <LifeboatGlyph w={BOAT.w} h={BOAT.h} />
        </div>
        <Stamp x={425} y={735} text="UNPROVEN" size={96} rot={-8} progress={stampP} />
      </IndexCard>
    </DeskStage>
  );
};
