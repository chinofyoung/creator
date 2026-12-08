import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { useFigureId } from "../../../kit/figures/shared";
import { GrantPortrait, JournalCover, SunPage } from "../../figures/NewsProps";
import { Tag } from "../../kit/Tag";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { Desk, InsidePage } from "../parts/article";

/** Ch 2 opening: 2.1 the first article; 2.1a the page-two notice; 2.2 the claimed source; 2.3 neither existed. */

/** 2.1 "On August 25th, 1835, The Sun printed the first article." The day-1 page lands; the camera reads its date. */
export const B21First: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const aug = wordAt("2.1", "August");
  const art = wordAt("2.1", "first");
  const land = lerpF(f, [0, 16], [0, 1], Easing.out(Easing.cubic));
  const under = lerpF(f, [aug, aug + 40], [0, 1], Easing.inOut(Easing.cubic));
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 0.98 }],
      [aug + 34, { x: 960, y: 330, scale: 1.62 }],
      [art + 6, { x: 960, y: 400, scale: 1.42 }],
      [174, { x: 960, y: 410, scale: 1.48 }],
    ],
    f,
  );
  return (
    <Stage cam={cam}>
      <Desk w={1920} h={1080} />
      <SunPage x={960} y={560 + (1 - land) * 260} scale={1.15} rot={-2 + (1 - land) * 7} day={1} />
      {/* the date line, underlined in mustard as the VO reads it */}
      <g transform="translate(960,560) rotate(-2) scale(1.15)">
        <path d={`M-236,-224 L${-236 + 472 * under},-224`} stroke={ink.mustard} strokeWidth={9} strokeLinecap="round" opacity={0.95} />
      </g>
    </Stage>
  );
};

/** 2.1a "Four days earlier, a small notice on page two had promised something remarkable from Scotland." */
export const B21aNotice: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const notice = wordAt("2.1a", "notice");
  const page = wordAt("2.1a", "page");
  const swap = lerpF(f, [0, 20], [0, 1], Easing.inOut(Easing.cubic));
  const circle = lerpF(f, [page - 6, page + 22], [0, 1], Easing.inOut(Easing.cubic));
  // item at local (150, 120) on a page at (960, 560) × 1.15, rot 1
  const ix = 960 + 150 * 1.15;
  const iy = 560 + 120 * 1.15 + 3;
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 0.98 }],
      [notice - 6, { x: 980, y: 580, scale: 1.05 }],
      [notice + 34, { x: ix, y: iy - 30, scale: 2.2 }],
      [202, { x: ix, y: iy - 24, scale: 2.4 }],
    ],
    f,
  );
  const C = 2 * Math.PI * 150;
  return (
    <Stage cam={cam} overlay={<Tag text="AUGUST 21 · PAGE TWO" x={960} y={150} enterFrame={page - 2} fontSize={50} />}>
      <Desk w={1920} h={1080} />
      {swap < 1 && <SunPage x={960 - swap * 1500} y={560} scale={1.15} rot={-2 - swap * 8} day={1} />}
      <InsidePage x={960 + (1 - swap) * 1500} y={560} scale={1.15} rot={1 + (1 - swap) * 6} head="THE SUN · NEW-YORK, FRIDAY, AUGUST 21, 1835" item={[150, 120]} />
      {/* the mustard ring, drawn on by hand */}
      {circle > 0 && (
        <g transform={`translate(${ix},${iy}) rotate(-12) scale(1,0.62)`}>
          <circle r={150} fill="none" stroke={ink.outline} strokeWidth={14} strokeDasharray={`${C * circle} ${C}`} strokeLinecap="round" />
          <circle r={150} fill="none" stroke={ink.mustard} strokeWidth={8} strokeDasharray={`${C * circle} ${C}`} strokeLinecap="round" />
        </g>
      )}
    </Stage>
  );
};

/** The page-1 source line + byline block (world), on a SunPage at (PX, PY) × PS. */
const PX = 1180;
const PY = 640;
const PS = 1.5;

/** 2.2 "It said it was reprinted from a respected Scottish science journal, and written by Herschel's assistant, a Doctor Andrew Grant." */
export const B22Source: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const reprinted = wordAt("2.2", "reprinted");
  const journal = wordAt("2.2", "journal");
  const written = wordAt("2.2", "written");
  const assistant = wordAt("2.2", "assistant");
  const hl = lerpF(f, [reprinted, reprinted + 22], [0, 1], Easing.inOut(Easing.cubic));
  const drop = lerpF(f, [journal - 6, journal + 2], [0, 1], Easing.in(Easing.quad));
  const by = pop(f, assistant - 8, 12);
  const cam = camAt(
    [
      [0, { x: PX, y: 640, scale: 1.3 }],
      [reprinted + 6, { x: PX - 20, y: 660, scale: 1.45 }],
      [journal + 10, { x: 860, y: 600, scale: 1.12 }],
      [written + 34, { x: PX - 40, y: 720, scale: 1.5 }],
      [242, { x: PX - 40, y: 724, scale: 1.58 }],
    ],
    f,
  );
  return (
    <Stage cam={cam}>
      <Desk w={1920} h={1080} lx={1000} ly={600} />
      <SunPage x={PX} y={PY} scale={PS} rot={-2} day={1} />
      <g transform={`translate(${PX},${PY}) rotate(-2) scale(${PS})`}>
        {/* the source line under the subhead, cleared from the columns */}
        <rect x={-282} y={26} width={564} height={74} fill={ink.paper} />
        <rect x={-266} y={34} width={532 * hl} height={30} fill={ink.mustard} opacity={0.8} />
        <text x={0} y={56} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={19} letterSpacing={1} fill={ink.outline}>
          [FROM SUPPLEMENT TO THE EDINBURGH JOURNAL OF SCIENCE.]
        </text>
        {by > 0 && (
          <g transform={`translate(0,86) scale(${by})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={3} fill={ink.brick}>
              BY DR. ANDREW GRANT
            </text>
          </g>
        )}
      </g>
      {drop > 0 && <JournalCover x={470} y={560 - (1 - drop) * 40} scale={1.25 * (1 + (1 - drop) * 0.35)} rot={-6} />}
    </Stage>
  );
};

/** 2.3 "The journal had actually stopped publishing a few years before. And Dr Grant did not exist." */
export const B23Nobody: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const stopped = wordAt("2.3", "stopped");
  const before = wordAt("2.3", "before");
  const and = wordAt("2.3", "And");
  const did = wordAt("2.3", "did");
  const exist = wordAt("2.3", "exist");
  const fade = lerpF(f, [stopped, before], [0, 1], Easing.inOut(Easing.sin));
  const gone = ramp(f, did, exist - did + 2, Easing.in(Easing.quad));
  const clip = useFigureId("grant-sil");
  const cam = camAt(
    [
      [0, { x: 800, y: 560, scale: 1.1 }],
      [before, { x: 780, y: 560, scale: 1.16 }],
      [and + 24, { x: 1340, y: 540, scale: 1.3 }],
      [exist + 6, { x: 1340, y: 520, scale: 1.42 }],
      [195, { x: 1340, y: 520, scale: 1.46 }],
    ],
    f,
  );
  return (
    <Stage cam={cam}>
      <Desk w={1920} h={1080} lx={960} ly={560} />
      <JournalCover x={610} y={560} scale={1.3} rot={-6} fade={fade} />
      <GrantPortrait x={1340} y={520} scale={1.35} />
      {/* the confident "Dr Grant" silhouette that turns out to be nobody */}
      {gone < 1 && (
        <g transform="translate(1340,520) scale(1.35)" opacity={1 - gone}>
          <defs>
            <clipPath id={clip}>
              <ellipse cx={0} cy={-20} rx={124} ry={164} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clip})`}>
            <ellipse cx={0} cy={-20} rx={124} ry={164} fill={ink.navy} />
            <g transform={`translate(0,${-gone * 30}) scale(${1 + gone * 0.12})`}>
              <path d="M-120,150 Q-110,30 -40,20 Q-70,-10 -70,-60 Q-70,-130 0,-134 Q70,-130 70,-60 Q70,-10 40,20 Q110,30 120,150Z" fill={ink.outline} stroke={ink.khaki} strokeWidth={5} />
              {/* a gentleman's high collar and stock */}
              <path d="M-36,22 L0,58 L36,22" stroke={ink.paper} strokeWidth={8} fill="none" />
            </g>
          </g>
        </g>
      )}
    </Stage>
  );
};
