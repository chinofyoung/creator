import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { CampTable, Tent } from "../../../kit/figures/PigWarProps";
import { Soldier1859 } from "../../../kit/figures/Soldier1859";
import { BeatProps, ramp, segEndLocal, segLocal, sfxLocal, smooth } from "../timeline";
import { Layer, PushIn, SkyBands, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { ImpactTicks } from "../../ep03/scenes/parts/Props";
import { Treeline } from "../../ep06/scenes/parts/Meadow";
import { Ground } from "./parts/Island";
import { Bunting, YearCalendar } from "./parts/Years";

const HORIZON = 720;
const TABLE = { x: 475, y: 1270, s: 1.2 } as const;
const US = { x: 175, y: 1330, s: 1.3 } as const;
const GB = { x: 775, y: 1330, s: 1.3 } as const;
const FROM = 1860;
const TO = 1872;

/**
 * Beat 9. The two camps side by side, a US wedge tent left and a British bell tent right. A wall calendar
 * hangs above them; on "for twelve years" its pages fly from 1860 to 1872. On "mostly got along" a US
 * infantryman and a Royal Marine raise their mugs at a shared camp table and clink on the toast sfx; on
 * "sharing holidays and sports" bunting unrolls between the tents, a cricket bat and a baseball bat lie crossed
 * on the table, and two more soldiers play behind (a baseball swing and a cricket drive).
 */
export const Beat09TwelveYears: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const twelve = segLocal(9, 1); // "for twelve years."
  const along = segLocal(9, 2); // "And mostly got along,"
  const sharing = segLocal(9, 3); // "sharing holidays and sports."
  const toast = sfxLocal(9, "toast", 135);
  const flipLen = segEndLocal(9, 1) - twelve;
  const flips = Array.from({ length: TO - FROM }, (_, i) => twelve + Math.round((i * flipLen) / (TO - FROM)));
  const lastFlip = flips[flips.length - 1] + 4;
  const toasting = f >= along - 4;
  // the two drinkers lean in for the clink, then settle back
  const clink = Math.sin(smooth(ramp(f, toast - 10, toast + 16)) * Math.PI);
  const lean = 26 * clink;
  const players = smooth(ramp(f, sharing + 4, sharing + 14));
  const swing = ((f - sharing) / 36) % 1;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
          <SkyBands y0={150} y1={HORIZON} opacity={0.5} />
          <Treeline y={HORIZON + 4} seed={31} size={34} x0={-200} x1={1300} />
          <Ground y={HORIZON} />
          <Bunting x0={225} y0={768} x1={830} y1={746} sag={70} grow={smooth(ramp(f, sharing - 4, sharing + 18))} f={f} />
          <Tent x={130} y={960} scale={1} side="us" facing="right" />
          <Tent x={830} y={960} scale={1} side="british" />
          {players > 0.01 && (
            <g opacity={players}>
              <Soldier1859 x={350} y={1060} scale={0.58} side="us" facing="right" pose="play" phase={swing} />
              <Soldier1859 x={610} y={1060} scale={0.58} side="british" facing="left" pose="play" phase={swing} />
            </g>
          )}
          <CampTable x={TABLE.x} y={TABLE.y} scale={TABLE.s} bats={f >= sharing} mugs={!toasting} />
          <ImpactTicks x={TABLE.x} y={TABLE.y - 40} f={f - sharing} r={110} />
          <Soldier1859 x={US.x + lean} y={US.y} scale={US.s} side="us" facing="right" pose={toasting ? "toast" : "stand"} />
          <Soldier1859 x={GB.x - lean} y={GB.y} scale={GB.s} side="british" facing="left" pose={toasting ? "toast" : "stand"} />
          <ImpactTicks x={TABLE.x} y={US.y - 300 * US.s} f={f - toast} r={60} />
        </Layer>
      </PushIn>
      <Layer>
        <YearCalendar x={475} y={215} f={f} from={FROM} to={TO} flips={flips} scale={0.95} />
        <ImpactTicks x={475} y={400} f={f - lastFlip} r={240} />
      </Layer>
    </Paper>
  );
};
