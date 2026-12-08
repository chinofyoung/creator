import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Camera, cameraAt, clampCam } from "../../components/Camera";
import { Captions } from "../../components/Captions";
import { EndCard } from "../../components/EndCard";
import { Burst, WrongX } from "../../components/Burst";
import { useMouth, MouthOptions } from "../../characters/useMouth";
import { LIVING } from "../../sets/LivingRoom";
import { Biscuit } from "../../characters/Biscuit";
import { colors } from "../../theme";
import { BEATS, beatEnd, beatStart, captionChunks, FPS, TL, voBeats, wordFrame } from "./timing";
import { SHOTS } from "./shots";
import { LivingRoomScene } from "./LivingRoomScene";
import { CalendarCard, Exclaim, FernPiP, HookTitle, HuntingSpotlight, MouseCupBubble, PopLabel, SmallSfx, TitlePill } from "./Inserts";
import {
  CAT, cupAt, JESS_LISTEN_X, CUP_LAND_AT, heldWorld, HUNT_AT, JESS_HOLD_X, JESS_HOME, LIFT_AT, LIFT_END, MAX_HOME, MEOW15_AT, MEOW2_AT, MOVES_AT, PEN_FALL_AT, penAt, RUSH_AT, tapHit, yarnAt,
} from "./stage";

export const EP05_TOTAL_FRAMES = TL.totalFrames;
/** Trims the summed mix so the AAC true peak stays <= -1 dBTP (measured after render). */
const MASTER_VOLUME = 0.96;
export const END_CARD_AT = beatStart(15) + 93; // lands on the ding (3.169 s)

// Same voices, same -16 LUFS normalization as Eps 1-4, so their calibrated values carry over.
const MOUTH_OPTS: Record<"jess" | "max" | "fern", MouthOptions> = {
  jess: { threshold: 0.032, fullOpen: 0.13 },
  max: { threshold: 0.049, fullOpen: 0.267 },
  fern: { threshold: 0.023, fullOpen: 0.156 },
};

/** SFX start overrides (global frame): the purr starts when Jess scoops Biscuit up. */
const sfxFrame = (beatN: number, file: string, startFrame: number, atSec: number) => {
  if (beatN === 10 && file.includes("purr")) return LIFT_AT;
  return startFrame + Math.round(atSec * FPS);
};

const useMouths = () => {
  // One hook per VO line (fixed list), summed per speaker: useMouth is 0 outside its line.
  const levels = voBeats.map((b) => ({ who: b.who as "jess" | "max" | "fern", v: useMouth(staticFile(b.vo as string), b.startFrame, MOUTH_OPTS[b.who as "jess"]) }));
  const out = { jess: 0, max: 0, fern: 0 };
  for (const l of levels) out[l.who] += l.v;
  return out;
};

export const Ep05Cats: React.FC = () => {
  const frame = useCurrentFrame();
  const mouths = useMouths();
  const cam = clampCam(cameraAt(SHOTS, frame, TL.totalFrames), 1080, 1920, LIVING.W, LIVING.H);

  // Camera shake: the cup clatters (beat 1), the buzzer (beat 4).
  const bump = (at: number, dur: number, amp: number, freq: number) =>
    frame >= at && frame < at + dur ? Math.sin((frame - at) * freq) * amp * (1 - (frame - at) / dur) : 0;
  const sx = bump(CUP_LAND_AT, 12, 10, 2.4) + bump(beatStart(4), 18, 12, 2.4);
  const shake = { x: sx, y: sx * 0.4 };
  const scr = (wx: number, wy: number) => ({ x: (wx - cam.cx) * cam.z + 540 + shake.x, y: (wy - cam.cy) * cam.z + 960 + shake.y });

  const cup = cupAt(frame);
  const pen = penAt(frame);
  const yarn = yarnAt(frame);
  const catHead = scr(CAT.x + 34 * CAT.scale, CAT.y - 206 * CAT.scale);
  const jessHead = (x: number) => scr(x - 10, JESS_HOME.y - 600);
  const held = heldWorld(JESS_HOLD_X);
  const heldHead = scr(held.x + 112 * CAT.scale * 0.95, held.y - 60 * CAT.scale);

  // hunting view (beats 6-7): spotlight on the pen
  const s6 = beatStart(6);
  const hunt = interpolate(frame, [HUNT_AT, HUNT_AT + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    * interpolate(frame, [PEN_FALL_AT + 4, PEN_FALL_AT + 12], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const penS = pen ? scr(pen.x, pen.y - 12) : { x: 540, y: 960 };
  const spotR = interpolate(frame, [HUNT_AT, HUNT_AT + 12], [700, 175], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const question = frame >= HUNT_AT + 8 && frame < PEN_FALL_AT ? Math.min(1, (frame - HUNT_AT - 8) / 5) : 0;
  let tapT = -1;
  for (let d = 0; d < 9; d++) if (tapHit(frame - d)) { tapT = d; break; }

  const cupS = scr(cup ? cup.x : 0, cup ? cup.y : 0);

  return (
    <AbsoluteFill style={{ backgroundColor: colors.cream }}>
      <Camera cam={cam} shake={shake} worldW={LIVING.W} worldH={LIVING.H}>
        <LivingRoomScene mouths={mouths} />
      </Camera>

      {/* beat 1 hook */}
      <HookTitle until={beatStart(2)} />
      {frame < 64 && <SmallSfx text="scrrrape..." x={cupS.x - 10} y={cupS.y - 190} t={frame - 6} dur={58} color={colors.skyLight} size={44} />}
      <Exclaim x={jessHead(JESS_HOME.x).x + 150} y={jessHead(JESS_HOME.x).y - 120} t={frame - 56} dur={22} />
      <Burst text="CLATTER!" x={Math.min(820, cupS.x)} y={Math.min(1500, cupS.y - 120)} t={frame - CUP_LAND_AT} dur={30} size={74} color={colors.sky} rotate={-8} />

      {/* beat 2 meow */}
      <SmallSfx text="mew!" x={catHead.x + 150} y={catHead.y - 110} t={frame - MEOW2_AT} dur={22} color={colors.sunLight} size={56} />

      {/* beat 3: "last Tuesday" */}
      <CalendarCard at={wordFrame(3, 8) - 4} end={beatEnd(3)} x={250} y={600} />

      {/* beat 4: buzzer X on Max */}
      <WrongX x={scr(MAX_HOME.x, MAX_HOME.y - 600).x} y={scr(MAX_HOME.x, MAX_HOME.y - 600).y} t={frame - beatStart(4)} size={280} dur={13} />

      {/* beats 6-7: hunting view, Fern narrating from the corner */}
      <HuntingSpotlight amount={hunt} cx={penS.x} cy={penS.y} r={spotR} question={question} />
      {tapT >= 0 && frame < PEN_FALL_AT && <SmallSfx text="tap!" x={penS.x - 80} y={penS.y - 70} t={tapT} dur={8} color={colors.white} size={40} />}
      {frame >= s6 && frame < beatStart(8) && (
        <>
          {frame < HUNT_AT && <TitlePill text="CATS = HUNTERS" color={colors.skyLight} t={frame - s6} />}
          {frame >= HUNT_AT && frame < MOVES_AT && <TitlePill text="HUNTING VIEW" color={colors.sunLight} t={frame - HUNT_AT} />}
          {frame >= MOVES_AT && <TitlePill text="IT MOVES!" color={colors.coralLight} t={frame - MOVES_AT} />}
          {frame >= wordFrame(6, 17) && frame < wordFrame(6, 20) && <PopLabel text="IS IT ALIVE?" x={600} y={1270} t={frame - wordFrame(6, 17)} color={colors.white} />}
          {frame >= wordFrame(6, 20) && frame < PEN_FALL_AT && <PopLabel text="WILL IT MOVE?" x={600} y={1270} t={frame - wordFrame(6, 20)} color={colors.white} />}
          <FernPiP mouth={mouths.fern} x={890} y={700} facing="left" t={frame - s6} />
        </>
      )}
      <Exclaim x={catHead.x - 300} y={catHead.y - 160} t={frame - PEN_FALL_AT - 2} dur={26} />
      <Burst text="SO EXCITING!" x={560} y={560} t={frame - wordFrame(7, 7)} dur={40} size={62} color={colors.sun} rotate={-6} />

      {/* beat 8: cup = mouse? */}
      <MouseCupBubble at={wordFrame(8, 4) - 4} end={beatEnd(8)} x={330} y={500} tx={jessHead(JESS_LISTEN_X).x - 60} ty={jessHead(JESS_LISTEN_X).y - 150} />

      {/* beat 9: yarn */}
      {yarn && <Burst text="FUN!" x={catHead.x + 60} y={catHead.y - 250} t={frame - wordFrame(9, 4)} dur={34} size={64} color={colors.leafLight} rotate={8} />}

      {/* beat 10: Jess notices, rushes; purring */}
      <Exclaim x={jessHead(JESS_HOME.x).x + 140} y={jessHead(JESS_HOME.x).y - 110} t={frame - (RUSH_AT - 8)} dur={16} />
      {frame >= LIFT_END && frame < beatEnd(11) && (
        <SmallSfx text="prrr..." x={Math.min(910, heldHead.x - 30) + Math.sin(frame * 1.7) * 3} y={heldHead.y + 125} t={frame - LIFT_END} dur={beatEnd(11) - LIFT_END} color={colors.sunLight} size={44} rotate={-4} />
      )}

      {/* beat 11: attention */}
      <Burst text="ATTENTION!" x={820} y={470} t={frame - wordFrame(11, 3)} dur={46} size={60} color={colors.coral} rotate={-6} />

      {/* beat 15 meow */}
      <SmallSfx text="mew!" x={Math.min(880, heldHead.x)} y={heldHead.y + 130} t={frame - MEOW15_AT} dur={20} color={colors.sunLight} size={56} />

      <Captions chunks={captionChunks} />

      <Sequence from={END_CARD_AT} layout="none">
        <EndCard cta="Got a question? Drop it in the comments!" question="Ep 5: Why do cats knock things over?"
          extra={<Biscuit x={405} y={1700} scale={0.75} pose="sit" expression="smug" look={{ x: 1, y: -0.4 }} tailSwish={0.4} />} />
      </Sequence>

      {/* audio: VO per beat, SFX at beat start + atSec (purr nudged, see sfxFrame), volume = timeline volume x master */}
      {BEATS.map((b) => (
        <React.Fragment key={b.n}>
          {b.vo && (
            <Sequence from={b.startFrame} layout="none">
              <Audio src={staticFile(b.vo)} volume={MASTER_VOLUME} />
            </Sequence>
          )}
          {b.sfx.map((s, i) => (
            <Sequence key={i} from={sfxFrame(b.n, s.file, b.startFrame, s.atSec)} layout="none">
              <Audio src={staticFile(s.file)} volume={s.volume * MASTER_VOLUME} />
            </Sequence>
          ))}
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};
