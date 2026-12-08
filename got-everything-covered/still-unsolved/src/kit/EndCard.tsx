import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { MANILA, INK } from "./inks";
import { clamp01, easeOutCubic, progressAt } from "./anim";
import { CoffeeRing, Folder } from "./paper";
import { StencilTitle, Typed } from "./type";
import { DeskStage, SLOW_CAMERA } from "./Stage";

export type EndCardProps = {
  /** Stencilled on the closed folder's cover. */
  cover?: string[];
  /** Typed above the folder. */
  tagline?: string;
  /** Typed below the folder. */
  cta?: string;
  /** End sting (relative to public/), played at local frame `at`. Pass false to play it elsewhere. */
  sting?: { file: string; at: number; volume?: number } | false;
  /**
   * Length of the card in frames: pass the end-card Sequence's duration. Required, because
   * useVideoConfig() inside a Sequence still reports the whole composition's length.
   */
  durationInFrames: number;
};

/**
 * Still Unsolved end card: a dark desk, a closed folder stencilled STILL UNSOLVED, "NEW CASE EVERY WEEK"
 * typed above it and "FOLLOW GOT EVERYTHING COVERED" below, with the soft end sting. Reads its own
 * local frame (mount it in a Sequence and pass that Sequence's durationInFrames). Fades up from black and back down over the last 10 frames.
 */
export const EndCard: React.FC<EndCardProps> = ({
  cover = ["STILL", "UNSOLVED"],
  tagline = "NEW CASE EVERY WEEK",
  cta = "FOLLOW GOT EVERYTHING COVERED",
  sting = { file: "shared/sfx/endsting.wav", at: 6, volume: 0.7 },
  durationInFrames: d,
}) => {
  const f = useCurrentFrame();
  const settle = easeOutCubic(progressAt(f, 0, 16));
  const title = progressAt(f, 2, 18);
  const tag = progressAt(f, 16, 22);
  const call = progressAt(f, 34, 26);
  const black = Math.max(1 - clamp01(f / 8), clamp01((f - (d - 10)) / 10));
  const centred: React.CSSProperties = { width: 820, textAlign: "center", letterSpacing: 3 };
  return (
    <AbsoluteFill>
      <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA}>
        <CoffeeRing x={880} y={1460} r={88} opacity={0.35} />
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - settle) * 40}px)` }}>
          <Folder
            x={150}
            y={580}
            w={780}
            h={620}
            rot={-2}
            tabX={40}
            tabW={300}
            open={0}
            cover={
              <StencilTitle lines={cover} x={70} y={150} size={170} progress={title} color={INK} lh={0.92} />
            }
          />
        </div>
        <Typed text={tagline} x={130} y={330} size={46} color={MANILA} progress={tag} style={centred} />
        <Typed text={cta} x={130} y={1300} size={40} color={MANILA} progress={call} style={centred} />
      </DeskStage>
      {black > 0 ? <AbsoluteFill style={{ background: "#000", opacity: black }} /> : null}
      {sting ? (
        <Sequence from={sting.at} layout="none" name="end sting">
          <Audio src={staticFile(sting.file)} volume={sting.volume ?? 0.7} />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};
