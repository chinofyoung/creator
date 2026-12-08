import React from "react";
import { ink } from "../palette";
import { bodyFont, titleFont } from "../fonts";
import { ell, fmt, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
import { Sparkle } from "./human";
import { Bubble, Foam, PorterDefs, PorterGloss, PorterPlate, rnd } from "./porter";

/**
 * Ep 7 street props: Georgian London. Narrow brick houses of the St Giles rookery (which can fold and
 * collapse into rubble), the Tavistock Arms pub on a corner (whose side wall can be breached), the
 * modern theatre that stands on the brewery site today, and a small round wall plaque.
 */

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Lines for brick coursing across a rectangle. */
const Coursing: React.FC<{ x0: number; x1: number; top: number; bottom?: number; sw: number; step?: number }> = ({ x0, x1, top, bottom = 0, sw, step = 14 }) => (
  <g stroke={ink.outline} strokeWidth={sw * 0.7} opacity={0.2}>
    {Array.from({ length: Math.max(0, Math.floor((bottom - top) / step) - 1) }).map((_, i) => (
      <path key={i} d={`M${x0 + 2},${top + step * (i + 1)} L${x1 - 2},${top + step * (i + 1)}`} />
    ))}
  </g>
);

/** A Georgian sash window (six-over-six panes) with a stone sill; `dark` = an unlit room. */
const Sash: React.FC<{ x: number; y: number; ww: number; hh: number; w: number; off: number; sw: number; lod: boolean; lit?: boolean; patched?: boolean }> = ({
  x,
  y,
  ww,
  hh,
  w,
  off,
  sw,
  lod,
  lit,
  patched,
}) => (
  <g>
    <Plate d={`M${x},${y} L${x + ww},${y} L${x + ww},${y + hh} L${x},${y + hh} Z`} fill={lit ? ink.mustard : ink.navy} w={w * 0.6} off={off * 0.3} ht={lit ? undefined : "ht-navy"} htOpacity={0.4} />
    {patched && !lod && <path d={`M${x + ww * 0.36},${y + hh * 0.52} L${x + ww * 0.64},${y + hh * 0.52} L${x + ww * 0.64},${y + hh * 0.75} L${x + ww * 0.36},${y + hh * 0.75} Z`} fill={ink.khaki} />}
    {!lod && (
      <path
        d={`M${x + ww / 3},${y} L${x + ww / 3},${y + hh} M${x + (2 * ww) / 3},${y} L${x + (2 * ww) / 3},${y + hh} M${x},${y + hh / 4} L${x + ww},${y + hh / 4} M${x},${y + hh / 2} L${x + ww},${y + hh / 2} M${x},${y + (3 * hh) / 4} L${x + ww},${y + (3 * hh) / 4}`}
        stroke={ink.paper}
        strokeWidth={sw * 1.1}
        opacity={0.65}
      />
    )}
    <path d={`M${x - 4},${y + hh + 3} L${x + ww + 4},${y + hh + 3}`} stroke={ink.paper} strokeWidth={6} />
    <path d={`M${x - 4},${y + hh + 6} L${x + ww + 4},${y + hh + 6}`} stroke={ink.outline} strokeWidth={sw} />
    {/* flat brick arch over the window */}
    <path d={`M${x - 2},${y - 5} L${x + ww + 2},${y - 5}`} stroke={ink.outline} strokeWidth={sw * 1.6} opacity={0.5} />
  </g>
);

// ---- Georgian house -----------------------------------------------------------------------------

export type GeorgianHouseProps = {
  /** Ground point under the middle of the house. */
  x: number;
  y: number;
  /** 1 = about 200 px wide and 460 px tall to the chimney pots (variant 0). */
  scale?: number;
  /** 0, 1 or 2: width, height, brick tone and details. */
  variant?: 0 | 1 | 2;
  /** 0..1: cracks open (0..0.15), then the house tilts and folds down into a heap of rubble, with dust. */
  collapse?: number;
};

type HouseSpec = { w: number; floors: number; fill: string; ht: string; htO: number; door: "left" | "right"; shutter?: boolean; patched?: number };
const HOUSES: HouseSpec[] = [
  { w: 200, floors: 3, fill: ink.brick, ht: "ht-brick", htO: 0.35, door: "left", patched: 3 },
  { w: 180, floors: 3, fill: ink.khaki, ht: "ht-navy", htO: 0.3, door: "right", shutter: true },
  { w: 210, floors: 2, fill: ink.brick, ht: "ht-navy", htO: 0.35, door: "left", patched: 1 },
];
const GF = 104; // ground floor height
const FL = 92; // upper floor height

/** A narrow, plain, three-storey brick house of the St Giles rookery. */
export const GeorgianHouse: React.FC<GeorgianHouseProps> = ({ x, y, scale = 1, variant = 0, collapse = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("house");
  const sw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
  const h = HOUSES[variant] ?? HOUSES[0];
  const c = clamp01(collapse);
  const W2 = h.w / 2;
  const top = -(GF + h.floors * FL);
  const crack = clamp01(c / 0.15);
  const fall = smooth(clamp01((c - 0.15) / 0.85));
  const tiltDir = variant === 1 ? -1 : 1;
  const tilt = tiltDir * (6 * crack + 10 * fall);
  const sink = fall * (-top + 90);
  const heapH = 30 + 90 * smooth(clamp01((c - 0.2) / 0.8));
  const dust = c > 0.15 ? Math.sin(Math.PI * clamp01((c - 0.15) / 0.85)) : 0;

  const cols = h.w > 190 ? 3 : 2;
  const winW = 34;
  const gap = (h.w - cols * winW) / (cols + 1);
  const windows: React.ReactNode[] = [];
  for (let f = 0; f < h.floors; f++) {
    const wy = -GF - f * FL - FL + 16;
    for (let ci = 0; ci < cols; ci++) {
      const wx = -W2 + gap + ci * (winW + gap);
      windows.push(<Sash key={`${f}-${ci}`} x={wx} y={wy} ww={winW} hh={f === 0 ? 64 : 58} w={w} off={off} sw={sw} lod={lod} patched={h.patched === f * cols + ci} lit={(f + ci + variant) % 4 === 3} />);
    }
  }
  const doorX = h.door === "left" ? -W2 + 46 : W2 - 46;
  const shopX = h.door === "left" ? W2 - 62 : -W2 + 62;

  const houseBody = (
    <g>
      {/* chimney stacks on the party walls */}
      {[-W2 + 18, W2 - 18].map((cx, i) => (
        <g key={i}>
          <Plate d={`M${cx - 16},${top - 30} L${cx - 16},${top - 92} L${cx + 16},${top - 92} L${cx + 16},${top - 30} Z`} fill={h.fill} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.4} />
          <Plate d={`M${cx - 20},${top - 92} L${cx + 20},${top - 92} L${cx + 20},${top - 100} L${cx - 20},${top - 100} Z`} fill={ink.paper} w={w * 0.6} off={0} />
          {[-8, 8].map((px) => (
            <Plate key={px} d={`M${cx + px - 5},${top - 100} L${cx + px + 5},${top - 100} L${cx + px + 4},${top - 116} L${cx + px - 4},${top - 116} Z`} fill={ink.brick} w={w * 0.5} off={0} />
          ))}
        </g>
      ))}
      {/* slate roof */}
      <Plate d={`M${-W2 - 6},${top} L${-W2 + 26},${top - 62} L${W2 - 26},${top - 62} L${W2 + 6},${top} Z`} fill={ink.navy} w={w * 0.85} off={off * 0.5} ht="ht-navy" htOpacity={0.5} />
      {!lod && <path d={`M${-W2 + 8},${top - 20} L${W2 - 8},${top - 20} M${-W2 + 18},${top - 40} L${W2 - 18},${top - 40}`} stroke={ink.outline} strokeWidth={sw} opacity={0.4} />}
      {/* dormer */}
      <Plate d={`M-16,${top - 4} L-16,${top - 44} L0,${top - 58} L16,${top - 44} L16,${top - 4} Z`} fill={h.fill} w={w * 0.7} off={off * 0.4} />
      <Plate d={`M-9,${top - 10} L9,${top - 10} L9,${top - 38} L-9,${top - 38} Z`} fill={ink.navy} w={w * 0.5} off={0} />
      {/* facade */}
      <Plate d={`M${-W2},0 L${-W2},${top} L${W2},${top} L${W2},0 Z`} fill={h.fill} w={w} off={off} ht={h.ht} htOpacity={h.htO} />
      {!lod && <Coursing x0={-W2} x1={W2} top={top} sw={sw} />}
      {/* parapet coping and a plain string course */}
      <Plate d={`M${-W2 - 6},${top} L${W2 + 6},${top} L${W2 + 6},${top + 10} L${-W2 - 6},${top + 10} Z`} fill={ink.paper} w={w * 0.6} off={off * 0.3} />
      <path d={`M${-W2},${-GF} L${W2},${-GF}`} stroke={ink.paper} strokeWidth={6} />
      <path d={`M${-W2},${-GF + 4} L${W2},${-GF + 4}`} stroke={ink.outline} strokeWidth={sw} opacity={0.7} />
      {windows}
      {/* door with fanlight */}
      <Plate d={`M${doorX - 20},-6 L${doorX - 20},-70 L${doorX + 20},-70 L${doorX + 20},-6 Z`} fill={variant === 1 ? ink.brick : ink.navy2} w={w * 0.7} off={off * 0.4} />
      <Plate d={`M${doorX - 22},-72 A22,20 0 0,1 ${doorX + 22},-72 Z`} fill={ink.paper} w={w * 0.6} off={0} />
      {!lod && <path d={`M${doorX},-72 L${doorX},-90 M${doorX - 14},-74 L${doorX - 9},-87 M${doorX + 14},-74 L${doorX + 9},-87`} stroke={ink.outline} strokeWidth={sw} />}
      {!lod && <path d={`M${doorX - 14},-60 L${doorX - 14},-38 L${doorX - 3},-38 L${doorX - 3},-60 Z M${doorX + 3},-60 L${doorX + 3},-38 L${doorX + 14},-38 L${doorX + 14},-60 Z`} stroke={ink.outline} strokeWidth={sw} fill="none" opacity={0.5} />}
      <circle cx={doorX + 12} cy={-36} r={2.6} fill={ink.mustard} stroke={ink.outline} strokeWidth={sw * 0.6} />
      <Plate d={`M${doorX - 28},0 L${doorX + 28},0 L${doorX + 28},-7 L${doorX - 28},-7 Z`} fill={ink.paper} w={w * 0.5} off={0} />
      {/* ground-floor window, or a shop with shutters */}
      {h.shutter ? (
        <g>
          <Plate d={`M${shopX - 40},-12 L${shopX + 40},-12 L${shopX + 40},-82 L${shopX - 40},-82 Z`} fill={ink.navy2} w={w * 0.7} off={off * 0.4} />
          {!lod && <path d={`M${shopX - 20},-12 L${shopX - 20},-82 M${shopX},-12 L${shopX},-82 M${shopX + 20},-12 L${shopX + 20},-82`} stroke={ink.outline} strokeWidth={sw} opacity={0.6} />}
          <path d={`M${shopX - 44},-86 L${shopX + 44},-86`} stroke={ink.paper} strokeWidth={8} />
        </g>
      ) : (
        <Sash x={shopX - 20} y={-86} ww={40} hh={64} w={w} off={off} sw={sw} lod={lod} />
      )}
      {/* crack running from a window corner */}
      {crack > 0 && (
        <path
          d={`M${fmt(-W2 * 0.1)},${fmt(top + 14)} l10,${fmt(28 * crack)} l-12,${fmt(26 * crack)} l14,${fmt(30 * crack)} l-8,${fmt(34 * crack)} l10,${fmt(40 * crack)} l-14,${fmt(44 * crack)}`}
          fill="none"
          stroke={ink.outline}
          strokeWidth={w * 0.6}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}
    </g>
  );

  // rubble heap: a lumpy mound of brick, stone and a couple of broken beams
  const heap = (() => {
    if (c <= 0.15) return null;
    const hw = W2 + 50;
    const n = 9;
    let d = `M${-hw},0`;
    for (let i = 1; i < n; i++) {
      const t = i / n;
      const yy = -heapH * Math.sin(Math.PI * t) * (0.8 + 0.3 * rnd(i, 81));
      d += ` L${fmt(-hw + 2 * hw * t)},${fmt(yy)}`;
    }
    d += ` L${hw},0 Z`;
    const bricks = Array.from({ length: lod ? 8 : 16 }, (_, i) => {
      const t = rnd(i, 83);
      const bx = -hw * 0.8 + 1.6 * hw * t;
      const by = -heapH * Math.sin(Math.PI * (0.1 + 0.8 * t)) * (0.3 + 0.6 * rnd(i, 84));
      const rot = rnd(i, 85) * 180;
      const fill = i % 4 === 0 ? ink.paper : i % 3 === 0 ? ink.khaki : ink.brick;
      return <Plate key={i} d={`M${fmt(bx - 12)},${fmt(by - 5)} L${fmt(bx + 12)},${fmt(by - 5)} L${fmt(bx + 12)},${fmt(by + 5)} L${fmt(bx - 12)},${fmt(by + 5)} Z`} fill={fill} w={w * 0.5} off={0} />;
    }).map((el, i) => (
      <g key={i} transform={`rotate(${fmt(rnd(i, 85) * 60 - 30)} ${fmt(-hw * 0.8 + 1.6 * hw * rnd(i, 83))} ${fmt(-heapH * 0.4)})`}>
        {el}
      </g>
    ));
    return (
      <g>
        <Plate d={d} fill={h.fill} w={w * 0.9} off={off * 0.5} ht="ht-navy" htOpacity={0.55} />
        {/* beams */}
        <Plate d={`M${fmt(-hw * 0.5)},${fmt(-heapH * 0.3)} L${fmt(-hw * 0.05)},${fmt(-heapH * 1.15)} L${fmt(hw * 0.03)},${fmt(-heapH * 1.08)} L${fmt(-hw * 0.4)},${fmt(-heapH * 0.22)} Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.3} ht="ht-khaki" htOpacity={0.5} />
        <Plate d={`M${fmt(hw * 0.15)},${fmt(-heapH * 0.5)} L${fmt(hw * 0.75)},${fmt(-heapH * 0.95)} L${fmt(hw * 0.78)},${fmt(-heapH * 0.86)} L${fmt(hw * 0.2)},${fmt(-heapH * 0.4)} Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.3} />
        {bricks}
        {/* a broken sash frame */}
        <path d={`M${fmt(hw * 0.3)},${fmt(-heapH * 0.55)} l26,-10 l8,22 l-26,10 Z`} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
      </g>
    );
  })();

  const dustPuffs: Bubble[] =
    dust > 0
      ? Array.from({ length: 9 }, (_, i): Bubble => {
          const t = i / 8;
          const rise = clamp01((c - 0.15) / 0.85);
          return [(-W2 - 40 + (h.w + 80) * t) * (1 + 0.3 * rise), -heapH * 0.6 - rise * (80 + 60 * rnd(i, 87)) - 30 * Math.sin(Math.PI * t), (28 + 20 * rnd(i, 88)) * (0.6 + 0.6 * dust)];
        })
      : [];

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <clipPath id={`${id}-above`}>
          <rect x={-2000} y={-3000} width={4000} height={3000} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-above)`}>
        <g transform={`translate(0,${fmt(sink)}) rotate(${fmt(tilt)} ${tiltDir * W2} 0)`}>{houseBody}</g>
      </g>
      {heap}
      {dust > 0 && (
        <g opacity={0.85 * dust}>
          <Foam bubbles={dustPuffs} w={w * 0.6} rings={false} />
          {dustPuffs.map(([cx, cy, r], i) => (
            <circle key={i} cx={fmt(cx)} cy={fmt(cy)} r={fmt(r * 0.9)} fill="url(#ht-khaki)" opacity={0.6} />
          ))}
        </g>
      )}
    </g>
  );
};

// ---- Pub front ----------------------------------------------------------------------------------

export type PubFrontProps = {
  /** Ground point under the middle of the pub's front (the side wall runs off to the left of it). */
  x: number;
  y: number;
  /** 1 = about 480 px wide including the side wall, 420 px tall to the chimneys. */
  scale?: number;
  /** Name on the fascia. Default "TAVISTOCK ARMS". */
  name?: string;
  /** 0..1: the left side wall cracks, then a ragged hole bursts open, bricks tumble, porter pours through. */
  breach?: number;
};

const PW = 170; // half width of the front
const SIDE = 140; // receding side wall depth (to the left)
const PT = -300; // parapet top

/** A Georgian corner pub: painted timber front, gilt name board, small-paned windows, a hanging sign. */
export const PubFront: React.FC<PubFrontProps> = ({ x, y, scale = 1, name = "TAVISTOCK ARMS", breach = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("pub");
  const sw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
  const b = clamp01(breach);
  const crack = clamp01(b / 0.2);
  const open = smooth(clamp01((b - 0.15) / 0.6));
  const pour = clamp01((b - 0.45) / 0.55);

  const sx0 = -PW - SIDE;
  const side = `M${sx0},-24 L${sx0},${PT + 26} L${-PW},${PT} L${-PW},0 Z`;
  // side-wall point at depth f (0 = far left edge, 1 = corner) and height v (0 = ground, 1 = top)
  const sp = (f: number, v: number): [number, number] => {
    const xx = sx0 + SIDE * f;
    const yb = -24 + 24 * f;
    const yt = PT + 26 - 26 * f;
    return [xx, yb + (yt - yb) * v];
  };
  // breach hole centre and ragged outline
  const hc = sp(0.5, 0.36);
  const hole = (() => {
    if (open <= 0) return "";
    const n = 14;
    const out: string[] = [];
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n;
      const r = (i % 2 ? 0.72 : 1) * (0.85 + 0.3 * rnd(i, 91));
      const xx = hc[0] + Math.cos(a) * 60 * open * r;
      const yy = Math.min(-2, hc[1] + Math.sin(a) * 84 * open * r + Math.cos(a) * 10);
      out.push(`${fmt(xx)},${fmt(yy)}`);
    }
    return `M${out.join(" L")} Z`;
  })();

  const flying = b > 0.15 && b < 0.95;
  const bricks = flying
    ? Array.from({ length: lod ? 6 : 10 }, (_, i) => {
        const t = clamp01((b - 0.15 - rnd(i, 93) * 0.15) / 0.6);
        if (t <= 0) return null;
        const a = Math.PI * (0.9 + 0.6 * rnd(i, 94));
        const dist = 30 + 140 * t;
        const bx = hc[0] + Math.cos(a) * dist;
        const by = hc[1] + Math.sin(a) * dist * 0.6 + 160 * t * t;
        if (by > -4) return null;
        return (
          <g key={i} transform={`rotate(${fmt(t * 300 * (i % 2 ? 1 : -1))} ${fmt(bx)} ${fmt(by)})`}>
            <Plate d={`M${fmt(bx - 10)},${fmt(by - 4.5)} L${fmt(bx + 10)},${fmt(by - 4.5)} L${fmt(bx + 10)},${fmt(by + 4.5)} L${fmt(bx - 10)},${fmt(by + 4.5)} Z`} fill={i % 4 ? ink.brick : ink.paper} w={w * 0.5} off={0} />
          </g>
        );
      })
    : null;

  const winPanes = (x0: number, y0: number, ww: number, hh: number) => (
    <g>
      <Plate d={`M${x0},${y0} L${x0 + ww},${y0} L${x0 + ww},${y0 + hh} L${x0},${y0 + hh} Z`} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
      <path d={`M${x0},${y0} L${x0 + ww},${y0} L${x0 + ww},${y0 + hh} L${x0},${y0 + hh} Z`} fill="url(#ht-brick)" opacity={0.35} />
      {!lod && (
        <g stroke={ink.navy} strokeWidth={sw * 1.6}>
          {[1, 2, 3, 4].map((i) => (
            <path key={`v${i}`} d={`M${x0 + (ww * i) / 5},${y0} L${x0 + (ww * i) / 5},${y0 + hh}`} />
          ))}
          {[1, 2, 3].map((i) => (
            <path key={`h${i}`} d={`M${x0},${y0 + (hh * i) / 4} L${x0 + ww},${y0 + (hh * i) / 4}`} />
          ))}
        </g>
      )}
    </g>
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <PorterDefs id={id} screen={screen} />
      {/* chimneys and roof */}
      {[-PW + 40, PW - 50].map((cx, i) => (
        <g key={i}>
          <Plate d={`M${cx - 18},${PT + 10} L${cx - 18},${PT - 70} L${cx + 18},${PT - 70} L${cx + 18},${PT + 10} Z`} fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.4} />
          <Plate d={`M${cx - 22},${PT - 70} L${cx + 22},${PT - 70} L${cx + 22},${PT - 78} L${cx - 22},${PT - 78} Z`} fill={ink.paper} w={w * 0.6} off={0} />
          {[-8, 8].map((px) => (
            <Plate key={px} d={`M${cx + px - 5},${PT - 78} L${cx + px + 5},${PT - 78} L${cx + px + 4},${PT - 94} L${cx + px - 4},${PT - 94} Z`} fill={ink.brick} w={w * 0.5} off={0} />
          ))}
        </g>
      ))}
      <Plate d={`M${sx0 + 6},${PT + 26} L${sx0 + 40},${PT - 20} L${PW - 30},${PT - 34} L${PW},${PT} L${-PW},${PT} Z`} fill={ink.navy} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.5} />

      {/* side wall, in shadow */}
      <Plate d={side} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
      <path d={side} fill={ink.outline} opacity={0.28} />
      {!lod && (
        <g stroke={ink.outline} strokeWidth={sw * 0.7} opacity={0.22}>
          {Array.from({ length: 19 }).map((_, i) => {
            const v = (i + 1) / 20;
            const [ax, ay] = sp(0, v);
            const [bx, by] = sp(1, v);
            return <path key={i} d={`M${fmt(ax)},${fmt(ay)} L${fmt(bx)},${fmt(by)}`} />;
          })}
        </g>
      )}
      {/* side windows (upper floor) */}
      {[0.3, 0.7].map((f) => {
        const [ax, ay] = sp(f - 0.1, 0.62);
        const [bx, by] = sp(f + 0.1, 0.62);
        return <Plate key={f} d={`M${fmt(ax)},${fmt(ay)} L${fmt(bx)},${fmt(by)} L${fmt(bx)},${fmt(by - 56)} L${fmt(ax)},${fmt(ay - 58)} Z`} fill={ink.navy} w={w * 0.6} off={off * 0.3} />;
      })}

      {/* front: brick upper floor */}
      <Plate d={`M${-PW},0 L${-PW},${PT} L${PW},${PT} L${PW},0 Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
      {!lod && <Coursing x0={-PW} x1={PW} top={PT} bottom={-160} sw={sw} />}
      <Plate d={`M${-PW - 6},${PT} L${PW + 6},${PT} L${PW + 6},${PT + 12} L${-PW - 6},${PT + 12} Z`} fill={ink.paper} w={w * 0.6} off={off * 0.3} />
      {[-110, -20, 70].map((wx) => (
        <Sash key={wx} x={wx} y={PT + 36} ww={40} hh={70} w={w} off={off} sw={sw} lod={lod} />
      ))}

      {/* painted timber pub front */}
      <Plate d={`M${-PW - 4},0 L${-PW - 4},-168 L${PW + 4},-168 L${PW + 4},0 Z`} fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
      {/* fascia with the name */}
      <Plate d={`M${-PW - 10},-172 L${PW + 10},-172 L${PW + 10},-130 L${-PW - 10},-130 Z`} fill={ink.navy} w={w * 0.9} off={off * 0.5} />
      <path d={`M${-PW},-165 L${PW},-165 L${PW},-137 L${-PW},-137 Z`} fill="none" stroke={ink.mustard} strokeWidth={sw * 1.3} />
      <text x={0} y={-140} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={25} letterSpacing={3} fill={ink.mustard}>
        {name}
      </text>
      {/* pilasters */}
      {[-PW + 6, -32, 32, PW - 6].map((px) => (
        <Plate key={px} d={`M${px - 7},-6 L${px - 7},-128 L${px + 7},-128 L${px + 7},-6 Z`} fill={ink.navy} w={w * 0.6} off={off * 0.3} />
      ))}
      {winPanes(-PW + 20, -118, 112, 84)}
      {winPanes(PW - 132, -118, 112, 84)}
      {/* door */}
      <Plate d={`M-24,-6 L-24,-112 L24,-112 L24,-6 Z`} fill={ink.brick} w={w * 0.7} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
      {!lod && <path d="M-16,-100 L-2,-100 L-2,-66 L-16,-66 Z M2,-100 L16,-100 L16,-66 L2,-66 Z M-16,-56 L-2,-56 L-2,-16 L-16,-16 Z M2,-56 L16,-56 L16,-16 L2,-16 Z" stroke={ink.outline} strokeWidth={sw} fill="none" opacity={0.5} />}
      <circle cx={14} cy={-58} r={3} fill={ink.mustard} stroke={ink.outline} strokeWidth={sw * 0.6} />
      <Plate d={`M${-PW - 8},0 L${PW + 8},0 L${PW + 8},-8 L${-PW - 8},-8 Z`} fill={ink.paper} w={w * 0.5} off={0} />
      {/* lantern by the door */}
      <path d="M30,-112 L44,-112 L44,-102" stroke={ink.outline} strokeWidth={w * 0.5} fill="none" />
      <Plate d="M37,-102 L51,-102 L49,-82 L39,-82 Z" fill={ink.mustard} w={w * 0.5} off={0} />
      {/* hanging sign on a bracket at the corner */}
      <path d={`M${PW},${PT + 130} L${PW + 70},${PT + 130} M${PW},${PT + 112} L${PW + 30},${PT + 130}`} stroke={ink.outline} strokeWidth={w * 0.7} strokeLinecap="round" />
      <path d={`M${PW + 30},${PT + 130} L${PW + 30},${PT + 140} M${PW + 64},${PT + 130} L${PW + 64},${PT + 140}`} stroke={ink.outline} strokeWidth={w * 0.4} />
      <Plate d={`M${PW + 22},${PT + 140} L${PW + 72},${PT + 140} L${PW + 72},${PT + 200} L${PW + 22},${PT + 200} Z`} fill={ink.navy} w={w * 0.7} off={off * 0.4} />
      {/* a tankard emblem */}
      <Plate d={`M${PW + 36},${PT + 156} L${PW + 54},${PT + 156} L${PW + 52},${PT + 188} L${PW + 38},${PT + 188} Z`} fill={ink.mustard} w={w * 0.4} off={0} />
      <path d={`M${PW + 54},${PT + 162} Q${PW + 64},${PT + 166} ${PW + 53},${PT + 180}`} stroke={ink.mustard} strokeWidth={3} fill="none" />
      <Foam bubbles={[[PW + 40, PT + 155, 4.5], [PW + 46, PT + 153, 5], [PW + 52, PT + 155, 4.5]]} w={sw} rings={false} />

      {/* the breach in the side wall */}
      {crack > 0 && (
        <path
          d={`M${fmt(hc[0])},${fmt(hc[1] - 60)} l-8,${fmt(-20 * crack)} l10,${fmt(-22 * crack)} M${fmt(hc[0] + 30)},${fmt(hc[1] - 30)} l14,${fmt(-18 * crack)} l-4,${fmt(-20 * crack)} M${fmt(hc[0] - 34)},${fmt(hc[1] + 10)} l-18,${fmt(-8 * crack)} l-8,${fmt(10 * crack)} M${fmt(hc[0])},${fmt(hc[1])} l-10,-24 l12,-20 l-8,-22`}
          fill="none"
          stroke={ink.outline}
          strokeWidth={w * 0.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={crack}
        />
      )}
      {open > 0 && (
        <g>
          <path d={hole} fill={ink.outline} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
          {/* broken brick ends round the hole */}
          {!lod &&
            Array.from({ length: 8 }).map((_, i) => {
              const a = (Math.PI * 2 * i) / 8 + 0.3;
              const bx = hc[0] + Math.cos(a) * 54 * open;
              const by = Math.min(-8, hc[1] + Math.sin(a) * 76 * open);
              return <rect key={i} x={fmt(bx - 8)} y={fmt(by - 4)} width={16} height={8} fill={ink.brick} stroke={ink.outline} strokeWidth={sw} transform={`rotate(${fmt((a * 180) / Math.PI)} ${fmt(bx)} ${fmt(by)})`} />;
            })}
          {pour > 0 && (
            <g>
              {/* porter pushing in through the hole and spilling down to the street */}
              <PorterPlate
                d={`M${fmt(hc[0] - 46 * open)},${fmt(hc[1] + 40)} Q${fmt(hc[0])},${fmt(hc[1] + 20 - 18 * pour)} ${fmt(hc[0] + 46 * open)},${fmt(hc[1] + 40)} L${fmt(hc[0] + 70 + 40 * pour)},0 L${fmt(hc[0] - 80 - 50 * pour)},0 Z`}
                id={id}
                w={w * 0.8}
                off={off * 0.5}
              />
              <PorterGloss d={`M${fmt(hc[0] - 20)},${fmt(hc[1] + 20)} Q${fmt(hc[0] - 30)},${fmt(hc[1] + 60)} ${fmt(hc[0] - 60)},-10`} width={Math.max(4, 2.6 / screen)} glint={false} />
              <Foam
                bubbles={Array.from({ length: 7 }, (_, i): Bubble => [hc[0] - 40 * open + (80 * open * i) / 6, hc[1] + 36 + 4 - 14 * pour * Math.sin((Math.PI * i) / 6), 8 + 5 * rnd(i, 95)])}
                w={w * 0.6}
                off={off}
                rings={false}
              />
              <Foam bubbles={Array.from({ length: 6 }, (_, i): Bubble => [hc[0] - 70 - 40 * pour + (150 + 80 * pour) * (i / 5), -6 - 6 * rnd(i, 96), 6 + 5 * rnd(i, 97)])} w={w * 0.5} rings={false} />
            </g>
          )}
        </g>
      )}
      {bricks}
    </g>
  );
};

// ---- Theatre facade -----------------------------------------------------------------------------

export type TheatreFacadeProps = {
  /** Ground point under the middle of the facade. */
  x: number;
  y: number;
  /** 1 = about 620 px wide and 560 px tall. */
  scale?: number;
  /** 0..1: marquee bulbs light in a chase from the left; at 1 everything glows, windows lit. */
  lights?: number;
  /** Marquee text. Default "THEATRE" (generic: no real theatre's name or logo). */
  label?: string;
};

/** A generic 20th-century West End theatre front at evening: stepped deco block, marquee and bulbs. */
export const TheatreFacade: React.FC<TheatreFacadeProps> = ({ x, y, scale = 1, lights = 1, label = "THEATRE" }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const sw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
  const L = clamp01(lights);
  const bulbs: { x: number; y: number }[] = [];
  for (let i = 0; i <= 26; i++) bulbs.push({ x: -286 + i * 22, y: -246 });
  for (let i = 0; i <= 26; i++) bulbs.push({ x: -286 + i * 22, y: -172 });
  const nLit = Math.round(L * bulbs.length);
  const litBulb = (i: number) => (i % 27) < Math.ceil(nLit / 2) || L >= 1;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* stepped deco block */}
      <Plate d="M-260,0 L-260,-430 L-200,-430 L-200,-480 L-110,-480 L-110,-540 L110,-540 L110,-480 L200,-480 L200,-430 L260,-430 L260,0 Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.45} />
      {/* stone fins */}
      {[-150, -75, 0, 75, 150].map((fx) => (
        <Plate key={fx} d={`M${fx - 9},-270 L${fx - 9},${fx === 0 ? -530 : Math.abs(fx) > 100 ? -470 : -520} L${fx + 9},${fx === 0 ? -530 : Math.abs(fx) > 100 ? -470 : -520} L${fx + 9},-270 Z`} fill={ink.paper} w={w * 0.6} off={off * 0.3} ht="ht-khaki" htOpacity={0.3} />
      ))}
      {/* tall windows between the fins */}
      {[-112, -38, 38, 112].map((wx) => (
        <Plate key={wx} d={`M${wx - 24},-290 L${wx - 24},-450 L${wx + 24},-450 L${wx + 24},-290 Z`} fill={L > 0.5 ? ink.mustard : ink.navy} w={w * 0.6} off={off * 0.3} ht={L > 0.5 ? "ht-brick" : "ht-navy"} htOpacity={0.3} />
      ))}
      {!lod &&
        [-112, -38, 38, 112].map((wx) => (
          <path key={wx} d={`M${wx},-290 L${wx},-450 M${wx - 24},-370 L${wx + 24},-370`} stroke={ink.outline} strokeWidth={sw * 1.2} opacity={0.6} />
        ))}
      {/* side wings */}
      {[-1, 1].map((s) => (
        <g key={s}>
          {[0, 1].map((r) => (
            <Plate key={r} d={`M${s * 214 - 18},${-300 - r * 70} L${s * 214 + 18},${-300 - r * 70} L${s * 214 + 18},${-250 - r * 70} L${s * 214 - 18},${-250 - r * 70} Z`} fill={L > 0.5 ? ink.mustard : ink.navy} w={w * 0.5} off={off * 0.3} />
          ))}
        </g>
      ))}
      {/* entrance doors under the canopy */}
      <Plate d="M-200,0 L-200,-150 L200,-150 L200,0 Z" fill={ink.navy} w={w * 0.8} off={off * 0.4} />
      {[-150, -75, 0, 75, 150].map((dx) => (
        <Plate key={dx} d={`M${dx - 28},-6 L${dx - 28},-120 L${dx + 28},-120 L${dx + 28},-6 Z`} fill={L > 0 ? ink.mustard : ink.navy2} w={w * 0.5} off={off * 0.3} ht="ht-brick" htOpacity={0.25} />
      ))}
      {!lod && [-150, -75, 0, 75, 150].map((dx) => <path key={dx} d={`M${dx},-6 L${dx},-120`} stroke={ink.outline} strokeWidth={sw} opacity={0.6} />)}
      {/* poster frames either side */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <Plate d={`M${s * 232 - 22},-30 L${s * 232 + 22},-30 L${s * 232 + 22},-118 L${s * 232 - 22},-118 Z`} fill={ink.paper} w={w * 0.6} off={off * 0.3} />
          <path d={`M${s * 232 - 14},-104 L${s * 232 + 14},-104 M${s * 232 - 14},-94 L${s * 232 + 10},-94`} stroke={ink.brick} strokeWidth={4} />
          <Plate d={`M${s * 232 - 12},-84 L${s * 232 + 12},-84 L${s * 232 + 12},-42 L${s * 232 - 12},-42 Z`} fill={ink.brick} w={w * 0.4} off={0} ht="ht-brick" htOpacity={0.4} />
        </g>
      ))}
      {/* marquee canopy */}
      <Plate d="M-300,-256 L300,-256 L300,-162 L-300,-162 Z" fill={ink.navy} w={w} off={off * 0.6} />
      <Plate d="M-286,-232 L286,-232 L286,-186 L-286,-186 Z" fill={ink.paper} w={w * 0.6} off={off * 0.3} />
      <text x={0} y={-192} textAnchor="middle" fontFamily={titleFont} fontSize={50} letterSpacing={10} fill={ink.brick}>
        {label}
      </text>
      <path d="M-300,-162 L300,-162 L290,-150 L-290,-150 Z" fill={ink.outline} />
      {/* bulbs */}
      {bulbs.map((bb, i) => {
        const on = L > 0 && litBulb(i);
        return (
          <g key={i}>
            {on && !lod && <circle cx={bb.x} cy={bb.y} r={13} fill={ink.mustard} opacity={0.35} />}
            <circle cx={bb.x} cy={bb.y} r={5.5} fill={on ? ink.paper : ink.navy2} stroke={ink.outline} strokeWidth={sw} />
          </g>
        );
      })}
      {/* step and pavement edge */}
      <Plate d="M-270,0 L270,0 L270,-8 L-270,-8 Z" fill={ink.paper} w={w * 0.5} off={0} />
    </g>
  );
};

// ---- Plaque -------------------------------------------------------------------------------------

export type PlaqueProps = {
  /** Bottom of the plaque, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = a disc about 130 px across. */
  scale?: number;
  /** 0..1: a glint sweeps across the face, with a sparkle at its brightest. Default 0. */
  glint?: number;
};

/** A small round commemorative wall plaque (generic, not any real scheme's design). */
export const Plaque: React.FC<PlaqueProps> = ({ x, y, scale = 1, glint = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.3;
  const id = useFigureId("plaque");
  const R = 64;
  const g = clamp01(glint);
  const gx = -R * 1.6 + g * R * 3.2;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <clipPath id={`${id}-disc`}>
          <circle cx={0} cy={-R} r={R} />
        </clipPath>
      </defs>
      <Plate d={ell(0, -R, R, R)} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
      <circle cx={0} cy={-R} r={R - 9} fill="none" stroke={ink.paper} strokeWidth={4} />
      {!lod && (
        <g fontFamily={bodyFont} fontWeight={700} fill={ink.paper} textAnchor="middle">
          <text x={0} y={-R - 18} fontSize={10} letterSpacing={1.5}>
            ON THIS SITE
          </text>
          <text x={0} y={-R + 3} fontSize={16} letterSpacing={1}>
            BEER FLOOD
          </text>
          <text x={0} y={-R + 26} fontSize={16} letterSpacing={2}>
            1814
          </text>
        </g>
      )}
      {g > 0 && g < 1 && (
        <g clipPath={`url(#${id}-disc)`}>
          <path d={`M${fmt(gx)},${-2 * R - 10} L${fmt(gx + 26)},${-2 * R - 10} L${fmt(gx - 14)},10 L${fmt(gx - 40)},10 Z`} fill={ink.paper} opacity={0.55} />
        </g>
      )}
      {g > 0.35 && g < 0.85 && <Sparkle x={R * 0.62} y={-R * 1.62} r={16 * Math.sin(Math.PI * ((g - 0.35) / 0.5))} w={w} />}
    </g>
  );
};
