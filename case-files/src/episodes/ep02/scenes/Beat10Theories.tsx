import React from "react";
import { DeskStage, EmptyPalisade, IndexCard, MarkerArrow, OUTER_BANKS_POINTS, OuterBanksMap, Print, progressAt, CroatoanShoreDusk, SLOW_CAMERA, Stamp } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

type Box = { x: number; y: number; w: number; h: number; rot: number };
// Print on each card's left (card coords): image area 324 x 196.
const PRINT = { x: 28, y: 100, w: 360, h: 214, rot: -1.5, border: 18 };
// Map print's moved-inland arrow, from Roanoke west across the sound to the mainland (print coords).
const IMG = { w: PRINT.w - 2 * PRINT.border, h: PRINT.h - 2 * PRINT.border };
// The map is slice-cropped (800:620 into 324:196), so map y fractions are rescaled about the centre.
const mapPt = (fx: number, fy: number): [number, number] => {
  const s = IMG.w / 800;
  return [PRINT.border + fx * IMG.w, PRINT.border + IMG.h / 2 + (fy - 0.5) * 620 * s];
};
const INLAND_FROM = mapPt(OUTER_BANKS_POINTS.roanoke.x - 0.03, OUTER_BANKS_POINTS.roanoke.y + 0.02);
const INLAND_TO = mapPt(0.2, 0.42);

const CARDS: { box: Box; title: string; from: "left" | "right"; scene: (f: number) => React.ReactNode; arrow?: boolean }[] = [
  { box: { x: 70, y: 346, w: 846, h: 330, rot: -1.6 }, title: "THEORY 1 · JOINED THE CROATOAN", from: "right", scene: (dr) => <CroatoanShoreDusk drift={dr} /> },
  { box: { x: 80, y: 690, w: 836, h: 330, rot: 1.2 }, title: "THEORY 2 · MOVED INLAND", from: "left", scene: () => <OuterBanksMap labels={false} highlight="roanoke" />, arrow: true },
  { box: { x: 70, y: 1034, w: 846, h: 330, rot: -1.2 }, title: "THEORY 3 · DISEASE OR ATTACK", from: "right", scene: (dr) => <EmptyPalisade drift={dr} /> },
];

/**
 * Beat 10, the theories. Three cards stack down the folder, one per paper cue ("joined the Croatoan
 * people", "moved inland", "died of disease or attack"); each is stamped UNPROVEN on its stamp cue.
 * Theory 1 shows the island at dusk, peaceful (no figures); theory 2 a map with a red dotted arrow
 * inland; theory 3 the empty palisade. Titles are pre-typed (no typewriter cue). Slow camera.
 */
export const Beat10Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const papers = sfxLocalAll(10, "paper"); // 0, 100, 152
  const stamps = sfxLocalAll(10, "stamp"); // 81, 145, 198
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} {...SLOW_CAMERA} seed={9.4}>
      <DeskBase />
      {CARDS.map((c, i) => {
        const a = papers[i] ?? i * 70;
        const s = stamps[i] ?? a + 45;
        const enter = progressAt(f, a - 2, 22);
        return (
          <IndexCard key={c.title} {...c.box} title={c.title} titleSize={38} enter={enter} from={c.from} pin={{ x: c.box.w - 56, y: 24 }}>
            <Print {...PRINT} scene={c.scene(f / d)} />
            {c.arrow ? (
              <MarkerArrow
                from={[PRINT.x + INLAND_FROM[0], PRINT.y + INLAND_FROM[1]]}
                to={[PRINT.x + INLAND_TO[0], PRINT.y + INLAND_TO[1]]}
                bend={0.2}
                dashed
                strokeWidth={6}
                progress={progressAt(f, a + 18, 20)}
              />
            ) : null}
            <Stamp x={610} y={214} text="UNPROVEN" size={60} rot={-9} dropScale={1.3} progress={progressAt(f, s - 7, 12)} />
          </IndexCard>
        );
      })}
    </DeskStage>
  );
};
