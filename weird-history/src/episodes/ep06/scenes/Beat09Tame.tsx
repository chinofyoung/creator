import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Berthier } from "../../../kit/figures/Berthier";
import { Napoleon } from "../../../kit/figures/Napoleon";
import { Farmer, FARMER_CRATE_AT, RabbitCrate } from "../../../kit/figures/HuntProps";
import { Rabbit } from "../../../kit/figures/Rabbit";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Plain } from "../../ep05/scenes/parts/Italy";
import { Carrot, CardTab, Coin, FlashCard, ThoughtBubble } from "./parts/Flashback";
import { Treeline, Tufts } from "./parts/Meadow";

/** Both cards share one frame: x, y, w, h. The card's ground line and horizon. */
const CARD = { x: 70, y: 330, w: 860, h: 880 };
const GROUND = 1150;
const HORIZON = 900;
const FARMER: [number, number] = [250, 2.0];
const BERTHIER: [number, number] = [750, 2.0];
const CRATE_S = 0.52 * FARMER[1];
const CRATE_TO: [number, number] = [500, GROUND + 8];
/** Card 2's hopeful audience: [x, scale, tint, hop offset]. The thinker is the first. */
const AUDIENCE: [number, number, "khaki" | "paper", number][] = [
  [630, 1.7, "paper", 0],
  [790, 1.4, "khaki", 9],
  [900, 1.25, "khaki", 4],
  [730, 1.1, "paper", 14],
  [860, 1.0, "khaki", 20],
];

/** The card's meadow: a pale horizon band and the khaki ground. */
const CardMeadow: React.FC<{ seed: number }> = ({ seed }) => (
  <g>
    <rect x={CARD.x} y={HORIZON - 260} width={CARD.w} height={260} fill="url(#ht-mustard)" opacity={0.35} />
    <Treeline y={HORIZON + 2} seed={seed} size={30} x0={CARD.x} x1={CARD.x + CARD.w + 40} />
    <Plain y={HORIZON} seed={seed + 1} />
    <Tufts y0={HORIZON + 20} y1={CARD.y + CARD.h} n={18} seed={seed + 2} />
  </g>
);

/** A paper tag tied to the crate reading "TAME". */
const TameTag: React.FC<{ x: number; y: number; swing: number }> = ({ x, y, swing }) => (
  <g transform={`translate(${x},${y}) rotate(${swing})`}>
    <path d="M0,0 L0,26" stroke={ink.outline} strokeWidth={4} />
    <path d="M-52,26 L44,26 L60,50 L44,74 L-52,74Z" fill={ink.outline} transform="translate(5,6)" />
    <path d="M-52,26 L44,26 L60,50 L44,74 L-52,74Z" fill={ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={46} cy={50} r={5} fill={ink.outline} />
    <text x={-4} y={64} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={3} fill={ink.brick}>
      TAME
    </text>
  </g>
);

/**
 * Beat 9, a flashback card. "The problem?" The card drops in. "Berthier had bought tame rabbits from
 * farmers." A beaming farmer holds out a crate; Berthier pays (coins arc over), the crate changes
 * hands, a "TAME" tag swinging off it, and it opens on a fluffy paper rabbit who hops out and sits.
 * On the ding ("They thought Napoleon had food.") a second card slides in: Napoleon, hand in his coat
 * (surely hiding a snack), and a ring of hopeful rabbits; the nearest one thinks of a carrot.
 */
export const Beat09Tame: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const bought = segLocal(9, 1); // "Berthier had bought tame rabbits from farmers."
  const food = sfxLocal(9, "ding", 132); // "They thought Napoleon had food."
  const cardIn = interpolate(enter(f, 0, 13, 150), [0, 1], [-1400, 0]);
  const swap = smooth(ramp(f, food - 8, food + 4));
  // the trade: coins arc from Berthier to the farmer, then the crate goes the other way
  const coinT = (i: number) => ramp(f, bought + 8 + i * 5, bought + 24 + i * 5);
  const handAt = bought + 36;
  const crateT = smooth(ramp(f, handAt, handAt + 16));
  const fromCrate: [number, number] = [FARMER[0] + FARMER_CRATE_AT[0] * FARMER[1], GROUND + FARMER_CRATE_AT[1] * FARMER[1]];
  const cx = fromCrate[0] + (CRATE_TO[0] - fromCrate[0]) * crateT;
  const cy = fromCrate[1] + (CRATE_TO[1] - fromCrate[1]) * crateT - Math.sin(crateT * Math.PI) * 60;
  const open = smooth(ramp(f, handAt + 22, handAt + 32)) * 0.85;
  const hopOut = ramp(f, handAt + 34, handAt + 46);
  const swing = Math.sin(f / 6) * 8 * (crateT > 0 && crateT < 1 ? 2 : 1);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[500, 800]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={1920} fill={ink.navy} />
          <g opacity={0.5}>
            <Sunburst cx={500} cy={780} rays={22} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f, -1)} />
          </g>
          {/* card 1: the purchase */}
          {swap < 1 && (
            <g transform={`translate(${-1250 * swap},${cardIn})`}>
              <FlashCard id="ep06-b9-card1" {...CARD} rotateDeg={-2}>
                <CardMeadow seed={91} />
                <Berthier x={BERTHIER[0]} y={GROUND} scale={BERTHIER[1]} facing="left" pose="tick" phase={(f / 14) % 1} ticks={Math.min(5, Math.floor(ramp(f, handAt, handAt + 50) * 3) + 1)} />
                <Farmer x={FARMER[0]} y={GROUND} scale={FARMER[1]} facing="right" carrying={crateT === 0} />
                {[0, 1, 2].map((i) => {
                  const t = coinT(i);
                  if (t <= 0 || t >= 1) return null;
                  const x = 680 + (390 - 680) * t;
                  const y = 820 + (880 - 820) * t - Math.sin(t * Math.PI) * 170;
                  return <Coin key={i} x={x} y={y} r={20} spin={t * 2} />;
                })}
                {crateT > 0 && (
                  <g>
                    <RabbitCrate x={cx} y={cy} scale={CRATE_S} open={open} />
                    <TameTag x={cx - 70 * CRATE_S} y={cy - 150 * CRATE_S} swing={swing} />
                  </g>
                )}
                {hopOut > 0 && (
                  <Rabbit
                    x={CRATE_TO[0] + 60 + hopOut * 110}
                    y={GROUND + 30 - Math.sin(hopOut * Math.PI) * 50}
                    scale={1.15}
                    facing="right"
                    pose={hopOut < 1 ? "hop" : "sit"}
                    phase={hopOut < 1 ? 0.2 + hopOut * 0.6 : (f / 26) % 1}
                    tint="paper"
                  />
                )}
              </FlashCard>
              <CardTab x={CARD.x + 40} y={CARD.y - 4} text="FLASHBACK" />
            </g>
          )}
          {/* card 2: what the rabbits thought */}
          {swap > 0 && (
            <g transform={`translate(${1250 * (1 - swap)},0)`}>
              <FlashCard id="ep06-b9-card2" {...CARD} rotateDeg={2}>
                <CardMeadow seed={95} />
                <Napoleon x={300} y={GROUND} scale={2.0} facing="right" pose="handInCoat" expression="shocked" />
                {AUDIENCE.slice()
                  .reverse()
                  .map(([x, s, tint, off], i) => {
                    const hop = Math.max(0, Math.sin(((f + off) / 16) * Math.PI));
                    const y = GROUND + 30 - (s < 1.2 ? 50 : 0) - (i < 4 ? hop * 18 : 0);
                    return <Rabbit key={x} x={x} y={y} scale={s} facing="left" pose="sit" phase={((f + off * 3) / 24) % 1} tint={tint} />;
                  })}
              </FlashCard>
              <ThoughtBubble f={f} at={food} x={750} y={640} r={140} tx={590} ty={1000}>
                <Carrot x={750} y={642} scale={1.05} rotateDeg={-30} />
              </ThoughtBubble>
            </g>
          )}
        </Layer>
      </PushIn>
    </Paper>
  );
};
