import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Character } from "../../characters/Character";
import { Fern } from "../../characters/Fern";
import { cast } from "../../characters/cast";
import { BedroomBack, BEDROOM } from "../../sets/Bedroom";
import { RingLight } from "../../props/RingLight";
import { BeanbagBack, BeanbagFront } from "../../props/Beanbag";
import { FeedScreen, PhoneGlyph } from "../../props/Phone";
import { colors, displayFont } from "../../theme";
import { beatAt, beatStart } from "./timing";
import {
  BEANBAG, BLOOP2_AT, FERN_POS, fernState, JESS_POS, jessState, MAX_FEET_Y, MAX_POS, MAX_S, maxState, phoneFall, RING, TAP_AT,
} from "./stage";

const clampI = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const INK = colors.ink;
const MX = cast.max;

const Zzz: React.FC<{ frame: number; x: number; y: number }> = ({ frame, x, y }) => (
  <>
    {[0, 1, 2].map((i) => {
      const t = ((frame / 45 + i / 3) % 1 + 1) % 1;
      return (
        <div key={i} style={{
          position: "absolute", left: x - t * 70 - Math.sin(t * 6) * 10, top: y - t * 150,
          fontFamily: displayFont, fontWeight: 800, fontSize: 34 + t * 26, color: colors.white,
          WebkitTextStroke: `7px ${INK}`, paintOrder: "stroke fill", opacity: t < 0.8 ? 1 : (1 - t) / 0.2,
        }}>z</div>
      );
    })}
  </>
);

/** Max's legs poking out over the front of the beanbag (thighs, shins, socks, coral high-tops). */
const SeatedLegs: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const leg = (dx: number, dy: number, shade: boolean) => {
    const hip = { x: dx, y: dy };
    const knee = { x: dx + 58, y: dy - 22 };
    const ankle = { x: dx + 74, y: dy + 64 };
    const pants = shade ? MX.pantsShade : MX.pants;
    const skin = shade ? MX.skinShade : MX.skin;
    return (
      <g>
        <path d={`M ${hip.x} ${hip.y} L ${knee.x} ${knee.y}`} stroke={INK} strokeWidth={40 + 12} strokeLinecap="round" />
        <path d={`M ${hip.x} ${hip.y} L ${knee.x} ${knee.y}`} stroke={pants} strokeWidth={40} strokeLinecap="round" />
        <path d={`M ${knee.x + 4} ${knee.y + 10} L ${ankle.x} ${ankle.y}`} stroke={INK} strokeWidth={26 + 12} strokeLinecap="round" />
        <path d={`M ${knee.x + 4} ${knee.y + 10} L ${ankle.x} ${ankle.y}`} stroke={skin} strokeWidth={26} strokeLinecap="round" />
        {/* shorts hem over the knee */}
        <path d={`M ${knee.x - 14} ${knee.y - 22} L ${knee.x + 6} ${knee.y + 20}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        {/* sock + high-top */}
        <rect x={ankle.x - 16} y={ankle.y - 18} width={32} height={22} rx={6} fill={MX.socks ?? colors.white} stroke={INK} strokeWidth={5} />
        <path d={`M ${ankle.x - 20} ${ankle.y} L ${ankle.x - 20} ${ankle.y + 32} L ${ankle.x + 44} ${ankle.y + 32} Q ${ankle.x + 46} ${ankle.y + 14} ${ankle.x + 18} ${ankle.y + 8} L ${ankle.x + 18} ${ankle.y} Z`}
          fill={MX.shoes} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <rect x={ankle.x - 22} y={ankle.y + 28} width={70} height={10} rx={4} fill={colors.white} stroke={INK} strokeWidth={4} />
      </g>
    );
  };
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      <g transform={`scale(${s})`}>
        {leg(-14, 10, true)}
        {leg(6, 0, false)}
      </g>
    </svg>
  );
};

export const BedroomScene: React.FC<{ mouths: { jess: number; max: number; fern: number } }> = ({ mouths }) => {
  const frame = useCurrentFrame();
  const b = beatAt(frame).n;
  const J = jessState(frame);
  const M = maxState(frame);
  const F = fernState(frame);

  const recording = frame < TAP_AT || frame >= BLOOP2_AT ? 1 : 0;
  const tapPulse = Math.max(
    interpolate(frame, [TAP_AT, TAP_AT + 3, TAP_AT + 9], [0, 1, 0], clampI),
    interpolate(frame, [BLOOP2_AT, BLOOP2_AT + 3, BLOOP2_AT + 9], [0, 1, 0], clampI),
  );

  const fall = phoneFall(M.phoneDrop);
  const maxPhone = fall.opacity > 0 ? (
    <g transform={`translate(${6 + fall.dx} ${-26 + fall.dy}) rotate(${-14 + fall.rot})`}>
      <PhoneGlyph w={46} h={84} side="front" stroke={4} clipId="max-phone-screen"
        screen={<FeedScreen w={46 - 2 * 4} h={84 - 2 * 4} scroll={M.scroll * 0.25} />} />
    </g>
  ) : undefined;

  const hipX = MAX_POS.x;
  const hipY = MAX_POS.hipY;

  return (
    <>
      <BedroomBack frame={frame} />
      <Fern x={FERN_POS.x} y={FERN_POS.y} scale={FERN_POS.scale} facing={F.facing} expression={F.expression}
        pose={F.pose} poseProgress={F.poseProgress} yawn={F.yawn} autoYawn={false} asleep={F.asleep}
        mouthOpen={mouths.fern} shadow={false} />
      {b <= 4 && <Zzz frame={frame} x={FERN_POS.x - 60} y={FERN_POS.y - 260} />}

      {/* Max lounging in the beanbag */}
      <BeanbagBack x={BEANBAG.x} y={BEANBAG.y} w={BEANBAG.w} />
      <div style={{ position: "absolute", left: 0, top: 0, width: BEDROOM.W, height: BEDROOM.H, transformOrigin: `${hipX}px ${hipY}px`, transform: `rotate(${M.lean}deg)` }}>
        <Character id="max" x={MAX_POS.x} y={MAX_FEET_Y} scale={MAX_POS.scale} facing="right" pose={M.pose} poseProgress={M.poseProgress}
          expression={M.expression} mouthOpen={mouths.max} look={M.look} armOverrides={M.arms} sunglasses={M.sunglasses}
          frontHandProp={maxPhone} shadow={false} />
      </div>
      <BeanbagFront x={BEANBAG.x} y={BEANBAG.y} w={BEANBAG.w} />
      <SeatedLegs x={hipX + 10} y={hipY + 6} s={MAX_S * 0.95} />

      {/* Jess and her ring light */}
      <Character id="jess" x={JESS_POS.x} y={JESS_POS.y} scale={JESS_POS.scale} facing={J.facing} pose={J.pose} poseProgress={J.poseProgress}
        expression={J.expression} mouthOpen={mouths.jess} look={J.look} armOverrides={J.arms} animOffset={J.animOffset} shadow />
      <RingLight x={RING.x} y={RING.y} floorY={RING.floorY} frame={frame} recording={recording} tap={tapPulse} glow={1} cone={false} />
    </>
  );
};

export { beatStart };
