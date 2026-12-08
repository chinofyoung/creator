import React from "react";
import { ink } from "../palette";
import { bodyFont } from "../fonts";
import { ell, fmt, Limb, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
import { dripPath } from "./molasses";
import { Bubble, Droplet, Foam, PorterDefs, PorterGloss, PorterPlate, rnd } from "./porter";

/**
 * Ep 7 brewery props: Meux's Horse Shoe Brewery, St Giles, 1814. A giant wooden porter vat (staves
 * and iron hoops) that can lose its top hoop and burst, a row of vats on a gantry, and the brewery's
 * brick street facade with its sign.
 */

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

// ---- Vat ----------------------------------------------------------------------------------------

export type VatProps = {
  /** Ground point under the front of the vat, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 300 px wide at the foot and 480 px tall to the lid. */
  scale?: number;
  /** 0..1: the top iron hoop slides down the staves, sits loose and askew; porter seeps at the rim. */
  hoopSlip?: number;
  /**
   * 0..1: the staves bow outward and spurt at the seams (0..0.42), then the vat explodes: staves and
   * broken hoops fly out, the lid lifts, and a foaming mass of porter blasts out (0.42..1).
   */
  burst?: number;
};

const BW = 150; // half width at the foot
const TW = 134; // half width at the top
const VH = 440; // stave height
const VE = 18; // front bulge of the elliptical rims
const NSTAVE = 11;
export const VAT_HEIGHT = VH + VE;
export const VAT_HALF_WIDTH = BW;
const HOOPS = [0.06, 0.28, 0.5, 0.71, 0.92];

/** Point on the vat surface: u in -1..1 across the front, t in 0..1 from foot to rim. */
const vp = (u: number, t: number, bow: number, splay: number): [number, number] => {
  const hw = BW + (TW - BW) * t + bow * Math.sin(Math.PI * t) + splay * Math.pow(t, 6);
  return [u * hw, -t * VH + VE * (1 - u * u) - VE];
};

/** A giant porter vat: wooden staves bound by iron hoops, a planked lid with a manway. */
export const Vat: React.FC<VatProps> = ({ x, y, scale = 1, hoopSlip = 0, burst = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("vat");
  const hs = smooth(clamp01(hoopSlip));
  const b = clamp01(burst);
  const bow = 34 * smooth(clamp01(b / 0.42));
  const e = clamp01((b - 0.42) / 0.58); // explosion
  const ee = 1 - Math.pow(1 - e, 1.7); // fast out, slow settle
  const splay = 10 * hs + 10 * smooth(clamp01(b / 0.42));
  const sw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);

  // stave edges spaced by angle, so the cylinder foreshortens at the sides
  const us = Array.from({ length: NSTAVE + 1 }, (_, i) => Math.sin(-Math.PI / 2 + (Math.PI * i) / NSTAVE));
  const staveD = (u0: number, u1: number) => {
    const pts: [number, number][] = [];
    for (let k = 0; k <= 8; k++) pts.push(vp(u0, k / 8, bow, splay));
    for (let k = 1; k <= 3; k++) pts.push(vp(u0 + ((u1 - u0) * k) / 4, 1, bow, splay));
    for (let k = 8; k >= 0; k--) pts.push(vp(u1, k / 8, bow, splay));
    for (let k = 3; k >= 1; k--) pts.push(vp(u0 + ((u1 - u0) * k) / 4, 0, bow, splay));
    return `M${pts.map(([a, c]) => `${fmt(a)},${fmt(c)}`).join(" L")} Z`;
  };
  const hoopLine = (t: number, tilt: number, loose: number, u0 = -1, u1 = 1) => {
    const pts: string[] = [];
    for (let k = 0; k <= 14; k++) {
      const u = u0 + ((u1 - u0) * k) / 14;
      const [px, py] = vp(u, t, bow, splay);
      pts.push(`${fmt(px * (1 + loose / BW) + (u < 0 ? -2 : 2))},${fmt(py + u * tilt)}`);
    }
    return `M${pts.join(" L")}`;
  };

  // hoops: the top one slips down to jam just above the next and hangs askew
  const hoops = HOOPS.map((t, i) => {
    if (i === HOOPS.length - 1) return { t: t - 0.17 * hs, tilt: 12 * hs, loose: 6 * hs };
    return { t, tilt: 0, loose: 0 };
  });

  // top rim and lid
  const topY = -VH - VE;
  const lidRx = TW + splay;
  const lidLift = ee * 240;
  const lidRot = ee * 28;

  // seam spurts while bowing
  const spurt = clamp01((b - 0.18) / 0.24) * (e > 0 ? 1 - clamp01(e * 3) : 1);
  const SPURTS: [number, number, number][] = [
    [3, 0.38, -1],
    [7, 0.6, 1],
    [5, 0.2, 1],
    [8, 0.82, 1],
    [2, 0.7, -1],
  ];

  // seep at the rim once the hoop is loose
  const seep = clamp01((hoopSlip - 0.45) / 0.55) * (b > 0.42 ? 0 : 1);

  const staves = us.slice(0, -1).map((u0, i) => {
    const u1 = us[i + 1];
    const um = (u0 + u1) / 2;
    const [cx, cy] = vp(um, 0.5, bow, splay);
    const side = um < 0 ? -1 : 1;
    const fly = ee;
    const dx = um * (70 + 300 * fly) + side * 20 * fly;
    const dy = -fly * (120 + 100 * rnd(i, 3)) + 220 * fly * fly;
    const rotA = (um * 80 + side * 30 * rnd(i, 5)) * fly;
    const shade = Math.abs(um) > 0.55 ? (um > 0 ? 0.32 : 0.12) : 0;
    const d = staveD(u0, u1);
    return (
      <g key={i} transform={fly > 0 ? `translate(${fmt(dx)},${fmt(dy)}) rotate(${fmt(rotA)} ${fmt(cx)} ${fmt(cy)})` : undefined}>
        <Plate d={d} fill={i % 3 === 1 ? ink.mustard : ink.khaki} w={w * 0.8} off={off * 0.6} ht="ht-khaki" htOpacity={i % 3 === 1 ? 0.45 : 0.6} />
        {shade > 0 && <path d={d} fill={ink.outline} opacity={shade} />}
        {!lod && (
          <g stroke={ink.outline} strokeWidth={sw} fill="none" opacity={0.35} strokeLinecap="round">
            <path d={`M${fmt(vp(u0 + (u1 - u0) * 0.35, 0.05, bow, splay)[0])},${fmt(vp(u0, 0.05, bow, splay)[1])} Q${fmt(vp(u0 + (u1 - u0) * 0.5, 0.5, bow, splay)[0])},${fmt(cy)} ${fmt(vp(u0 + (u1 - u0) * 0.3, 0.95, bow, splay)[0])},${fmt(vp(u0, 0.95, bow, splay)[1])}`} />
            {i % 2 === 0 && <path d={`M${fmt(vp(u0 + (u1 - u0) * 0.7, 0.3, bow, splay)[0])},${fmt(vp(u0, 0.3, bow, splay)[1])} l0,${fmt(VH * 0.14)}`} />}
          </g>
        )}
      </g>
    );
  });

  // porter blast
  const blast = (() => {
    if (e <= 0) return null;
    const R = VH * (0.3 + 0.45 * ee);
    const cy = -VH * 0.45 + ee * 60;
    const n = 18;
    const pts: [number, number][] = [];
    const lobes: Bubble[] = [];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.PI * 2 * i) / n;
      const rr = R * (0.72 + 0.4 * rnd(i, 11)) * (Math.sin(a) > 0.3 ? 0.8 : 1);
      const px = Math.cos(a) * rr * 1.25;
      const py = Math.min(0, cy + Math.sin(a) * rr);
      pts.push([px, py]);
      if (Math.sin(a) < 0.15) lobes.push([px * 0.96, py * 0.98 + (py < 0 ? 6 : 0), (18 + 18 * rnd(i, 13)) * (0.5 + ee)]);
    }
    const d = `M${pts.map(([a, c]) => `${fmt(a)},${fmt(c)}`).join(" L")} Z`;
    // ground surge spreading both ways
    const spread = BW + 320 * ee;
    const gH = 60 + 50 * ee;
    const ground = `M${fmt(-spread)},0 Q${fmt(-spread * 0.7)},${fmt(-gH * 0.9)} ${fmt(-spread * 0.3)},${fmt(-gH)} L${fmt(spread * 0.3)},${fmt(-gH)} Q${fmt(spread * 0.7)},${fmt(-gH * 0.9)} ${fmt(spread)},0 Z`;
    const groundFoam: Bubble[] = [];
    for (let i = 0; i < 16; i++) {
      const f = i / 15;
      const gx = -spread * 0.95 + f * spread * 1.9;
      const t = 1 - Math.abs(gx) / spread;
      groundFoam.push([gx, -gH * Math.min(1, t * 2.2) + 4, (10 + 10 * rnd(i, 17)) * (0.6 + 0.6 * t)]);
    }
    const drops = Array.from({ length: lod ? 8 : 14 }, (_, i) => {
      const a = -Math.PI * (0.08 + 0.84 * rnd(i, 21));
      const dist = R * (1.1 + 0.6 * rnd(i, 23)) * (0.6 + 0.6 * ee);
      return { x: Math.cos(a) * dist * 1.3, y: cy + Math.sin(a) * dist + 80 * ee * ee, r: 7 + 7 * rnd(i, 25), dx: Math.cos(a), dy: Math.sin(a) + ee * 0.8 };
    });
    const flecks: Bubble[] = Array.from({ length: lod ? 6 : 12 }, (_, i) => {
      const a = -Math.PI * (0.05 + 0.9 * rnd(i, 31));
      const dist = R * (1.15 + 0.5 * rnd(i, 33));
      return [Math.cos(a) * dist * 1.3, cy + Math.sin(a) * dist + 60 * ee * ee, 6 + 7 * rnd(i, 35)];
    });
    return (
      <g>
        <PorterPlate d={ground} id={id} w={w} off={off} />
        <PorterPlate d={d} id={id} w={w} off={off} />
        <PorterGloss d={`M${fmt(-R * 0.7)},${fmt(cy - R * 0.2)} Q${fmt(-R * 0.4)},${fmt(cy - R * 0.75)} ${fmt(R * 0.1)},${fmt(cy - R * 0.8)}`} width={Math.max(10, 6 / screen)} />
        <PorterGloss d={`M${fmt(-spread * 0.6)},${fmt(-gH * 0.55)} Q0,${fmt(-gH * 0.75)} ${fmt(spread * 0.5)},${fmt(-gH * 0.5)}`} width={Math.max(5, 3 / screen)} glint={false} opacity={0.85} />
        <Foam bubbles={lobes} w={w * 0.8} off={off} />
        <Foam bubbles={groundFoam} w={w * 0.7} off={off} />
        {drops.map((dr, i) => (
          <Droplet key={i} x={dr.x} y={dr.y} r={dr.r} dx={dr.dx} dy={dr.dy} id={id} w={w * 0.5} />
        ))}
        <Foam bubbles={flecks} w={w * 0.5} rings={false} />
      </g>
    );
  })();

  // white flash at the moment of bursting
  const flashA = e <= 0 ? 0 : e < 0.08 ? e / 0.08 : Math.max(0, 1 - (e - 0.08) / 0.3);
  const flash = (() => {
    if (flashA <= 0) return null;
    const n = 12;
    const R0 = (140 + 160 * e) * flashA;
    const pts: string[] = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (Math.PI * i) / n;
      const r = i % 2 ? R0 * 0.42 : R0 * (0.85 + 0.3 * rnd(i, 41));
      pts.push(`${fmt(Math.cos(a) * r)},${fmt(-VH * 0.5 + Math.sin(a) * r)}`);
    }
    const d = `M${pts.join(" L")} Z`;
    return (
      <g>
        <path d={d} fill={ink.mustard} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
        <path d={d} fill={ink.paper} transform={`translate(0,${-VH * 0.5}) scale(0.62) translate(0,${VH * 0.5})`} />
      </g>
    );
  })();

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <PorterDefs id={id} screen={screen} />
      {/* shadow on the floor */}
      {e < 0.3 && <path d={ell(0, -VE * 0.4, BW + 24, VE + 6)} fill={ink.outline} opacity={0.18 * (1 - e * 3)} />}

      {/* lid (behind the front rim; it lifts off when the vat bursts) */}
      <g transform={lidLift ? `translate(${fmt(-30 * ee)},${fmt(-lidLift)}) rotate(${fmt(-lidRot)} 0 ${topY})` : undefined} opacity={e > 0.85 ? 1 - (e - 0.85) / 0.15 : 1}>
        <Plate d={ell(0, topY, lidRx + 4, VE + 3)} fill={ink.khaki} w={w * 0.9} off={off * 0.5} ht="ht-navy" htOpacity={0.45} />
        {!lod && (
          <g stroke={ink.outline} strokeWidth={sw} opacity={0.5}>
            {[-0.66, -0.33, 0, 0.33, 0.66].map((f) => (
              <path key={f} d={`M${fmt(f * lidRx)},${fmt(topY - VE * Math.sqrt(1 - f * f) + 2)} L${fmt(f * lidRx)},${fmt(topY + VE * Math.sqrt(1 - f * f) - 2)}`} />
            ))}
          </g>
        )}
        <Plate d={ell(-lidRx * 0.38, topY - 2, 26, 8)} fill={ink.navy} w={w * 0.6} off={0} />
      </g>

      {/* staves (the porter blast bursts through in front of them) */}
      {staves}
      {e > 0 && blast}

      {/* hoops */}
      {hoops.map((h, i) => {
        if (e > 0) {
          // snapped hoops spring off as two halves
          return [-1, 1].map((s) => (
            <g key={`${i}${s}`} transform={`translate(${fmt(s * (50 + 220 * ee))},${fmt(-ee * (60 + 40 * i) + 200 * ee * ee)}) rotate(${fmt(s * 50 * ee)} 0 ${fmt(-h.t * VH)})`} >
              <Limb d={hoopLine(h.t, h.tilt, h.loose, s < 0 ? -1 : 0, s < 0 ? 0 : 1)} width={14} color={ink.navy} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.5} />
            </g>
          ));
        }
        return (
          <g key={i}>
            <Limb d={hoopLine(h.t, h.tilt, h.loose)} width={15} color={ink.navy} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.5} />
            {!lod && <path d={hoopLine(h.t, h.tilt, h.loose, -0.85, -0.3)} transform="translate(0,-3)" stroke={ink.paper} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />}
            {!lod &&
              [-0.6, 0, 0.6].map((u) => {
                const [px, py] = vp(u, h.t, bow, splay);
                return <circle key={u} cx={fmt(px * (1 + h.loose / BW))} cy={fmt(py + u * h.tilt)} r={3.4} fill={ink.paper} stroke={ink.outline} strokeWidth={sw} />;
              })}
          </g>
        );
      })}

      {/* porter seeping from under the loosened rim */}
      {seep > 0 && (
        <g>
          {[
            [-0.55, 70],
            [0.1, 110],
            [0.62, 56],
          ].map(([u, len], i) => {
            const [px, py] = vp(u, 0.985, bow, splay);
            const L = Math.max(10, len * seep * (0.6 + 0.4 * rnd(i, 51)));
            return <PorterPlate key={i} d={dripPath(px, py, L, 9)} id={id} w={w * 0.5} off={off * 0.3} />;
          })}
          <Foam
            bubbles={[-0.75, -0.45, -0.15, 0.2, 0.5, 0.8].map((u, i): Bubble => {
              const [px, py] = vp(u, 1, bow, splay);
              return [px, py - 2, (6 + 6 * rnd(i, 53)) * seep];
            })}
            w={w * 0.5}
            rings={false}
          />
        </g>
      )}

      {/* jets from the seams as the staves bow */}
      {spurt > 0 &&
        SPURTS.map(([si, t, s], i) => {
          const u = us[si];
          const [px, py] = vp(u, t, bow, splay);
          const L = (60 + 60 * rnd(i, 61)) * spurt;
          const dir = u < 0 ? -1 : u > 0 ? 1 : s;
          const ex = px + dir * L;
          const ey = py + L * 0.45;
          const d = `M${fmt(px)},${fmt(py - 8)} Q${fmt(px + dir * L * 0.75)},${fmt(py - L * 0.4)} ${fmt(ex + dir * 6)},${fmt(ey - 4)} L${fmt(ex - dir * 6)},${fmt(ey + 6)} Q${fmt(px + dir * L * 0.5)},${fmt(py - L * 0.05)} ${fmt(px)},${fmt(py + 8)} Z`;
          return (
            <g key={i}>
              <PorterPlate d={d} id={id} w={w * 0.6} off={off * 0.3} />
              <Droplet x={ex + dir * 16} y={ey + 22} r={6 * spurt + 2} dx={dir * 0.4} dy={1} id={id} w={w * 0.4} />
              <Foam bubbles={[[ex, ey, 9 * spurt + 3], [ex - dir * 9, ey - 5, 6 * spurt + 2]]} w={w * 0.5} rings={false} />
            </g>
          );
        })}

      {flash}
    </g>
  );
};

// ---- Vat row -----------------------------------------------------------------------------------

export type VatRowProps = {
  /** Ground point under the middle of the row. */
  x: number;
  y: number;
  /** 1 = vats at Vat scale 1, about 330 px apart. */
  scale?: number;
  /** How many vats. Default 3. */
  count?: number;
  /** Per-vat burst values (index 0 = leftmost). */
  bursts?: number[];
  /** Per-vat hoopSlip values. */
  hoopSlips?: number[];
  /** Draw the plank gantry along the vat tops. Default true. */
  gantry?: boolean;
};

const VAT_GAP = 330;

/** A row of giant vats in the brewery's vat house, with a plank gantry running along the tops. */
export const VatRow: React.FC<VatRowProps> = ({ x, y, scale = 1, count = 3, bursts = [], hoopSlips = [], gantry = true }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const span = (count - 1) * VAT_GAP;
  const gy = -VH - VE - 70;
  const x0 = -span / 2 - BW - 20;
  const x1 = span / 2 + BW + 20;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {gantry && (
        <g>
          {/* posts behind the vats */}
          {Array.from({ length: count + 1 }).map((_, i) => {
            const px = -span / 2 - VAT_GAP / 2 + i * VAT_GAP;
            return <Plate key={i} d={`M${px - 9},0 L${px + 9},0 L${px + 9},${gy} L${px - 9},${gy} Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.4} ht="ht-navy" htOpacity={0.4} />;
          })}
          {/* walkway with a rail */}
          <Plate d={`M${x0},${gy} L${x1},${gy} L${x1},${gy + 16} L${x0},${gy + 16} Z`} fill={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
          <g stroke={ink.outline} strokeWidth={w * 0.6} strokeLinecap="round">
            <path d={`M${x0 + 6},${gy - 50} L${x1 - 6},${gy - 50}`} />
            {Array.from({ length: Math.floor((x1 - x0) / 60) + 1 }).map((_, i) => (
              <path key={i} d={`M${x0 + 6 + i * 60},${gy} L${x0 + 6 + i * 60},${gy - 50}`} />
            ))}
          </g>
        </g>
      )}
      {Array.from({ length: count }).map((_, i) => (
        <Vat key={i} x={-span / 2 + i * VAT_GAP} y={0} scale={1} burst={bursts[i] ?? 0} hoopSlip={hoopSlips[i] ?? 0} />
      ))}
    </g>
  );
};

// ---- Brewery facade -----------------------------------------------------------------------------

export type BreweryFacadeProps = {
  /** Ground point under the middle of the facade. */
  x: number;
  y: number;
  /** 1 = about 640 px wide and 600 px tall to the chimney top. */
  scale?: number;
  /** Sign text. Default "HORSE SHOE BREWERY". */
  sign?: string;
};

/** The brewery's street front: a long Georgian brick range with a pedimented centre bay, a cart gate and a chimney. */
export const BreweryFacade: React.FC<BreweryFacadeProps> = ({ x, y, scale = 1, sign = "HORSE SHOE BREWERY" }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const sw = Math.max(1.2, 1.8 * Math.sqrt(screen)) / Math.abs(scale);
  const archWin = (cx: number, top: number, ww: number, hh: number, k: string) => {
    const d = `M${cx - ww / 2},${top + hh} L${cx - ww / 2},${top + ww / 2} A${ww / 2},${ww / 2} 0 0,1 ${cx + ww / 2},${top + ww / 2} L${cx + ww / 2},${top + hh} Z`;
    return (
      <g key={k}>
        <Plate d={d} fill={ink.navy} w={w * 0.6} off={off * 0.3} ht="ht-navy" htOpacity={0.4} />
        {!lod && (
          <path d={`M${cx},${top + 4} L${cx},${top + hh} M${cx - ww / 2},${top + hh * 0.55} L${cx + ww / 2},${top + hh * 0.55} M${cx - ww / 2},${top + ww / 2 + 4} L${cx + ww / 2},${top + ww / 2 + 4}`} stroke={ink.paper} strokeWidth={sw * 1.3} opacity={0.7} />
        )}
        <path d={`M${cx - ww / 2 - 5},${top + hh + 4} L${cx + ww / 2 + 5},${top + hh + 4}`} stroke={ink.paper} strokeWidth={7} />
        <path d={`M${cx - ww / 2 - 5},${top + hh + 8} L${cx + ww / 2 + 5},${top + hh + 8}`} stroke={ink.outline} strokeWidth={sw} />
      </g>
    );
  };
  const wings = [-1, 1].flatMap((s) =>
    [0, 1, 2].flatMap((c) => {
      const cx = s * (155 + c * 52);
      return [archWin(cx, -262, 34, 84, `u${s}${c}`), archWin(cx, -146, 34, 92, `l${s}${c}`)];
    }),
  );
  const coursing = (x0: number, x1: number, top: number) =>
    !lod && (
      <g stroke={ink.outline} strokeWidth={sw * 0.7} opacity={0.2}>
        {Array.from({ length: Math.floor(-top / 14) }).map((_, i) => (
          <path key={i} d={`M${x0 + 2},${top + 14 * (i + 1)} L${x1 - 2},${top + 14 * (i + 1)}`} />
        ))}
      </g>
    );

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* chimney and roof behind */}
      <Plate d="M196,-330 L196,-600 L242,-600 L242,-330 Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.4} />
      <Plate d="M190,-600 L248,-600 L248,-618 L190,-618 Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
      <path d="M196,-560 L242,-560" stroke={ink.mustard} strokeWidth={10} />
      <Plate d="M-310,-340 L-262,-392 L262,-392 L310,-340 Z" fill={ink.navy} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.5} />
      {/* louvred vent on the roof */}
      <Plate d="M-240,-392 L-240,-430 L-180,-430 L-180,-392 Z" fill={ink.khaki} w={w * 0.6} off={off * 0.3} />
      <Plate d="M-250,-430 L-210,-452 L-170,-430 Z" fill={ink.navy} w={w * 0.6} off={off * 0.3} />
      {!lod && <path d="M-234,-422 L-186,-422 M-234,-412 L-186,-412 M-234,-402 L-186,-402" stroke={ink.outline} strokeWidth={sw * 1.2} />}

      {/* wings */}
      <Plate d="M-300,0 L-300,-340 L300,-340 L300,0 Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
      {coursing(-300, 300, -340)}
      {wings}
      {/* centre bay and pediment */}
      <Plate d="M-118,0 L-118,-420 L118,-420 L118,0 Z" fill={ink.brick} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
      {coursing(-118, 118, -420)}
      <Plate d="M-136,-420 L0,-500 L136,-420 Z" fill={ink.paper} w={w} off={off * 0.6} ht="ht-khaki" htOpacity={0.35} />
      {/* horseshoe emblem in the pediment */}
      <path d="M-22,-432 L-22,-458 A22,22 0 1,1 22,-458 L22,-432" fill="none" stroke={ink.outline} strokeWidth={14 + 2 * w * 0.6} strokeLinecap="round" />
      <path d="M-22,-432 L-22,-458 A22,22 0 1,1 22,-458 L22,-432" fill="none" stroke={ink.mustard} strokeWidth={14} strokeLinecap="round" />
      {!lod && [[-22, -440], [-18, -468], [0, -478], [18, -468], [22, -440]].map(([cx, cy]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={2.4} fill={ink.outline} />)}
      {/* stone cornices */}
      <Plate d="M-312,-340 L312,-340 L312,-326 L-312,-326 Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
      <Plate d="M-130,-420 L130,-420 L130,-406 L-130,-406 Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
      {/* lunette above the gate */}
      <Plate d="M-50,-250 A50,50 0 0,1 50,-250 Z" fill={ink.navy} w={w * 0.6} off={off * 0.3} />
      {!lod && <path d="M0,-250 L0,-298 M-35,-250 L-24,-284 M35,-250 L24,-284" stroke={ink.paper} strokeWidth={sw * 1.3} opacity={0.7} />}
      {/* sign board */}
      <Plate d="M-280,-318 L280,-318 L280,-274 L-280,-274 Z" fill={ink.navy} w={w * 0.8} off={off * 0.5} />
      <path d="M-270,-311 L270,-311 L270,-281 L-270,-281 Z" fill="none" stroke={ink.mustard} strokeWidth={sw * 1.4} />
      <text x={0} y={-284} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={30} letterSpacing={5} fill={ink.paper}>
        {sign}
      </text>
      {/* cart gate */}
      <Plate d="M-74,0 L-74,-150 Q0,-222 74,-150 L74,0 Z" fill={ink.paper} w={w * 0.8} off={off * 0.4} />
      <Plate d="M-62,0 L-62,-146 Q0,-206 62,-146 L62,0 Z" fill={ink.khaki} w={w * 0.7} off={off * 0.4} ht="ht-khaki" htOpacity={0.5} />
      <path d="M0,-178 L0,0" stroke={ink.outline} strokeWidth={w * 0.6} />
      {!lod && (
        <g stroke={ink.outline} strokeWidth={sw} opacity={0.4}>
          {[-46, -31, -16, 16, 31, 46].map((gx) => (
            <path key={gx} d={`M${gx},${fmt(-150 - (1 - (gx / 62) ** 2) * 40)} L${gx},0`} />
          ))}
        </g>
      )}
      {[-110, -40].map((hy) => (
        <path key={hy} d={`M-58,${hy} L-12,${hy} M12,${hy} L58,${hy}`} stroke={ink.navy} strokeWidth={8} strokeLinecap="round" />
      ))}
      {/* plinth */}
      <path d="M-300,-14 L300,-14" stroke={ink.outline} strokeWidth={w * 0.5} opacity={0.6} />
    </g>
  );
};
