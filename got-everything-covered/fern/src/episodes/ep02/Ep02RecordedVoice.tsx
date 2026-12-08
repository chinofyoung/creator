import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Camera, cameraAt, clampCam } from "../../components/Camera";
import { Captions } from "../../components/Captions";
import { EndCard } from "../../components/EndCard";
import { WrongX } from "../../components/Burst";
import { useMouth, MouthOptions } from "../../characters/useMouth";
import { BEDROOM } from "../../sets/Bedroom";
import { colors } from "../../theme";
import { B, BEATS, beatStart, captionChunks, FPS, PHONE_BEAT, phoneChunks, TL, voBeats, wordFrame } from "./timing";
import { PLAYBACK_CUT, SHOTS } from "./shots";
import { BedroomScene } from "./BedroomScene";
import { VoiceCutaway } from "./VoiceCutaway";
import { HookTitle, ListenersPanel, PhoneCaption, PlaybackInsert, RecOverlay } from "./Inserts";
import { BLOOP2_AT, CHIME_AT, RING, TAP_AT } from "./stage";

export const EP02_TOTAL_FRAMES = TL.totalFrames;
/** Trims the summed mix so the AAC true peak stays <= -1 dBTP (measured after render). */
const MASTER_VOLUME = 0.96;
export const END_CARD_AT = beatStart(15) + 71; // lands on the ding (2.481 s)

// Same voices, same -16 LUFS normalization as Ep 1, so Ep 1's calibrated values carry over.
const MOUTH_OPTS: Record<"jess" | "max" | "fern", MouthOptions> = {
  jess: { threshold: 0.032, fullOpen: 0.13 },
  max: { threshold: 0.049, fullOpen: 0.267 },
  fern: { threshold: 0.023, fullOpen: 0.156 },
};

/** SFX start overrides (global frame) where the timeline's atSec would sit on top of a line. */
const sfxFrame = (beatN: number, file: string, startFrame: number, atSec: number) => {
  if (beatN === 2 && file.includes("playback_chime")) return CHIME_AT;
  return startFrame + Math.round(atSec * FPS);
};

const useMouths = () => {
  // One hook per VO line (fixed list), summed per speaker: useMouth is 0 outside its line.
  const levels = voBeats.map((b) => ({ who: b.who as "jess" | "max" | "fern", v: useMouth(staticFile(b.vo as string), b.startFrame, MOUTH_OPTS[b.who as "jess"]) }));
  const out = { jess: 0, max: 0, fern: 0 };
  for (const l of levels) out[l.who] += l.v;
  return out;
};

export const Ep02RecordedVoice: React.FC = () => {
  const frame = useCurrentFrame();
  const mouths = useMouths();
  const phoneB = B(PHONE_BEAT);
  // The phone speaker drives tiny Jess in the playback video, not real Jess.
  const phoneLevel = useMouth(staticFile(phoneB.vo as string), phoneB.startFrame, MOUTH_OPTS.jess);
  const cam = clampCam(cameraAt(SHOTS, frame, TL.totalFrames), 1080, 1920, BEDROOM.W, BEDROOM.H);

  // Camera shake on the buzzer (beat 5).
  const s5 = beatStart(5);
  const buzz = frame >= s5 && frame < s5 + 16 ? Math.sin((frame - s5) * 2.2) * 12 * (1 - (frame - s5) / 16) : 0;
  const shake = { x: buzz, y: buzz * 0.4 };

  // Phone on the ring light, on screen under the current camera (for the insert's tail).
  const anchor = { x: (RING.x - 40 - cam.cx) * cam.z + 540, y: (RING.y - 60 - cam.cy) * cam.z + 960 };
  const s8 = beatStart(8);
  const s9 = beatStart(9);

  return (
    <AbsoluteFill style={{ backgroundColor: colors.cream }}>
      <Camera cam={cam} shake={shake} worldW={BEDROOM.W} worldH={BEDROOM.H}>
        <BedroomScene mouths={mouths} />
      </Camera>

      <RecOverlay from={0} to={TAP_AT} />
      <RecOverlay from={BLOOP2_AT} to={END_CARD_AT} />
      <HookTitle until={PLAYBACK_CUT} />

      <PlaybackInsert start={PLAYBACK_CUT} end={beatStart(3) - 4} voStart={phoneB.startFrame}
        voFrames={Math.round((phoneB.voDurationSec ?? 2.4) * FPS)} level={phoneLevel} anchor={anchor} />

      <WrongX x={330} y={560} t={frame - s5} size={240} dur={27} />

      <Sequence from={s8} durationInFrames={B(8).durationInFrames + B(9).durationInFrames} layout="none">
        <VoiceCutaway mouth={mouths.fern}
          twoWaysAt={wordFrame(8, 8) - s8} airAt={wordFrame(8, 10) - s8} everyoneAt={wordFrame(8, 14) - s8}
          boneAt={s9 - s8} deeperAt={wordFrame(9, 12) - s8} onlyAt={wordFrame(9, 16) - s8} />
      </Sequence>

      <ListenersPanel phoneAt={wordFrame(11, 1)} crowdAt={wordFrame(11, 6)} end={beatStart(12)} />

      <Captions chunks={captionChunks} />
      <PhoneCaption chunks={phoneChunks} />

      <Sequence from={END_CARD_AT} layout="none">
        <EndCard cta="Got a question? Drop it in the comments!" question="Ep 2: Why does my voice sound weird?" />
      </Sequence>

      {/* audio: VO per beat, SFX at beat start + atSec (chime nudged, see sfxFrame), volume = timeline volume */}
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
