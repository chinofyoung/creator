import React from "react";
import { ink } from "../palette";
import { fmt, offFor, ParentScale, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";

/**
 * Ep 5 buildings: Modena's Ghirlandina, Bologna's Two Towers, a city wall with a gate, and a museum case.
 * x,y = base centre on the ground. Modena reads mustard/navy, Bologna brick/paper.
 */

type BaseProps = { x: number; y: number; scale?: number };

const useInk = (scale: number, lodAt = 0.3) => {
  const screen = useScreenScale(scale);
  return { screen, w: strokeFor(screen, Math.abs(scale)), off: offFor(screen, Math.abs(scale)), lod: screen < lodAt };
};

/** Round-headed (Romanesque) arch opening from x0..x1, standing on yb, springing at ys. */
const roundArch = (x0: number, x1: number, yb: number, ys: number) => {
  const r = (x1 - x0) / 2;
  return `M${x0},${yb} L${x0},${ys} A${r},${r} 0 0,1 ${x1},${ys} L${x1},${yb}Z`;
};

// ---- Ghirlandina --------------------------------------------------------------------------

export type GhirlandinaProps = BaseProps & {
  /** 1 = about 1080 px tall to the weathervane and 170 px wide at the base. */
  scale?: number;
  /** Mirror (unused visually; for API symmetry). */
  facing?: "left" | "right";
};

/** Modena's Ghirlandina: a tall, slender Romanesque bell tower, octagonal belfry with its "garland" balustrades, and a stone spire. */
export const Ghirlandina: React.FC<GhirlandinaProps> = ({ x, y, scale = 1 }) => {
  const { w, off, lod } = useInk(scale);
  const id = useFigureId("ghir");
  const H = 75; // half-width of the square shaft
  const SHAFT = `M${-H},0 L${-H},-600 L${H},-600 L${H},0Z`;
  const floors = [0, -120, -230, -340, -470, -600];
  const O = 54; // half-width of the octagon
  const spireBase = -748;
  const tip = -1010;

  return (
    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
      {/* spire (behind the top balustrade) */}
      <Plate d={`M${-O + 6},${spireBase} L0,${tip} L${O - 6},${spireBase}Z`} fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.45} />
      {!lod && <path d={`M-14,${spireBase} L0,${tip} M14,${spireBase} L0,${tip}`} stroke={ink.outline} strokeWidth={w * 0.45} opacity={0.6} />}
      {!lod && [0.25, 0.5, 0.72].map((t) => (
        <path key={t} d={`M${fmt(-(O - 6) * (1 - t))},${fmt(spireBase + (tip - spireBase) * t)} L${fmt((O - 6) * (1 - t))},${fmt(spireBase + (tip - spireBase) * t)}`} stroke={ink.paper} strokeWidth={2.4} opacity={0.5} />
      ))}
      <circle cx={0} cy={tip - 8} r={10} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
      <path d={`M0,${tip - 18} L0,${tip - 60} M0,${tip - 52} L22,${tip - 46} L0,${tip - 40}`} stroke={ink.outline} strokeWidth={w * 0.8} fill={ink.mustard} strokeLinejoin="round" strokeLinecap="round" />

      {/* octagonal belfry */}
      <Plate d={`M${-O},-600 L${-O},${spireBase} L${O},${spireBase} L${O},-600Z`} fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.3} />
      <rect x={O * 0.35} y={spireBase} width={O * 0.65} height={148} fill="url(#ht-navy)" opacity={0.3} />
      <path d={`M${-O * 0.4},-600 L${-O * 0.4},${spireBase} M${O * 0.4},-600 L${O * 0.4},${spireBase}`} stroke={ink.outline} strokeWidth={w * 0.45} opacity={0.7} />
      {[-O * 0.7, 0, O * 0.7].map((cx) => (
        <path key={cx} d={roundArch(cx - 11, cx + 11, -620, -706)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.6} />
      ))}
      {/* garland balustrades with corner pinnacles */}
      {[
        [-600, H + 8],
        [spireBase, O + 8],
      ].map(([by, hw]) => (
        <g key={by}>
          <Plate d={`M${-hw},${by} L${hw},${by} L${hw},${by - 22} L${-hw},${by - 22}Z`} fill={ink.paper} w={w * 0.85} off={off * 0.5} />
          {!lod &&
            Array.from({ length: Math.round(hw / 9) }).map((_, i) => {
              const bx = -hw + 9 + i * 18;
              return <path key={i} d={`M${bx},${by - 3} L${bx},${by - 19}`} stroke={ink.outline} strokeWidth={w * 0.45} />;
            })}
          {[-1, 1].map((s) => (
            <Plate key={s} d={`M${s * hw - 7},${by - 22} L${s * hw},${by - 58} L${s * hw + 7},${by - 22}Z`} fill={ink.paper} w={w * 0.7} off={off * 0.4} />
          ))}
        </g>
      ))}

      {/* square Romanesque shaft */}
      <defs>
        <clipPath id={`${id}-s`}>
          <path d={SHAFT} />
        </clipPath>
      </defs>
      <Plate d={SHAFT} fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.3} />
      <g clipPath={`url(#${id}-s)`}>
        <rect x={H * 0.4} y={-620} width={H} height={640} fill="url(#ht-navy)" opacity={0.3} />
      </g>
      {/* corner pilasters */}
      {[-1, 1].map((s) => (
        <path key={s} d={`M${s * (H - 10)},0 L${s * (H - 10)},-600`} stroke={ink.outline} strokeWidth={w * 0.45} opacity={0.7} />
      ))}
      {/* string courses, each with a little row of Lombard arches under it */}
      {floors.slice(1).map((fy) => (
        <g key={fy}>
          <Plate d={`M${-H - 6},${fy} L${H + 6},${fy} L${H + 6},${fy + 10} L${-H - 6},${fy + 10}Z`} fill={ink.paper} w={w * 0.7} off={off * 0.4} />
          {!lod &&
            Array.from({ length: 7 }).map((_, i) => {
              const ax = -H + 12 + i * 21;
              return <path key={i} d={`M${ax - 8},${fy + 22} A8,8 0 0,1 ${ax + 8},${fy + 22}`} stroke={ink.outline} strokeWidth={w * 0.4} fill="none" />;
            })}
        </g>
      ))}
      {/* openings: slits low down, then bifore and a trifora toward the bells */}
      <path d={roundArch(-7, 7, -40, -86)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} />
      <path d={roundArch(-8, 8, -160, -196)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} />
      {[-18, 18].map((cx) => (
        <path key={cx} d={roundArch(cx - 11, cx + 11, -256, -300)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.55} />
      ))}
      {[-22, 22].map((cx) => (
        <path key={cx} d={roundArch(cx - 13, cx + 13, -366, -420)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.55} />
      ))}
      {[-36, 0, 36].map((cx) => (
        <path key={cx} d={roundArch(cx - 13, cx + 13, -490, -560)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.55} />
      ))}
      {!lod && <circle cx={0} cy={-534} r={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />}
      <path d={`M${-H - 14},0 L${H + 14},0`} stroke={ink.outline} strokeWidth={w} />
    </g>
  );
};

// ---- Two Towers ---------------------------------------------------------------------------

export type TwoTowersProps = BaseProps & {
  /** 1 = about 1100 px tall (Asinelli) and 300 px wide; the Garisenda is about half as tall. */
  scale?: number;
  /** "right" puts the leaning Garisenda on the right (default); "left" mirrors the pair. */
  facing?: "left" | "right";
  /** Lean of the Garisenda in degrees (exaggerated from the real 4°). Default 7. */
  lean?: number;
};

const brickHoles = (x0: number, x1: number, y0: number, y1: number, seed: number) => {
  const out: [number, number][] = [];
  let r = seed;
  for (let yy = y0 - 40; yy > y1 + 40; yy -= 70) {
    r = (r * 9301 + 49297) % 233280;
    const t = r / 233280;
    out.push([x0 + 14 + (x1 - x0 - 28) * t, yy]);
  }
  return out;
};

/** Bologna's Two Towers: the tall, slender Asinelli and the short Garisenda leaning beside it. Plain brick. */
export const TwoTowers: React.FC<TwoTowersProps> = ({ x, y, scale = 1, facing = "right", lean = 7 }) => {
  const { w, off, lod } = useInk(scale);
  const dir = facing === "left" ? -1 : 1;
  const AX = -60;
  const AH = 50;
  const ATOP = -1000;
  const GX = 92;
  const GH = 56;
  const GTOP = -540;
  const asinelli = `M${AX - AH},0 L${AX - AH + 6},${ATOP} L${AX + AH - 6},${ATOP} L${AX + AH},0Z`;
  const garisenda = `M${GX - GH},14 L${GX - GH + 4},${GTOP} L${GX + GH - 4},${GTOP} L${GX + GH},14Z`;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {/* Asinelli: overhanging parapet and the little lantern on top */}
      <Plate d={`M${AX - 24},${ATOP - 40} L${AX - 24},${ATOP - 96} L${AX + 24},${ATOP - 96} L${AX + 24},${ATOP - 40}Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
      <path d={roundArch(AX - 9, AX + 9, ATOP - 50, ATOP - 76)} fill={ink.outline} />
      <Plate d={`M${AX - 32},${ATOP - 96} L${AX},${ATOP - 124} L${AX + 32},${ATOP - 96}Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} />
      <Plate d={asinelli} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
      <path d={`M${AX + AH * 0.35},0 L${AX + AH * 0.32},${ATOP} L${AX + AH - 6},${ATOP} L${AX + AH},0Z`} fill="url(#ht-navy)" opacity={0.25} />
      <Plate d={`M${AX - AH - 4},${ATOP} L${AX + AH + 4},${ATOP} L${AX + AH + 4},${ATOP - 40} L${AX - AH - 4},${ATOP - 40}Z`} fill={ink.brick} w={w} off={off * 0.5} />
      {!lod && (
        <g>
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={i} d={`M${AX - AH + 6 + i * 18},${ATOP - 40} L${AX - AH + 6 + i * 18},${ATOP - 18}`} stroke={ink.paper} strokeWidth={4} />
          ))}
          {brickHoles(AX - AH, AX + AH, 0, ATOP, 7).map(([hx, hy], i) => (
            <rect key={i} x={hx - 4} y={hy - 4} width={8} height={8} fill={ink.outline} opacity={0.7} />
          ))}
        </g>
      )}
      {[-300, -620, -880].map((wy) => (
        <path key={wy} d={roundArch(AX - 8, AX + 8, wy, wy - 22)} fill={ink.outline} />
      ))}
      {/* the arcaded little fortress at the Asinelli's foot */}
      <Plate d={`M${AX - AH - 26},0 L${AX - AH - 26},-110 L${AX + AH + 14},-110 L${AX + AH + 14},0Z`} fill={ink.paper} w={w} off={off} ht="ht-brick" htOpacity={0.15} />
      {[-1, 0, 1].map((i) => (
        <path key={i} d={roundArch(AX - 6 + i * 40 - 13, AX - 6 + i * 40 + 13, 0, -48)} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Plate key={i} d={`M${AX - AH - 26 + i * 25},-110 L${AX - AH - 26 + i * 25},-128 L${AX - AH - 12 + i * 25},-128 L${AX - AH - 12 + i * 25},-110Z`} fill={ink.paper} w={w * 0.6} off={off * 0.3} />
      ))}

      {/* Garisenda: shorter, stockier, leaning hard away */}
      <g transform={`rotate(${lean} ${GX} 0)`}>
        <Plate d={garisenda} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.45} />
        <path d={`M${GX + GH * 0.3},14 L${GX + GH * 0.28},${GTOP} L${GX + GH - 4},${GTOP} L${GX + GH},14Z`} fill="url(#ht-navy)" opacity={0.3} />
        <Plate d={`M${GX - GH + 2},${GTOP} L${GX + GH - 2},${GTOP} L${GX + GH - 2},${GTOP + 16} L${GX - GH + 2},${GTOP + 16}Z`} fill={ink.paper} w={w * 0.7} off={off * 0.4} />
        {!lod &&
          brickHoles(GX - GH, GX + GH, 0, GTOP, 3).map(([hx, hy], i) => <rect key={i} x={hx - 4} y={hy - 4} width={8} height={8} fill={ink.outline} opacity={0.7} />)}
        {[-200, -420].map((wy) => (
          <path key={wy} d={roundArch(GX - 9, GX + 9, wy, wy - 24)} fill={ink.outline} />
        ))}
      </g>
      <path d={`M${AX - AH - 50},0 L${GX + GH + 60},0`} stroke={ink.outline} strokeWidth={w} />
    </g>
  );
};

// ---- City wall ----------------------------------------------------------------------------

export type CityWallProps = BaseProps & {
  /** 1 = wall 300 px tall (gate tower 460). */
  scale?: number;
  /** Wall length in local units (centred on x). Default 800. */
  width?: number;
  /** Draw a gate tower with an arched gateway at the centre. Default true. */
  gate?: boolean;
  /** 0..1 swings the gate doors open. Default 0. */
  open?: number;
  /** Brick (Bologna, default) or mustard stone (Modena). */
  tint?: "brick" | "mustard";
  facing?: "left" | "right";
};

/** A crenellated medieval city wall in brick courses, with an optional gate tower and wooden doors. */
export const CityWall: React.FC<CityWallProps> = ({ x, y, scale = 1, width = 800, gate = true, open = 0, tint = "brick" }) => {
  const { w, off, lod } = useInk(scale);
  const id = useFigureId("wall");
  const stone = tint === "brick" ? ink.brick : ink.mustard;
  const ht = tint === "brick" ? "ht-brick" : "ht-mustard";
  const half = width / 2;
  const WH = 300;
  const GW = 110; // half-width of the gate tower
  const TH = 460;
  const wall = `M${-half},0 L${-half},${-WH} L${half},${-WH} L${half},0Z`;
  const merlons = (x0: number, x1: number, top: number) => {
    const n = Math.max(1, Math.floor((x1 - x0) / 60));
    const step = (x1 - x0) / n;
    return Array.from({ length: n }).map((_, i) => {
      const mx = x0 + i * step + step * 0.18;
      return <Plate key={`${top}-${i}`} d={`M${fmt(mx)},${top} L${fmt(mx)},${top - 40} L${fmt(mx + step * 0.64)},${top - 40} L${fmt(mx + step * 0.64)},${top}Z`} fill={stone} w={w * 0.85} off={off * 0.5} ht={ht} htOpacity={0.3} />;
    });
  };
  const doorW = 66;
  const doorTop = -200;
  const leaf = (s: number) => {
    const wv = doorW * (1 - open * 0.85);
    return `M${s * 0},0 L${s * 0},${doorTop + (open > 0 ? 6 * open : 0)} L${s * wv},${doorTop} L${s * wv},0Z`;
  };

  return (
    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
      {merlons(-half, half, -WH)}
      <defs>
        <clipPath id={`${id}-w`}>
          <path d={wall} />
        </clipPath>
      </defs>
      <Plate d={wall} fill={stone} w={w} off={off} ht={ht} htOpacity={0.3} />
      {!lod && (
        <g clipPath={`url(#${id}-w)`} stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.4}>
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M${-half},${-30 - i * 30} L${half},${-30 - i * 30}`} />
          ))}
          {Array.from({ length: Math.ceil(width / 50) * 9 }).map((_, i) => {
            const row = i % 9;
            const col = Math.floor(i / 9);
            const bx = -half + col * 50 + (row % 2) * 25;
            return <path key={`v${i}`} d={`M${bx},${-row * 30} L${bx},${-row * 30 - 30}`} />;
          })}
        </g>
      )}
      <path d={`M${-half},${-WH + 14} L${half},${-WH + 14}`} stroke={ink.outline} strokeWidth={w * 0.6} />
      {gate && (
        <g>
          {merlons(-GW - 10, GW + 10, -TH)}
          <Plate d={`M${-GW},0 L${-GW},${-TH} L${GW},${-TH} L${GW},0Z`} fill={stone} w={w} off={off} ht={ht} htOpacity={0.45} />
          <Plate d={`M${-GW - 10},${-TH} L${GW + 10},${-TH} L${GW + 10},${-TH + 24} L${-GW - 10},${-TH + 24}Z`} fill={stone} w={w * 0.8} off={off * 0.5} />
          <path d={`M${GW * 0.3},0 L${GW * 0.3},${-TH} L${GW},${-TH} L${GW},0Z`} fill="url(#ht-navy)" opacity={0.25} />
          <path d={roundArch(-18, 18, -330, -370)} fill={ink.outline} />
          {/* gateway arch: voussoirs, the dark passage, the wooden doors */}
          <path d={roundArch(-doorW - 16, doorW + 16, 0, doorTop + 16)} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.7} />
          <path d={roundArch(-doorW, doorW, 0, doorTop + 16)} fill={ink.outline} />
          {[-1, 1].map((s) => (
            <g key={s}>
              <Plate d={leaf(s)} fill={ink.khaki} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.5} />
              {!lod && open < 0.5 && [0.33, 0.66].map((t) => <path key={t} d={`M${s * doorW * t},-4 L${s * doorW * t},${doorTop + 4}`} stroke={ink.outline} strokeWidth={w * 0.35} opacity={0.7} />)}
              <path d={`M${s * 4},-60 L${s * doorW * (1 - open * 0.85) - s * 4},-60 M${s * 4},-150 L${s * doorW * (1 - open * 0.85) - s * 4},-150`} stroke={ink.navy} strokeWidth={6} />
            </g>
          ))}
          {/* the portcullis teeth peeking under the arch */}
          {!lod && Array.from({ length: 7 }).map((_, i) => (
            <path key={i} d={`M${-48 + i * 16},${doorTop - 4} L${-48 + i * 16},${doorTop + 22}`} stroke={ink.navy} strokeWidth={4} />
          ))}
        </g>
      )}
      <path d={`M${-half - 10},0 L${half + 10},0`} stroke={ink.outline} strokeWidth={w} />
    </g>
  );
};

// ---- Museum case --------------------------------------------------------------------------

/** The display floor of the case, in case-local units (children are drawn with (0,0) here). */
export const MUSEUM_FLOOR_Y = -240;
/** The brass plaque on the plinth, case-local, for a scene to letter. */
export const MUSEUM_PLAQUE = { x: -70, y: -150, width: 140, height: 56 };

export type MuseumCaseProps = BaseProps & {
  /** 1 = about 620 px tall and 320 px wide; the glass box is 280 × 340 inside. */
  scale?: number;
  facing?: "left" | "right";
  /** The exhibit, drawn in case-local units with (0,0) the centre of the display floor (scale-1 interior: 280 wide, 340 tall). */
  children?: React.ReactNode;
};

/** A museum glass case on a navy plinth, with a brass plaque and glass glints over the exhibit. */
export const MuseumCase: React.FC<MuseumCaseProps> = ({ x, y, scale = 1, children }) => {
  const { screen, w, off, lod } = useInk(scale);
  const F = MUSEUM_FLOOR_Y;
  const GH = 140; // half-width of the glass
  const GT = F - 340;
  const P = MUSEUM_PLAQUE;
  return (
    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
      {/* plinth */}
      <Plate d={`M-170,0 L-170,-30 L170,-30 L170,0Z`} fill={ink.navy} w={w} off={off} />
      <Plate d={`M-150,-30 L-150,${F + 18} L150,${F + 18} L150,-30Z`} fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
      <Plate d={`M-164,${F + 18} L164,${F + 18} L164,${F} L-164,${F}Z`} fill={ink.mustard} w={w * 0.85} off={off * 0.5} />
      <Plate d={`M${P.x},${P.y} L${P.x + P.width},${P.y} L${P.x + P.width},${P.y + P.height} L${P.x},${P.y + P.height}Z`} fill={ink.mustard} w={w * 0.8} off={off * 0.5} ht="ht-mustard" htOpacity={0.3} />
      {[P.x + 8, P.x + P.width - 8].map((sx) => (
        <circle key={sx} cx={sx} cy={P.y + 8} r={3} fill={ink.outline} />
      ))}
      {/* back of the case: a faint navy wash so the glass reads */}
      <rect x={-GH} y={GT} width={GH * 2} height={F - GT} fill="url(#ht-navy)" opacity={0.18} />
      {/* the exhibit on a little cushion */}
      <Plate d={`M-80,${F} Q-84,${F - 16} -64,${F - 18} L64,${F - 18} Q84,${F - 16} 80,${F}Z`} fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.3} />
      <g transform={`translate(0,${F - 14})`}>
        <ParentScale.Provider value={screen}>{children}</ParentScale.Provider>
      </g>
      {/* glass: frame, lid and glints */}
      <path d={`M${-GH},${F} L${-GH},${GT} L${GH},${GT} L${GH},${F}`} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
      <path d={`M${-GH + 14},${F} L${-GH + 14},${GT + 14} L${GH - 14},${GT + 14} L${GH - 14},${F}`} fill="none" stroke={ink.outline} strokeWidth={w * 0.35} opacity={0.5} />
      <Plate d={`M${-GH - 10},${GT} L${GH + 10},${GT} L${GH + 10},${GT - 18} L${-GH - 10},${GT - 18}Z`} fill={ink.navy2} w={w * 0.85} off={off * 0.5} />
      <g fill={ink.paper} opacity={0.7}>
        <path d={`M${-GH + 22},${GT + 60} L${-GH + 70},${GT + 20} L${-GH + 88},${GT + 20} L${-GH + 22},${GT + 80}Z`} />
        <path d={`M${-GH + 22},${GT + 112} L${-GH + 110},${GT + 34} L${-GH + 118},${GT + 34} L${-GH + 22},${GT + 120}Z`} />
        <path d={`M${GH - 30},${F - 40} L${GH - 22},${F - 50} L${GH - 22},${F - 110} L${GH - 30},${F - 100}Z`} />
      </g>
      {!lod && <path d={`M${GH - 50},${GT + 30} l20,0 M${GH - 40},${GT + 20} l0,20`} stroke={ink.paper} strokeWidth={4} strokeLinecap="round" />}
    </g>
  );
};
