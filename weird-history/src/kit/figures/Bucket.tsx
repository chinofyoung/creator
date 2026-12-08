import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, ParentScale, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";

/**
 * Ep 5 props: the stolen oak bucket (La Secchia Rapita) and Bologna's town well.
 * x,y = base centre on the ground. Palette inks only.
 */

// ---- Bucket -------------------------------------------------------------------------------

/** Height of the rope handle's apex above the bucket's base, at scale 1 (where a hand or hook grabs it). */
export const BUCKET_HANDLE_TOP = 212;
/** Height of the bucket's rim above its base, at scale 1. */
export const BUCKET_RIM = 140;
/** Half-width of the bucket at the rim, at scale 1. */
export const BUCKET_HALF_W = 66;

export type BucketProps = {
  /** Base centre (bottom of the bucket) at swing 0, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 140 px tall to the rim, 132 px wide; the rope handle peaks 212 px above the base. */
  scale?: number;
  /** -1..1 swings the bucket on its rope (±24°), pivoting at the top of the hanging rope (or the handle apex). */
  swing?: number;
  /** Extra rope rising straight up from the handle apex, in local units. Default 0 (handle only). */
  ropeLength?: number;
  /** Mirror (rope knots on the other side). Default "right". */
  facing?: "left" | "right";
};

const TOP_Y = -BUCKET_RIM;
const HT = BUCKET_HALF_W; // half-width at the rim
const HB = 54; // half-width at the base
const halfAt = (y: number) => HB + ((HT - HB) * (y / TOP_Y));
const BODY = `M${-HT},${TOP_Y} L${-HB},-4 Q0,10 ${HB},-4 L${HT},${TOP_Y}Z`;
const EAR_Y = -176;

/** An oak well bucket: tapered staves, three iron bands with rivets, two tall ear staves and a twisted rope bail. */
export const Bucket: React.FC<BucketProps> = ({ x, y, scale = 1, swing = 0, ropeLength = 0, facing = "right" }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.3;
  const id = useFigureId("bucket");
  const dir = facing === "left" ? -1 : 1;
  const pivotY = -BUCKET_HANDLE_TOP - ropeLength;
  const deg = Math.max(-1, Math.min(1, swing)) * 24;
  // stave seams, spaced like a cylinder seen front-on
  const seams = [-0.86, -0.58, -0.3, 0, 0.3, 0.58, 0.86];
  const bands = [-122, -72, -22];
  const earX = HT - 10;
  const bail = `M${-earX},${EAR_Y + 12} C${-earX + 2},${-BUCKET_HANDLE_TOP - 22} ${earX - 2},${-BUCKET_HANDLE_TOP - 22} ${earX},${EAR_Y + 12}`;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <g transform={`rotate(${fmt(deg)} 0 ${pivotY})`}>
        {ropeLength > 0 && (
          <Limb d={`M0,${pivotY} L0,${-BUCKET_HANDLE_TOP + 2}`} width={9} color={ink.khaki} w={w * 0.8} off={off * 0.5} />
        )}
        {/* rope bail behind the rim (the far half shows through the mouth) */}
        <Limb d={bail} width={9} color={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.6} />
        {!lod && (
          <path
            d={bail}
            stroke={ink.outline}
            strokeWidth={9}
            strokeDasharray="2.2 7"
            fill="none"
            opacity={0.55}
            transform={`translate(${off * 0.6},${off * 0.4})`}
          />
        )}
        {/* ear staves rising above the rim, each with a hole the rope is knotted through */}
        {[-1, 1].map((s) => (
          <g key={s}>
            <Plate d={`M${s * (earX - 9)},${TOP_Y + 6} L${s * (earX - 9)},${EAR_Y} Q${s * earX},${EAR_Y - 10} ${s * (earX + 9)},${EAR_Y} L${s * (earX + 9)},${TOP_Y + 6}Z`} fill={ink.mustard} w={w * 0.85} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
            <circle cx={s * earX} cy={EAR_Y + 12} r={4.5} fill={ink.outline} />
            <Plate d={ell(s * earX, EAR_Y + 12, 9, 8)} fill={ink.khaki} w={w * 0.7} off={off * 0.3} />
          </g>
        ))}
        {/* the body */}
        <defs>
          <clipPath id={`${id}-b`}>
            <path d={BODY} />
          </clipPath>
        </defs>
        <Plate d={BODY} fill={ink.mustard} w={w} off={off} />
        <g clipPath={`url(#${id}-b)`}>
          {/* alternate staves a shade darker, and the shaded side */}
          {seams.slice(0, -1).map((s, i) =>
            i % 2 === 0 ? (
              <path
                key={s}
                d={`M${fmt(s * HT)},${TOP_Y} L${fmt(seams[i + 1] * HT)},${TOP_Y} L${fmt(seams[i + 1] * HB)},10 L${fmt(s * HB)},10Z`}
                fill="url(#ht-khaki)"
                opacity={0.55}
              />
            ) : null,
          )}
          <path d={`M${HT * 0.5},${TOP_Y} L${HT + 4},${TOP_Y} L${HB + 4},10 L${HB * 0.5},10Z`} fill="url(#ht-brick)" opacity={0.35} />
          {!lod && (
            <g stroke={ink.outline} strokeWidth={w * 0.3} fill="none" opacity={0.45} strokeLinecap="round">
              <path d="M-44,-110 q4,-14 0,-24 M-14,-96 q-3,-16 1,-30 M22,-50 q4,-12 0,-26 M46,-104 q-3,-12 0,-22 M-30,-44 q3,-10 0,-20" />
            </g>
          )}
        </g>
        {seams.map((s) => (
          <path key={s} d={`M${fmt(s * HT)},${TOP_Y + 4} L${fmt(s * HB)},${fmt(-4 + 10 * (1 - s * s))}`} stroke={ink.outline} strokeWidth={w * 0.5} />
        ))}
        {/* iron bands, curving round the front of the bucket */}
        {bands.map((by) => {
          const h = halfAt(by);
          const h2 = halfAt(by + 14);
          const d = `M${fmt(-h - 3)},${by} Q0,${by + 12} ${fmt(h + 3)},${by} L${fmt(h2 + 3)},${by + 14} Q0,${by + 26} ${fmt(-h2 - 3)},${by + 14}Z`;
          return (
            <g key={by}>
              <Plate d={d} fill={ink.navy} w={w * 0.8} off={off * 0.5} />
              {!lod && <path d={`M${fmt(-h * 0.7)},${by + 4} Q0,${by + 14} ${fmt(h * 0.2)},${by + 9}`} stroke={ink.paper} strokeWidth={2.2} fill="none" opacity={0.55} />}
              {[-0.62, 0, 0.62].map((t) => (
                <circle key={t} cx={fmt(t * h)} cy={fmt(by + 7 + 6 * (1 - t * t))} r={lod ? 3 : 2.6} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.25} />
              ))}
            </g>
          );
        })}
        {/* the mouth: rim ring and the dark inside */}
        <Plate d={ell(0, TOP_Y, HT, 15)} fill={ink.mustard} w={w * 0.9} off={off * 0.5} />
        <path d={ell(0, TOP_Y + 1, HT - 9, 10)} fill={ink.outline} />
        <path d={`M${-HT + 12},${TOP_Y + 3} Q0,${TOP_Y + 14} ${HT - 12},${TOP_Y + 3} Q0,${TOP_Y + 9} ${-HT + 12},${TOP_Y + 3}Z`} fill={ink.navy2} opacity={0.9} />
        {/* the near half of the bail, knotted round each ear */}
        {[-1, 1].map((s) => (
          <g key={s}>
            <Plate d={ell(s * (earX + 2), EAR_Y + 22, 9, 7)} fill={ink.khaki} w={w * 0.7} off={off * 0.3} />
            <Limb d={`M${s * (earX + 4)},${EAR_Y + 26} q${s * 8},14 ${s * 4},26`} width={6} color={ink.khaki} w={w * 0.6} off={off * 0.3} />
          </g>
        ))}
      </g>
    </g>
  );
};

// ---- Well ---------------------------------------------------------------------------------

/** Height of the well's stone rim above the ground, at scale 1 (sit a figure here). */
export const WELL_RIM_Y = -150;
/**
 * Seat height for a figure perched on the front lip of the rim, at scale 1. To sit an ItalianSoldier there:
 *   <ItalianSoldier x={wx - 60 * ws} y={wy + WELL_SEAT_Y * ws - SOLDIER_SEAT_Y * s} scale={s} pose="sit" seat={false} />
 * drawn after the Well (his legs dangle in front of the stone drum).
 */
export const WELL_SEAT_Y = WELL_RIM_Y + 24;
/** Half-width of the stone drum, at scale 1. */
export const WELL_HALF_W = 170;
/** Where the hanging bucket's base sits in well-local units (for animating it off the rope). */
export const WELL_BUCKET: [number, number] = [0, -176];
/** Scale of the hanging bucket relative to the well. */
export const WELL_BUCKET_SCALE = 0.56;

export type WellProps = {
  /** Base centre of the stone drum on the ground. */
  x: number;
  y: number;
  /** 1 = about 350 px wide and 580 px tall to the roof ridge; the rim is 150 px up. */
  scale?: number;
  /** Hang the bucket on the rope (true) or leave just the empty hook (false). Default true. */
  hasBucket?: boolean;
  /** -1..1 swing of the bucket (or the empty hook). Default 0. */
  swing?: number;
};

const WINDLASS_Y = -400;

/** A round stone town well with a wooden frame, a windlass and crank, and a little tiled roof. */
export const Well: React.FC<WellProps> = ({ x, y, scale = 1, hasBucket = true, swing = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.3;
  const id = useFigureId("well");
  const R = WELL_HALF_W;
  const rim = WELL_RIM_Y;
  const drum = `M${-R},${rim} L${-R},-8 Q0,16 ${R},-8 L${R},${rim}Z`;
  const bucketTop = WELL_BUCKET[1] - BUCKET_HANDLE_TOP * WELL_BUCKET_SCALE;
  const ropeEnd = hasBucket ? bucketTop : -250;
  const hookDeg = Math.max(-1, Math.min(1, swing)) * 18;
  // stone courses: rows of blocks, staggered, bowing with the drum
  const rows = [-118, -84, -50, -16];

  return (
    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
      {/* back posts */}
      {[-1, 1].map((s) => (
        <Plate key={s} d={`M${s * 150 - 13},${rim + 10} L${s * 150 - 13},-470 L${s * 150 + 13},-470 L${s * 150 + 13},${rim + 10}Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
      ))}
      {/* roof */}
      <Plate d="M-200,-450 L0,-580 L200,-450 L186,-436 L0,-556 L-186,-436Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
      <Plate d="M-176,-462 L0,-574 L176,-462 L176,-446 L0,-552 L-176,-446Z" fill={ink.brick} w={w * 0.6} off={0} />
      {!lod && (
        <g stroke={ink.outline} strokeWidth={w * 0.35} opacity={0.6}>
          {[-140, -100, -60, -20, 20, 60, 100, 140].map((rx) => (
            <path key={rx} d={`M${rx},${-450 - (200 - Math.abs(rx)) * 0.62} L${rx * 1.06},${-446 - (200 - Math.abs(rx)) * 0.55}`} />
          ))}
        </g>
      )}
      {/* windlass log with the rope coiled round it, and the crank */}
      <Plate d={`M-150,${WINDLASS_Y - 16} L150,${WINDLASS_Y - 16} L150,${WINDLASS_Y + 16} L-150,${WINDLASS_Y + 16}Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.4} />
      <Plate d={`M-36,${WINDLASS_Y - 19} L36,${WINDLASS_Y - 19} L36,${WINDLASS_Y + 19} L-36,${WINDLASS_Y + 19}Z`} fill={ink.khaki} w={w * 0.8} off={off * 0.5} />
      {!lod && (
        <g stroke={ink.outline} strokeWidth={w * 0.45}>
          {[-30, -20, -10, 0, 10, 20, 30].map((cx) => (
            <path key={cx} d={`M${cx - 4},${WINDLASS_Y - 18} L${cx + 4},${WINDLASS_Y + 18}`} />
          ))}
        </g>
      )}
      <Limb d={`M163,${WINDLASS_Y} L196,${WINDLASS_Y} L196,${WINDLASS_Y + 50} L214,${WINDLASS_Y + 50}`} width={9} color={ink.navy} w={w * 0.7} off={off * 0.4} />
      {/* the rope down to the bucket (or the empty hook) */}
      <g transform={`rotate(${fmt(hasBucket ? Math.max(-1, Math.min(1, swing)) * 8 : hookDeg)} 0 ${WINDLASS_Y + 16})`}>
        <Limb d={`M0,${WINDLASS_Y + 16} L0,${ropeEnd + (hasBucket ? 2 : 0)}`} width={8} color={ink.khaki} w={w * 0.7} off={off * 0.4} />
        {!hasBucket && (
          <path d={`M0,${ropeEnd} L0,${ropeEnd + 18} Q0,${ropeEnd + 36} 14,${ropeEnd + 32} Q22,${ropeEnd + 26} 16,${ropeEnd + 18}`} stroke={ink.outline} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
        )}
      </g>
      {/* inside of the drum (the dark water shaft), behind the bucket */}
      <Plate d={ell(0, rim, R, 30)} fill={ink.paper} w={w} off={off * 0.5} />
      <path d={ell(0, rim + 2, R - 22, 18)} fill={ink.outline} />
      <path d={`M${-R + 40},${rim + 8} Q0,${rim + 22} ${R - 40},${rim + 8} Q0,${rim + 16} ${-R + 40},${rim + 8}Z`} fill={ink.navy} />
      {hasBucket && (
        <ParentScale.Provider value={screen}>
          <Bucket x={WELL_BUCKET[0]} y={WELL_BUCKET[1]} scale={WELL_BUCKET_SCALE} swing={swing * 0.35} />
        </ParentScale.Provider>
      )}
      {/* stone drum */}
      <defs>
        <clipPath id={`${id}-d`}>
          <path d={drum} />
        </clipPath>
      </defs>
      <Plate d={drum} fill={ink.paper} w={w} off={off} />
      <g clipPath={`url(#${id}-d)`}>
        <rect x={R * 0.35} y={rim} width={R} height={200} fill="url(#ht-khaki)" opacity={0.6} />
        {rows.map((ry, ri) => {
          const bow = (ry - rim) * 0 + 12;
          const n = 6;
          const stagger = ri % 2 === 0 ? 0 : 0.5;
          return (
            <g key={ry}>
              <path d={`M${-R},${ry} Q0,${ry + bow + 8} ${R},${ry}`} stroke={ink.outline} strokeWidth={w * 0.55} fill="none" />
              {Array.from({ length: n + 1 }).map((_, i) => {
                const t = (i + stagger) / n;
                const a = Math.PI * t;
                const bx = -Math.cos(a) * R;
                return <path key={i} d={`M${fmt(bx)},${fmt(ry - 34 + bow * Math.sin(a))} L${fmt(bx)},${fmt(ry + bow * Math.sin(a) + 4)}`} stroke={ink.outline} strokeWidth={w * 0.5} />;
              })}
              {ri % 2 === 1 && !lod && <path d={`M${-R * 0.55},${ry - 18} l26,0`} stroke={ink.khaki} strokeWidth={10} opacity={0.6} />}
            </g>
          );
        })}
      </g>
      {/* front of the rim stones */}
      <path d={`M${-R},${rim} Q0,${rim + 60} ${R},${rim}`} stroke={ink.outline} strokeWidth={w * 0.8} fill="none" />
      {!lod &&
        [-0.8, -0.45, 0, 0.45, 0.8].map((t) => (
          <path key={t} d={`M${fmt(t * R)},${fmt(rim + 30 * Math.sqrt(1 - t * t) - 2)} L${fmt(t * R * 1.02)},${fmt(rim + 30 * Math.sqrt(1 - t * t) + 16)}`} stroke={ink.outline} strokeWidth={w * 0.5} />
        ))}
      <path d={`M${-R - 10},0 L${R + 10},0`} stroke={ink.outline} strokeWidth={w} />
    </g>
  );
};
