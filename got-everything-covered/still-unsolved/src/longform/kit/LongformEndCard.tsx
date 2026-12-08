import React from "react";
import { useCurrentFrame } from "remotion";
import { INK, MANILA } from "../../kit/inks";
import { easeOutCubic, progressAt } from "../../kit/anim";
import { Folder } from "../../kit/paper";
import { StencilTitle, Typed } from "../../kit/type";
import { DeskWide } from "./DeskWide";
import { Stamp } from "./evidence";

/**
 * Widescreen end card (twin of the Shorts EndCard): a closed folder stencilled STILL UNSOLVED on
 * the lamp-lit desk, `tagline` typed above it, `cta` ("Subscribe to Got Everything Covered")
 * typed below, and a red CASE OPEN stamp. Visual only: play the end sting from the episode.
 *
 * Timing from enterFrame: folder settled f16, title f2-20, tagline f16-38, cta f34-64, stamp lands f72.
 */
export const LongformEndCard: React.FC<{ enterFrame?: number; tagline?: string; cta?: string; stamp?: string | false }> = ({
  enterFrame = 0,
  tagline = "A NEW CASE EVERY WEEK",
  cta = "Subscribe to Got Everything Covered",
  stamp = "CASE OPEN",
}) => {
  const t = useCurrentFrame() - enterFrame;
  const settle = easeOutCubic(progressAt(t, 0, 16));
  const centred: React.CSSProperties = { width: 1920, textAlign: "center", letterSpacing: 3 };
  return (
    <DeskWide lampX={960} lampY={540}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - settle) * 40}px)`, opacity: Math.min(1, settle * 3) }}>
        <Folder
          x={480}
          y={290}
          w={960}
          h={560}
          rot={-2}
          tabX={50}
          tabW={330}
          open={0}
          cover={<StencilTitle lines={["STILL", "UNSOLVED"]} x={90} y={70} size={205} progress={progressAt(t, 2, 18)} color={INK} lh={0.92} />}
        />
      </div>
      <Typed text={tagline} x={0} y={120} size={44} color={MANILA} progress={progressAt(t, 16, 22)} style={centred} />
      <Typed text={cta} x={0} y={905} size={58} color={MANILA} progress={progressAt(t, 34, 30)} style={{ ...centred, letterSpacing: 1 }} />
      {stamp ? <Stamp text={stamp} x={1370} y={330} rot={8} size={72} landFrame={enterFrame + 72} /> : null}
    </DeskWide>
  );
};
