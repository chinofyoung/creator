import React from "react";
import { INK, PHOTO, RED, rng } from "../../../kit/inks";
import { TYPE } from "../../../kit/fonts";
import { clamp01 } from "../../../kit/anim";
import { Fibres } from "../../../kit/desk";
import { Typed } from "../../../kit/type";
import { CashBundleGlyph } from "../../figures/objects";
import { Blur, Dress, D0, D1, D2, D3, D4, D5, D6, FH, FigSvg, FigureScene, FW, HalftoneBands, LampBg, NightSky, RainW, Silhouette, Skeleton, useIds } from "../../figures/common";

// LF01 episode-only prints and paper props for Chapters 2 and 3 (same conventions as parts/places.tsx:
// 1100 x 620 viewBox that slices to fill its box, slate tones only, red only for marker marks).

// ---- 2.2 the copy camera ------------------------------------------------------------------------

/**
 * 2.2: a copy stand under two lamps: a column, a box camera looking straight down, and stacks of
 * twenties laid out flat below it. flash 0..1 = the lamps flaring as a frame is taken.
 */
export const CopyStand: React.FC<FigureScene & { flash?: number }> = ({ w, h, drift = 0, flash = 0 }) => {
  const id = useIds("dbccopy");
  const fl = clamp01(flash);
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={14} />
        <Blur id={id("b4")} sd={4} />
      </defs>
      <LampBg id={id} cx={0.5} cy={0.62} r={0.7} hi={D5} />
      {/* the copy board */}
      <path d="M150,430 L950,430 L1040,600 L60,600 Z" fill={D4} />
      <path d="M150,430 L950,430 L1040,600 L60,600 Z" fill="none" stroke={D2} strokeWidth={3} />
      <HalftoneBands id={id("bht")} x={60} y={430} w={980} h={170} bands={4} maxR={2.2} minR={0.6} color={D0} opacity={0.3} dir="up" />
      {/* bills laid flat */}
      {[-300, -100, 100, 300].map((dx, i) => (
        <g key={i} transform={`translate(${550 + dx + drift * 6},${500 + (i % 2) * 20}) scale(${0.62})`}>
          <CashBundleGlyph seed={i + 3} rotted={0} sand={false} />
        </g>
      ))}
      {/* column and camera */}
      <rect x={880} y={0} width={26} height={440} fill={D0} />
      <rect x={862} y={424} width={64} height={14} fill={D0} />
      <rect x={560} y={150} width={330} height={20} fill={D0} />
      <g transform="translate(480,120)">
        <rect x={0} y={0} width={170} height={120} rx={8} fill={D0} />
        <rect x={10} y={8} width={150} height={10} fill={D2} />
        <rect x={60} y={120} width={50} height={46} fill={D0} />
        <ellipse cx={85} cy={168} rx={26} ry={8} fill={D3} />
      </g>
      {/* two lamps angled in from the sides */}
      {[
        [170, 170, 30],
        [1000, 170, -30],
      ].map(([lx, ly, a], i) => (
        <g key={i} transform={`translate(${lx},${ly}) rotate(${a})`}>
          <rect x={-6} y={-200} width={12} height={180} fill={D0} />
          <path d="M-50,-20 L50,-20 L34,40 L-34,40 Z" fill={D0} />
          <ellipse cx={0} cy={40} rx={34} ry={8} fill={D6} opacity={0.6 + 0.4 * fl} />
        </g>
      ))}
      <ellipse cx={550} cy={500} rx={520} ry={140} fill={D6} opacity={0.12 + 0.45 * fl} filter={`url(#${id("b")})`} />
    </FigSvg>
  );
};

/**
 * 2.2: a strip of 35 mm negative unspooling across the desk (desk px, top-left at x, y). len 0..1 = how
 * far it has run out. Each frame holds a bill with a blacked-out serial (nothing real is reproduced).
 */
export const FilmStrip: React.FC<{ x: number; y: number; frames?: number; len?: number; rot?: number }> = ({ x, y, frames = 7, len = 1, rot = -4 }) => {
  const FWD = 190;
  const H = 150;
  const total = frames * FWD + 30;
  const shown = Math.max(0, Math.min(total, total * clamp01(len)));
  if (shown <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: shown, height: H, overflow: "hidden", transform: `rotate(${rot}deg)`, transformOrigin: "0 50%", boxShadow: "0 10px 18px rgba(0,0,0,0.55)" }}>
      <svg width={total} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={total} height={H} fill="#17191c" />
        {Array.from({ length: Math.ceil(total / 24) }).map((_, i) => (
          <g key={i}>
            <rect x={8 + i * 24} y={8} width={12} height={14} rx={2} fill="#3a3f44" />
            <rect x={8 + i * 24} y={H - 22} width={12} height={14} rx={2} fill="#3a3f44" />
          </g>
        ))}
        {Array.from({ length: frames }).map((_, i) => {
          const fx = 24 + i * FWD;
          return (
            <g key={i}>
              <rect x={fx} y={32} width={FWD - 22} height={H - 64} fill="#5d6873" />
              {/* a bill, negative tones */}
              <rect x={fx + 14} y={44} width={FWD - 50} height={H - 88} fill="#c9d0d6" opacity={0.85} />
              <ellipse cx={fx + (FWD - 22) / 2} cy={H / 2} rx={22} ry={20} fill="#5d6873" opacity={0.8} />
              <rect x={fx + 22} y={52} width={46} height={9} fill={INK} />
              <rect x={fx + FWD - 86} y={H - 62} width={46} height={9} fill={INK} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// ---- 2.3 / 2.4 the forward stair ------------------------------------------------------------------

const walker = (ph: number, down = 0): Skeleton => {
  const a = Math.sin(ph * Math.PI * 2);
  return {
    view: "side",
    facing: 1,
    head: [8, -318],
    neck: [4, -288],
    hip: [0, -176],
    armFar: [[16 * a, -226], [30 * a, -172]],
    armNear: [[-16 * a, -226], [-30 * a, -172]],
    legFar: [[20 * a + 10 * down, -92], [36 * a + 20 * down, 0]],
    legNear: [[-20 * a + 10 * down, -92], [-36 * a, 0]],
  };
};

/** Stair geometry (viewBox units): door sill at the top, foot on the apron. */
export const FWD_STAIR = { top: [380, 300] as [number, number], foot: [780, 548] as [number, number] };

/**
 * 2.3 / 2.4: Seattle, the forward door of the 727 open and lit, a rolling stair truck down to the wet
 * apron, rain under a floodlight. walk 0..1 files `n` passengers (silhouettes, no likeness) down the
 * stair and away; n = 0 = the empty stair.
 */
export const ForwardStairs: React.FC<FigureScene & { walk?: number; n?: number }> = ({ w, h, drift = 0, walk = 0, n = 6 }) => {
  const id = useIds("dbcfwd");
  const [tx, ty] = FWD_STAIR.top;
  const [fx, fy] = FWD_STAIR.foot;
  const steps = 12;
  const people = Array.from({ length: n }).map((_, i) => {
    // each passenger: down the stair (0..0.6 of their own run), then off across the apron to the right
    const t = walk * (1 + n * 0.22) - i * 0.22;
    return { i, t };
  });
  const dress = (i: number): Dress => (i % 3 === 1 ? { kind: "skirt", plain: true } : { coat: true, hat: i % 2 === 0 ? "fedora" : false, plain: true });
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={16} />
        <Blur id={id("b4")} sd={4} />
        <radialGradient id={id("flood")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.9} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
      </defs>
      <NightSky id={id} top={D0} mid={D1} bottom={D2} h={420} />
      {/* floodlight mast, far right */}
      <rect x={980} y={60} width={8} height={420} fill={D0} />
      <circle cx={984} cy={64} r={70} fill={`url(#${id("flood")})`} />
      {/* the wet apron */}
      <rect x={0} y={420} width={FW} height={FH - 420} fill={D2} />
      <HalftoneBands id={id("aht")} x={0} y={420} w={FW} h={FH - 420} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
      <ellipse cx={700} cy={560} rx={420} ry={60} fill={D5} opacity={0.22} filter={`url(#${id("b")})`} />
      <rect x={968} y={440} width={22} height={170} fill={D5} opacity={0.18} filter={`url(#${id("b4")})`} />
      {/* the fuselage, close, filling the top left */}
      <path d={`M-40,120 L${FW + 40},150 L${FW + 40},250 Q760,330 -40,330 Z`} fill={D1} />
      <path d={`M-40,120 L${FW + 40},150 L${FW + 40},170 L-40,150 Z`} fill={D3} opacity={0.7} />
      <rect x={-40} y={196} width={FW + 80} height={14} fill={D0} opacity={0.6} transform="rotate(1.2)" />
      {/* cabin windows, a few lit */}
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x={470 + i * 64} y={212 + i * 1.6} width={22} height={28} rx={8} fill={i % 3 === 0 ? D5 : D0} opacity={i % 3 === 0 ? 0.7 : 0.8} />
      ))}
      {/* the open door, lit from inside */}
      <rect x={tx - 90} y={176} width={92} height={126} fill={D6} opacity={0.85} />
      <ellipse cx={tx - 40} cy={300} rx={160} ry={60} fill={D6} opacity={0.25} filter={`url(#${id("b")})`} />
      {/* the stair truck: chassis, rails, treads */}
      <path d={`M${tx - 10},${ty + 6} L${fx + 30},${fy + 6} L${fx + 30},${fy + 30} L${tx + 60},${fy + 30} L${tx - 10},${ty + 60} Z`} fill={D0} />
      {Array.from({ length: steps }).map((_, i) => {
        const k = i / (steps - 1);
        const sx = tx + (fx - tx) * k;
        const sy = ty + (fy - ty) * k;
        return <rect key={i} x={sx - 4} y={sy - 2} width={36} height={5} fill={D3} />;
      })}
      <path d={`M${tx},${ty - 70} L${fx},${fy - 70} M${tx},${ty - 70} L${tx},${ty} M${fx},${fy - 70} L${fx},${fy}`} stroke={D3} strokeWidth={4} fill="none" />
      <rect x={fx - 40} y={fy + 18} width={160} height={30} fill={D0} />
      <circle cx={fx - 10} cy={fy + 52} r={16} fill={D0} />
      <circle cx={fx + 90} cy={fy + 52} r={16} fill={D0} />
      {/* passengers */}
      {people.map(({ i, t }) => {
        if (t <= 0 || t >= 1.6) return null;
        const onStair = Math.min(1, t / 0.7);
        let px = tx + 8 + (fx - tx) * onStair;
        let py = ty + (fy - ty) * onStair;
        if (t > 0.7) {
          const k = (t - 0.7) / 0.9;
          px = fx + 20 + k * 420;
          py = fy + 8 + k * 30;
        }
        const s = 0.3 + 0.04 * (t > 0.7 ? (t - 0.7) : 0);
        const fade = t > 1.35 ? 1 - (t - 1.35) / 0.25 : t < 0.06 ? t / 0.06 : 1;
        return (
          <g key={i} opacity={fade} transform={`translate(${px},${py}) scale(${s})`}>
            <Silhouette s={walker(t * 3 + i * 0.3, t < 0.7 ? 1 : 0)} fill={D0} rim={D4} dress={dress(i)} />
          </g>
        );
      })}
      <RainW seed={961} n={150} opacity={0.34} slant={0.25} drift={drift} len={1.2} />
    </FigSvg>
  );
};

// ---- 2.5 the route south --------------------------------------------------------------------------

/** Schematic west-coast projection (viewBox 760 x 940). */
const WC = { w: 760, h: 940 };
const wc = (lon: number, lat: number): [number, number] => [(lon + 126.2) * 22.5, (50 - lat) * 27];
const COAST_WC: [number, number][] = [
  [-124.7, 50], [-124.7, 48.4], [-124.1, 46.9], [-124.0, 46.2], [-123.9, 45.5], [-124.1, 44.0], [-124.5, 42.8], [-124.2, 41.7], [-124.4, 40.4],
  [-123.8, 39.5], [-122.5, 37.8], [-121.9, 36.6], [-120.6, 34.6], [-118.5, 34.0], [-117.2, 32.7], [-116.6, 31.85], [-115.95, 30.5], [-115.1, 27.85],
  [-112.1, 24.6], [-109.9, 22.9], [-110.3, 24.15], [-111.35, 26.0], [-112.27, 27.33], [-113.55, 28.95], [-114.84, 31.0], [-114.8, 31.8], [-113.5, 31.3],
  [-110.9, 27.9], [-109.05, 25.6], [-106.4, 23.2], [-105.3, 21.5], [-105.25, 20.6], [-104.3, 19.05], [-102.2, 17.95], [-99.9, 16.85], [-97.1, 15.85],
  [-94.5, 16.1], [-94.5, 15],
];
const BORDER_WC: [number, number][] = [[-117.1, 32.53], [-114.7, 32.72], [-111.0, 31.33], [-108.2, 31.33], [-106.5, 31.78], [-104.5, 29.6], [-103.2, 29.0], [-101.4, 29.8], [-99.5, 27.5], [-97.2, 25.9]];
const PL = { seattle: wc(-122.33, 47.61), reno: wc(-119.81, 39.53), mexico: wc(-99.13, 19.43) };

const MapLabel: React.FC<{ x: number; y: number; text: string; anchor?: "start" | "end" }> = ({ x, y, text, anchor = "start" }) => {
  const size = 22;
  const wpx = text.length * size * 0.62 + size * 0.7;
  const x0 = anchor === "start" ? x : x - wpx;
  return (
    <g>
      <rect x={x0 + 2} y={y + 3} width={wpx} height={size * 1.36} fill={D0} opacity={0.45} />
      <rect x={x0} y={y} width={wpx} height={size * 1.36} fill={PHOTO} />
      <text x={x0 + size * 0.35} y={y + size * 1.02} fontFamily={TYPE} fontSize={size} fill={INK}>
        {text}
      </text>
    </g>
  );
};

/**
 * 2.5: a schematic map of the west coast (not to scale): Seattle, Reno, Mexico City. route 0..1 draws
 * the red line Seattle -> Reno; onward 0..1 the dotted line on toward Mexico City. Its own viewBox
 * (760 x 940, portrait) that meets its box.
 */
export const MapWestCoast: React.FC<{ route?: number; onward?: number; ring?: number; drift?: number }> = ({ route = 0, onward = 0, ring = 0, drift = 0 }) => {
  const id = useIds("dbcwc");
  const coast = "M" + COAST_WC.map((p) => wc(p[0], p[1]).map((v) => v.toFixed(1)).join(",")).join(" L");
  const land = coast + ` L${WC.w + 40},${WC.h + 40} L${WC.w + 40},-40 Z`;
  const border = "M" + BORDER_WC.map((p) => wc(p[0], p[1]).map((v) => v.toFixed(1)).join(",")).join(" L");
  const [sx, sy] = PL.seattle;
  const [rx, ry] = PL.reno;
  const [mx, my] = PL.mexico;
  const r1 = `M${sx},${sy} Q${sx + 40},${(sy + ry) / 2} ${rx},${ry}`;
  const r2 = `M${rx},${ry} Q${rx + 60},${(ry + my) / 2 - 40} ${mx},${my}`;
  return (
    <svg viewBox={`0 0 ${WC.w} ${WC.h}`} preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id={id("land")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
      </defs>
      <rect width={WC.w} height={WC.h} fill={D1} />
      <path d={land} fill={`url(#${id("land")})`} />
      <path d={coast} fill="none" stroke={D5} strokeWidth={2.5} opacity={0.75} />
      <g stroke={D4} strokeWidth={1} opacity={0.3}>
        {[-125, -120, -115, -110, -105, -100].map((lo) => (
          <line key={lo} x1={wc(lo, 0)[0]} y1={0} x2={wc(lo, 0)[0]} y2={WC.h} />
        ))}
        {[45, 40, 35, 30, 25, 20].map((la) => (
          <line key={la} x1={0} y1={wc(0, la)[1]} x2={WC.w} y2={wc(0, la)[1]} />
        ))}
      </g>
      <path d={border} fill="none" stroke={D5} strokeWidth={2} strokeDasharray="8 8" opacity={0.55} />
      <g transform={`translate(${drift * 4},0)`}>
        {route > 0 ? <path d={r1} pathLength={1} fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${clamp01(route)} 2`} opacity={0.92} /> : null}
        {onward > 0 ? (
          <g opacity={clamp01(onward * 5)}>
            <mask id={id("m")} maskUnits="userSpaceOnUse" x={0} y={0} width={WC.w} height={WC.h}>
              <path d={r2} pathLength={1} fill="none" stroke="#fff" strokeWidth={20} strokeDasharray={`${clamp01(onward)} 2`} />
            </mask>
            <path d={r2} fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 16" mask={`url(#${id("m")})`} opacity={0.92} />
          </g>
        ) : null}
      </g>
      {ring > 0 ? (
        <path
          d={`M${mx + 50},${my - 4} C${mx + 56},${my + 40} ${mx - 70},${my + 44} ${mx - 76},${my - 4} C${mx - 80},${my - 50} ${mx + 40},${my - 56} ${mx + 58},${my - 12}`}
          pathLength={1}
          fill="none"
          stroke={RED}
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={`${clamp01(ring)} 2`}
          opacity={0.92}
        />
      ) : null}
      <g fill={D0} stroke={D6} strokeWidth={2}>
        <rect x={sx - 8} y={sy - 8} width={16} height={16} />
        <rect x={rx - 8} y={ry - 8} width={16} height={16} />
        <rect x={mx - 8} y={my - 8} width={16} height={16} />
      </g>
      <MapLabel x={sx + 18} y={sy - 20} text="SEATTLE" />
      <MapLabel x={rx + 18} y={ry - 18} text="RENO" />
      <MapLabel x={mx - 16} y={my - 52} text="MEXICO CITY" anchor="end" />
      <MapLabel x={wc(-125.6, 0)[0]} y={wc(0, 33)[1]} text="PACIFIC" />
    </svg>
  );
};

// ---- 2.9 the interphone ----------------------------------------------------------------------------

/**
 * 2.9: a cabin interphone handset in its wall cradle by the aft galley, a coiled cord, a call light.
 * call 0..1 = the call light glowing; lift 0..1 lifts the handset out of its cradle.
 */
export const Handset: React.FC<FigureScene & { call?: number; lift?: number }> = ({ w, h, drift = 0, call = 0, lift = 0 }) => {
  const id = useIds("dbcphone");
  const c = clamp01(call);
  const l = clamp01(lift);
  const coil = Array.from({ length: 16 })
    .map((_, i) => {
      const yy = 384 + i * 12 + l * i * 2;
      return `M${520 - 14},${yy} Q${520 + 18},${yy + 6} ${520 - 14},${yy + 12}`;
    })
    .join(" ");
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={14} />
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
      </defs>
      <LampBg id={id} cx={0.48} cy={0.35} r={0.65} hi={D4} />
      {/* bulkhead panels */}
      <g stroke={D2} strokeWidth={3} opacity={0.7}>
        <line x1={300} y1={0} x2={300} y2={FH} />
        <line x1={800} y1={0} x2={800} y2={FH} />
        <line x1={0} y1={90} x2={FW} y2={90} />
      </g>
      {/* call light panel */}
      <rect x={620} y={150} width={90} height={44} rx={6} fill={D1} />
      <circle cx={665} cy={172} r={14} fill={D6} opacity={0.25 + 0.75 * c} />
      <circle cx={665} cy={172} r={60} fill={`url(#${id("glow")})`} opacity={0.6 * c} />
      {/* the cradle */}
      <rect x={430} y={130} width={180} height={300} rx={14} fill={D1} />
      <rect x={446} y={150} width={148} height={260} rx={10} fill={D0} />
      <path d={coil} fill="none" stroke={D2} strokeWidth={5} />
      {/* the handset */}
      <g transform={`translate(${520 + l * 60},${270 - l * 40 + Math.sin(drift * 20) * 2 * l}) rotate(${-l * 16})`}>
        <rect x={-34} y={-120} width={68} height={240} rx={30} fill={D2} />
        <rect x={-26} y={-112} width={52} height={60} rx={22} fill={D3} />
        <rect x={-26} y={52} width={52} height={60} rx={22} fill={D3} />
        <g fill={D1}>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-12 + i * 12} cy={-84} r={3} />
          ))}
        </g>
      </g>
      <ellipse cx={520} cy={300} rx={200} ry={170} fill={D5} opacity={0.08} filter={`url(#${id("b")})`} />
    </FigSvg>
  );
};

// ---- 2.13 the empty cabin -------------------------------------------------------------------------

/** 2.13: the empty cabin in the dark; a torch beam sweeps across the seat backs. beam = beam x in 0..1. */
export const TorchCabin: React.FC<{ id: (n: string) => string; beam: number; on?: number }> = ({ id, beam, on = 1 }) => {
  const bx = 120 + beam * 860;
  return (
    <g>
      <defs>
        <radialGradient id={id("torch")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.85} />
          <stop offset="0.6" stopColor={D5} stopOpacity={0.25} />
          <stop offset="1" stopColor={D5} stopOpacity={0} />
        </radialGradient>
        <Blur id={id("tb")} sd={10} />
      </defs>
      <rect width={FW} height={FH} fill={D0} opacity={0.62} />
      <g opacity={clamp01(on)}>
        <path d={`M${560 + (bx - 560) * 0.2},${FH + 20} L${bx - 90},${330} L${bx + 90},${330} Z`} fill={D5} opacity={0.12} filter={`url(#${id("tb")})`} />
        <ellipse cx={bx} cy={330} rx={150} ry={110} fill={`url(#${id("torch")})`} style={{ mixBlendMode: "screen" }} />
      </g>
    </g>
  );
};

// ---- 2.14 the ashtray -----------------------------------------------------------------------------

/** 2.14: a cabin armrest ashtray on evidence cloth with eight cigarette butts. */
export const Ashtray: React.FC<FigureScene> = ({ w, h, drift = 0 }) => {
  const id = useIds("dbcash");
  const r = rng(977);
  const butts = Array.from({ length: 8 }).map(() => ({ x: 470 + r() * 160, y: 300 + r() * 70, a: r() * 180, l: 40 + r() * 14 }));
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={10} />
      </defs>
      <LampBg id={id} cx={0.5} cy={0.42} r={0.7} hi={D5} />
      <g transform="translate(550,335) scale(1.7) translate(-550,-335)">
      <ellipse cx={550} cy={400} rx={250} ry={40} fill={D0} opacity={0.45} filter={`url(#${id("b")})`} />
      <rect x={400} y={260} width={300} height={150} rx={18} fill={D2} />
      <rect x={420} y={272} width={260} height={122} rx={12} fill={D1} />
      <rect x={400} y={260} width={300} height={16} rx={8} fill={D4} />
      <g transform={`translate(${drift * 3},0)`}>
        {butts.map((b, i) => (
          <g key={i} transform={`translate(${b.x},${b.y}) rotate(${b.a})`}>
            <rect x={-b.l / 2} y={-6} width={b.l} height={12} rx={4} fill={D5} />
            <rect x={b.l / 2 - 16} y={-6} width={16} height={12} rx={3} fill={D3} />
          </g>
        ))}
      </g>
      </g>
    </FigSvg>
  );
};

// ---- 2.4 the crew card -------------------------------------------------------------------------------

/** Four small crew silhouettes in a row (DOM, inside a card), standing; no likeness. */
export const CrewRow: React.FC<{ x: number; y: number; w: number; show?: number }> = ({ x, y, w, show = 1 }) => {
  const s = clamp01(show);
  const men: Skeleton = { view: "front", head: [0, -318], neck: [0, -288], hip: [0, -176], armFar: [[-40, -220], [-38, -158]], armNear: [[40, -220], [40, -158]], legFar: [[-14, -90], [-16, 0]], legNear: [[14, -90], [16, 0]] };
  const fem: Skeleton = { ...men, legFar: [[-10, -90], [-11, 0]], legNear: [[10, -90], [11, 0]] };
  return (
    <svg width={w} height={150} viewBox={`0 0 ${w} 150`} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      {[0, 1, 2, 3].map((i) => {
        const k = clamp01(s * 4 - i);
        return (
          <g key={i} opacity={k} transform={`translate(${w * (0.14 + i * 0.24)},${146 - (1 - k) * 10}) scale(0.42)`}>
            <Silhouette s={i === 3 ? fem : men} fill={D1} rim={D3} dress={i === 3 ? { kind: "skirt", hat: "cap" } : { hat: "cap" as const, tie: true }} />
          </g>
        );
      })}
    </svg>
  );
};

// ---- 3.6 the teletype -------------------------------------------------------------------------------

/**
 * 3.6: wire copy feeding up out of a teletype (desk px, the paper's visible window top-left at x, y).
 * lines = all the copy; typed 0..1 over all of it; the paper feeds up one line height per line.
 */
export const WireCopy: React.FC<{ x: number; y: number; w: number; h: number; lines: string[]; typed: number; size?: number; children?: React.ReactNode }> = ({
  x,
  y,
  w,
  h,
  lines,
  typed,
  size = 40,
  children,
}) => {
  const lh = size * 1.4;
  const total = lines.reduce((n, l) => n + l.length, 0);
  const curFrac = (() => {
    let n = Math.round(clamp01(typed) * total);
    for (let i = 0; i < lines.length; i++) {
      if (n <= lines[i].length) return i + n / Math.max(1, lines[i].length);
      n -= lines[i].length;
    }
    return lines.length;
  })();
  // keep the typing line just above the machine's platen at the bottom of the window
  const feed = Math.max(0, (curFrac + 1.2) * lh - (h - 60));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: -feed, width: w, height: h + feed + 200, background: "#ece5d2" }}>
        <Fibres w={w} h={h + feed + 200} strength={0.35} />
        {/* sprocket-free roll paper: faint perforation line on the left */}
        <div style={{ position: "absolute", left: 26, top: 0, bottom: 0, width: 2, background: "#b8ad92", opacity: 0.6 }} />
        <Typed lines={lines} x={56} y={30} size={size} lh={1.4} progress={typed} caret={typed < 1} />
        {children}
      </div>
    </div>
  );
};

/** The teletype body under the wire copy (desk px): a dark machine housing with a lit platen slot. */
export const TeletypeBody: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: 340 }}>
    <div style={{ position: "absolute", left: -40, top: 0, width: w + 80, height: 340, background: "linear-gradient(180deg,#2b3540 0%,#1c2530 40%,#121417 100%)", borderRadius: 18, boxShadow: "0 -6px 18px rgba(0,0,0,0.55)" }} />
    <div style={{ position: "absolute", left: 10, top: 18, width: w - 20, height: 16, background: "#0c0e10", borderRadius: 6 }} />
    <div style={{ position: "absolute", left: 40, top: 70, width: w - 80, height: 6, background: "#3d4b5a" }} />
    <div style={{ position: "absolute", left: 40, top: 92, fontFamily: TYPE, fontSize: 22, color: "#8e9ba6", letterSpacing: 4 }}>WIRE · TELETYPE</div>
  </div>
);

// ---- 3.7 the serial lists -------------------------------------------------------------------------------

/**
 * A typed bank serial-number list (desk px, top-left at x, y). Serials are blacked out (nothing real is
 * reproduced): each row is a typed "SER. NO." stub and a redaction bar.
 */
export const SerialSheet: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; title?: string; seed?: number }> = ({ x, y, w = 520, h = 680, rot = 0, title = "SERIAL NUMBERS · $20", seed = 1 }) => {
  const r = rng(300 + seed);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: PHOTO, transform: `rotate(${rot}deg)`, boxShadow: "0 12px 22px rgba(0,0,0,0.55), 0 1px 2px rgba(0,0,0,0.4)" }}>
      <Fibres w={w} h={h} strength={0.35} />
      <div style={{ position: "absolute", left: 34, top: 28, fontFamily: TYPE, fontSize: 28, color: INK }}>{title}</div>
      <div style={{ position: "absolute", left: 34, top: 70, width: w - 68, height: 2, background: INK, opacity: 0.6 }} />
      {Array.from({ length: Math.floor((h - 110) / 34) }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 34, top: 90 + i * 34, width: w - 68, height: 26, display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontFamily: TYPE, fontSize: 20, color: INK, opacity: 0.75 }}>{String(i + 1 + seed * 40).padStart(4, "0")}</span>
          <span style={{ display: "inline-block", height: 14, width: `${48 + r() * 30}%`, background: INK, opacity: 0.85 }} />
        </div>
      ))}
    </div>
  );
};

// ---- 3.8 the copycats -------------------------------------------------------------------------------

/** A side outline of a 727 (pale on dark), for small inserts. viewBox -330..330 x -90..90. */
export const Outline727: React.FC<{ color?: string }> = ({ color = D5 }) => (
  <g fill="none" stroke={color} strokeWidth={5} strokeLinejoin="round">
    <path d="M-300,-10 Q-320,-30 -300,-34 L250,-30 Q300,-28 316,-6 Q300,16 250,18 L-290,14 Z" />
    <path d="M-300,-34 L-310,-90 L-262,-90 L-220,-32" />
    <path d="M-40,10 L-120,70 L-80,70 L60,14" />
    <path d="M-240,-26 L-180,-26 L-180,-6 L-240,-6 Z" />
  </g>
);

export { D0, D1, D2, D3, D4, D5, D6, FH, FW, NightSky };
