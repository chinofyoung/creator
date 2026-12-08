import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Camera, cameraAt, clampCam } from "../../components/Camera";
import { Captions } from "../../components/Captions";
import { EndCard } from "../../components/EndCard";
import { Burst, WrongX } from "../../components/Burst";
import { useMouth, MouthOptions } from "../../characters/useMouth";
import { POOL } from "../../sets/Pool";
import { colors } from "../../theme";
import { B, BEATS, beatEnd, beatStart, captionChunks, FPS, TL, voBeats, wordFrame } from "./timing";
import { SHOTS } from "./shots";
import { PoolScene } from "./PoolScene";
import { FingertipCutaway, TreadPanel } from "./Cutaways";
import { HandCloseUp, HookTitle, NerveCard, ThoughtBubble } from "./Inserts";
import { BONK_AT, LAND_AT, ZAP_AT } from "./stage";

export const EP04_TOTAL_FRAMES = TL.totalFrames;
/** Trims the summed mix so the AAC true peak stays <= -1 dBTP (measured after render). */
const MASTER_VOLUME = 0.96;
export const END_CARD_AT = beatStart(14) + 72; // lands on the ding (2.48 s)

// Same voices, same -16 LUFS normalization as Eps 1-3, so their calibrated values carry over.
const MOUTH_OPTS: Record<"jess" | "max" | "fern", MouthOptions> = {
  jess: { threshold: 0.032, fullOpen: 0.13 },
  max: { threshold: 0.049, fullOpen: 0.267 },
  fern: { threshold: 0.023, fullOpen: 0.156 },
};

/** SFX start overrides (global frame): beat 6's zap lands on "tell". */
const sfxFrame = (beatN: number, file: string, startFrame: number, atSec: number) => {
  if (beatN === 6 && file.includes("zap")) return ZAP_AT;
  return startFrame + Math.round(atSec * FPS);
};

const useMouths = () => {
  // One hook per VO line (fixed list), summed per speaker: useMouth is 0 outside its line.
  const levels = voBeats.map((b) => ({ who: b.who as "jess" | "max" | "fern", v: useMouth(staticFile(b.vo as string), b.startFrame, MOUTH_OPTS[b.who as "jess"]) }));
  const out = { jess: 0, max: 0, fern: 0 };
  for (const l of levels) out[l.who] += l.v;
  return out;
};

export const Ep04WrinklyFingers: React.FC = () => {
  const frame = useCurrentFrame();
  const mouths = useMouths();
  const cam = clampCam(cameraAt(SHOTS, frame, TL.totalFrames), 1080, 1920, POOL.W, POOL.H);

  // Camera shake: Jess lands (beat 1), the buzzer (beat 4), the bonk (beat 12).
  const bump = (at: number, dur: number, amp: number, freq: number) =>
    frame >= at && frame < at + dur ? Math.sin((frame - at) * freq) * amp * (1 - (frame - at) / dur) : 0;
  const sx = bump(LAND_AT, 10, 8, 2.2) + bump(beatStart(4), 18, 12, 2.4) + bump(BONK_AT, 14, 10, 2.6);
  const shake = { x: sx, y: sx * 0.4 };

  const s2 = beatStart(2);
  const s6 = beatStart(6);
  const s11 = beatStart(11);
  const handDur = wordFrame(2, 3) - 2 - s2;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.cream }}>
      <Camera cam={cam} shake={shake} worldW={POOL.W} worldH={POOL.H}>
        <PoolScene mouths={mouths} />
      </Camera>

      <HookTitle until={beatStart(2)} />
      <Burst text="SPLASH!" x={300} y={1180} t={frame - 2} dur={30} size={70} color={colors.skyLight} rotate={-10} />

      <Sequence from={s2} durationInFrames={handDur} layout="none">
        <HandCloseUp dur={handDur} />
      </Sequence>

      <ThoughtBubble at={wordFrame(3, 3) - 4} end={beatEnd(3)} x={330} y={500} />

      <WrongX x={690} y={600} t={frame - beatStart(4)} size={280} dur={13} />

      <Sequence from={s6} durationInFrames={B(6).durationInFrames + B(7).durationInFrames} layout="none">
        <FingertipCutaway mouth={mouths.fern} c={{
          nerveAt: wordFrame(6, 5) - s6, waterAt: wordFrame(6, 6) - s6, zapAt: ZAP_AT - s6, vesselAt: wordFrame(6, 14) - s6, squeezeAt: wordFrame(6, 20) - s6,
          b7At: beatStart(7) - s6, shrinkAt: wordFrame(7, 2) - s6, skinAt: wordFrame(7, 7) - s6, bunchAt: wordFrame(7, 10) - s6, wrinklesAt: wordFrame(7, 13) - s6,
        }} />
      </Sequence>

      <NerveCard at={wordFrame(9, 2)} rightAt={wordFrame(9, 7)} end={beatEnd(9)} />

      <Sequence from={s11} durationInFrames={B(11).durationInFrames} layout="none">
        <TreadPanel mouth={mouths.fern} c={{ tireAt: wordFrame(11, 5) - s11, gripAt: wordFrame(11, 10) - s11 }} />
      </Sequence>

      <Burst text="BOING!" x={470} y={430} t={frame - BONK_AT} dur={40} size={80} color={colors.sun} rotate={8} />

      <Captions chunks={captionChunks} />

      <Sequence from={END_CARD_AT} layout="none">
        <EndCard cta="Got a question? Drop it in the comments!" question="Ep 4: Why do fingers wrinkle?" />
      </Sequence>

      {/* audio: VO per beat, SFX at beat start + atSec (beat 6 zap nudged, see sfxFrame), volume = timeline volume x master */}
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
