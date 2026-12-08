import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { Reader1835 } from "../../figures/MoonHoaxPeople";
import { CelestialBook, SunPage } from "../../figures/NewsProps";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { NightSky } from "../parts/nightParts";
import { NavyBoard, Orrery, ORRERY_N, QuestionPlate } from "../parts/ch3Parts";

/** 3.5 why people believed it: a page full of figures, technical terms and real names; 3.6 Thomas Dick's inhabited planets. */

/** A pinned paper callout card with a leader line to (tx, ty); pops at p. */
const Note: React.FC<{ x: number; y: number; tx: number; ty: number; text: string; p: number; tone?: string }> = ({ x, y, tx, ty, text, p, tone = ink.paper }) => {
  if (p <= 0) return null;
  const hw = text.length * 11 + 30;
  return (
    <g opacity={Math.min(1, p * 1.5)}>
      <path d={`M${x},${y} L${tx},${ty}`} stroke={ink.mustard} strokeWidth={6} strokeDasharray="14 8" />
      <circle cx={tx} cy={ty} r={9} fill={ink.mustard} stroke={ink.outline} strokeWidth={3} />
      <g transform={`translate(${x},${y}) scale(${p})`}>
        <Plate d={`M${-hw},-36 L${hw},-36 L${hw},36 L${-hw},36Z`} fill={tone} w={5} off={4} ht="ht-khaki" htOpacity={0.15} />
        <text x={0} y={12} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={1.5} fill={ink.outline}>
          {text}
        </text>
      </g>
    </g>
  );
};

/** 3.5 "Why did so many people believe it? Partly because it sounded like real science. It was full of measurements, technical details and real scientists' names." */
export const B35Science: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const believe = wordAt("3.5", "believe");
  const partly = wordAt("3.5", "Partly");
  const meas = wordAt("3.5", "measurements");
  const tech = wordAt("3.5", "technical");
  const names = wordAt("3.5", "names");
  const real2 = wordAt("3.5", "real", 2);
  // The page: day 1, at (PX, PY) scale PS. Local subhead line 1 sits at y ≈ -32.
  const PX = 1800;
  const PY = 560;
  const PS = 0.95;
  const cam = camAt(
    [
      [0, { x: 560, y: 560, scale: 1.1 }],
      [partly - 10, { x: 600, y: 560, scale: 1.04 }],
      [partly + 26, { x: 1800, y: 560, scale: 1.0 }],
      [meas - 4, { x: 1780, y: 600, scale: 1.14 }],
      [tech + 4, { x: 2080, y: 560, scale: 1.0 }],
      [328, { x: 2110, y: 540, scale: 1.04 }],
    ],
    f,
  );
  const hl = lerpF(f, [meas - 4, tech - 4], [0, 1]);
  const swipe = ramp(f, real2 - 4, 14);
  const subY = PY - 32 * PS;
  return (
    <Stage cam={cam} world={[2800, 1080]} bg={ink.navy}>
      <NavyBoard w={2800} h={1080} />
      <Reader1835 x={600} y={1040} scale={2.1} variant="man" pose="read" tint="brick" facing="right" />
      <QuestionPlate x={330} y={300} p={pop(f, believe - 8, 12)} rot={-6} s={0.95} />
      <SunPage x={PX} y={PY} scale={PS} day={1} highlight={hl} rot={0} />
      {/* the real name in the subhead, swiped in mustard */}
      {swipe > 0 && <rect x={PX - 280 * PS} y={subY - 18 * PS} width={560 * PS * swipe} height={26 * PS} fill={ink.mustard} opacity={0.5} />}
      <Note x={2400} y={300} tx={PX + 150} ty={PY + 120} text="HYDRO-OXYGEN MICROSCOPE" p={pop(f, tech - 4, 12)} />
      <Note x={2400} y={560} tx={PX + 220} ty={subY} text="SIR JOHN HERSCHEL" p={pop(f, real2 - 2, 12)} tone={ink.mustard} />
      <Note x={2400} y={820} tx={PX + 120} ty={PY + 300} text="SIR DAVID BREWSTER" p={pop(f, names - 8, 12)} tone={ink.mustard} />
    </Stage>
  );
};

/** 3.6 "...some respected writers of the time really did believe other worlds were inhabited. The Scottish author Thomas Dick, a bestseller on both sides of the Atlantic, argued that every planet was." */
export const B36Dick: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const inhabited = wordAt("3.6", "inhabited");
  const scottish = wordAt("3.6", "Scottish");
  const thomas = wordAt("3.6", "Thomas");
  const best = wordAt("3.6", "bestseller");
  const atlantic = wordAt("3.6", "Atlantic");
  const argued = wordAt("3.6", "argued");
  const every = wordAt("3.6", "every");
  const OX = 1260;
  const OY = 470;
  // two worlds light on "inhabited"; the rest on "every planet"
  const lit = Array.from({ length: ORRERY_N }, (_, i) =>
    i === 2 || i === 4 ? ramp(f, inhabited - 10 + (i === 4 ? 8 : 0), 14) : ramp(f, every - 8 + i * 5, 12),
  );
  const book = lerpF(f, [scottish - 14, scottish + 6], [0, 1], Easing.out(Easing.back(1.3)));
  const cam = camAt(
    [
      [0, { x: 1200, y: 480, scale: 1.14 }],
      [inhabited + 10, { x: 1120, y: 500, scale: 1.02 }],
      [scottish + 10, { x: 860, y: 520, scale: 1.04 }],
      [best - 6, { x: 780, y: 520, scale: 1.12 }],
      [best + 22, { x: 960, y: 1360, scale: 1.0 }],
      [argued - 16, { x: 960, y: 1370, scale: 1.06 }],
      [argued + 6, { x: 1080, y: 520, scale: 1.0 }],
      [405, { x: 1060, y: 500, scale: 1.03 }],
    ],
    f,
  );
  const shore = (at: number) => pop(f, at, 10);
  const stackAt: [number, number, number][] = [
    [300, 1500, best + 4],
    [1560, 1500, best + 12],
    [470, 1520, best + 22],
    [1720, 1520, best + 30],
    [380, 1540, atlantic - 8],
    [1640, 1540, atlantic],
  ];
  const tagOut = lerpF(f, [best + 2, best + 12], [1, 0]);
  return (
    <Stage
      cam={cam}
      world={[1920, 1720]}
      bg={ink.navy}
      overlay={
        <div style={{ opacity: tagOut }}>
          <Tag text="THOMAS DICK" x={400} y={104} enterFrame={thomas - 4} fontSize={50} />
        </div>
      }
    >
      <NightSky w={1920} h={1720} f={f} />
      <Orrery cx={OX} cy={OY} f={f} lit={lit} />
      {/* The Christian Philosopher (1823), period-style: lit planets on the cover, no number anywhere. */}
      {book > 0 && (
        <g transform={`translate(${420 - (1 - book) * 500},520)`}>
          <CelestialBook x={0} y={0} scale={1.15} rot={-3} title="THE CHRISTIAN PHILOSOPHER" />
          <text x={0} y={310} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={4} fill={ink.paper}>
            1823
          </text>
        </g>
      )}
      {/* both sides of the Atlantic */}
      <g>
        <path d="M-300,1430 L700,1430 L640,1600 L-300,1600Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={6} />
        <path d="M2220,1430 L1240,1430 L1300,1600 L2220,1600Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={6} />
        {Array.from({ length: 5 }, (_, i) => (
          <path key={i} d={`M${760 + ((f * 2 + i * 90) % 420)},${1460 + i * 28} q20,-14 40,0 q20,14 40,0`} stroke={ink.paper} strokeWidth={5} fill="none" opacity={0.6} />
        ))}
        <text x={970} y={1400} textAnchor="middle" fontFamily={titleFont} fontSize={44} letterSpacing={10} fill={ink.paper} opacity={0.75}>
          ATLANTIC
        </text>
        <text x={340} y={1690} textAnchor="middle" fontFamily={titleFont} fontSize={64} letterSpacing={6} fill={ink.paper}>
          AMERICA
        </text>
        <text x={1640} y={1690} textAnchor="middle" fontFamily={titleFont} fontSize={64} letterSpacing={6} fill={ink.paper}>
          BRITAIN
        </text>
        {stackAt.map(([x, y, at], i) => {
          const p = shore(at);
          return p > 0 ? (
            <g key={i} transform={`translate(${x},${y - (1 - p) * 30})`}>
              {[0, 1, 2].map((j) => (
                <CelestialBook key={j} x={j * 6} y={-j * 26} scale={0.3 * p} rot={j * 2 - 2} title="THE CHRISTIAN PHILOSOPHER" />
              ))}
            </g>
          ) : null;
        })}
      </g>
    </Stage>
  );
};
