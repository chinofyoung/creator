import React from "react";
import { useCurrentFrame } from "remotion";
import { Character } from "../../characters/Character";
import { Fern } from "../../characters/Fern";
import { Biscuit, BiscuitGlyph } from "../../characters/Biscuit";
import { CoffeeTable, LivingRoomBack, LIVING } from "../../sets/LivingRoom";
import { Pen, PlasticCup, TvRemote, YarnBall } from "../../props/TableItems";
import { colors, displayFont } from "../../theme";
import { CAT, catState, cupAt, FERN_POS, fernState, HELD, jessState, MAX_HOME, maxState, penAt, remoteAt, yarnAt } from "./stage";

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

export const LivingRoomScene: React.FC<{ mouths: { jess: number; max: number; fern: number } }> = ({ mouths }) => {
  const frame = useCurrentFrame();
  const J = jessState(frame);
  const M = maxState(frame);
  const F = fernState(frame);
  const cat = catState(frame);
  const cup = cupAt(frame);
  const pen = penAt(frame);
  const yarn = yarnAt(frame);
  const remote = remoteAt(frame);
  const T = LIVING.TABLE;

  const catProps = {
    expression: cat.expression, look: cat.look, tailSwish: cat.tailSwish, meow: cat.meow, purr: cat.purr,
    wiggle: cat.wiggle, lidOverride: cat.lidOverride, headTilt: cat.headTilt,
  };
  const held = cat.mode === "held" ? (
    <g transform={`translate(${HELD.x} ${HELD.y})`}>
      <BiscuitGlyph pose="held" facing="left" scale={HELD.scale} shadow={false} {...catProps} />
    </g>
  ) : undefined;

  const onTable = (it: { x: number; y: number } | null) => !!it && it.y <= T.surface + 1;

  return (
    <>
      <LivingRoomBack frame={frame} />

      {/* Fern on top of the bookshelf */}
      <Fern x={FERN_POS.x} y={FERN_POS.y} scale={FERN_POS.scale} facing="right" expression={F.expression}
        pose={F.pose} poseProgress={F.poseProgress} yawn={F.yawn} autoYawn={false} asleep={F.asleep}
        mouthOpen={mouths.fern} shadow={false} />
      {F.zzz && <Zzz frame={frame} x={FERN_POS.x + 50} y={FERN_POS.y - 330} />}

      {M.visible && (
        <Character id="max" x={M.x} y={MAX_HOME.y} scale={MAX_HOME.scale} facing="left" pose={M.pose} poseProgress={M.poseProgress}
          expression={M.expression} mouthOpen={mouths.max} look={M.look} armOverrides={M.arms} leanOffset={M.leanOffset} />
      )}

      <Character id="jess" x={J.x} y={J.y} scale={J.scale} facing={J.facing} pose={J.pose} poseProgress={J.poseProgress}
        expression={J.expression} mouthOpen={mouths.jess} look={J.look} armOverrides={J.arms} leanOffset={J.leanOffset}
        chestProp={held} />

      <CoffeeTable />

      {/* things on the table */}
      <svg width={LIVING.W} height={LIVING.H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {remote && <g transform={`translate(${remote.x} ${remote.y}) scale(1.1)`}><TvRemote rot={remote.rot} /></g>}
        {onTable(pen) && pen && <g transform={`translate(${pen.x} ${pen.y}) scale(1.1)`}><Pen rot={pen.rot} /></g>}
        {yarn && <g transform={`translate(${yarn.x} ${yarn.y}) scale(1.1)`}><YarnBall rot={yarn.rot} r={52} strand={110} /></g>}
        {onTable(cup) && cup && <g transform={`translate(${cup.x} ${cup.y}) scale(1.1)`}><PlasticCup rot={cup.rot} /></g>}
      </svg>

      {cat.mode === "table" && (
        <Biscuit x={cat.wx} y={CAT.y} scale={CAT.scale} pose={cat.pose} paw={{ reach: cat.reach, lift: cat.lift }} {...catProps} />
      )}

      {/* falling / fallen things, in front of the table */}
      <svg width={LIVING.W} height={LIVING.H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {!onTable(cup) && cup && <g transform={`translate(${cup.x} ${cup.y}) scale(1.1)`}><PlasticCup rot={cup.rot} /></g>}
        {!onTable(pen) && pen && <g transform={`translate(${pen.x} ${pen.y}) scale(1.1)`}><Pen rot={pen.rot} /></g>}
      </svg>

      {cat.mode === "lift" && <Biscuit x={cat.wx} y={cat.wy} scale={CAT.scale} pose="held" shadow={false} {...catProps} />}
    </>
  );
};
