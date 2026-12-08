import React from "react";
import { useCurrentFrame } from "remotion";
import { Character } from "../../characters/Character";
import { SWIM_OUTFITS } from "../../characters/cast";
import { Fern } from "../../characters/Fern";
import { POOL, PoolBack, Splash } from "../../sets/Pool";
import { SideTable, Umbrella } from "../../props/PoolUmbrella";
import { LoungeChair } from "../../props/LoungeChair";
import { BeachBallGlyph } from "../../props/BeachBall";
import { DEFAULT_TOWEL } from "../../props/Swimwear";
import { colors, displayFont } from "../../theme";
import { beatAt } from "./timing";
import {
  BALL, FERN_POS, fernState, jessState, LEAP_AT, LOUNGER, MAX_LEGS, MAX_POS, maxState, TABLE, towelFlight, UMBRELLA, WATER_LINE,
} from "./stage";

const INK = colors.ink;

export const Zzz: React.FC<{ frame: number; x: number; y: number; s?: number }> = ({ frame, x, y, s = 1 }) => (
  <>
    {[0, 1, 2].map((i) => {
      const t = ((frame / 45 + i / 3) % 1 + 1) % 1;
      return (
        <div key={i} style={{
          position: "absolute", left: x + (t * 70 + Math.sin(t * 6) * 10) * s, top: y - t * 150 * s,
          fontFamily: displayFont, fontWeight: 800, fontSize: (34 + t * 26) * s, color: colors.white,
          WebkitTextStroke: `${7 * s}px ${INK}`, paintOrder: "stroke fill", opacity: t < 0.8 ? 1 : (1 - t) / 0.2,
        }}>z</div>
      );
    })}
  </>
);

/** A towel tumbling through the air (world px). */
const FlyingTowel: React.FC<{ x: number; y: number; rot: number }> = ({ x, y, rot }) => (
  <svg width={1} height={1} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
    <g transform={`rotate(${rot})`}>
      <path d="M -80 -40 Q -20 -70 80 -44 Q 96 0 78 42 Q 0 22 -76 44 Q -94 0 -80 -40 Z" fill={DEFAULT_TOWEL.main} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M -50 -52 Q -56 0 -46 36 M -30 -56 Q -36 0 -28 32" fill="none" stroke={DEFAULT_TOWEL.stripe} strokeWidth={9} />
      <path d="M 54 -46 Q 60 0 52 38" fill="none" stroke={DEFAULT_TOWEL.stripe2} strokeWidth={8} />
    </g>
  </svg>
);

export const PoolScene: React.FC<{ mouths: { jess: number; max: number; fern: number } }> = ({ mouths }) => {
  const frame = useCurrentFrame();
  const b = beatAt(frame).n;
  const J = jessState(frame);
  const M = maxState(frame);
  const F = fernState(frame);
  const towel = towelFlight(frame);
  const S = POOL;

  const jess = (
    <Character id="jess" outfit={SWIM_OUTFITS.jess} x={J.x + J.shiver * Math.sin(frame * 2.8) * 5} y={J.y} scale={J.scale} facing={J.facing}
      pose={J.pose} poseProgress={J.poseProgress} expression={J.expression} mouthOpen={mouths.jess} look={J.look}
      armOverrides={J.arms} towel={J.towel} wet={J.wet} legOverrides={J.legs} shadow={!J.inPool} />
  );
  const ball = M.ballHeld ? (
    <g transform={`translate(${-(BALL.r + 8 - M.ballSquash * 14)} -6)`}>
      <BeachBallGlyph r={BALL.r} squash={M.ballSquash} wet frame={frame} spin={-20} />
    </g>
  ) : undefined;

  return (
    <>
      <PoolBack frame={frame} ladder={false} />

      {/* Jess in the pool: clipped at the water line, with a ripple ring */}
      {J.inPool ? (
        <>
          <div style={{ position: "absolute", left: 0, top: 0, width: S.W, height: S.H, clipPath: `inset(0 0 ${S.H - WATER_LINE}px 0)` }}>{jess}</div>
          <svg width={S.W} height={S.H} style={{ position: "absolute", left: 0, top: 0 }}>
            {[0, 1].map((i) => {
              const r = ((frame * 3 + i * 40) % 80) / 80;
              return <ellipse key={i} cx={J.x} cy={WATER_LINE + 4} rx={110 + r * 120} ry={20 + r * 18} fill="none" stroke={colors.white} strokeWidth={7} opacity={1 - r} />;
            })}
            <ellipse cx={J.x} cy={WATER_LINE + 4} rx={104} ry={18} fill="none" stroke={colors.white} strokeWidth={9} />
          </svg>
        </>
      ) : null}
      <Splash x={J.x} y={WATER_LINE + 6} t={frame} s={1.2} dur={26} />
      <Splash x={J.x} y={WATER_LINE + 6} t={frame - LEAP_AT} s={0.9} dur={22} />

      {/* Fern's corner: umbrella shade, little table */}
      <svg width={S.W} height={S.H} style={{ position: "absolute", left: 0, top: 0 }}>
        <ellipse cx={UMBRELLA.x + 110} cy={UMBRELLA.y - 6} rx={300} ry={40} fill={INK} opacity={0.12} />
      </svg>
      <Umbrella x={UMBRELLA.x} y={UMBRELLA.y} h={UMBRELLA.h} w={540} tilt={UMBRELLA.tilt} frame={frame} />
      <SideTable x={TABLE.x} y={TABLE.y} h={TABLE.h} />
      <Fern x={FERN_POS.x} y={FERN_POS.y} scale={FERN_POS.scale} facing={F.facing} expression={F.expression}
        pose={F.pose} poseProgress={F.poseProgress} yawn={F.yawn} autoYawn={false} asleep={F.asleep}
        mouthOpen={mouths.fern} shadow={false} />
      {(b <= 3 || (b === 4 && F.asleep > 0.5)) && <Zzz frame={frame} x={FERN_POS.x + 50} y={FERN_POS.y - 330} />}

      {/* Max lounging on the lounger, ring float around his waist */}
      <LoungeChair x={LOUNGER.x} y={LOUNGER.y} back="right" layer="back" />
      <Character id="max" outfit={SWIM_OUTFITS.max} x={MAX_POS.x + M.shiverX} y={MAX_POS.y} scale={MAX_POS.scale} facing="left"
        pose={M.pose} poseProgress={M.poseProgress} expression={M.expression} mouthOpen={mouths.max} look={M.look}
        armOverrides={M.arms} sunglasses={M.sunglasses} ringFloat legOverrides={MAX_LEGS} frontHandProp={ball} shadow={false} />
      <LoungeChair x={LOUNGER.x} y={LOUNGER.y} back="right" layer="front" />

      {!J.inPool && jess}

      {towel && <FlyingTowel x={towel.x} y={towel.y} rot={towel.rot} />}
      {M.ballFly && (
        <svg width={1} height={1} style={{ position: "absolute", left: M.ballFly.x, top: M.ballFly.y, overflow: "visible" }}>
          <g transform={`scale(${1.62 * 1.1})`}>
            <BeachBallGlyph r={BALL.r} spin={M.ballFly.spin} squash={M.ballFly.squash} wet frame={frame} />
          </g>
        </svg>
      )}
    </>
  );
};
