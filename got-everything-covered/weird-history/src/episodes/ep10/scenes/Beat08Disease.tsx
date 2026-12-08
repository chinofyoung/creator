import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Gentleman1858 } from "../../../kit/figures/Victorian";
import { VictorianSkyline, WaterGlass } from "../../../kit/figures/StinkProps";
import { BeatProps, ramp, segEndLocal, segLocal, smooth } from "../timeline";
import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
import { PaperSky } from "./parts/London";
import { StinkTrio } from "./parts/Stink";
import { CrossOut, ScribbleRing } from "./parts/Props";

const SKY = 1150;
const STREET = 1330;
const BAD = { x: 470, y: 300 } as const;
const DIRTY = { x: 470, y: 560 } as const;
const GLASS_Y = 1320;

/**
 * Beat 8, disease mentioned once, with no imagery of the sick. "Many feared the smell itself spread disease": a
 * gentleman pinches his nose in the street while stink trios curl round him, under a "BAD AIR?" tag. In the pause, two
 * brick slashes cross the tag out. "The real danger was the dirty water": cut to a big murky glass of Thames water on a
 * mustard sunburst (specks and little comma germs, nothing worse), and on "dirty water" a "DIRTY WATER" tag thumps on
 * and gets a brick ring scribbled round it. This beat has no sfx.
 */
export const Beat08Disease: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const feared = segEndLocal(8, 0);
  const real = segLocal(8, 1); // "The real danger was the dirty water."
  // "dirty" starts after the 4.739–4.807 s gap in 08.wav (silencedetect -35dB:d=0.05): 4.807 − 3.407 s = 42 f into seg 1
  const dirtyAt = real + 42;
  const cross = ramp(f, feared + 2, feared + 14);
  const cut = real - 1;
  const glass = f >= cut;
  const tg = f - cut;
  const glassIn = enter(f, cut, 11, 160);
  const ring = smooth(ramp(f, dirtyAt + 8, dirtyAt + 24));
  const flash = tg >= 0 && tg < 4 ? interpolate(tg, [0, 4], [0.6, 0]) : 0;
  return (
    <Paper>
      {!glass ? (
        <PushIn frame={f} duration={durationInFrames} origin={[420, 1000]}>
          <Layer>
            <HalftoneDefs />
            <SkyDefs />
            <PaperSky y1={SKY} opacity={0.5} />
            <VictorianSkyline x={540} y={SKY} width={1300} />
            <rect x={-20} y={SKY} width={1120} height={800} fill={ink.khaki} stroke={ink.outline} strokeWidth={8} />
            <rect x={-20} y={SKY} width={1120} height={800} fill="url(#ht-navy)" opacity={0.3} />
            <StinkTrio x={150} y={STREET + 10} f={f} scale={0.9} length={760} grow={smooth(ramp(f, 0, 26))} seed={1} fade={80} puffs />
            <StinkTrio x={790} y={STREET + 10} f={f} scale={0.95} length={820} grow={smooth(ramp(f, 8, 34))} seed={4} fade={80} puffs />
            <StinkTrio x={620} y={900} f={f} scale={0.85} length={300} spread={44} rotate={-35} grow={smooth(ramp(f, 20, 46))} seed={6} fade={110} />
            <Gentleman1858 x={440} y={STREET} scale={1.9} facing="right" pose="pinch" />
          </Layer>
        </PushIn>
      ) : (
        <PushIn frame={tg} duration={durationInFrames - cut} origin={[475, 1000]}>
          <Layer>
            <HalftoneDefs />
            <SkyDefs />
            <Sunburst cx={475} cy={1020} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
            <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
            <rect x={-20} y={GLASS_Y - 10} width={1120} height={700} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} />
            <rect x={-20} y={GLASS_Y - 10} width={1120} height={700} fill="url(#ht-navy)" opacity={0.5} />
            <g transform={`translate(475,${GLASS_Y}) scale(${glassIn}) translate(-475,${-GLASS_Y})`}>
              <WaterGlass x={475} y={GLASS_Y} scale={2.8} murk={1} />
              {/* a few slow bubbles rising in the murk */}
              {[0, 1, 2].map((i) => {
                const t = ((tg / 40 + i * 0.37) % 1);
                return <circle key={i} cx={420 + i * 60} cy={GLASS_Y - 60 - t * 380} r={8 + i * 2} fill="none" stroke={ink.outline} strokeWidth={4} opacity={1 - t} />;
              })}
            </g>
          </Layer>
        </PushIn>
      )}
      <Layer>
        <InkedStamp f={f} at={2} text="BAD AIR?" x={BAD.x} y={BAD.y} color={ink.navy} size={84} rotateDeg={-4} plate />
        <CrossOut cx={BAD.x} cy={BAD.y} w={520} h={130} t={cross} />
        <InkedStamp f={f} at={dirtyAt} text="DIRTY WATER" x={DIRTY.x} y={DIRTY.y} color={ink.brick} size={64} rotateDeg={3} plate />
        <ScribbleRing cx={DIRTY.x} cy={DIRTY.y + 4} rx={330} ry={112} t={ring} />
        {flash > 0 && <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} opacity={flash} />}
      </Layer>
    </Paper>
  );
};
