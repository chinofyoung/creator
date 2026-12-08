import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { Sunburst } from "../../../kit/Sunburst";
import { titleFont, bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { JungleLayer } from "../../../kit/figures/JungleProps";
import { ExtrudedText } from "../../kit/Extruded";
import { Tag } from "../../kit/Tag";
import { Banknote, Bond, PoyaisFlag } from "../../figures/Poyais";
import { Guidebook } from "../../figures/PoyaisDocs";
import { BlackRiverJungle } from "../../figures/Places";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { Gulls } from "../parts/coldParts";
import { Glint } from "../parts/ch2Props";
import { PoyaisMap } from "../parts/PoyaisMap";
import { Palm } from "../parts/ch1Land";
import { MangroveFront } from "../parts/ch2Land";
import { VerdictStamp } from "../parts/ch4Paris";

/** 4.10 the whole country as a poster; 4.11 the real coast at sunset, unchanged. */

/** A patent-medicine bottle: the "ordinary" fake product, before the scale of Poyais takes over. */
const Tonic: React.FC<{ x: number; y: number; s: number; rot: number }> = ({ x, y, s, rot }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <Plate d="M-30,-250 L30,-250 L30,-170 Q90,-150 95,-80 L95,190 Q95,220 65,220 L-65,220 Q-95,220 -95,190 L-95,-80 Q-90,-150 -30,-170Z" fill={ink.navy2} w={8} off={6} ht="ht-navy" htOpacity={0.5} />
    <Plate d="M-36,-300 L36,-300 L36,-250 L-36,-250Z" fill={ink.khaki} w={7} off={3} />
    <Plate d="M-80,-40 L80,-40 L80,130 L-80,130Z" fill={ink.paper} w={6} off={0} />
    <text x={0} y={20} textAnchor="middle" fontFamily={titleFont} fontSize={40} letterSpacing={3} fill={ink.brick}>
      TONIC
    </text>
    <text x={0} y={70} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={18} letterSpacing={2} fill={ink.outline}>
      CURES ALL
    </text>
    <path d="M-60,-120 Q-70,0 -62,150" stroke={ink.paper} strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.35} />
  </g>
);

/** Scale `node` up from (x,y) with a pop starting at `at` (nothing before). */
const PopIn: React.FC<{ f: number; at: number; x: number; y: number; children: React.ReactNode }> = ({ f, at, x, y, children }) => {
  const s = f > at ? pop(f, at, 12) : 0;
  if (s <= 0.01) return null;
  return <g transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>{children}</g>;
};

/** 4.10 "He didn't just sell people a fake product. He sold them a whole country: its money, its maps, its government, and its future." */
export const B410Poster: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const fake = wordAt("4.10", "fake");
  const sold = wordAt("4.10", "sold");
  const whole = wordAt("4.10", "whole");
  const country = wordAt("4.10", "country");
  const money = wordAt("4.10", "money");
  const maps = wordAt("4.10", "maps");
  const gov = wordAt("4.10", "government");
  const future = wordAt("4.10", "future");
  const cam = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.45 }],
      [sold - 4, { x: 960, y: 530, scale: 1.38 }],
      [whole + 16, { x: 960, y: 540, scale: 1.0 }],
      [277, { x: 960, y: 544, scale: 1.02 }],
    ],
    f,
  );
  // the tonic zips away up and out when the real product arrives
  const zip = ramp(f, sold - 2, 12, Easing.in(Easing.cubic));
  const burst = ramp(f, sold - 6, 16);
  const open = ramp(f, future + 2, 22, Easing.inOut(Easing.cubic));
  const flare = ramp(f, future, 30, Easing.out(Easing.cubic));
  return (
    <Stage cam={cam} bg={ink.paper}>
      {/* plain backdrop for the tonic, then the poster's sunburst */}
      <rect x={-200} y={-200} width={2320} height={1480} fill={ink.khaki} />
      <rect x={-200} y={-200} width={2320} height={1480} fill="url(#ht-khaki)" opacity={0.5} />
      <g opacity={burst}>
        <Sunburst cx={960} cy={600} rays={28} color={ink.brick} altColor={ink.mustard} rotateDeg={f * 0.08} radius={1500 * (0.4 + 0.6 * burst)} />
        <rect x={-200} y={-200} width={2320} height={1480} fill="url(#ht-brick)" opacity={0.25} />
      </g>
      {zip < 1 && (
        <g>
          <Tonic x={960} y={560 - zip * 1100} s={1} rot={-4 + zip * 40} />
          {zip <= 0 && <VerdictStamp x={1010} y={600} text="FAKE" f={f} at={fake} size={70} rot={-12} />}
        </g>
      )}
      {/* the poster: title, then the country piece by piece */}
      <PopIn f={f} at={whole - 2} x={960} y={190}>
        <ExtrudedText text="POYAIS" x={960} y={240} size={170} len={640} fill={ink.mustard} />
      </PopIn>
      <PopIn f={f} at={country - 2} x={960} y={300}>
        <Plate d="M690,272 L1230,272 L1210,312 L1230,352 L690,352 L710,312Z" fill={ink.navy} w={7} off={4} />
        <text x={960} y={327} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={8} fill={ink.paper}>
          A WHOLE COUNTRY
        </text>
      </PopIn>
      <PopIn f={f} at={country + 4} x={1560} y={560}>
        <PoyaisFlag x={1560} y={700} scale={1.05} wave={(f / 50) % 1} />
      </PopIn>
      <PopIn f={f} at={money - 2} x={470} y={860}>
        <Banknote x={470} y={860} scale={0.85} rot={-7} />
      </PopIn>
      <Glint x={640} y={780} f={f} at={money + 4} r={36} />
      <PopIn f={f} at={maps - 2} x={1540} y={820}>
        <PoyaisMap x={1290} y={640} scale={0.62} rot={4} />
      </PopIn>
      <PopIn f={f} at={gov - 2} x={340} y={470}>
        <Bond x={340} y={470} scale={0.7} rot={-6} />
      </PopIn>
      <Glint x={420} y={330} f={f} at={gov + 4} r={36} />
      {/* the future: the guidebook opens at the centre with a flare */}
      {flare > 0 && <Sunburst cx={960} cy={680} rays={16} color={ink.paper} altColor={ink.mustard} rotateDeg={-f * 0.3} radius={270 * flare} />}
      <PopIn f={f} at={future - 4} x={960} y={660}>
        <Guidebook x={960} y={680} scale={0.85} open={open} />
      </PopIn>
      <Glint x={1110} y={500} f={f} at={future + 14} r={44} />
      {/* poster border */}
      <g opacity={burst}>
        <rect x={30} y={30} width={1860} height={1020} fill="none" stroke={ink.outline} strokeWidth={14} />
        <rect x={50} y={50} width={1820} height={980} fill="none" stroke={ink.paper} strokeWidth={5} />
      </g>
    </Stage>
  );
};

/** 4.11 "And the land itself? It's still there, on the coast of Honduras. Jungle, river and sea, exactly as it always was." */
export const B411Coast: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const honduras = wordAt("4.11", "Honduras");
  const jungle = wordAt("4.11", "Jungle");
  const river = wordAt("4.11", "river");
  const sea = wordAt("4.11", "sea");
  const cam = camAt(
    [
      [0, { x: 820, y: 700, scale: 1.45 }],
      [honduras, { x: 880, y: 640, scale: 1.3 }],
      [sea + 10, { x: 950, y: 560, scale: 1.08 }],
      [284, { x: 960, y: 540, scale: 1.0 }],
    ],
    f,
    Easing.inOut(Easing.sin),
  );
  return (
    <Stage cam={cam} overlay={<Tag text="BLACK RIVER, HONDURAS" x={1380} y={150} enterFrame={honduras} />}>
      <BlackRiverJungle width={1920} height={1080} sunset huts={false} mosquitoes={false} pan={f * 0.3} t={(f / 90) % 1} />
      <Gulls x={300 + f * 1.2} y={240} t={f} />
      {/* dress the open beach: palms, and jungle creeping down to the sand */}
      <Palm x={180} y={760} h={430} lean={50} sway={f / 70} s={1} />
      <Palm x={430} y={800} h={340} lean={-40} sway={f / 80 + 1} s={0.9} />
      <JungleLayer x={420} y={1130} width={1100} depth={0.8} sway={f / 90} scale={0.75} seed={31} />
      <Glint x={300} y={560} f={f} at={jungle} r={40} />
      <Glint x={1290} y={760} f={f} at={river} r={40} />
      <Glint x={900} y={440} f={f} at={sea} r={40} />
      <MangroveFront x0={-160} x1={360} y={1100} sway={f} seed={7} />
      <MangroveFront x0={1640} x1={2100} y={1100} sway={f} seed={9} />
    </Stage>
  );
};
