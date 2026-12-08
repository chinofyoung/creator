import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { Sunburst } from "../../../kit/Sunburst";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Londoner } from "../../../kit/figures/Londoner";
import { Tag } from "../../kit/Tag";
import { Bond } from "../../figures/Poyais";
import { BondBoard, LandOffice } from "../../figures/PlacesProps";
import { Investor, Settler1820 } from "../../figures/Regency";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { Clouds, CoinStack } from "../parts/coldParts";
import { CallOut, Glint, WorldStamp } from "../parts/ch2Props";
import { BankFacade, Cobbles, EdinburghSkyline, HallWall, LondonSkyline } from "../parts/ch2Town";

/** 2.13 the land offices open; 2.14 the £200,000 loan; 2.15 Poyais takes its place among the Latin American loans. */

const GROUND = 900;

/** A queue that shuffles a step towards the door every 30 frames after `from`. dir +1: walking right. */
const Queue: React.FC<{ x: number; dir: 1 | -1; f: number; from: number; people: React.FC<{ x: number; facing: "left" | "right"; k: number }> }> = ({ x, dir, f, from, people: P }) => {
  const step = f < from ? 0 : Math.floor((f - from) / 30) + Easing.inOut(Easing.cubic)(Math.min(1, ((f - from) % 30) / 14));
  return (
    <g>
      {[0, 1, 2, 3].map((k) => (
        <P key={k} k={k} x={x - dir * (k * 125) + dir * step * 26} facing={dir > 0 ? "right" : "left"} />
      ))}
    </g>
  );
};

const LondonQ: React.FC<{ x: number; facing: "left" | "right"; k: number }> = ({ x, facing, k }) =>
  k === 0 ? (
    <Investor x={x} y={GROUND + 150} scale={1.0} facing={facing} pose="queue" tint="brick" />
  ) : k === 1 ? (
    <Londoner x={x} y={GROUND + 150} scale={1.0} variant="woman" facing={facing} />
  ) : k === 2 ? (
    <Londoner x={x} y={GROUND + 150} scale={1.0} variant="worker" facing={facing} />
  ) : (
    <Investor x={x} y={GROUND + 150} scale={1.0} facing={facing} pose="queue" tint="khaki" />
  );

const EdinQ: React.FC<{ x: number; facing: "left" | "right"; k: number }> = ({ x, facing, k }) =>
  k === 0 ? (
    <Settler1820 x={x} y={GROUND + 150} scale={1.0} facing={facing} variant="man" />
  ) : k === 1 ? (
    <Settler1820 x={x} y={GROUND + 150} scale={1.0} facing={facing} variant="woman" />
  ) : k === 2 ? (
    <Settler1820 x={x} y={GROUND + 150} scale={1.0} facing={facing} variant="child" />
  ) : (
    <Londoner x={x} y={GROUND + 150} scale={1.0} variant="man" facing={facing} />
  );

/** 2.13 "Then came the selling. Poyais offices opened in London and Edinburgh, offering land for just a few shillings an acre." */
export const B213Offices: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const selling = wordAt("2.13", "selling");
  const opened = wordAt("2.13", "opened");
  const london = wordAt("2.13", "London");
  const edin = wordAt("2.13", "Edinburgh");
  const offering = wordAt("2.13", "offering");
  const shillings = wordAt("2.13", "shillings");
  const acre = wordAt("2.13", "acre");
  const OS = 0.95;
  const shutter = lerpF(f, [opened - 8, opened + 10], [0, 1], Easing.inOut(Easing.cubic));
  const shutter2 = lerpF(f, [edin - 8, edin + 10], [0, 1], Easing.inOut(Easing.cubic));
  const sign = lerpF(f, [selling - 4, selling + 12], [0, 1], Easing.out(Easing.back(1.6)));
  const card = pop(f, shillings - 4, 14);
  const cam = camAt(
    [
      [0, { x: 480, y: 560, scale: 1.7 }],
      [opened + 6, { x: 480, y: 600, scale: 1.45 }],
      [london + 14, { x: 960, y: 560, scale: 1.0 }],
      [shillings - 8, { x: 960, y: 560, scale: 1.0 }],
      [acre, { x: 960, y: 440, scale: 1.18 }],
      [244, { x: 960, y: 450, scale: 1.22 }],
    ],
    f,
  );
  /** Navy roller shutters over the windows (office-local, scaled), rolling up with p. */
  const Shutters = ({ x, p }: { x: number; p: number }) =>
    p >= 1 ? null : (
      <g transform={`translate(${x},${GROUND}) scale(${OS})`}>
        {[-210, 210].map((cx) => (
          <g key={cx}>
            <rect x={cx - 124} y={-294} width={248} height={238 * (1 - p)} fill={ink.navy2} stroke={ink.outline} strokeWidth={6} />
            {Array.from({ length: Math.floor(8 * (1 - p)) }, (_, i) => (
              <path key={i} d={`M${cx - 120},${-266 + i * 28} L${cx + 120},${-266 + i * 28}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
            ))}
          </g>
        ))}
      </g>
    );
  return (
    <Stage
      cam={cam}
      overlay={
        <>
          <div style={{ opacity: 1 - ramp(f, shillings - 8, 8) }}>
            <Tag text="LONDON" x={330} y={170} enterFrame={london} />
            <Tag text="EDINBURGH" x={1290} y={170} enterFrame={edin} />
          </div>
        </>
      }
    >
      <rect x={-400} y={-300} width={2720} height={1700} fill={ink.paper} />
      <Clouds x0={-300} t={f} />
      {/* London: smoke and a dome */}
      <LondonSkyline x0={-300} x1={960} y={GROUND - 40} domeX={250} />
      {/* Edinburgh: the castle on its crag */}
      <defs>
        <clipPath id="lf01-edin-panel">
          <rect x={960} y={-400} width={1600} height={1800} />
        </clipPath>
      </defs>
      <g clipPath="url(#lf01-edin-panel)">
        <rect x={960} y={-400} width={1600} height={1800} fill={ink.paper} />
        <rect x={960} y={-400} width={1600} height={1800} fill="url(#ht-khaki)" opacity={0.25} />
        <EdinburghSkyline x={1560} y={GROUND - 20} s={1.7} />
      </g>
      <path d="M960,-300 L960,1400" stroke={ink.outline} strokeWidth={10} />
      <Cobbles x0={-400} x1={2320} y={GROUND} />
      <LandOffice x={480} y={GROUND} scale={OS} />
      <Shutters x={480} p={shutter} />
      <LandOffice x={1440} y={GROUND} scale={OS} />
      <Shutters x={1440} p={shutter2} />
      {/* a swinging "land for sale" board by the London door */}
      {sign > 0 && (
        <g transform={`translate(170,${GROUND - 470})`}>
          <path d="M0,-40 L-150,-40" stroke={ink.outline} strokeWidth={12} strokeLinecap="round" />
        <g transform={`translate(-30,-40) rotate(${Math.sin(f / 9) * 4 * (1 - Math.min(1, (f - selling) / 80))})`}>
          <path d="M-100,0 L-100,40 M100,0 L100,40" stroke={ink.outline} strokeWidth={6} />
          <g transform={`translate(0,${40 + sign * 40}) scale(${sign})`}>
            <Plate d="M-130,-36 L130,-36 L130,36 L-130,36Z" fill={ink.brick} w={6} off={3} ht="ht-brick" htOpacity={0.4} />
            <text y={11} textAnchor="middle" fontFamily={titleFont} fontSize={30} letterSpacing={3} fill={ink.paper}>
              LAND FOR SALE
            </text>
          </g>
        </g>
        </g>
      )}
      <Queue x={300} dir={1} f={f} from={offering - 20} people={LondonQ} />
      <Queue x={1620} dir={-1} f={f} from={offering - 10} people={EdinQ} />
      {/* the price */}
      {card > 0 && (
        <g transform={`translate(960,330) scale(${card}) rotate(-3)`}>
          <Plate d="M-330,-150 L330,-150 L330,150 L-330,150Z" fill={ink.paper} w={9} off={5} ht="ht-mustard" htOpacity={0.25} />
          <rect x={-300} y={-120} width={600} height={240} fill="none" stroke={ink.brick} strokeWidth={8} />
          <text y={40} textAnchor="middle" fontFamily={titleFont} fontSize={170} letterSpacing={4} fill={ink.navy}>
            2s 3d
          </text>
          <text y={104} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={44} letterSpacing={10} fill={ink.brick}>
            PER ACRE
          </text>
        </g>
      )}
      {f >= shillings - 4 &&
        Array.from({ length: 7 }, (_, i) => {
          const t = f - shillings + 4 - i * 3;
          if (t < 0) return null;
          const y = Math.min(GROUND + 120, -300 + t * t * 4);
          const sq = y >= GROUND + 120 ? 0.35 : Math.abs(Math.cos(t / 3));
          return (
            <g key={i} transform={`translate(${560 + i * 130},${y})`}>
              <ellipse rx={40} ry={40 * Math.max(0.2, sq)} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
              <ellipse rx={26} ry={26 * Math.max(0.2, sq)} fill="none" stroke={ink.outline} strokeWidth={3} />
            </g>
          );
        })}
      <Glint x={1250} y={220} f={f} at={acre} r={44} />
    </Stage>
  );
};

/** 2.14 "In 1822, a London bank issued a Poyais government loan worth two hundred thousand pounds, a fortune at the time." */
export const B214Loan: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const issued = wordAt("2.14", "issued");
  const loan = wordAt("2.14", "loan");
  const two = wordAt("2.14", "two");
  const pounds = wordAt("2.14", "pounds");
  const fortune = wordAt("2.14", "fortune");
  const BX = 960;
  const BYD = 520;
  const BS = 1.15;
  const down = lerpF(f, [issued - 10, issued + 14], [0, 1], Easing.out(Easing.back(1.2)));
  const by = -500 + down * (BYD + 500);
  const sway = (1 - Math.min(1, Math.max(0, (f - issued) / 60))) * Math.sin(f / 6) * 6;
  const amountY = BYD + 12 * BS;
  const cam = camAt(
    [
      [0, { x: 960, y: 640, scale: 1.25 }],
      [issued - 6, { x: 960, y: 560, scale: 1.0 }],
      [loan + 6, { x: 960, y: 540, scale: 1.1 }],
      [two + 6, { x: BX, y: amountY, scale: 1.9 }],
      [pounds + 16, { x: BX, y: amountY, scale: 2.1 }],
      [fortune - 4, { x: 960, y: 560, scale: 1.0 }],
      [266, { x: 960, y: 560, scale: 1.04 }],
    ],
    f,
  );
  const burst = ramp(f, issued, 16);
  const coins = lerpF(f, [fortune - 10, fortune + 20], [0, 1], Easing.out(Easing.cubic));
  return (
    <Stage
      cam={cam}
      overlay={
        <div style={{ opacity: 1 - ramp(f, two - 8, 8) }}>
          <Tag text="LONDON, 1822" x={420} y={150} enterFrame={7} />
        </div>
      }
    >
      <rect x={-400} y={-300} width={2720} height={1700} fill={ink.paper} />
      <Clouds x0={-300} t={f} />
      <LondonSkyline x0={-400} x1={2320} y={GROUND - 60} domeX={1620} />
      <Cobbles x0={-400} x1={2320} y={GROUND} />
      <BankFacade x={960} y={GROUND} s={1.12} label="BANK" />
      {/* the loan comes down on its ribbons */}
      {burst > 0 && (
        <g>
          <g transform={`rotate(${f * 0.2} ${BX} ${BYD})`}>
            <Sunburst cx={BX} cy={BYD} rays={22} color={ink.mustard} altColor={ink.paper} radius={440 * burst} />
          </g>
          <circle cx={BX} cy={BYD} r={440 * burst} fill="none" stroke={ink.outline} strokeWidth={8} />
        </g>
      )}
      {down > 0 && (
        <g transform={`rotate(${sway} ${BX} ${by - 400})`}>
          <path d={`M${BX - 150},${by - 290} L${BX - 150},${by - 1200} M${BX + 150},${by - 290} L${BX + 150},${by - 1200}`} stroke={ink.brick} strokeWidth={10} />
          <rect x={BX - 190 * BS + 24} y={by - 250 * BS + 30} width={380 * BS} height={500 * BS} fill={ink.outline} opacity={0.4} />
          <Bond x={BX} y={by} scale={BS} />
        </g>
      )}
      <WorldStamp x={BX - 40} y={BYD + 150} text="ISSUED" f={f} at={loan} size={70} rot={-10} />
      {/* a fortune: coin stacks rising either side */}
      {coins > 0 &&
        [
          [300, 12],
          [430, 8],
          [560, 15],
          [1360, 14],
          [1490, 9],
          [1620, 12],
        ].map(([x, n], i) => <CoinStack key={x} x={x} y={GROUND + 120} n={Math.max(1, Math.round(n * Math.min(1, coins * 1.3 - i * 0.05)))} r={58} />)}
      <Glint x={BX + 150} y={amountY - 50} f={f} at={pounds} r={40} />
    </Stage>
  );
};

/** 2.15 "Loans to the new Latin American nations were the hottest investment in London. To many investors, Poyais looked just like the rest." */
export const B215Board: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const latin = wordAt("2.15", "Latin");
  const hottest = wordAt("2.15", "hottest");
  const investors = wordAt("2.15", "investors");
  const poyais = wordAt("2.15", "Poyais");
  const looked = wordAt("2.15", "looked");
  const rest = wordAt("2.15", "rest");
  const BXc = 960;
  const BYc = 430;
  const SC = 1.3;
  const bx = (i: number) => BXc + (-330 + i * 220) * SC;
  const slot = lerpF(f, [poyais - 6, poyais + 12], [0, 1], Easing.out(Easing.bounce));
  const cam = camAt(
    [
      [0, { x: bx(0), y: BYc, scale: 1.7 }],
      [latin + 10, { x: bx(1), y: BYc, scale: 1.7 }],
      [hottest - 6, { x: bx(2), y: BYc + 20, scale: 1.5 }],
      [hottest + 16, { x: 960, y: 560, scale: 1.0 }],
      [investors, { x: 960, y: 560, scale: 1.0 }],
      [poyais + 6, { x: bx(3), y: BYc, scale: 1.6 }],
      [rest - 6, { x: bx(3) - 40, y: BYc + 20, scale: 1.5 }],
      [262, { x: 960, y: 540, scale: 1.0 }],
    ],
    f,
  );
  const cheer = (i: number) => f > hottest + i * 3 && f < hottest + 70 + i * 3;
  const tints = ["navy", "brick", "khaki", "navy", "brick", "khaki", "navy"] as const;
  return (
    <Stage cam={cam}>
      <HallWall w={1920} h={1080} floorY={960} t={f} />
      <BondBoard x={BXc} y={BYc} scale={SC} slot={slot} />
      {/* heat haze on "hottest": little flames along the board's top */}
      {[0, 1, 2].map((i) => {
        const p = ramp(f, hottest + i * 4, 8) * (1 - ramp(f, hottest + 60, 16));
        return p > 0 ? (
          <g key={i} transform={`translate(${bx(i)},${BYc - 236 * SC}) scale(${p * 1.8})`}>
            <path d={`M0,0 q-34,-40 0,${-80 - Math.sin(f / 3 + i) * 10} q34,40 0,80Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={5} />
            <path d={`M0,0 q-16,-20 0,${-40 - Math.sin(f / 2 + i) * 6} q16,20 0,40Z`} fill={ink.mustard} />
          </g>
        ) : null;
      })}
      {tints.map((t, i) => (
        <Investor key={i} x={140 + i * 275} y={1130} scale={1.25} tint={t} facing={i < 3 ? "right" : "left"} pose={cheer(i) ? "cheer" : i % 2 && i < 3 ? "holdBond" : "stand"} spectacles={i === 4} />
      ))}
      <CallOut x={bx(3) - 20} y={BYc + 200 * SC} text="SPOT THE DIFFERENCE" p={pop(f, looked, 12) * (1 - ramp(f, rest + 10, 10))} size={34} />
      <Glint x={bx(3) + 80} y={BYc - 60} f={f} at={poyais + 10} r={40} />
    </Stage>
  );
};
