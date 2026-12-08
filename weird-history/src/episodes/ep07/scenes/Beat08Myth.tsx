import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { GeorgianHouse } from "../../../kit/figures/Georgian";
import { Londoner, LondonerPose, LondonerVariant } from "../../../kit/figures/Londoner";
import { BeatProps, ramp, segLocal, smooth } from "../timeline";
import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { FarRooftops, PorterSheet } from "./parts/London";
import { MythTag, PrintDefs, PrintMount, PrintRule, PrintTitle, Tankard } from "./parts/Aftermath";

/** The image area of the old print (screen px). */
const P = { x0: 150, y0: 380, x1: 800, y1: 1100 };
const BACK = 790; // the far pavement / house line inside the print
const GUTTER = 1000; // bottom of the porter in the gutter
const FAR = 958; // feet of the row standing at the far kerb
const FRONT = 1096;

/** Figures in the print: [x, foot y, scale, variant, pose, facing, tankard?]. */
const CROWD: [number, number, number, LondonerVariant, LondonerPose, 1 | -1, boolean][] = [
  [215, FAR, 0.78, "man", "stand", 1, true],
  [395, FAR + 2, 0.78, "woman", "point", 1, false],
  [580, FAR, 0.78, "worker", "stand", -1, true],
  [745, FAR + 2, 0.78, "man", "stand", -1, true],
  [300, FRONT, 0.92, "worker", "stand", 1, true],
  [670, FRONT + 2, 0.92, "woman", "stand", -1, false],
];

/** Where a standing Londoner's front fist sits, figure-local (see Londoner `hang`). */
const FIST: [number, number] = [26, -148];

/**
 * Beat 8: "Later stories claimed crowds drank from the gutters. Historians say there's little proof."
 * An old print hangs on a plain wall: a faded, brown-grey engraving of a St Giles street with people
 * standing at a gutter of porter, tankards in hand. It is framed as a later telling, not celebrated.
 * On "Historians say there's little proof." a paper "MYTH?" tag swings in on its pin and the image
 * pales; at the end the whole print fades away. Only the wind (from the timeline) under it; no SFX.
 */
export const Beat08Myth: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const doubt = segLocal(8, 1); // "Historians say there's little proof."
  const printIn = smooth(ramp(f, 0, 16));
  const printOut = 1 - smooth(ramp(f, d - 36, d - 6));
  const print = Math.min(printIn, printOut);
  const tag = ramp(f, doubt - 4, doubt + 32);
  const pale = 0.3 + 0.3 * smooth(ramp(f, doubt, doubt + 50));
  return (
    <Paper>
      <PushIn frame={f} duration={d} origin={[475, 760]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <PrintDefs />
          {/* a plain plaster wall */}
          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-khaki)" opacity={0.3} />
          <rect x={0} y={0} width={1080} height={300} fill="url(#ht-navy)" opacity={0.12} />
          <g opacity={print}>
            <PrintMount x0={P.x0} y0={P.y0} x1={P.x1} y1={P.y1} pad={56} />
            <defs>
              <clipPath id="ep07-print-clip">
                <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} />
              </clipPath>
            </defs>
            <g clipPath="url(#ep07-print-clip)">
              <g filter="url(#print-sepia)">
                <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} fill={ink.paper} />
                <FarRooftops y={BACK - 200} spireX={640} seed={83} />
                <GeorgianHouse x={190} y={BACK} scale={0.9} variant={0} />
                <GeorgianHouse x={390} y={BACK} scale={0.9} variant={1} />
                <GeorgianHouse x={585} y={BACK} scale={0.9} variant={2} />
                <GeorgianHouse x={785} y={BACK} scale={0.9} variant={0} />
                <Cobbles y={BACK} seed={88} />
                <PorterSheet x0={P.x0 - 20} x1={P.x1 + 20} y={GUTTER} level={34} phase={0.3} />
                {CROWD.map(([x, y, s, v, pose, dir, mug], i) => (
                  <g key={i}>
                    <Londoner x={x} y={y} scale={s} variant={v} pose={pose} facing={dir} />
                    {mug && <Tankard x={x + dir * FIST[0] * s} y={y + FIST[1] * s} s={s * 1.3} dir={dir} />}
                  </g>
                ))}
              </g>
              {/* engraver's hatch, foxing and age: the image pales as the doubt is voiced */}
              <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} fill="url(#print-hatch)" opacity={0.12} />
              <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} fill={ink.paper} opacity={pale} />
              {[
                [230, 470, 46],
                [720, 560, 30],
                [640, 1040, 38],
              ].map(([cx, cy, r], i) => (
                <circle key={i} cx={cx} cy={cy} r={r} fill="url(#ht-khaki)" opacity={0.5} />
              ))}
            </g>
            <PrintRule x0={P.x0} y0={P.y0} x1={P.x1} y1={P.y1} />
            <PrintTitle x={(P.x0 + P.x1) / 2} y={P.y1 + 92} text="THE BEER FLOOD · ST GILES" />
            <MythTag x={470} y={440} t={tag} f={f} />
          </g>
        </Layer>
      </PushIn>
    </Paper>
  );
};
