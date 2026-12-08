import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Camera, cameraAt, clampCam } from "../../components/Camera";
import { Captions } from "../../components/Captions";
import { EndCard } from "../../components/EndCard";
import { WrongX } from "../../components/Burst";
import { useMouth, MouthOptions } from "../../characters/useMouth";
import { colors } from "../../theme";
import { BEATS, beatStart, B, captionChunks, FPS, TL, voBeats, wordFrame } from "./timing";
import { CAR_WASH_CUT, SHOTS } from "./shots";
import { KitchenScene } from "./KitchenScene";
import { CellCutaway } from "./CellCutaway";
import { CarWashOverlay, HookTitle, KnifeInsert, TipBadges } from "./Inserts";
import { chopDown, JESS_EYE } from "./stage";

export const EP01_TOTAL_FRAMES = TL.totalFrames;
/**
 * VO is normalized to -16 LUFS. Per-effect gains put each SFX at roughly -21..-23 LUFS (5-7 LU under dialogue);
 * ding/splash/fridge are already quiet so they stay at 1.0.
 */
const SFX_VOLUME_BY_FILE: Record<string, number> = {
  buzzer: 0.23,
  chop: 0.37,
  pop: 0.36,
  sniffle: 0.46,
  ting: 0.46,
  splash: 1,
  ding: 1,
  fridge: 1,
};
const sfxVolume = (file: string) => SFX_VOLUME_BY_FILE[(file.split("/").pop() ?? "").replace(/\.\w+$/, "")] ?? 0.4;
const MASTER_VOLUME = 0.96; // trims AAC true-peak overshoot to <= -1 dBTP
export const END_CARD_AT = beatStart(16) + 68;

// Calibrated per voice (see render-report.md): pauses < 0.01, quiet speech ~0.02.
// Rescaled by each voice's mean gain from the -16 LUFS level fix (jess x2.63, max x4.1, fern x1.95)
// so mouth timing matches the pre-fix render.
const MOUTH_OPTS: Record<"jess" | "max" | "fern", MouthOptions> = {
  jess: { threshold: 0.032, fullOpen: 0.13 },
  max: { threshold: 0.049, fullOpen: 0.267 },
  fern: { threshold: 0.023, fullOpen: 0.156 },
};

const useMouths = () => {
  // One hook per VO line (fixed list), summed per speaker: useMouth is 0 outside its line.
  const levels = voBeats.map((b) => ({ who: b.who as "jess" | "max" | "fern", v: useMouth(staticFile(b.vo as string), b.startFrame, MOUTH_OPTS[b.who as "jess"]) }));
  const out = { jess: 0, max: 0, fern: 0 };
  for (const l of levels) out[l.who] += l.v;
  return out;
};

export const Ep01Onions: React.FC = () => {
  const frame = useCurrentFrame();
  const mouths = useMouths();
  const cam = clampCam(cameraAt(SHOTS, frame, TL.totalFrames), 1080, 1920, 1080, 1920);

  // Camera shake: chops (beat 1), buzzer (beat 4).
  const s4 = beatStart(4);
  const buzz = frame >= s4 && frame < s4 + 16 ? Math.sin((frame - s4) * 2.2) * 12 * (1 - (frame - s4) / 16) : 0;
  const chop = frame < beatStart(2) ? chopDown(frame) * 4 : 0;
  const shake = { x: buzz, y: chop + buzz * 0.4 };

  // Car wash: eye position on screen under the current camera.
  const eyeX = (JESS_EYE.x - cam.cx) * cam.z + 540;
  const eyeY = (JESS_EYE.y - cam.cy) * cam.z + 960;
  const s13 = beatStart(13);

  return (
    <AbsoluteFill style={{ backgroundColor: colors.cream }}>
      <Camera cam={cam} shake={shake}>
        <KitchenScene mouths={mouths} />
      </Camera>

      <CarWashOverlay x={eyeX} y={eyeY} start={CAR_WASH_CUT} end={beatStart(10)} splashAt={beatStart(9) + 3 * FPS} size={270} />

      <Sequence from={beatStart(6)} durationInFrames={B(6).durationInFrames} layout="none">
        <CellCutaway popAt={Math.round(4.0 * FPS)} mouth={mouths.fern} labelsAt={44} />
      </Sequence>

      <KnifeInsert start={s13 + 60} end={s13 + 118} tingAt={s13 + Math.round(2.4 * FPS)} />
      <TipBadges coldAt={wordFrame(13, 9)} cutAt={wordFrame(13, 15)} end={beatStart(14)} />

      <WrongX x={760} y={470} t={frame - s4} size={230} dur={27} />

      <HookTitle until={beatStart(2)} />
      <Captions chunks={captionChunks} />

      <Sequence from={END_CARD_AT} layout="none">
        <EndCard cta="Got a question? Drop it in the comments!" question="Ep 1: Why do onions make you cry?" />
      </Sequence>

      {/* audio: VO per beat, SFX at beat start + atSec */}
      {BEATS.map((b) => (
        <React.Fragment key={b.n}>
          {b.vo && (
            <Sequence from={b.startFrame} layout="none">
              <Audio src={staticFile(b.vo)} volume={MASTER_VOLUME} />
            </Sequence>
          )}
          {b.sfx.map((s, i) => (
            <Sequence key={i} from={b.startFrame + Math.round(s.atSec * FPS)} layout="none">
              <Audio src={staticFile(s.file)} volume={sfxVolume(s.file) * MASTER_VOLUME} />
            </Sequence>
          ))}
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};
