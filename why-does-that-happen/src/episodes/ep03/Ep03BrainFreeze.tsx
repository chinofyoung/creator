import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Camera, cameraAt, clampCam } from "../../components/Camera";
import { Captions } from "../../components/Captions";
import { EndCard } from "../../components/EndCard";
import { Burst } from "../../components/Burst";
import { useMouth, MouthOptions } from "../../characters/useMouth";
import { PARK } from "../../sets/Park";
import { colors } from "../../theme";
import { B, BEATS, beatStart, captionChunks, FPS, muffledChunks, TL, voBeats, wordFrame } from "./timing";
import { SHOTS } from "./shots";
import { ParkScene } from "./ParkScene";
import { MouthCutaway } from "./MouthCutaway";
import { HookTitle, MuffledCaption } from "./Inserts";
import { AAAH_AT, SQUEAK_AT, TRUCK_STOP, WHOOSH_AT } from "./stage";

export const EP03_TOTAL_FRAMES = TL.totalFrames;
/** Trims the summed mix so the AAC true peak stays <= -1 dBTP (measured after render). */
const MASTER_VOLUME = 0.96;
export const END_CARD_AT = beatStart(14) + 72; // lands on the ding (2.498 s)

// Same voices, same -16 LUFS normalization as Eps 1-2, so their calibrated values carry over.
const MOUTH_OPTS: Record<"jess" | "max" | "fern", MouthOptions> = {
  jess: { threshold: 0.032, fullOpen: 0.13 },
  max: { threshold: 0.049, fullOpen: 0.267 },
  fern: { threshold: 0.023, fullOpen: 0.156 },
};

/** SFX start overrides (global frame): beat 7's squeak/whoosh land on "squeeze" / "open". */
const sfxFrame = (beatN: number, file: string, startFrame: number, atSec: number) => {
  if (beatN === 7 && file.includes("squeak")) return SQUEAK_AT;
  if (beatN === 7 && file.includes("whoosh")) return WHOOSH_AT;
  return startFrame + Math.round(atSec * FPS);
};

const useMouths = () => {
  // One hook per VO line (fixed list), summed per speaker: useMouth is 0 outside its line.
  const levels = voBeats.map((b) => ({ who: b.who as "jess" | "max" | "fern", v: useMouth(staticFile(b.vo as string), b.startFrame, MOUTH_OPTS[b.who as "jess"]) }));
  const out = { jess: 0, max: 0, fern: 0 };
  for (const l of levels) out[l.who] += l.v;
  return out;
};

export const Ep03BrainFreeze: React.FC = () => {
  const frame = useCurrentFrame();
  const mouths = useMouths();
  const cam = clampCam(cameraAt(SHOTS, frame, TL.totalFrames), 1080, 1920, PARK.W, PARK.H);

  // Camera shake: truck brakes (beat 1) and the brain-freeze "AAAH!" (beat 4).
  const brake = frame >= TRUCK_STOP && frame < TRUCK_STOP + 12 ? Math.sin((frame - TRUCK_STOP) * 2.0) * 7 * (1 - (frame - TRUCK_STOP) / 12) : 0;
  const ah = frame >= AAAH_AT && frame < AAAH_AT + 24 ? Math.sin((frame - AAAH_AT) * 2.4) * 14 * (1 - (frame - AAAH_AT) / 24) : 0;
  const shake = { x: brake + ah, y: (brake + ah) * 0.4 };

  const s7 = beatStart(7);
  const s12 = beatStart(12);

  return (
    <AbsoluteFill style={{ backgroundColor: colors.cream }}>
      <Camera cam={cam} shake={shake} worldW={PARK.W} worldH={PARK.H}>
        <ParkScene mouths={mouths} />
      </Camera>

      <HookTitle until={beatStart(2)} />
      {/* beat 1 sizzle + beat 3 slurp + beat 4 freeze bursts */}
      <Burst text="SIZZLE!" x={240} y={1060} t={frame - 6} dur={36} size={64} color={colors.coral} rotate={-10} />
      <Burst text="SLUUURP!" x={430} y={640} t={frame - beatStart(3) - 4} dur={50} size={82} color={colors.coralLight} rotate={-8} />
      <Burst text="BRAIN FREEZE!" x={520} y={470} t={frame - AAAH_AT} dur={46} size={68} color={colors.skyLight} rotate={-6} />

      <Sequence from={s7} durationInFrames={B(7).durationInFrames + B(8).durationInFrames} layout="none">
        <MouthCutaway mouth={mouths.fern} cues={{
          mode: "why", coldAt: wordFrame(7, 3) - s7, roofAt: wordFrame(7, 6) - s7, squeezeAt: SQUEAK_AT - s7, openAt: WHOOSH_AT - s7,
          b8At: beatStart(8) - s7, nerveAt: wordFrame(8, 1) - s7, brainAt: wordFrame(8, 8) - s7, painAt: wordFrame(8, 11) - s7,
        }} />
      </Sequence>
      <Sequence from={s12} durationInFrames={B(12).durationInFrames} layout="none">
        <MouthCutaway mouth={mouths.fern} cues={{ mode: "fix", tongueAt: wordFrame(12, 2) - s12, warmAt: wordFrame(12, 10) - s12, slowAt: wordFrame(12, 14) - s12 }} />
      </Sequence>

      <Captions chunks={captionChunks} />
      <MuffledCaption chunks={muffledChunks} />

      <Sequence from={END_CARD_AT} layout="none">
        <EndCard cta="Got a question? Drop it in the comments!" question="Ep 3: Why do I get brain freeze?" />
      </Sequence>

      {/* audio: VO per beat, SFX at beat start + atSec (beat 7 nudged, see sfxFrame), volume = timeline volume x master */}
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
