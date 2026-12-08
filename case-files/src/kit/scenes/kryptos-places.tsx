import React from "react";
import { INK, PHOTO, rng } from "../inks";
import { TYPE } from "../fonts";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

/** BerlinClock anchors: the clock drum and the orbit model on top (fractions of the 800 x 620 box). */
export const BERLIN_CLOCK = { drum: { x: 360 / 800, y: 262 / 620 }, top: { x: 360 / 800, y: 120 / 620 } };

/**
 * Beat 8: a world-clock column on a wide paved plaza: a stepped base, a slim column, a segmented
 * drum, and an orbit model (a ball with three rings) on a rod above it; a needle-and-ball TV tower
 * stands on the skyline behind. drift 0..1 turns the drum's panel light and the orbit balls.
 */
export const BerlinClock: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("kryclock");
  const ground = 500;
  const cx = BERLIN_CLOCK.drum.x * 800;
  const dy = BERLIN_CLOCK.drum.y * 620;
  const ty = BERLIN_CLOCK.top.y * 620;
  const panels = 10;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D5} />
        </linearGradient>
        <linearGradient id={id("plaza")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <Blur id={id("b")} sd={10} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={ground} bands={7} maxR={2.4} minR={0.4} color={D0} opacity={0.35} />
      {/* TV tower and low blocks on the skyline */}
      <g fill={D2}>
        <rect x={620} y={70} width={4} height={60} />
        <path d={`M614,${ground} L617,180 L627,180 L630,${ground} Z`} />
        <circle cx={622} cy={196} r={30} />
        <rect x={606} y={222} width={32} height={8} />
      </g>
      <g fill={D2} opacity={0.85}>
        {[[0, 120], [90, 80], [160, 140], [470, 90], [690, 120], [760, 70]].map(([x, hh]) => (
          <rect key={x} x={x} y={ground - hh} width={92} height={hh} />
        ))}
      </g>
      {/* paved plaza in perspective */}
      <rect y={ground} width={800} height={620 - ground} fill={`url(#${id("plaza")})`} />
      <g stroke={D1} strokeWidth={2} opacity={0.7}>
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={i} x1={cx + (i - 6) * 30} y1={ground} x2={cx + (i - 6) * 190} y2={620} />
        ))}
        {[520, 550, 590].map((y) => (
          <line key={y} x1={0} y1={y} x2={800} y2={y} />
        ))}
      </g>
      <ellipse cx={cx + 30} cy={ground + 30} rx={140} ry={16} fill={D0} opacity={0.4} filter={`url(#${id("b")})`} />
      {/* base and column */}
      <g fill={D0}>
        <rect x={cx - 70} y={ground + 6} width={140} height={18} />
        <rect x={cx - 50} y={ground - 10} width={100} height={18} />
        <rect x={cx - 14} y={dy + 40} width={28} height={ground - dy - 48} />
      </g>
      {/* drum */}
      <ellipse cx={cx} cy={dy + 40} rx={96} ry={14} fill={D0} />
      <rect x={cx - 96} y={dy - 40} width={192} height={80} fill={D1} />
      {Array.from({ length: panels + 1 }).map((_, i) => {
        const o = (drift * 3) % 1;
        const a0 = Math.max(0, (Math.PI * (i - 1 + o)) / panels);
        const a1 = Math.min(Math.PI, (Math.PI * (i + o)) / panels);
        const x0 = cx - 96 * Math.cos(a0);
        const x1 = cx - 96 * Math.cos(a1);
        if (x1 <= x0) return null;
        const lit = Math.sin((a0 + a1) / 2 - 0.5);
        return (
          <g key={i}>
            <rect x={x0} y={dy - 40} width={x1 - x0} height={80} fill={lit > 0 ? D4 : D2} opacity={0.4 + 0.5 * Math.abs(lit)} />
            <line x1={x0} y1={dy - 40} x2={x0} y2={dy + 40} stroke={D0} strokeWidth={2} />
            <g stroke={D0} strokeWidth={2} opacity={0.6}>
              <line x1={x0 + (x1 - x0) * 0.25} y1={dy - 22} x2={x0 + (x1 - x0) * 0.75} y2={dy - 22} />
              <line x1={x0 + (x1 - x0) * 0.25} y1={dy + 4} x2={x0 + (x1 - x0) * 0.65} y2={dy + 4} />
            </g>
          </g>
        );
      })}
      <ellipse cx={cx} cy={dy - 40} rx={96} ry={14} fill={D2} stroke={D0} strokeWidth={3} />
      <ellipse cx={cx} cy={dy + 40} rx={96} ry={14} fill="none" stroke={D0} strokeWidth={3} />
      {/* orbit model */}
      <line x1={cx} y1={dy - 44} x2={cx} y2={ty} stroke={D0} strokeWidth={6} />
      <g transform={`translate(${cx},${ty - 30})`} fill="none" stroke={D0} strokeWidth={4}>
        {[0, 60, 120].map((a, i) => {
          const t = drift * Math.PI * 2 + i * 2.1;
          return (
            <g key={a} transform={`rotate(${a})`}>
              <ellipse rx={62} ry={20} />
              <circle cx={62 * Math.cos(t)} cy={20 * Math.sin(t)} r={6} fill={D0} />
            </g>
          );
        })}
        <circle r={14} fill={D0} />
        <circle cx={-4} cy={-4} r={4} fill={D5} stroke="none" />
      </g>
    </svg>
  );
};

/** ArchiveShelves: the tagged box (fractions of the 800 x 620 box). */
export const ARCHIVE_BOX = { x: 418 / 800, y: 316 / 620 };

/**
 * Beat 10: rows of archive shelving under a hanging lamp, packed with document boxes; one box in the
 * middle bay is lighter and pulled half out. labels shows one built-in typed tag "SANBORN PAPERS"
 * (42 px in the box) hung on a string from that box; turn off to overlay your own.
 */
export const ArchiveShelves: React.FC<SceneProps & { labels?: boolean }> = ({ w, h, drift = 0, labels = true }) => {
  const id = useIds("kryarch");
  const r = rng(9061);
  const shelves = [150, 260, 370, 480];
  const bays = [
    [40, 270],
    [290, 520],
    [540, 770],
  ];
  const bx = ARCHIVE_BOX.x * 800;
  const by = ARCHIVE_BOX.y * 620;
  const tag = "SANBORN PAPERS";
  const ts = 42;
  const tw = tag.length * ts * 0.6 + 20;
  const tx = 400 - tw / 2;
  const tyTop = 470;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("lamp")} cx="0.5" cy="0.25" r="0.65">
          <stop offset="0" stopColor={D5} stopOpacity={0.5} />
          <stop offset="1" stopColor={D5} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={800} height={620} fill={D0} />
      <rect width={800} height={620} fill={`url(#${id("lamp")})`} />
      {bays.map(([x0, x1], b) => (
        <g key={b}>
          <rect x={x0} y={40} width={x1 - x0} height={560} fill={D1} />
          {shelves.map((sy, s) => {
            const boxes: React.ReactNode[] = [];
            let x = x0 + 8;
            let k = 0;
            while (x < x1 - 30) {
              const bw = 40 + r() * 26;
              const w2 = Math.min(bw, x1 - 8 - x);
              const special = b === 1 && s === 1 && k === 2;
              const bh = 78 + r() * 10;
              if (!special) {
                boxes.push(
                  <g key={k}>
                    <rect x={x} y={sy + 100 - bh} width={w2 - 4} height={bh} fill={r() > 0.5 ? D2 : D3} />
                    <rect x={x + w2 * 0.2} y={sy + 100 - bh + 14} width={w2 * 0.5} height={14} fill={D4} opacity={0.7} />
                  </g>,
                );
              }
              x += w2;
              k++;
            }
            return <g key={s}>{boxes}</g>;
          })}
          {shelves.map((sy) => (
            <rect key={sy} x={x0} y={sy + 100} width={x1 - x0} height={10} fill={D0} />
          ))}
          <rect x={x0} y={40} width={8} height={560} fill={D0} />
          <rect x={x1 - 8} y={40} width={8} height={560} fill={D0} />
        </g>
      ))}
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.5} color={D0} opacity={0.4} />
      {/* the pulled-out box, lit */}
      <rect x={bx - 36} y={by - 48} width={84} height={98} fill={D5} stroke={D0} strokeWidth={3} />
      <rect x={bx - 36} y={by - 48} width={84} height={14} fill={D6} />
      <rect x={bx - 20} y={by - 16} width={48} height={18} fill={D3} />
      {/* hanging lamp */}
      <line x1={400 + drift * 6} y1={0} x2={400 + drift * 6} y2={22} stroke={D0} strokeWidth={3} />
      <path d={`M${370 + drift * 6},40 L${430 + drift * 6},40 L${416 + drift * 6},20 L${384 + drift * 6},20 Z`} fill={D0} />
      <ellipse cx={400 + drift * 6} cy={40} rx={30} ry={5} fill={D6} />
      {labels ? (
        <g>
          <line x1={bx + 6} y1={by + 50} x2={400} y2={tyTop} stroke={PHOTO} strokeWidth={2.5} opacity={0.9} />
          <rect x={tx} y={tyTop} width={tw} height={ts * 1.35} fill={PHOTO} />
          <circle cx={400} cy={tyTop + 10} r={4} fill={INK} />
          <text x={tx + 10} y={tyTop + ts * 1.04} fontFamily={TYPE} fontSize={ts} fill={INK} letterSpacing={1}>
            {tag}
          </text>
        </g>
      ) : null}
    </svg>
  );
};
