import React from "react";
import { interpolate } from "remotion";
import { ink } from "../../../../kit/palette";
import { bodyFont, titleFont } from "../../../../kit/fonts";
import { rng } from "../../../ep01/scenes/parts/Backdrop";

const DW = 300;
const DH = 380;
const COLS = 3;
const ROWS = 4;

/** The deed's face, centred at the origin (DW x DH). */
const DeedFace: React.FC = () => (
  <g>
    <rect x={-DW / 2} y={-DH / 2} width={DW} height={DH} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
    <rect x={-DW / 2} y={-DH / 2} width={DW} height={DH} fill="url(#ht-khaki)" opacity={0.3} />
    <rect x={-DW / 2 + 14} y={-DH / 2 + 14} width={DW - 28} height={DH - 28} fill="none" stroke={ink.navy2} strokeWidth={4} />
    <text x={0} y={-DH / 2 + 74} textAnchor="middle" fontFamily={titleFont} fontSize={46} letterSpacing={2} fill={ink.navy}>
      TITLE DEED
    </text>
    <text x={0} y={-DH / 2 + 110} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={3} fill={ink.outline}>
      LA TOUR EIFFEL
    </text>
    {[150, 180, 210, 240].map((y, i) => (
      <path key={y} d={`M${-DW / 2 + 40},${-DH / 2 + y} L${DW / 2 - (i % 2 ? 70 : 40)},${-DH / 2 + y}`} stroke={ink.outline} strokeWidth={4} opacity={0.35} />
    ))}
    <path d={`M${DW / 2 - 130},${DH / 2 - 52} q20,-26 40,-4 t40,-6 t30,0`} stroke={ink.navy} strokeWidth={4} fill="none" />
    {/* the SOLD stamp across it */}
    <g transform="rotate(-14 0 40)">
      <rect x={-104} y={6} width={208} height={80} rx={6} fill="none" stroke={ink.brick} strokeWidth={8} />
      <text x={0} y={70} textAnchor="middle" fontFamily={titleFont} fontSize={64} letterSpacing={6} fill={ink.brick}>
        SOLD
      </text>
    </g>
  </g>
);

/**
 * The "SOLD" title deed to the tower, held up at (x, y) by two hands, that crumbles at
 * `crumbleAt`: it breaks into a 3 x 4 grid of scraps that tumble down to `floor` and fade.
 */
export const CrumblingDeed: React.FC<{ f: number; x: number; y: number; scale?: number; crumbleAt: number; floor: number }> = ({
  f,
  x,
  y,
  scale = 1,
  crumbleAt,
  floor,
}) => {
  const id = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const r = React.useMemo(() => rng(7), []);
  const pieces = React.useMemo(
    () =>
      Array.from({ length: COLS * ROWS }, (_, i) => {
        const c = i % COLS;
        const row = Math.floor(i / COLS);
        return { c, row, delay: (ROWS - 1 - row) * 2 + r() * 4, spin: (r() - 0.5) * 160, drift: (r() - 0.5) * 120 };
      }),
    [r],
  );
  const pw = DW / COLS;
  const ph = DH / ROWS;
  const t = f - crumbleAt;
  // a shiver just before it goes
  const shiver = t > -8 && t < 0 ? Math.sin(f * 2.6) * 3 : 0;
  const handsVisible = t < 4;
  return (
    <g transform={`translate(${x + shiver},${y}) scale(${scale})`}>
      <defs>
        <g id={`deed-${id}`}>
          <DeedFace />
        </g>
        {pieces.map((p, i) => (
          <clipPath key={i} id={`dp-${id}-${i}`}>
            <path
              d={`M${-DW / 2 + p.c * pw - 1},${-DH / 2 + p.row * ph - 1} l${pw + 2},${(i % 2 ? 6 : -4)} l${-2},${ph + 2} l${-pw},${i % 3 ? -5 : 4} Z`}
            />
          </clipPath>
        ))}
      </defs>
      {t < 0 ? (
        <use href={`#deed-${id}`} />
      ) : (
        pieces.map((p, i) => {
          const tt = Math.max(0, t - p.delay);
          const cx = -DW / 2 + (p.c + 0.5) * pw;
          const cy = -DH / 2 + (p.row + 0.5) * ph;
          const fall = Math.min((floor - y) / scale - cy, 2.2 * tt * tt);
          const dx = (p.drift * tt) / 18;
          const rot = Math.min(1, tt / 16) * p.spin;
          const op = interpolate(tt, [12, 26], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          if (op <= 0) return null;
          return (
            <g key={i} opacity={op} transform={`translate(${dx},${fall}) rotate(${rot} ${cx} ${cy})`}>
              <g clipPath={`url(#dp-${id}-${i})`}>
                <use href={`#deed-${id}`} />
              </g>
            </g>
          );
        })
      )}
      {handsVisible &&
        [-1, 1].map((s) => (
          <g key={s}>
            <circle cx={s * (DW / 2 + 6) + 6} cy={46} r={30} fill={ink.outline} />
            <circle cx={s * (DW / 2 + 6)} cy={40} r={30} fill={ink.skin} stroke={ink.outline} strokeWidth={6} />
          </g>
        ))}
    </g>
  );
};

/**
 * A police notice pinned to the wall, centred at (x, y): brick "POLICE" header, and a body
 * left entirely blank (dashed empty lines and a cobweb in the corner). Nobody reported anything.
 */
export const PolicePoster: React.FC<{ x: number; y: number; w?: number; h?: number; rotateDeg?: number }> = ({ x, y, w = 280, h = 360, rotateDeg = 3 }) => (
  <g transform={`translate(${x},${y}) rotate(${rotateDeg})`}>
    <rect x={-w / 2 + 10} y={-h / 2 + 12} width={w} height={h} fill={ink.outline} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#ht-khaki)" opacity={0.25} />
    <rect x={-w / 2} y={-h / 2} width={w} height={86} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
    <text x={0} y={-h / 2 + 66} textAnchor="middle" fontFamily={titleFont} fontSize={58} letterSpacing={6} fill={ink.paper}>
      POLICE
    </text>
    <text x={0} y={-h / 2 + 124} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={4} fill={ink.outline}>
      REPORTS:
    </text>
    {[170, 214, 258, 302].map((yy) => (
      <path key={yy} d={`M${-w / 2 + 34},${-h / 2 + yy} L${w / 2 - 34},${-h / 2 + yy}`} stroke={ink.outline} strokeWidth={3} strokeDasharray="10 10" opacity={0.4} />
    ))}
    {/* cobweb in the bottom-right corner: nothing here for a while */}
    <g transform={`translate(${w / 2 - 6},${h / 2 - 6})`} stroke={ink.outline} strokeWidth={2} fill="none" opacity={0.6}>
      <path d="M0,0 L-70,0 M0,0 L-62,-34 M0,0 L-34,-62 M0,0 L0,-70" />
      <path d="M-24,0 Q-20,-12 -21,-12 Q-12,-20 -12,-21 Q-1,-24 0,-24" />
      <path d="M-46,0 Q-40,-22 -40,-23 Q-24,-38 -23,-40 Q-2,-46 0,-46" />
    </g>
    {/* pins in the top corners, clear of the header text */}
    {[-1, 1].map((k) => (
      <circle key={k} cx={k * (w / 2 - 18)} cy={-h / 2 + 18} r={10} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
    ))}
  </g>
);
