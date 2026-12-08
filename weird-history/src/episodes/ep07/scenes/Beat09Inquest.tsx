import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { BENCH_TOP, Judge, JudgeBench } from "../../../kit/figures/Courtroom";
import { InquestDoc } from "../../../kit/figures/Ledger";
import { Londoner } from "../../../kit/figures/Londoner";
import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { CourtWall } from "../../ep04/scenes/parts/Court";
import { JuryBox } from "./parts/Rooms";
import { JudgeFlatMouth, LondonerFlatMouth, PlainSeal } from "./parts/Faces";

const DADO = 640;
const FLOOR = 1010;
const BENCH = { x: 640, s: 1.35 };
const JURY = { top: 1190, bottom: 1500 };
/** Jurors: [x, foot drop below the rail, variant]; the leftmost clears the frame edge. */
const JURORS: [number, number, "man" | "worker"][] = [
  [118, 112, "man"],
  [248, 122, "worker"],
  [375, 112, "man"],
];
/** The verdict: from the bench desk, sliding forward to fill the lower frame above the caption. */
const DOC_FROM = { x: 600, y: FLOOR - BENCH_TOP * BENCH.s + 12, s: 0.32 };
const DOC_TO = { x: 590, y: 1330, s: 1.95 };

/**
 * Beat 9: "An inquest called it an act of God. Nobody was to blame."
 * The coroner's inquest: the judge at his bench, three plain jurors in the box. On the gavel sfx
 * the gavel falls; the verdict sheet slides forward off the bench and fills the frame, and
 * "ACT OF GOD" is stamped across it on the stamp sfx. Told straight: no gags, no faces pulled, and no smiles: the kit's faint
 * smiles on the judge and jurors are flattened by parts/Faces, and the bench's star seal is covered
 * by a plain roundel with a small shield.
 */
export const Beat09Inquest: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const gavelAt = sfxLocal(9, "gavel", 64);
  const stampAt = sfxLocal(9, "stamp", 75);
  const gavel = ramp(f, gavelAt - 7, gavelAt);
  const slide = smooth(ramp(f, gavelAt - 2, stampAt - 1));
  const stamp = ramp(f, stampAt - 1, stampAt + 4);
  const shake = [jolt(f, gavelAt, 8, 10), jolt(f, stampAt, 10, 10)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]]);
  const z = interpolate(f, [0, d], [1.04, 1.0]);
  const doc = {
    x: interpolate(slide, [0, 1], [DOC_FROM.x, DOC_TO.x]),
    y: interpolate(slide, [0, 1], [DOC_FROM.y, DOC_TO.y]),
    s: interpolate(slide, [0, 1], [DOC_FROM.s, DOC_TO.s]),
  };
  const t = `translate(${shake[0]},${shake[1]}) translate(475,700) scale(${z}) translate(-475,-700)`;
  return (
    <Paper>
      <Layer>
        <HalftoneDefs />
        <SkyDefs />
        <g transform={t}>
          <CourtWall dado={DADO} floor={FLOOR} />
          <JudgeBench x={BENCH.x} y={FLOOR} scale={BENCH.s} />
          <PlainSeal x={BENCH.x} y={FLOOR} scale={BENCH.s} />
          <Judge x={BENCH.x} y={FLOOR - BENCH_TOP * BENCH.s} scale={BENCH.s} gavel={gavel} facing="left" />
          <JudgeFlatMouth x={BENCH.x} y={FLOOR - BENCH_TOP * BENCH.s} scale={BENCH.s} facing={-1} />
          {/* the jurors, standing in their box, faced toward the bench */}
          {JURORS.map(([x, dy, v]) => (
            <g key={x}>
              <Londoner x={x} y={JURY.top + dy} scale={1} variant={v} pose="stand" facing="right" />
              <LondonerFlatMouth x={x} y={JURY.top + dy} scale={1} />
            </g>
          ))}
          <JuryBox x0={-30} x1={460} top={JURY.top} bottom={JURY.bottom} />
          {slide > 0 && <InquestDoc x={doc.x} y={doc.y} scale={doc.s} stamp stampProgress={stamp} />}
        </g>
      </Layer>
    </Paper>
  );
};
