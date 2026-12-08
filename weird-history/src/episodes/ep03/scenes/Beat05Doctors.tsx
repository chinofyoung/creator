import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Stamp } from "../../../kit/Stamp";
import { ink } from "../../../kit/palette";
import { Dancer } from "../../../kit/figures/Dancer";
import { Doctor } from "../../../kit/figures/Doctor";
import { Cathedral, gothicArch } from "../../../kit/figures/MedievalTown";
import { BeatProps, dancePhase, sfxLocalAll } from "../timeline";
import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { SilDefs } from "./parts/Town";

const DADO = 1010;
const FLOOR = 1190;
const FOOT_Y = 1345;
const WIN = { x0: 350, x1: 600, yb: 790, ys: 610, ya: 520 };

/** The study: plaster wall, wainscot, boards, and a pointed window onto the square, where the dancing goes on. */
const Study: React.FC<{ f: number }> = ({ f }) => {
  const win = gothicArch(WIN.x0, WIN.x1, WIN.yb, WIN.ys, WIN.ya);
  const cx = (WIN.x0 + WIN.x1) / 2;
  return (
    <g>
      <rect x={0} y={0} width={1080} height={DADO} fill={ink.paper} />
      <rect x={0} y={0} width={1080} height={DADO} fill="url(#ht-khaki)" opacity={0.35} />
      {/* window onto the square */}
      <defs>
        <clipPath id="ep03-b5-win">
          <path d={win} />
        </clipPath>
      </defs>
      <path d={win} fill={ink.outline} transform="translate(10,12)" />
      <g clipPath="url(#ep03-b5-win)">
        <rect x={WIN.x0} y={WIN.ya} width={WIN.x1 - WIN.x0} height={WIN.yb - WIN.ya} fill={ink.mustard} />
        <rect x={WIN.x0} y={WIN.ya} width={WIN.x1 - WIN.x0} height={WIN.yb - WIN.ya} fill="url(#ht-brick)" opacity={0.3} />
        <g filter="url(#sil-navy2)">
          <Cathedral x={cx + 80} y={WIN.yb - 36} scale={0.22} />
        </g>
        <rect x={WIN.x0} y={WIN.yb - 44} width={WIN.x1 - WIN.x0} height={60} fill={ink.khaki} />
        {[
          [cx - 90, 0],
          [cx - 20, 9],
          [cx + 60, 15],
        ].map(([x, off], i) => (
          <Dancer key={i} x={x} y={WIN.yb - 12} scale={0.2} variant={i === 1 ? "man" : "woman"} tint={i === 2 ? "brick" : "khaki"} pose="dance" phase={dancePhase(f, off, 20)} expression="dazed" />
        ))}
      </g>
      <path d={win} fill="none" stroke={ink.outline} strokeWidth={10} />
      <path d={`M${cx},${WIN.ya} L${cx},${WIN.yb} M${WIN.x0},${WIN.ys} L${WIN.x1},${WIN.ys}`} stroke={ink.outline} strokeWidth={7} />
      <rect x={WIN.x0 - 22} y={WIN.yb} width={WIN.x1 - WIN.x0 + 44} height={22} fill={ink.khaki} stroke={ink.outline} strokeWidth={6} />
      {/* wainscot and boards */}
      <rect x={0} y={DADO} width={1080} height={FLOOR - DADO} fill={ink.brick} />
      <rect x={0} y={DADO} width={1080} height={FLOOR - DADO} fill="url(#ht-ink)" opacity={0.25} />
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d={`M${i * 96},${DADO} L${i * 96},${FLOOR}`} stroke={ink.outline} strokeWidth={4} />
      ))}
      <path d={`M0,${DADO} L1080,${DADO}`} stroke={ink.outline} strokeWidth={8} />
      <rect x={0} y={FLOOR} width={1080} height={800} fill={ink.khaki} />
      <rect x={0} y={FLOOR} width={1080} height={800} fill="url(#ht-navy)" opacity={0.3} />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M${475 + (i - 4) * 60},${FLOOR} L${475 + (i - 4) * 260},1920`} stroke={ink.outline} strokeWidth={4} opacity={0.6} />
      ))}
      <path d={`M0,${FLOOR} L1080,${FLOOR}`} stroke={ink.outline} strokeWidth={7} />
    </g>
  );
};

/**
 * Beat 5: two physicians in long robes and scholar caps pore over a scroll. "DIAGNOSIS: HOT BLOOD"
 * stamps in on "hot blood", then "CURE: MORE DANCING" on "More dancing", and the second doctor
 * points at it with total confidence. Through the window behind them, the dancing goes on.
 */
export const Beat05Doctors: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const [diagAt = 80, cureAt = 142] = sfxLocalAll(5, "stamp");
  const shake: [number, number] = (() => {
    const a = jolt(f, diagAt, 10, 10);
    const b = jolt(f, cureAt, 10, 10);
    return [a[0] + b[0], a[1] + b[1]];
  })();
  const poseB = f >= diagAt ? "point" : "scratchHead";
  // a pleased little hop on "More dancing"
  const hop = f >= cureAt && f < cureAt + 10 ? -Math.sin(((f - cureAt) / 10) * Math.PI) * 26 : 0;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <SilDefs />
          <Study f={f} />
          <Doctor x={330} y={FOOT_Y} scale={1.6} pose="readScroll" spectacles facing="right" />
          <g transform={`translate(0,${hop})`}>
            <Doctor x={640} y={FOOT_Y} scale={1.6} pose={poseB} tint="navy2" facing="left" />
          </g>
        </Layer>
      </PushIn>
      <Stamp text="DIAGNOSIS: HOT BLOOD" color={ink.brick} x={475} y={280} rotateDeg={-4} enterFrame={diagAt} fontSize={54} />
      <Stamp text="CURE: MORE DANCING" color={ink.navy} x={475} y={420} rotateDeg={3} enterFrame={cureAt} fontSize={58} />
    </Paper>
  );
};
