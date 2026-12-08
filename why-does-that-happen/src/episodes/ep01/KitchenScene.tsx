import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Character } from "../../characters/Character";
import { Fern } from "../../characters/Fern";
import { KitchenBack, KitchenCounter, KITCHEN } from "../../sets/Kitchen";
import { OnionGlyph, OnionSlice } from "../../props/Onion";
import { KnifeGlyph } from "../../props/Knife";
import { ShieldGlyph } from "../../props/Shield";
import { GasCloud } from "../../props/GasCloud";
import { Burst } from "../../components/Burst";
import { colors, displayFont } from "../../theme";
import { beatAt, beatStart, FPS } from "./timing";
import { CHOP_HITS, fernState, FERN_POS, jessState, maxState, ONION_POS } from "./stage";

const clampI = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Zzz: React.FC<{ frame: number; x: number; y: number }> = ({ frame, x, y }) => (
  <>
    {[0, 1, 2].map((i) => {
      const t = ((frame / 45 + i / 3) % 1 + 1) % 1;
      return (
        <div key={i} style={{
          position: "absolute", left: x + t * 70 + Math.sin(t * 6) * 10, top: y - t * 150,
          fontFamily: displayFont, fontWeight: 800, fontSize: 34 + t * 26, color: colors.white,
          WebkitTextStroke: `7px ${colors.ink}`, paintOrder: "stroke fill", opacity: t < 0.8 ? 1 : (1 - t) / 0.2,
        }}>z</div>
      );
    })}
  </>
);

/** Things on the counter (in front of the counter layer): onion, slices, resting knife, shield. */
const CounterProps: React.FC<{ frame: number }> = ({ frame }) => {
  const b = beatAt(frame).n;
  const s13 = beatStart(13);
  const onionGone = frame >= s13 + 12;
  const knifeOnBoard = b >= 3;
  const shieldT = frame - (beatStart(11) + 8);
  const shieldS = b === 11 ? interpolate(shieldT, [0, 4, 8], [0, 1.25, 1], clampI) : 0;
  return (
    <svg width={KITCHEN.W} height={KITCHEN.H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {/* chopped slices on the board */}
      {[[300, 1318, -10], [344, 1324, 14], [392, 1316, -4], [430, 1326, 20], [470, 1318, -16], [512, 1326, 8]].map(([x, y, r], i) => (
        <OnionSlice key={i} x={x} y={y} rot={r} s={1.15} />
      ))}
      {knifeOnBoard && (
        <g transform="translate(330 1290) rotate(-4) scale(0.95)">
          <KnifeGlyph />
        </g>
      )}
      {!onionGone && (
        <g transform={`translate(${ONION_POS.x} ${ONION_POS.y}) scale(0.95)`}>
          <OnionGlyph variant="half" face={b === 11 ? "brave" : "none"} frame={frame} />
          {shieldS > 0 && (
            <g transform={`translate(-58 -42) scale(${shieldS * 1.15}) rotate(-8)`}>
              <ShieldGlyph glint={interpolate(shieldT, [8, 14, 20], [0, 1, 0], clampI)} />
            </g>
          )}
          {/* tiny arm holding the shield */}
          {shieldS > 0 && <path d="M -40 -40 Q -52 -44 -56 -40" fill="none" stroke={colors.ink} strokeWidth={5} strokeLinecap="round" />}
        </g>
      )}
    </svg>
  );
};

/** Onion flying from the board into the fridge (beat 13). */
const FlyingOnion: React.FC<{ frame: number }> = ({ frame }) => {
  const s = beatStart(13);
  const t = (frame - (s + 12)) / 22;
  if (t < 0 || t > 1) return null;
  const x0 = ONION_POS.x, y0 = ONION_POS.y;
  const x1 = KITCHEN.FRIDGE.x + 150, y1 = KITCHEN.FRIDGE.y + 230;
  const x = x0 + (x1 - x0) * t;
  const y = y0 + (y1 - y0) * t - Math.sin(Math.PI * t) * 380;
  const sc = 0.95 - t * 0.25;
  return (
    <svg width={KITCHEN.W} height={KITCHEN.H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {/* motion streaks */}
      {[0.08, 0.16].map((d) => {
        const td = Math.max(0, t - d);
        const xs = x0 + (x1 - x0) * td;
        const ys = y0 + (y1 - y0) * td - Math.sin(Math.PI * td) * 380;
        return <path key={d} d={`M ${xs} ${ys - 50} L ${x} ${y - 50}`} stroke={colors.white} strokeWidth={14 - d * 40} strokeLinecap="round" opacity={0.8} />;
      })}
      <g transform={`translate(${x} ${y}) rotate(${-t * 300} 0 -55) scale(${sc})`}>
        <OnionGlyph variant="half" face="worried" frame={frame} frost={t > 0.7 ? (t - 0.7) / 0.3 : 0} />
      </g>
    </svg>
  );
};

export const KitchenScene: React.FC<{ mouths: { jess: number; max: number; fern: number } }> = ({ mouths }) => {
  const frame = useCurrentFrame();
  const b = beatAt(frame).n;
  const J = jessState(frame);
  const M = maxState(frame);
  const F = fernState(frame);
  const s13 = beatStart(13);
  const fridgeDoor = interpolate(frame, [s13 + 9, s13 + 16, s13 + 36, s13 + 44], [0, 1, 1, 0], clampI);

  // Jess's chopping arm (beat 1): raise/lower the knife hand on each chop hit.
  const chopArm = J.holdingKnife
    ? { front: { shoulder: 70 + (1 - J.chop) * 15, elbow: -150 - (1 - J.chop) * 25, fore: 1, upper: 1, hand: "mitt" as const } }
    : undefined;
  const knifeInHand = J.holdingKnife ? (
    <g transform="rotate(20) translate(-6 0)">
      <KnifeGlyph />
    </g>
  ) : undefined;

  // Gas (beat 7): onion -> Jess's eyes.
  const s7 = beatStart(7);
  const gasP = interpolate(frame, [s7 + 6, s7 + 96], [0, 1], clampI);
  const gasFade = interpolate(frame, [beatStart(8) + 10, beatStart(8) + 40], [1, 0], clampI);

  return (
    <>
      <KitchenBack fridgeTopDoor={fridgeDoor} fridgeGlow={fridgeDoor} />
      <Fern x={FERN_POS.x} y={FERN_POS.y} scale={FERN_POS.scale} facing={F.facing} expression={F.expression}
        pose={F.pose} poseProgress={F.poseProgress} yawn={F.yawn} autoYawn={false} asleep={F.asleep}
        mouthOpen={mouths.fern} shadow={false} />
      {b <= 3 && <Zzz frame={frame} x={FERN_POS.x + 70} y={FERN_POS.y - 220} />}
      <Character id="jess" x={J.x} y={J.y} scale={J.scale} facing="right" pose={J.pose} poseProgress={J.poseProgress}
        expression={J.expression} mouthOpen={mouths.jess} tears={J.tears} tearSquirt={J.tearSquirt} look={J.look}
        armOverrides={chopArm} frontHandProp={knifeInHand} animOffset={J.animOffset} shadow={false} />
      <div style={{ position: "absolute", left: 0, top: 0, width: KITCHEN.W, height: KITCHEN.H, transformOrigin: `${M.x}px ${M.y}px`, transform: `rotate(${M.lean}deg)` }}>
        <Character id="max" x={M.x} y={M.y} scale={M.scale} facing="left" pose={M.pose} poseProgress={M.poseProgress}
          expression={M.expression} mouthOpen={mouths.max} sunglasses={M.sunglasses} goggles={M.goggles} look={M.look} shadow={false} />
      </div>
      <KitchenCounter />
      <CounterProps frame={frame} />
      {b === 7 || b === 8 ? (
        <GasCloud from={{ x: ONION_POS.x - 10, y: ONION_POS.y - 110 }} to={{ x: J.x + 40, y: 975 }} progress={gasP} frame={frame}
          sting={interpolate(gasP, [0.88, 1], [0, 1], clampI) * gasFade} opacity={gasFade} />
      ) : null}
      <FlyingOnion frame={frame} />
      {b === 1 &&
        CHOP_HITS.filter((_, i) => i % 3 === 0).map((c, i) => (
          <Burst key={c} text="CHOP!" t={frame - c} dur={11} x={[615, 570, 640][i]} y={[1125, 1085, 1110][i]} rotate={[-10, 8, -4][i]} size={58} />
        ))}
      {b === 1 && frame >= Math.round(0.8 * FPS) && (
        <Burst text="sniff!" t={frame - Math.round(0.8 * FPS)} dur={22} x={235} y={800} rotate={-12} size={48} color={colors.skyLight} star={false} />
      )}
    </>
  );
};
