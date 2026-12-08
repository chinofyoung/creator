import React from "react";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { Carriage, CARRIAGE_BOX_SEAT, CARRIAGE_POLE_TIP, Coachman, Horse } from "../../../kit/figures/Coach";
import { RabbitSwarm } from "../../../kit/figures/Rabbit";
import { BeatProps, segLocal, sfxLocal } from "../timeline";
import { Layer, PushIn, SkyDefs, SkyBands } from "../../ep01/scenes/parts/Backdrop";
import { Hills, Plain } from "../../ep05/scenes/parts/Italy";
import { Treeline, Tufts } from "./parts/Meadow";

const HORIZON = 700;
const GROUND = 1250;
/** A carriage team (carriage facing right, coachman on the box, horse at the pole tip): [x, ground y, scale]. */
type Team = [number, number, number];
const FRONT: Team = [150, GROUND, 1.5];
const BACK: Team = [540, 840, 0.55];
/** Frames per whip cycle; the crack burst shows for about phase 0.55–0.92. */
const WHIP = 24;

/** Carriage-local → screen for a right-facing team. */
const onTeam = ([x, y, s]: Team, [lx, ly]: [number, number]): [number, number] => [x + lx * s, y + ly * s];

const TeamArt: React.FC<{ team: Team; whipPhase: number; horsePhase: number }> = ({ team, whipPhase, horsePhase }) => {
  const [x, y, s] = team;
  const seat = onTeam(team, CARRIAGE_BOX_SEAT);
  const horseX = onTeam(team, CARRIAGE_POLE_TIP)[0] + 70 * s;
  return (
    <g>
      <Horse x={horseX} y={y} scale={s} facing="right" phase={horsePhase} />
      <Carriage x={x} y={y} scale={s} facing="right" />
      <Coachman x={seat[0]} y={seat[1]} scale={s} facing="right" pose="whip" phase={whipPhase} />
    </g>
  );
};

/**
 * Beat 7: the coachmen up on their box seats crack their whips, high in the AIR above their heads
 * (the lash never comes near a rabbit). Below them the rabbit tide just keeps flowing past, hopping
 * left on a loop, and on "The rabbits kept coming." a fresh wave pours in from the right and the
 * whole tide picks up speed. About 190 rabbits in all, kept above the caption band; nobody is touched.
 */
export const Beat07Whips: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const crack = sfxLocal(7, "whip", 3);
  const kept = segLocal(7, 1); // "The rabbits kept coming."
  // the first crack burst lands on the whip sfx; the back coachman cracks half a cycle later
  const whipFront = ((f - crack) / WHIP + 0.62) % 1;
  const whipBack = ((f - crack) / WHIP + 0.12) % 1;
  // tide travel (band widths): steady, then faster once "the rabbits kept coming" (integrated, no jump)
  const flow = (f / 30) * 0.3 + (Math.max(0, f - kept) / 30) * 0.18;
  const wave = Math.max(0, f - kept + 6) / 30;
  const idle = 0.08 + Math.sin(f / 9) * 0.04;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[420, 1000]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
          <SkyBands y0={HORIZON - 460} y1={HORIZON} opacity={0.35} />
          <rect x={0} y={HORIZON - 300} width={1080} height={300} fill="url(#ht-mustard)" opacity={0.3} />
          <Hills y={HORIZON} seed={71} amp={34} />
          <Treeline y={HORIZON + 2} seed={29} size={32} />
          <Plain y={HORIZON} seed={73} />
          <Tufts y0={HORIZON + 30} y1={1760} n={34} seed={27} />
          {/* the back team, small, by the treeline */}
          <TeamArt team={BACK} whipPhase={whipBack} horsePhase={idle + 0.5} />
          {/* the far tide, flowing left */}
          <RabbitSwarm x={540} y={GROUND - 250} width={1500} depth={190} count={60} progress={flow * 0.75} seed={71} facing="left" rabbitScale={0.62} />
          <RabbitSwarm x={540} y={GROUND - 60} width={1500} depth={130} count={50} progress={flow * 0.9} seed={75} facing="left" rabbitScale={0.85} />
          {f >= kept - 6 && (
            <RabbitSwarm x={540 + 1300} y={GROUND - 40} width={1300} depth={220} count={28} progress={wave * 0.5} seed={76} facing="left" rabbitScale={0.85} wrap={false} />
          )}
          {/* the front team, big: the coachman's whip cracks in the open sky above him */}
          <TeamArt team={FRONT} whipPhase={whipFront} horsePhase={idle} />
          {/* the mid tide streams past in front of the wheels and the horse's legs */}
          <RabbitSwarm x={540} y={GROUND + 80} width={1500} depth={70} count={36} progress={flow} seed={72} facing="left" rabbitScale={1.0} />
          {/* "kept coming": a fresh wave pours in from off the right edge and keeps on going */}
          {f >= kept - 6 && (
            <RabbitSwarm x={540 + 1300} y={GROUND + 80} width={1300} depth={60} count={18} progress={wave * 0.55} seed={73} facing="left" rabbitScale={1.0} wrap={false} />
          )}
        </Layer>
      </PushIn>
    </Paper>
  );
};
