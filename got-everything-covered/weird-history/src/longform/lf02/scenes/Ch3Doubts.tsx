import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { DocStamp } from "../../kit/DocStamp";
import { PROF_KNOCK_AT, Professor, Reader1835 } from "../../figures/MoonHoaxPeople";
import { HeraldMasthead, JournalCover } from "../../figures/NewsProps";
import { Moon } from "../../figures/MoonPlaces";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, Stage } from "../parts/stage";
import { OfficeRow, PointCard, Rat } from "../parts/ch3Parts";

/**
 * 3.7 the Yale legend (hedged: Tag "THE STORY GOES" stays up for the whole line; "DOUBTED" stamp on "doubt");
 * 3.8 rival editors scowl at The Sun, a rat, then THE HERALD.
 */

const GY = 960;
const DOORS = [1100, 1600, 2100, 2600];
const PS = 1.35;

/** 3.7 "The story goes that some professors from Yale came to New York to see the original Scottish journal, and were sent from office to office until they gave up. It's a great story, but historians doubt the details." */
export const B37Yale: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const original = wordAt("3.7", "original");
  const and = wordAt("3.7", "and");
  const sent = wordAt("3.7", "sent");
  const until = wordAt("3.7", "until");
  const gave = wordAt("3.7", "gave");
  const great = wordAt("3.7", "great");
  const doubt = wordAt("3.7", "doubt");
  // Where the knocker stands to rap on door i (his fist on the door leaf).
  const knockX = (i: number) => DOORS[i] - 50 - PROF_KNOCK_AT[0] * PS;
  // The walk: in from the left, then bounced door to door (door i knocked at kAt[i]).
  const kAt = [sent - 2, sent + 16, sent + 32, until + 4];
  const walkIn = lerpF(f, [0, kAt[0] - 8], [-260, knockX(0)], Easing.out(Easing.quad));
  let x = walkIn;
  let knocking = f >= kAt[0] - 8 && f < kAt[0] + 8;
  for (let i = 1; i < 4; i++) {
    if (f >= kAt[i - 1] + 6) x = lerpF(f, [kAt[i - 1] + 6, kAt[i] - 4], [knockX(i - 1), knockX(i)], Easing.inOut(Easing.quad));
    if (f >= kAt[i] - 4 && f < kAt[i] + 8) knocking = true;
  }
  const moving = (f < kAt[0] - 8) || [1, 2, 3].some((i) => f > kAt[i - 1] + 6 && f < kAt[i] - 4);
  const bob = moving ? -Math.abs(Math.sin(f / 4)) * 12 : 0;
  const gaveUp = f >= gave - 6;
  const opens = DOORS.map((_, i) => lerpF(f, [kAt[i] + 2, kAt[i] + 8, kAt[i] + 30, kAt[i] + 40], [0, 0.5, 0.5, 0]));
  const cards = DOORS.map((_, i) => (i < 3 ? pop(f, kAt[i] + 4, 8) * lerpF(f, [kAt[i] + 26, kAt[i] + 34], [1, 0]) : 0));
  const thought = pop(f, original - 10, 12) * lerpF(f, [and - 4, and + 6], [1, 0]);
  const cam = camAt(
    [
      [0, { x: 600, y: 600, scale: 1.12 }],
      [original, { x: 840, y: 560, scale: 1.04 }],
      [and, { x: 1000, y: 600, scale: 1.1 }],
      [sent + 14, { x: 1400, y: 600, scale: 1.1 }],
      [until, { x: 2100, y: 600, scale: 1.1 }],
      [great, { x: 2200, y: 600, scale: 1.08 }],
      [doubt + 10, { x: 1850, y: 560, scale: 0.92 }],
      [399, { x: 1850, y: 560, scale: 0.95 }],
    ],
    f,
  );
  const pose = (lead: boolean) => (gaveUp ? "shrug" : lead && knocking ? "knock" : "stand");
  // The legend fades to a faint "old print" wash as historians weigh in.
  const wash = lerpF(f, [great, great + 30], [0, 0.32]);
  return (
    <AbsoluteFill>
      <Stage
        cam={cam}
        world={[3400, 1080]}
        overlay={
          <>
            <AbsoluteFill style={{ background: ink.paper, opacity: wash }} />
            <Tag text="THE STORY GOES" x={420} y={104} enterFrame={2} fontSize={50} />
            <DocStamp text="DOUBTED" x={1320} y={330} rotate={-10} enterFrame={doubt - 2} fontSize={110} />
          </>
        }
      >
        <OfficeRow x0={-400} x1={3800} gy={GY} doors={DOORS} open={opens} />
        {cards.map((p, i) => (
          <PointCard key={i} x={DOORS[i] + 175} y={GY - 300} p={p} />
        ))}
        <Professor x={x - 190} y={GY + 20 + bob * 0.8} scale={PS} variant={1} pose={gaveUp ? "shrug" : "stand"} facing="right" />
        <Professor x={x} y={GY + 30 + bob} scale={PS} variant={0} pose={pose(true)} facing="right" />
        {thought > 0 && (
          <g transform={`translate(${x - 60},${GY - 640}) scale(${thought})`}>
            <circle cx={-40} cy={150} r={14} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
            <circle cx={-10} cy={112} r={20} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
            <Plate d="M-170,-150 Q-210,-60 -170,40 Q-80,100 60,80 Q190,90 200,-10 Q230,-130 120,-170 Q0,-220 -170,-150Z" fill={ink.paper} w={5} off={4} />
            <JournalCover x={10} y={-40} scale={0.42} rot={-3} />
          </g>
        )}
      </Stage>
    </AbsoluteFill>
  );
};

/** 3.8 "Not everyone was fooled. Rival editors smelled a rat, especially one newspaper that had just been started that year: the New York Herald." */
export const B38Herald: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const rival = wordAt("3.8", "Rival");
  const rat = wordAt("3.8", "rat");
  const especially = wordAt("3.8", "especially");
  const started = wordAt("3.8", "started");
  const herald = wordAt("3.8", "Herald");
  const cam = camAt(
    [
      [0, { x: 760, y: 580, scale: 1.12 }],
      [rival + 10, { x: 960, y: 560, scale: 1.0 }],
      [especially + 6, { x: 1010, y: 570, scale: 1.06 }],
      [started + 10, { x: 1240, y: 600, scale: 1.16 }],
      [herald - 8, { x: 1280, y: 520, scale: 1.04 }],
      [297, { x: 1280, y: 510, scale: 1.08 }],
    ],
    f,
  );
  const ratX = lerpF(f, [rat - 30, rat + 40], [2200, -300]);
  const slam = lerpF(f, [herald - 8, herald], [0, 1], Easing.in(Easing.quad));
  const tagOut = lerpF(f, [herald - 14, herald - 4], [1, 0]);
  return (
    <Stage
      cam={cam}
      overlay={
        <div style={{ opacity: tagOut }}>
          <Tag text="FOUNDED 1835" x={400} y={104} enterFrame={started - 8} fontSize={50} />
        </div>
      }
    >
      {/* an editor's room: navy2 wall, khaki wainscot, plank floor */}
      <rect x={-400} y={-400} width={2720} height={1180} fill={ink.navy2} />
      <rect x={-400} y={-400} width={2720} height={1180} fill="url(#ht-navy)" opacity={0.45} />
      <Plate d="M-400,780 L2320,780 L2320,900 L-400,900Z" fill={ink.khaki} w={6} off={0} ht="ht-khaki" htOpacity={0.5} />
      <Plate d="M-400,900 L2320,900 L2320,1500 L-400,1500Z" fill={ink.khaki} w={6} off={0} ht="ht-brick" htOpacity={0.3} />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M-400,${960 + i * 70} L2320,${960 + i * 70}`} stroke={ink.outline} strokeWidth={3} opacity={0.3} />
      ))}
      {/* two tall windows on the night; the Moon in one */}
      {[150, 1880].map((wx, i) => (
        <g key={wx}>
          <Plate d={`M${wx - 150},720 L${wx - 150},180 L${wx + 150},180 L${wx + 150},720Z`} fill={ink.navy} w={8} off={6} ht="ht-navy" htOpacity={0.5} />
          {i === 1 && <Moon x={wx + 40} y={330} r={70} glow={0.6} />}
          <path d={`M${wx},180 L${wx},720 M${wx - 150},450 L${wx + 150},450`} stroke={ink.paper} strokeWidth={14} />
          <rect x={wx - 150} y={180} width={300} height={540} fill="none" stroke={ink.paper} strokeWidth={16} />
          <Plate d={`M${wx - 180},720 L${wx + 180},720 L${wx + 180},750 L${wx - 180},750Z`} fill={ink.paper} w={5} off={3} />
        </g>
      ))}
      {/* the rival editors, scowling at The Sun */}
      <Reader1835 x={560} y={1030 - Math.abs(Math.sin(f / 18)) * 5} scale={1.7} variant="man" pose="read" tint="khaki" expression="stern" facing="right" />
      <Reader1835 x={1280} y={1040 - Math.abs(Math.sin(f / 21 + 1)) * 5} scale={1.8} variant="gent" pose="read" tint="navy" expression="stern" facing="right" />
      {f >= rat - 30 && f <= rat + 40 && <Rat x={ratX} y={1066} scale={1.5} dir={-1} phase={(f / 4) % 1} />}
      {slam > 0 && <HeraldMasthead x={1280} y={260 - (1 - slam) * 300} scale={1.15 * (1.3 - 0.3 * slam)} rot={-2} />}
    </Stage>
  );
};
