import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Cannon, Tent } from "../../../kit/figures/PigWarProps";
import { Admiral, Soldier1859 } from "../../../kit/figures/Soldier1859";
import { BeatProps, ramp, segEndLocal, segLocal, smooth } from "../timeline";
import { Layer, PushIn, SkyBands, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
import { Puff } from "../../ep03/scenes/parts/Props";
import { Treeline } from "../../ep06/scenes/parts/Meadow";
import { Sea, SeaDefs, SideTag } from "./parts/Island";
import { Deck, DeckRail, Linstock } from "./parts/Escalate";

const HORIZON = 780;
const RAIL = 960;
const DECK = 1090;
const ADM = { x: 220, y: 1300, s: 1.7 } as const;
const GUNNER = { x: 600, y: 1250, s: 1.2 } as const;
const GUN = { x: 720, y: 1350, s: 1.45 } as const;

/**
 * Beat 8. On the frigate's quarterdeck: Rear Admiral Baynes peers through his telescope at the far shore
 * (where the little US camp sits), lowers it on "refused to fire", and on "He wasn't starting a war over a
 * pig" slowly shakes his head. At the breech of the run-out gun a Royal Marine gunner tends the lit linstock; on the
 * final word, "pig", he gently blows the match out and a curl of smoke drifts up. Nothing fires.
 */
export const Beat08Admiral: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const refused = segLocal(8, 0) + 36; // "... refused to fire."
  const wasnt = segLocal(8, 1); // "He wasn't starting a war over a pig."
  // the match goes out on "pig", the last word: the flame dies over the line's final 8 frames
  const blow = segEndLocal(8, 1) - 12;
  const pose = f < refused ? "telescope" : f < wasnt - 6 ? "lower" : f < wasnt + 52 ? "shakeHead" : "lower";
  const lit = 1 - smooth(ramp(f, blow + 4, blow + 12));
  // the gunner leans in a touch to blow
  const lean = Math.sin(smooth(ramp(f, blow - 8, blow + 26)) * Math.PI) * 5;
  const headX = GUNNER.x - 20 * GUNNER.s;
  const headY = GUNNER.y - 270 * GUNNER.s;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[ADM.x + 100, 900]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <SeaDefs />
          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
          <SkyBands y0={150} y1={HORIZON} opacity={0.5} />
          <Sun cx={760} cy={470} r={86} />
          {/* the far shore of San Juan Island, with the small US camp the guns are trained on */}
          <Treeline y={HORIZON + 4} seed={14} size={26} x0={420} x1={1300} />
          <path d={`M400,${HORIZON + 6} Q520,${HORIZON - 18} 700,${HORIZON - 10} L1300,${HORIZON - 12} L1300,${HORIZON + 6}Z`} fill={ink.khaki} stroke={ink.outline} strokeWidth={4} />
          {[620, 720, 820].map((x) => (
            <Tent key={x} x={x} y={HORIZON - 6} scale={0.16} side="us" />
          ))}
          <Sea y0={HORIZON} y1={RAIL + 40} t={f} seed={8} />
          <DeckRail railY={RAIL} />
          <Deck y={DECK} />
          <Admiral x={ADM.x} y={ADM.y} scale={ADM.s} facing="right" pose={pose} phase={((f - wasnt) / 26 + 1) % 1} />
          <g transform={`rotate(${-lean} ${GUNNER.x} ${GUNNER.y})`}>
            <Soldier1859 x={GUNNER.x} y={GUNNER.y} scale={GUNNER.s} side="british" facing="left" pose="stand" />
          </g>
          <Linstock x0={GUNNER.x - 80} y0={GUNNER.y} x1={GUNNER.x - 120} y1={headY + 90} lit={lit} f={f} />
          <Puff x={headX - 30} y={headY + 20} f={f - blow} dir={-1} />
          <Cannon x={GUN.x} y={GUN.y} scale={GUN.s} facing="right" />
        </Layer>
      </PushIn>
      <Layer>
        <SideTag x={330} y={250} text="REAR ADM. BAYNES" color={ink.brick} opacity={smooth(ramp(f, 6, 14))} />
      </Layer>
    </Paper>
  );
};
