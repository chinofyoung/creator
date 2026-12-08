import React from "react";
import { ink } from "../palette";
import { bodyFont } from "../fonts";
import { ell, fmt, Limb, offFor, ParentScale, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { dirOf, Facing } from "./napoleonic";
import { Bat, FlagCloth, FlagSide, Mug } from "./pigwar";

/**
 * Ep 8 props: the disputed-island map, Cutlar's potato patch and fence, the two camps' tents, a field cannon,
 * the shared camp table, a rowboat and flag pins, and the framed portrait for beat 11.
 * Unless noted, x,y is the base centre (where the prop meets the ground) and the prop is drawn in local units.
 */

const useInk = (scale: number) => {
  const screen = useScreenScale(scale);
  return { screen, w: strokeFor(screen, Math.abs(scale)), off: offFor(screen, Math.abs(scale)), lod: screen < 0.35 };
};

// ===================================================================================== IslandMap

export type IslandMapProps = {
  /** Centre of the map card. The card is 640 × 540 local units. */
  x: number;
  y: number;
  scale?: number;
  /**
   * 0..1: where the dotted boundary runs. 0 = Rosario Strait, east of the island (the British claim: island British);
   * 1 = Haro Strait, west of it (the US claim). In between the line wobbles as if being redrawn.
   */
  border?: number;
  /** Fill the island with a side's colour (navy for "us", brick for "british"). Default: plain khaki. */
  owner?: "us" | "british";
  /** Small Oswald place labels on the card. Default true. */
  labels?: boolean;
};

export const MAP_W = 640;
export const MAP_H = 540;
/** Centre of San Juan Island in map-local units (map centre = 0,0): aim pins and stamps here. */
export const MAP_ISLAND: Pt = [-10, 30];

const ISLAND = "M-74,10 Q-70,-22 -40,-30 Q-18,-50 8,-36 Q30,-48 50,-26 Q66,-2 56,30 Q60,62 30,78 Q4,98 -20,84 Q-48,92 -62,64 Q-84,40 -74,10Z";

export const IslandMap: React.FC<IslandMapProps> = ({ x, y, scale = 1, border = 0, owner, labels = true }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  const clip = useFigureId("mapclip");
  const t = Math.min(1, Math.max(0, border));
  const wob = Math.sin(t * Math.PI);
  // boundary: Rosario (x ≈ +150) → Haro (x ≈ -150), with a mid-redraw wobble
  const route = (yy: number) => {
    const ros = 150 + Math.sin(yy * 0.012) * 26;
    const haro = -150 + Math.sin(yy * 0.014 + 1) * 22;
    return ros + (haro - ros) * t + wob * Math.sin(yy * 0.03 + t * 12) * 46;
  };
  const ys = Array.from({ length: 23 }, (_, i) => -270 + i * 25);
  const line = ys.map((yy, i) => `${i ? "L" : "M"}${fmt(route(yy))},${yy}`).join(" ");
  const ix = MAP_ISLAND[0] + 10;
  const iy = MAP_ISLAND[1] - 30;
  const islandFill = owner === "us" ? ink.navy : owner === "british" ? ink.brick : ink.khaki;
  const islandHt = owner === "us" ? "ht-navy" : owner === "british" ? "ht-brick" : "ht-khaki";
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <clipPath id={clip}>
          <rect x={-300} y={-250} width={600} height={500} />
        </clipPath>
      </defs>
      {/* card and double rule */}
      <Plate d="M-320,-270 L320,-270 L320,270 L-320,270Z" fill={ink.paper} w={w} off={off} />
      <g clipPath={`url(#${clip})`}>
        {/* sea */}
        <rect x={-300} y={-250} width={600} height={500} fill="url(#ht-navy)" opacity={0.28} />
        {/* Vancouver Island (west) and the Washington mainland (east) */}
        <Plate d="M-310,-260 L-190,-260 Q-170,-180 -206,-120 Q-232,-60 -196,10 Q-170,80 -214,150 Q-240,210 -200,260 L-310,260Z" fill={ink.khaki} w={w} off={off * 0.5} ht="ht-khaki" htOpacity={0.45} />
        <Plate d="M310,-260 L200,-260 Q220,-200 196,-150 Q172,-90 214,-40 Q246,10 206,70 Q180,130 222,190 Q236,230 214,260 L310,260Z" fill={ink.khaki} w={w} off={off * 0.5} ht="ht-khaki" htOpacity={0.45} />
        {/* the smaller islands to the east */}
        <Plate d="M78,-110 Q100,-140 126,-120 Q140,-96 120,-80 Q96,-70 82,-86Z" fill={ink.khaki} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.45} />
        <Plate d="M86,40 Q104,20 120,42 Q128,74 110,96 Q92,100 88,74Z" fill={ink.khaki} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.45} />
        {/* San Juan Island */}
        <g transform={`translate(${ix},${iy})`}>
          <Plate d={ISLAND} fill={islandFill} w={w} off={off} ht={islandHt} htOpacity={0.4} />
        </g>
        {/* the disputed boundary */}
        <path d={line} stroke={ink.paper} strokeWidth={Math.max(w * 1.6, 9)} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
        <path d={line} stroke={ink.brick} strokeWidth={Math.max(w * 1.1, 6)} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 16" />
        {/* compass rose */}
        <g transform="translate(-250,205)">
          <path d="M0,-30 L7,-7 L30,0 L7,7 L0,30 L-7,7 L-30,0 L-7,-7Z" fill={ink.mustard} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
          {!lod && (
            <text x={0} y={-36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={18} fill={k}>
              N
            </text>
          )}
        </g>
        {labels && !lod && (
          <g fontFamily={bodyFont} fontWeight={700} fill={k} letterSpacing={2}>
            <text x={-262} y={-120} fontSize={20} transform="rotate(-90 -262 -120)" textAnchor="middle">
              VANCOUVER IS.
            </text>
            <text x={268} y={-100} fontSize={20} transform="rotate(90 268 -100)" textAnchor="middle">
              WASHINGTON
            </text>
            <text x={MAP_ISLAND[0]} y={MAP_ISLAND[1] + 82} fontSize={20} textAnchor="middle">
              SAN JUAN
            </text>
          </g>
        )}
      </g>
      <path d="M-300,-250 L300,-250 L300,250 L-300,250Z" fill="none" stroke={k} strokeWidth={w * 0.8} />
    </g>
  );
};

/** A map pin with a little flag: x,y is the pin's point. Scale 1 ≈ 130 px tall. */
export const FlagPin: React.FC<{ x: number; y: number; scale?: number; side: FlagSide; wave?: number }> = ({ x, y, scale = 1, side, wave = 0 }) => {
  const { w, off, lod } = useInk(scale);
  const id = useFigureId("pinflag");
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <path d={ell(0, 0, 10, 4)} fill={ink.outline} opacity={0.25} />
      <Limb d="M0,0 L0,-120" width={4} color={ink.outline} w={w * 0.4} off={0} />
      <g transform="translate(2,-118)">
        <FlagCloth side={side} fw={70} wave={wave} w={w} off={off} lod={lod} id={id} />
      </g>
      <Plate d={ell(0, -124, 7, 7)} fill={ink.brick} w={w * 0.6} off={0} />
    </g>
  );
};

// ===================================================================================== PotatoPatch / Fence

export type PotatoPatchProps = {
  x: number;
  y: number;
  scale?: number;
  /** 0..1: how hard the leaves are shaking (beat 4's rustle). Animate e.g. rustle = decay × |sin|. */
  rustle?: number;
  /** Rustle phase 0..1 (the shake's own loop); default 0. */
  phase?: number;
  /** Loose potatoes on the soil. Default true. */
  potatoes?: boolean;
};

/** The patch is 460 local units wide; leaves top out about 120 above the base. */
export const PATCH_W = 460;

export const PotatoPatch: React.FC<PotatoPatchProps> = ({ x, y, scale = 1, rustle = 0, phase = 0, potatoes = true }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  const plants = [-180, -110, -40, 30, 100, 170];
  const plant = (px: number, i: number) => {
    const sway = Math.sin(phase * Math.PI * 2 * 3 + i * 1.7) * rustle * 14;
    const leaf = (deg: number, len: number, key: number) => (
      <g key={key} transform={`rotate(${fmt(deg)})`}>
        <path d={`M0,0 L0,${-len * 0.4}`} stroke={k} strokeWidth={w * 0.5} />
        <Plate d={`M0,${-len * 0.25} Q${len * 0.34},${-len * 0.6} 0,${-len} Q${-len * 0.34},${-len * 0.6} 0,${-len * 0.25}Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.3} ht="ht-khaki" htOpacity={0.5} />
        {!lod && <path d={`M0,${-len * 0.3} L0,${-len * 0.88}`} stroke={k} strokeWidth={w * 0.25} opacity={0.6} />}
      </g>
    );
    return (
      <g key={px} transform={`translate(${px},-28) rotate(${fmt(sway)})`}>
        {[-58, -30, -4, 22, 50].map((d, j) => leaf(d + (i % 2 ? 6 : -4), j === 2 ? 92 : 70 + (j % 2) * 8, j))}
        {/* a few paper potato flowers with mustard eyes */}
        {!lod &&
          [
            [-18, -82],
            [20, -76],
          ].map(([fx, fy], j) => (
            <g key={j}>
              <circle cx={fx} cy={fy} r={7} fill={ink.paper} stroke={k} strokeWidth={w * 0.4} />
              <circle cx={fx} cy={fy} r={2.6} fill={ink.mustard} />
            </g>
          ))}
      </g>
    );
  };
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {plants.map(plant)}
      {/* the soil ridge */}
      <Plate d="M-230,0 Q-226,-30 -190,-32 Q-150,-40 -110,-30 Q-70,-40 -30,-30 Q10,-40 50,-30 Q90,-40 130,-30 Q170,-40 200,-32 Q228,-28 230,0Z" fill={ink.khaki} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
      {!lod && <path d="M-200,-14 Q-120,-22 -40,-14 Q40,-22 120,-14 Q170,-18 206,-12" stroke={k} strokeWidth={w * 0.35} fill="none" opacity={0.5} />}
      {potatoes &&
        [
          [-150, -6, 13, 9],
          [-60, -4, 11, 8],
          [70, -6, 14, 9],
          [150, -3, 10, 7],
        ].map(([px, py, rx, ry]) => (
          <g key={px}>
            <Plate d={ell(px, py, rx, ry)} fill={ink.skin} w={w * 0.7} off={off * 0.3} ht="ht-khaki" htOpacity={0.55} />
            {!lod && <circle cx={px + rx * 0.3} cy={py - 2} r={1.6} fill={k} />}
          </g>
        ))}
    </g>
  );
};

/** A split-rail fence, `width` local units long (default 420), about 160 tall (taller than the potato plants). */
export const Fence: React.FC<{ x: number; y: number; scale?: number; width?: number }> = ({ x, y, scale = 1, width = 420 }) => {
  const { w, off, lod } = useInk(scale);
  const n = Math.max(2, Math.round(width / 130) + 1);
  const posts = Array.from({ length: n }, (_, i) => -width / 2 + (i * width) / (n - 1));
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {[-124, -70].map((ry, j) => (
        <Limb key={ry} d={`M${-width / 2 - 14},${ry + (j ? 4 : 0)} L${width / 2 + 14},${ry - (j ? 2 : 4)}`} width={12} color={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.4} />
      ))}
      {posts.map((px) => (
        <g key={px}>
          <Plate d={`M${px - 9},2 L${px - 9},-150 L${px},-160 L${px + 9},-150 L${px + 9},2Z`} fill={ink.khaki} w={w * 0.85} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
          {!lod && <path d={`M${px - 2},-142 L${px - 3},-16`} stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.5} />}
        </g>
      ))}
    </g>
  );
};

// ===================================================================================== Tent / Cannon / CampTable

/**
 * A camp tent. "us": an A-frame wedge tent with a navy pennant; "british": a round bell tent with a brick pennant.
 * About 220 wide, 200 tall to the pole top.
 */
export const Tent: React.FC<{ x: number; y: number; scale?: number; side?: FlagSide; facing?: Facing }> = ({ x, y, scale = 1, side = "us", facing = "right" }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  const dir = dirOf(facing);
  const us = side === "us";
  const pennant = us ? ink.navy : ink.brick;
  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {us ? (
        <g>
          {/* the long side of the wedge, then the front triangle with its door flaps */}
          <Plate d="M-110,0 L-40,-150 L70,-150 L120,0Z" fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.3} />
          <Plate d="M40,0 L95,-150 L150,0Z" fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.15} />
          <path d="M95,-150 L80,0 L110,0Z" fill={k} />
          <path d="M95,-150 L72,0 M95,-150 L118,0" stroke={k} strokeWidth={w * 0.5} />
          {!lod && <path d="M-80,-60 L100,-60" stroke={k} strokeWidth={w * 0.3} opacity={0.4} />}
          <Limb d="M95,-150 L95,-196" width={5} color={ink.khaki} w={w * 0.5} off={0} />
          <path d="M97,-196 L140,-186 L97,-176Z" fill={pennant} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
          <path d="M150,0 L180,-30 M-110,0 L-140,-24" stroke={k} strokeWidth={w * 0.4} />
        </g>
      ) : (
        <g>
          <Plate d="M-110,0 Q-104,-50 -36,-140 L0,-170 L36,-140 Q104,-50 110,0Z" fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.25} />
          <path d="M-110,0 Q-60,10 0,8 Q60,10 110,0" stroke={k} strokeWidth={w * 0.6} fill="none" />
          <path d="M10,-120 L-4,2 L40,2Z" fill={k} />
          {!lod && <path d="M-60,-2 L-20,-150 M60,-2 L20,-150" stroke={k} strokeWidth={w * 0.3} opacity={0.4} />}
          <path d="M-66,-60 Q0,-80 66,-60" stroke={ink.brick} strokeWidth={Math.max(w * 0.8, 4)} fill="none" />
          <Limb d="M0,-170 L0,-214" width={5} color={ink.khaki} w={w * 0.5} off={0} />
          <path d="M2,-214 L46,-204 L2,-194Z" fill={pennant} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
};

/** A field gun on a wooden carriage, muzzle to +x. About 260 long, 130 tall. */
export const Cannon: React.FC<{ x: number; y: number; scale?: number; facing?: Facing }> = ({ x, y, scale = 1, facing = "right" }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  const dir = dirOf(facing);
  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <Plate d="M-130,0 L-120,-14 L20,-66 L34,-50 L-104,4Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.45} />
      <Plate d="M-30,-60 L130,-86 Q146,-86 146,-74 L144,-64 Q140,-56 128,-58 L-26,-36 Q-44,-36 -46,-48 Q-46,-60 -30,-60Z" fill={k} w={w} off={0} />
      <path d="M126,-86 L128,-56 M30,-70 L32,-44" stroke={ink.mustard} strokeWidth={w * 0.9} />
      {!lod && <path d="M-20,-54 L120,-76" stroke={ink.navy2} strokeWidth={w * 0.8} opacity={0.8} />}
      <circle cx={-52} cy={-48} r={6} fill={k} />
      {/* wheel */}
      <circle cx={10} cy={-46} r={46} fill="none" stroke={k} strokeWidth={w * 2.2} />
      <circle cx={10} cy={-46} r={46} fill="none" stroke={ink.khaki} strokeWidth={w * 1.1} />
      {[0, 30, 60, 90, 120, 150].map((d) => {
        const r = (d * Math.PI) / 180;
        return <path key={d} d={`M${fmt(10 - Math.cos(r) * 42)},${fmt(-46 - Math.sin(r) * 42)} L${fmt(10 + Math.cos(r) * 42)},${fmt(-46 + Math.sin(r) * 42)}`} stroke={k} strokeWidth={w * 0.6} />;
      })}
      <circle cx={10} cy={-46} r={9} fill={ink.mustard} stroke={k} strokeWidth={w * 0.6} />
    </g>
  );
};

/** A trestle camp table with a cloth and tin mugs; `bats` lays a cricket bat and a baseball bat crossed in front. ≈ 380 wide. */
export const CampTable: React.FC<{ x: number; y: number; scale?: number; bats?: boolean; mugs?: boolean }> = ({ x, y, scale = 1, bats = false, mugs = true }) => {
  const { w, off } = useInk(scale);
  const k = ink.outline;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {[-150, 150].map((lx) => (
        <path key={lx} d={`M${lx - 30},0 L${lx + 20},-96 M${lx + 30},0 L${lx - 20},-96`} stroke={k} strokeWidth={Math.max(w * 2.4, 12)} strokeLinecap="round" />
      ))}
      {[-150, 150].map((lx) => (
        <path key={`c${lx}`} d={`M${lx - 30},0 L${lx + 20},-96 M${lx + 30},0 L${lx - 20},-96`} stroke={ink.khaki} strokeWidth={Math.max(w * 1.2, 6)} strokeLinecap="round" />
      ))}
      <Plate d="M-190,-112 L190,-112 L196,-96 L-196,-96Z" fill={ink.khaki} w={w} off={off * 0.5} />
      <Plate d="M-180,-114 L180,-114 L188,-60 Q170,-52 150,-60 Q110,-52 70,-60 Q30,-52 -10,-60 Q-50,-52 -90,-60 Q-130,-52 -170,-60 L-188,-60Z" fill={ink.paper} w={w} off={off * 0.5} />
      <path d="M-184,-74 Q-130,-66 -90,-72 Q-30,-66 30,-72 Q100,-66 184,-74" stroke={ink.brick} strokeWidth={Math.max(w * 0.9, 5)} fill="none" />
      {mugs && [-110, -40, 40, 110].map((mx) => <Mug key={mx} at={[mx, -120]} w={w} off={off} foam={false} />)}
      {bats && (
        <g>
          <g transform="translate(-80,-8) rotate(-24)">
            <Bat kind="cricket" w={w} off={off} />
          </g>
          <g transform="translate(80,-8) rotate(204)">
            <Bat kind="baseball" w={w} off={off} />
          </g>
        </g>
      )}
    </g>
  );
};

// ===================================================================================== RowBoat

/** A ship's rowing boat (cutter), bow to +x. x,y = waterline centre; seated rowers put their feet at ROWBOAT_FLOOR. ≈ 420 long. */
export const ROWBOAT_FLOOR: Pt = [0, -14];
export const RowBoat: React.FC<{ x: number; y: number; scale?: number; facing?: Facing; children?: React.ReactNode; bob?: number }> = ({ x, y, scale = 1, facing = "right", children, bob = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const dir = dirOf(facing);
  const a = bob * Math.PI * 2;
  return (
    <g transform={`translate(${x},${fmt(y + Math.sin(a) * 4)}) scale(${scale * dir},${scale}) rotate(${fmt(Math.sin(a + 1) * 1.5)})`}>
      <Plate d="M-200,-70 L196,-74 L180,-60 L-184,-56Z" fill={ink.khaki} w={w * 0.7} off={0} />
      <ParentScale.Provider value={screen}>{children}</ParentScale.Provider>
      <Plate d="M-210,-80 L220,-86 Q206,-20 150,10 L-170,10 Q-206,-20 -210,-80Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.45} />
      <path d="M-204,-62 L212,-68" stroke={ink.brick} strokeWidth={Math.max(w * 1.2, 6)} />
      <path d="M-196,-40 L206,-44" stroke={ink.outline} strokeWidth={w * 0.4} opacity={0.5} />
    </g>
  );
};

// ===================================================================================== FramedPortrait

export type FramedPortraitProps = {
  /** Bottom centre of the frame. */
  x: number;
  y: number;
  scale?: number;
  /**
   * The sitter. Children are drawn in portrait-local units: (0,0) is the bottom centre of the oval opening, which is
   * 2·PORTRAIT_OPENING.rx wide and 2·PORTRAIT_OPENING.ry tall, and they are clipped to it. Pass figures at their own
   * scale; their ink lines stay correct at any frame scale (ParentScale is provided).
   */
  children?: React.ReactNode;
  /** A small plaque under the frame with this text (Oswald). Optional; scenes may set the caption themselves. */
  plaque?: string;
};

export const PORTRAIT_OPENING = { rx: 118, ry: 150 } as const;
/** Outer size of the frame: ≈ 300 wide × 368 tall, standing on y = 0. */
export const PORTRAIT_SIZE = { w: 300, h: 368 } as const;

export const FramedPortrait: React.FC<FramedPortraitProps> = ({ x, y, scale = 1, children, plaque }) => {
  const { screen, w, off, lod } = useInk(scale);
  const k = ink.outline;
  const id = useFigureId("portrait");
  const cy = -184;
  const { rx, ry } = PORTRAIT_OPENING;
  const beads = Array.from({ length: 22 }, (_, i) => (i / 22) * Math.PI * 2);
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <clipPath id={id}>
          <path d={ell(0, cy, rx, ry)} />
        </clipPath>
      </defs>
      {/* nail and hanging cord */}
      <path d={`M-60,${cy - ry - 8} L0,${cy - ry - 70} L60,${cy - ry - 8}`} stroke={k} strokeWidth={w * 0.5} fill="none" />
      <circle cx={0} cy={cy - ry - 70} r={6} fill={k} />
      {/* backing and sitter */}
      <path d={ell(0, cy, rx, ry)} fill={ink.paper} />
      <path d={ell(0, cy, rx, ry)} fill="url(#ht-mustard)" opacity={0.25} />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(0,${cy + ry})`}>
          <ParentScale.Provider value={screen}>{children}</ParentScale.Provider>
        </g>
      </g>
      {/* gilt oval frame: an outer moulding, beads, an inner lip */}
      <path d={`${ell(0, cy, rx + 32, ry + 32)} ${ell(0, cy, rx, ry)}`} fill={ink.mustard} fillRule="evenodd" />
      <path d={`${ell(0, cy, rx + 32, ry + 32)} ${ell(0, cy, rx, ry)}`} fill="url(#ht-khaki)" fillRule="evenodd" opacity={0.35} />
      <path d={ell(0, cy, rx + 32, ry + 32)} fill="none" stroke={k} strokeWidth={w} />
      <path d={ell(0, cy, rx + 16, ry + 16)} fill="none" stroke={k} strokeWidth={w * 0.4} opacity={0.6} />
      <path d={ell(0, cy, rx, ry)} fill="none" stroke={k} strokeWidth={w} />
      {!lod && beads.map((b) => <circle key={b} cx={fmt(Math.cos(b) * (rx + 24))} cy={fmt(cy + Math.sin(b) * (ry + 24))} r={3.6} fill={ink.paper} stroke={k} strokeWidth={w * 0.3} />)}
      {/* a little crest at the top */}
      <Plate d={`M-26,${cy - ry - 26} Q0,${cy - ry - 58} 26,${cy - ry - 26} Q0,${cy - ry - 36} -26,${cy - ry - 26}Z`} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
      {plaque && (
        <g>
          <Plate d="M-110,10 L110,10 L110,52 L-110,52Z" fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
          <text x={0} y={39} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={2} fill={k}>
            {plaque}
          </text>
        </g>
      )}
    </g>
  );
};
