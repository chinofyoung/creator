import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../../kit/inks";
import { easeOutCubic, progressAt } from "../../kit/anim";
import { CoffeeRing, Folder, TabLabel } from "../../kit/paper";
import { StencilTitle, Typed } from "../../kit/type";
import { FountainPen } from "../../kit/deskProps";
import { DeskWide } from "./DeskWide";
import { Stamp, TypedTag } from "./evidence";
import { wrapLines } from "./wrap";

const FX = 210; // folder body left
const FY = 270; // folder body top (tab sits above)
const FW = 1500;
const FH = 680;

/**
 * Widescreen title card. A closed manila case folder slides onto the lamp-lit desk; its tab label
 * types itself in (`tab`, e.g. "CASE NO. 1971-11 · D.B. COOPER"); the stencil `title` thuds onto
 * the cover line by line in ink; the `subtitle` types under it; a red UNSOLVED stamp lands last.
 * A `kicker` slip ("STILL UNSOLVED") sits on the desk above the folder.
 *
 * Timing from enterFrame: folder settled f16, tab typed f8-34, title f20-44, subtitle f44-~80,
 * stamp lands f92. Hold at least 110 frames. Long titles wrap at ~14 characters (or on "\n").
 */
export const LongformTitle: React.FC<{
  title: string;
  subtitle?: string;
  tab: string;
  enterFrame?: number;
  kicker?: string | false;
  stamp?: string | false;
}> = ({ title, subtitle, tab, enterFrame = 0, kicker = "STILL UNSOLVED", stamp = "UNSOLVED" }) => {
  const t = useCurrentFrame() - enterFrame;
  const settle = easeOutCubic(progressAt(t, 0, 16));
  const lines = wrapLines(title.toUpperCase(), 14);
  const n = lines.length;
  const size = n <= 1 ? 230 : n === 2 ? 190 : 150;
  const titleTop = n <= 1 ? 150 : n === 2 ? 90 : 70;
  const subTop = titleTop + n * size * 0.92 + 34;
  return (
    <DeskWide lampX={960} lampY={600}>
      <FountainPen x={1330} y={985} rot={-11} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - settle) * 70}px)`, opacity: Math.min(1, settle * 3) }}>
        <Folder
          x={FX}
          y={FY}
          w={FW}
          h={FH}
          rot={-1.2}
          tabX={70}
          tabW={700}
          open={0}
          label={<TabLabel text={tab.toUpperCase()} size={34} progress={progressAt(t, 8, 26)} />}
          cover={
            <>
              <CoffeeRing x={1330} y={560} r={90} opacity={0.3} />
              <StencilTitle lines={lines} x={96} y={titleTop} size={size} progress={progressAt(t, 20, 24)} color={INK} lh={0.92} />
              {subtitle ? (
                <Typed
                  text={subtitle.toUpperCase()}
                  x={104}
                  y={subTop}
                  size={46}
                  color={INK}
                  progress={progressAt(t, 44, Math.max(16, Math.round(subtitle.length * 0.9)))}
                  style={{ letterSpacing: 2 }}
                />
              ) : null}
            </>
          }
        />
      </div>
      {kicker ? <TypedTag text={kicker.toUpperCase()} x={FX + 70 + 1060} y={150} size={40} rot={1.2} dot enterFrame={enterFrame + 4} /> : null}
      {stamp ? <Stamp text={stamp.toUpperCase()} x={1440} y={830} rot={-9} size={96} landFrame={enterFrame + 92} /> : null}
    </DeskWide>
  );
};
