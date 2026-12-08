import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Sunburst } from "../../../kit/Sunburst";
import { Londoner } from "../../../kit/figures/Londoner";
import { Tag } from "../../kit/Tag";
import { MacGregor, MACGREGOR_GESTURE_HAND } from "../../figures/MacGregor";
import { StJosephFantasy } from "../../figures/Places";
import { Investor } from "../../figures/Regency";
import { starD } from "../../figures/lfShared";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { BigHand } from "../parts/coldParts";
import { Disc, Palm } from "../parts/ch1Land";
import { Wallpaper } from "../parts/ch1Props";
import { CornRow, GoldRiver, Nugget } from "../parts/ch2Land";
import { CallOut, ThoughtCloud } from "../parts/ch2Props";

/** 2.7 he describes his country (a thought-cloud opens); 2.8 the fantasy St Joseph; 2.9 corn and a river of gold. */

const FLOOR = 990;
const MG = { x: 560, s: 1.6 };
const HAND: [number, number] = [MG.x + MACGREGOR_GESTURE_HAND[0] * MG.s, FLOOR + MACGREGOR_GESTURE_HAND[1] * MG.s];
const CLOUD = { x: 1260, y: 330, w: 860, h: 470 };

/** 2.7 "And everywhere he went, he described his country." */
export const B27Describe: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const every = wordAt("2.7", "everywhere");
  const went = wordAt("2.7", "went");
  const desc = wordAt("2.7", "described");
  const cam = camAt(
    [
      [0, { x: 820, y: 580, scale: 1.06 }],
      [desc, { x: 940, y: 520, scale: 1.04 }],
      [108, { x: CLOUD.x, y: CLOUD.y + 10, scale: 1.9 }],
    ],
    f,
    Easing.inOut(Easing.quad),
  );
  const open = lerpF(f, [desc - 8, desc + 16], [0, 1], Easing.out(Easing.back(1.3)));
  const lean = (at: number) => pop(f, at, 10);
  return (
    <Stage cam={cam}>
      <Wallpaper w={1920} h={1080} base={ink.navy2} />
      <rect x={-60} y={FLOOR} width={2040} height={200} fill={ink.navy} stroke={ink.outline} strokeWidth={7} />
      <MacGregor x={MG.x} y={FLOOR} scale={MG.s} outfit="cazique" pose="gesture" facing="right" />
      {[
        { at: every, x: 1150, el: <Londoner x={0} y={0} scale={1.3} variant="man" facing="left" /> },
        { at: every + 10, x: 1430, el: <Investor x={0} y={0} scale={1.3} facing="left" spectacles /> },
        { at: went, x: 1710, el: <Londoner x={0} y={0} scale={1.3} variant="woman" facing="left" /> },
      ].map(({ at, x, el }) => {
        const p = lean(at);
        return p > 0 ? (
          <g key={x} transform={`translate(${x + (1 - p) * 200},${FLOOR}) rotate(${-4 * p})`} opacity={Math.min(1, p * 2)}>
            {el}
          </g>
        ) : null;
      })}
      <ThoughtCloud x={CLOUD.x} y={CLOUD.y} w={CLOUD.w} h={CLOUD.h} open={open} id="lf01-cloud27" tail={[HAND[0] + 30, HAND[1] - 40]}>
        <rect x={-500} y={-300} width={1000} height={600} fill={ink.mustard} />
        <StJosephFantasy x={0} y={236} scale={0.57} shimmer={(f / 120) % 1} />
      </ThoughtCloud>
    </Stage>
  );
};

/** A poster firework: rays burst out from (x,y) starting at `at`. */
const Firework: React.FC<{ x: number; y: number; f: number; at: number; color: string; r?: number }> = ({ x, y, f, at, color, r = 120 }) => {
  const p = (f - at) / 30;
  if (p < 0 || p > 1) return null;
  const rr = r * Easing.out(Easing.cubic)(p);
  return (
    <g transform={`translate(${x},${y})`} opacity={1 - p * p}>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <path key={i} d={`M${Math.cos(a) * rr * 0.5},${Math.sin(a) * rr * 0.5} L${Math.cos(a) * rr},${Math.sin(a) * rr}`} stroke={color} strokeWidth={9} strokeLinecap="round" />;
      })}
      <path d={starD(rr * 0.3, 0.4)} fill={ink.paper} stroke={ink.outline} strokeWidth={3} />
    </g>
  );
};

/** 2.8 "Poyais, he said, had a capital, St Joseph, with broad streets, a cathedral, a bank and an opera house." */
export const B28StJoseph: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const capital = wordAt("2.8", "capital");
  const saint = wordAt("2.8", "Saint");
  const broad = wordAt("2.8", "broad");
  const cath = wordAt("2.8", "cathedral");
  const bank = wordAt("2.8", "bank");
  const opera = wordAt("2.8", "opera");
  const S = 1.26;
  const X = 960;
  const Y = 1084;
  const at = (lx: number, ly: number): [number, number] => [X + lx * S, Y + ly * S];
  const street = at(40, -110);
  const cathP = at(40, -470);
  const bankP = at(560, -280);
  const operaP = at(-560, -330);
  const cam = camAt(
    [
      [0, { x: 960, y: 420, scale: 1.7 }],
      [capital + 8, { x: 960, y: 520, scale: 1.08 }],
      [broad, { x: street[0], y: street[1] - 140, scale: 1.4 }],
      [cath, { x: cathP[0], y: cathP[1] + 60, scale: 1.5 }],
      [bank, { x: bankP[0], y: bankP[1], scale: 1.55 }],
      [opera, { x: operaP[0] + 40, y: operaP[1], scale: 1.55 }],
      [opera + 24, { x: 960, y: 560, scale: 1.04 }],
      [243, { x: 960, y: 550, scale: 1.0 }],
    ],
    f,
  );
  const rise = lerpF(f, [6, capital + 16], [0, 4], Easing.out(Easing.quad));
  const sparkles = Array.from({ length: 16 }, (_, i) => {
    const sx = (i * 241) % 1900;
    const sy = 900 - ((f * (1.2 + (i % 3) * 0.4) + i * 97) % 900);
    return <path key={i} d={starD(10 + (i % 3) * 5, 0.3, 4)} transform={`translate(${sx},${sy}) rotate(${f * 2 + i * 20})`} fill={ink.paper} stroke={ink.outline} strokeWidth={2} opacity={0.85} />;
  });
  return (
    <Stage cam={cam} bg={ink.mustard} overlay={<Tag text="ST JOSEPH (AS PROMISED)" x={560} y={130} enterFrame={saint} />}>
      <rect x={-300} y={-300} width={2520} height={1680} fill={ink.mustard} />
      <StJosephFantasy x={X} y={Y} scale={S} buildings={rise} shimmer={(f / 120) % 1} />
      {/* the promenade in front: paper paving with brick and mustard tiles */}
      <rect x={-300} y={Y} width={2520} height={500} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
      {Array.from({ length: 30 }, (_, i) => (
        <rect key={i} x={-280 + i * 90} y={Y + 30 + (i % 2) * 50} width={44} height={44} fill={i % 3 ? ink.mustard : ink.brick} stroke={ink.outline} strokeWidth={4} transform={`rotate(45 ${-258 + i * 90} ${Y + 52 + (i % 2) * 50})`} />
      ))}
      {sparkles}
      <Firework x={420} y={170} f={f} at={saint} color={ink.brick} />
      <Firework x={1560} y={150} f={f} at={saint + 8} color={ink.navy} />
      <Firework x={cathP[0] + 220} y={cathP[1] - 220} f={f} at={cath} color={ink.paper} r={100} />
      <Firework x={bankP[0] + 160} y={bankP[1] - 260} f={f} at={bank} color={ink.brick} r={100} />
      <Firework x={operaP[0] - 120} y={operaP[1] - 260} f={f} at={opera} color={ink.navy} r={100} />
      {/* doves */}
      {[0, 1, 2].map((i) => {
        const dx = ((f * 3 + i * 300) % 2400) - 240;
        const wing = Math.sin(f / 4 + i) * 16;
        return <path key={i} d={`M${dx - 30},${260 + i * 50 + wing} Q${dx - 14},${246 + i * 50} ${dx},${260 + i * 50} Q${dx + 14},${246 + i * 50} ${dx + 30},${260 + i * 50 + wing}`} stroke={ink.outline} strokeWidth={6} fill="none" strokeLinecap="round" />;
      })}
      <CallOut x={street[0] - 330} y={street[1] + 20} text="BROAD STREETS" p={pop(f, broad, 12)} size={30} to={[street[0] - 80, street[1]]} />
      <CallOut x={cathP[0] - 330} y={cathP[1] - 60} text="CATHEDRAL" p={pop(f, cath, 12)} size={30} to={[cathP[0] - 130, cathP[1]]} />
      <CallOut x={bankP[0]} y={bankP[1] + 240} text="BANK" p={pop(f, bank, 12)} size={30} />
      <CallOut x={operaP[0]} y={operaP[1] + 270} text="OPERA HOUSE" p={pop(f, opera, 12)} size={30} />
    </Stage>
  );
};

/** 2.9 "The soil was so rich it gave three harvests of corn a year. The rivers were full of gold, he said, lying on the riverbed for anyone to pick up." */
export const B29Riches: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const gave = wordAt("2.9", "gave");
  const year = wordAt("2.9", "year");
  const rivers = wordAt("2.9", "rivers");
  const gold = wordAt("2.9", "gold");
  const said = wordAt("2.9", "he", 1);
  const pick = wordAt("2.9", "pick");
  const cam = camAt(
    [
      [0, { x: 960, y: 600, scale: 1.08 }],
      [year + 10, { x: 960, y: 560, scale: 1.0 }],
      [rivers + 14, { x: 960, y: 1480, scale: 0.94 }],
      [gold + 30, { x: 1000, y: 1560, scale: 1.0 }],
      [pick, { x: 1060, y: 1660, scale: 1.1 }],
      [310, { x: 1080, y: 1630, scale: 1.16 }],
    ],
    f,
  );
  // three grow-and-harvest cycles between "gave" and "year"
  const cyc = lerpF(f, [gave - 20, year + 4], [0, 3]);
  const k = Math.min(2, Math.floor(cyc));
  const ph = cyc >= 3 ? 1 : cyc - k;
  const grow = cyc >= 3 ? 1 : ph < 0.7 ? ph / 0.7 : 1 - (ph - 0.7) / 0.3;
  const done = cyc >= 3 ? 3 : k + (ph > 0.85 ? 1 : 0);
  const reach = lerpF(f, [pick - 40, pick - 4], [0, 1], Easing.inOut(Easing.cubic));
  const lift = lerpF(f, [pick + 2, pick + 22], [0, 1], Easing.out(Easing.back(1.4)));
  const hx = 1180;
  const hy = 1770 - lift * 200;
  const from: [number, number] = [hx + 760, hy + 520 - reach * 120];
  return (
    <Stage cam={cam} world={[1920, 2160]} overlay={<Tag text="HE SAID" x={1500} y={150} enterFrame={said} />}>
      <rect x={-300} y={-300} width={2520} height={1300} fill={ink.mustard} />
      <rect x={-300} y={-300} width={2520} height={1300} fill="url(#ht-mustard)" opacity={0.4} />
      <g transform={`rotate(${f * 0.12} 1500 300)`}>
        <Sunburst cx={1500} cy={300} rays={26} color={ink.mustard} altColor={ink.paper} radius={1500} />
      </g>
      <rect x={-300} y={-300} width={2520} height={1300} fill="url(#ht-mustard)" opacity={0.3} />
      <Disc x={1500} y={300} r={110} fill={ink.paper} />
      {/* the one-year strip: a sun runs along it as the three harvests come in */}
      <g transform="translate(960,150)">
        <Plate d="M-420,-34 L420,-34 L420,34 L-420,34Z" fill={ink.paper} w={7} off={3.5} />
        <text x={-390} y={14} fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={4} fill={ink.outline}>
          ONE YEAR
        </text>
        {[0, 1, 2].map((i) =>
          done > i ? (
            <g key={i} transform={`translate(${-20 + i * 130},0) scale(${pop(f, gave - 20 + ((year + 24 - gave) * (i + 0.85)) / 3, 8)})`}>
              <Plate d="M-14,20 Q-18,-30 0,-38 Q18,-30 14,20Z" fill={ink.mustard} w={5} off={2} />
            </g>
          ) : null,
        )}
        <text x={380} y={22} textAnchor="end" fontFamily={titleFont} fontSize={52} fill={ink.brick}>
          ×{done}
        </text>
      </g>
      <Plate d="M-300,560 Q500,500 960,540 T2220,520 L2220,1520 L-300,1520Z" fill={ink.khaki} w={7} off={3.5} ht="ht-mustard" htOpacity={0.5} />
      <CornRow x0={-120} x1={2040} y={680} grow={grow} h={240} sway={f} seed={1} />
      <CornRow x0={-80} x1={2060} y={890} grow={grow} h={320} sway={f + 20} seed={2} />
      <CornRow x0={-140} x1={2060} y={1130} grow={grow} h={400} sway={f + 40} seed={3} />
      {/* the river of gold below */}
      <GoldRiver x0={-300} x1={2220} y0={1450} y1={1950} t={f} nuggets={16 + ramp(f, gold - 10, 24) * 44} />
      {/* gold dust glittering on the riverbed, thickening on "gold" */}
      {Array.from({ length: Math.round(30 + ramp(f, gold - 10, 24) * 90) }, (_, i) => {
        const dx = -280 + ((i * 197) % 2480);
        const dy = 1480 + ((i * 131) % 440);
        return <circle key={i} cx={dx} cy={dy} r={5 + (i % 4) * 2} fill={ink.mustard} opacity={0.75 + 0.25 * Math.sin(f / 6 + i)} />;
      })}
      {[300, 820, 1380, 1760].map((x, i) => (
        <path key={x} d={`M${x - 160},${1560 + i * 90} q80,-14 160,0 t160,0`} stroke={ink.mustard} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />
      ))}
      {/* ripe corn crowding both banks */}
      <CornRow x0={-160} x1={2080} y={1470} grow={1} h={200} sway={f + 60} seed={4} />
      <Plate d="M-300,1950 Q600,1990 960,1960 T2220,1980 L2220,2500 L-300,2500Z" fill={ink.khaki} w={7} off={3.5} ht="ht-khaki" htOpacity={0.6} />
      <CornRow x0={-160} x1={2080} y={2090} grow={1} h={260} sway={f + 80} seed={5} />
      <Palm x={140} y={2040} h={420} lean={70} sway={f / 80} />
      <Palm x={1840} y={2060} h={380} lean={-60} sway={f / 70} s={0.9} />
      {reach > 0 && (
        <g>
          {lift > 0 && <Nugget x={hx - 30} y={hy - 90} r={46} rot={-10} />}
          <BigHand x={hx} y={hy} from={from} cuff={ink.navy2} grip={lift > 0} />
          {lift > 0.6 && <path d={starD(60 * Math.sin(Math.min(1, (lift - 0.6) * 2.5) * Math.PI), 0.22, 4)} transform={`translate(${hx - 10},${hy - 150})`} fill={ink.paper} stroke={ink.outline} strokeWidth={3} />}
        </g>
      )}
    </Stage>
  );
};
