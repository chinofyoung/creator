import React from "react";
import { useCurrentFrame } from "remotion";
import { Character } from "../../characters/Character";
import { Fern } from "../../characters/Fern";
import { ParkBack } from "../../sets/Park";
import { IceCreamTruckGlyph } from "../../props/IceCreamTruck";
import { MilkshakeGlyph } from "../../props/Milkshake";
import { WagonBack, WagonFront } from "../../props/Wagon";
import { colors, displayFont } from "../../theme";
import { beatAt } from "./timing";
import { FERN_POS, fernState, JESS_POS, jessState, MAX_POS, maxState, TRUCK, truckState, WAGON } from "./stage";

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

export const ParkScene: React.FC<{ mouths: { jess: number; max: number; fern: number } }> = ({ mouths }) => {
  const frame = useCurrentFrame();
  const b = beatAt(frame).n;
  const J = jessState(frame);
  const M = maxState(frame);
  const F = fernState(frame);
  const T = truckState(frame);

  const shiverX = M.shiver * Math.sin(frame * 2.6) * 5;
  const shake = M.shake ? (
    <MilkshakeGlyph level={M.level} strawTip={M.strawTip} sucking={M.sucking} frame={frame} s={0.85} id="max-shake" />
  ) : undefined;

  return (
    <>
      <ParkBack frame={frame} />

      {/* the ice cream truck pulls up on the path behind Max */}
      <svg width={1} height={1} style={{ position: "absolute", left: TRUCK.x + T.dx, top: TRUCK.y, overflow: "visible" }}>
        <g transform={`scale(${TRUCK.s})`}>
          <IceCreamTruckGlyph frame={frame} driven={T.driven} bounce={T.bounce} awning={T.awning} notes={T.notes}
            counter={T.shakeOnCounter > 0 ? (
              <g transform={`translate(0 -64) scale(${0.55 * T.shakeOnCounter})`}>
                <MilkshakeGlyph level={0.92} frame={frame} id="counter-shake" />
              </g>
            ) : undefined} />
        </g>
      </svg>

      {/* Fern rides in the wagon */}
      <WagonBack x={WAGON.x} y={WAGON.y} s={WAGON.s} />
      <Fern x={FERN_POS.x} y={FERN_POS.y} scale={FERN_POS.scale} facing={F.facing} expression={F.expression}
        pose={F.pose} poseProgress={F.poseProgress} yawn={F.yawn} autoYawn={false} asleep={F.asleep}
        mouthOpen={mouths.fern} shadow={false} />
      <WagonFront x={WAGON.x} y={WAGON.y} s={WAGON.s} />
      {b <= 4 && <Zzz frame={frame} x={FERN_POS.x + 40} y={FERN_POS.y - 300} />}

      <Character id="jess" x={JESS_POS.x} y={JESS_POS.y} scale={JESS_POS.scale} facing={J.facing} pose={J.pose} poseProgress={J.poseProgress}
        expression={J.expression} mouthOpen={mouths.jess} look={J.look} armOverrides={J.arms} shadow />

      <Character id="max" x={MAX_POS.x + M.dx + shiverX} y={MAX_POS.y} scale={MAX_POS.scale} facing={M.facing} pose={M.pose} poseProgress={M.poseProgress}
        expression={M.expression} mouthOpen={mouths.max} look={M.look} armOverrides={M.arms} sunglasses={M.sunglasses}
        backHandProp={shake} frost={M.frost} frostMelt={M.frostMelt} shadow />
    </>
  );
};
