import React from "react";
import { colors } from "../theme";

// ---------------------------------------------------------------------------
// Cozy living room (world px, 1440 x 1920: wider than the frame, the camera pans).
// Reusable across episodes.
//   <LivingRoomBack/>: wall (striped wallpaper), window with curtains, framed
//     cat picture, floor lamp (right), bookshelf (left, Fern sits on top at
//     LIVING.FERN_SPOT), sofa (right), wood floor and a round rug.
//   <CoffeeTable/>: drawn in FRONT of the cast (front-centre). Things on it
//     stand on LIVING.TABLE.surface.
// ---------------------------------------------------------------------------

export const LIVING = {
  W: 1440,
  H: 1920,
  /** Wall / floor line (top of the baseboard). */
  FLOOR_Y: 1280,
  WINDOW: { x: 520, y: 262, w: 340, h: 400 },
  BOOKSHELF: { x: 30, w: 330, top: 880, bottom: 1420 },
  /** Fern's pot-bottom centre on top of the bookshelf. */
  FERN_SPOT: { x: 195, y: 880 },
  SOFA: { x: 870, w: 640, seat: 1220, back: 1000, base: 1420 },
  LAMP: { x: 1370, base: 1400, shadeTop: 610 },
  /** Coffee table: x0..x1, surface = where things rest, front edge, feet. */
  TABLE: { x0: 296, x1: 828, surface: 1500, front: 1516, feet: 1730 },
  RUG: { cx: 600, cy: 1660, rx: 600, ry: 112 },
};

const INK = colors.ink;
const L = LIVING;
const sw = { stroke: INK, strokeLinejoin: "round" as const };
export const WOOD = { light: "#f2c27e", mid: "#d9944d", dark: "#b8733a", floor: "#f0c789", floorDark: "#ddb06f" };

const Window: React.FC<{ frame: number }> = ({ frame }) => {
  const W = L.WINDOW;
  const cloud = (frame * 0.25) % 500;
  return (
    <g>
      <rect x={W.x - 18} y={W.y - 18} width={W.w + 36} height={W.h + 36} rx={18} fill={colors.white} {...sw} strokeWidth={8} />
      <clipPath id="lr-win"><rect x={W.x} y={W.y} width={W.w} height={W.h} rx={8} /></clipPath>
      <g clipPath="url(#lr-win)">
        <rect x={W.x} y={W.y} width={W.w} height={W.h} fill={colors.skyLight} />
        <circle cx={W.x + 250} cy={W.y + 110} r={46} fill={colors.sunLight} />
        <g fill={colors.white} opacity={0.95} transform={`translate(${cloud - 200} 0)`}>
          <circle cx={W.x + 60} cy={W.y + 190} r={28} />
          <circle cx={W.x + 96} cy={W.y + 176} r={36} />
          <circle cx={W.x + 132} cy={W.y + 192} r={24} />
          <rect x={W.x + 60} y={W.y + 190} width={74} height={26} />
        </g>
        {/* rooftops and a tree outside */}
        <path d={`M ${W.x} ${W.y + 330} L ${W.x + 70} ${W.y + 280} L ${W.x + 140} ${W.y + 330} Z`} fill={colors.coralLight} />
        <rect x={W.x + 10} y={W.y + 328} width={120} height={120} fill={colors.cream} />
        <circle cx={W.x + 250} cy={W.y + 320} r={70} fill={colors.leafLight} />
        <rect x={W.x + 240} y={W.y + 360} width={20} height={90} fill={WOOD.dark} />
        <rect x={W.x} y={W.y + 400} width={W.w} height={40} fill={colors.leaf} />
      </g>
      <rect x={W.x} y={W.y} width={W.w} height={W.h} rx={8} fill="none" {...sw} strokeWidth={6} />
      <path d={`M ${W.x + W.w / 2} ${W.y} L ${W.x + W.w / 2} ${W.y + W.h} M ${W.x} ${W.y + W.h * 0.48} L ${W.x + W.w} ${W.y + W.h * 0.48}`} stroke={colors.white} strokeWidth={14} />
      {/* sill */}
      <rect x={W.x - 34} y={W.y + W.h + 14} width={W.w + 68} height={22} rx={8} fill={colors.white} {...sw} strokeWidth={6} />
      {/* rod + curtains (sky, sun tie-backs) */}
      <rect x={W.x - 80} y={W.y - 50} width={W.w + 160} height={16} rx={8} fill={WOOD.dark} {...sw} strokeWidth={5} />
      {[-1, 1].map((side) => {
        const ex = side < 0 ? W.x - 66 : W.x + W.w + 66;
        const ix = side < 0 ? W.x + 34 : W.x + W.w - 34;
        const d = `M ${ex} ${W.y - 36} L ${ix} ${W.y - 36} Q ${ix - side * 6} ${W.y + 150} ${ex - side * 18} ${W.y + 250}
          Q ${ex - side * 8} ${W.y + 360} ${ex + side * 16} ${W.y + W.h + 70} L ${ex - side * 30} ${W.y + W.h + 70} Q ${ex - side * 44} ${W.y + 300} ${ex} ${W.y - 36} Z`;
        return (
          <g key={side}>
            <path d={d} fill={colors.skyDeep} {...sw} strokeWidth={6} />
            <path d={`M ${ex + side * 14} ${W.y - 10} Q ${ex + side * 8} ${W.y + 140} ${ex - side * 4} ${W.y + 236}`} fill="none" stroke={colors.sky} strokeWidth={9} strokeLinecap="round" />
            <path d={`M ${ex - side * 14} ${W.y + 290} Q ${ex - side * 20} ${W.y + 380} ${ex - side * 8} ${W.y + W.h + 50}`} fill="none" stroke={colors.sky} strokeWidth={8} strokeLinecap="round" />
            <rect x={ex - side * 8 - 24} y={W.y + 236} width={48} height={22} rx={10} fill={colors.sun} {...sw} strokeWidth={5} />
          </g>
        );
      })}
    </g>
  );
};

/** Framed portrait of Biscuit on the wall. */
const CatPortrait: React.FC = () => (
  <g transform="translate(1120 470) rotate(2)">
    <rect x={-100} y={-120} width={200} height={230} rx={10} fill={WOOD.mid} {...sw} strokeWidth={7} />
    <rect x={-78} y={-98} width={156} height={186} rx={4} fill={colors.skyPale} {...sw} strokeWidth={4} />
    {/* tiny cat face */}
    <path d="M -46 -10 L -40 -66 L -10 -40 Z M 46 -10 L 40 -66 L 10 -40 Z" fill="#f7a144" {...sw} strokeWidth={4} />
    <ellipse cx={0} cy={0} rx={52} ry={44} fill="#f7a144" {...sw} strokeWidth={4} />
    <path d="M -10 -42 L -8 -28 M 0 -44 L 0 -28 M 10 -42 L 8 -28" stroke="#d86f1c" strokeWidth={5} strokeLinecap="round" />
    <path d="M -28 -2 Q -18 -10 -8 -2 M 8 -2 Q 18 -10 28 -2" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <ellipse cx={0} cy={16} rx={20} ry={13} fill="#fff1d6" />
    <path d="M -5 9 L 5 9 L 0 15 Z" fill="#ff8f86" />
    <path d="M 0 15 L 0 19 M -8 20 Q -4 24 0 19 Q 4 24 8 20" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <rect x={-60} y={58} width={120} height={22} rx={6} fill={colors.sunLight} />
  </g>
);

/** Little round wall clock. */
const Clock: React.FC<{ frame: number }> = ({ frame }) => (
  <g transform="translate(1000 290)">
    <circle r={58} fill={colors.white} {...sw} strokeWidth={8} />
    <circle r={46} fill="none" stroke={colors.coralLight} strokeWidth={4} />
    {Array.from({ length: 12 }).map((_, i) => (
      <circle key={i} cx={Math.sin((i * Math.PI) / 6) * 38} cy={-Math.cos((i * Math.PI) / 6) * 38} r={i % 3 ? 2.5 : 4.5} fill={INK} />
    ))}
    <path d={`M 0 0 L ${Math.sin(frame * 0.003) * 22} ${-Math.cos(frame * 0.003) * 22}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <path d={`M 0 0 L ${Math.sin(frame * 0.035) * 34} ${-Math.cos(frame * 0.035) * 34}`} stroke={colors.coral} strokeWidth={5} strokeLinecap="round" />
    <circle r={6} fill={INK} />
  </g>
);

const FloorLamp: React.FC<{ frame: number }> = ({ frame }) => {
  const { x, base, shadeTop } = L.LAMP;
  const glow = 0.28 + 0.04 * Math.sin(frame * 0.08);
  return (
    <g>
      <circle cx={x} cy={shadeTop + 150} r={190} fill={colors.sunLight} opacity={glow} />
      <rect x={x - 8} y={shadeTop + 120} width={16} height={base - shadeTop - 130} fill={WOOD.dark} {...sw} strokeWidth={5} />
      <ellipse cx={x} cy={base} rx={70} ry={16} fill={WOOD.dark} {...sw} strokeWidth={6} />
      <path d={`M ${x - 62} ${shadeTop} L ${x + 62} ${shadeTop} L ${x + 104} ${shadeTop + 140} L ${x - 104} ${shadeTop + 140} Z`} fill={colors.sun} {...sw} strokeWidth={7} />
      <path d={`M ${x - 80} ${shadeTop + 70} L ${x + 82} ${shadeTop + 70}`} stroke={colors.sunDeep} strokeWidth={8} />
      <ellipse cx={x} cy={shadeTop + 146} rx={60} ry={10} fill={colors.sunLight} />
    </g>
  );
};

const BOOK_COLORS = [colors.coral, colors.sky, colors.sun, colors.leafLight, colors.skyDeep, colors.coralLight, colors.sunDeep];

const Bookshelf: React.FC = () => {
  const B = L.BOOKSHELF;
  const shelves = [B.top + 24, B.top + 190, B.top + 350, B.bottom - 20];
  return (
    <g>
      <rect x={B.x} y={B.top} width={B.w} height={B.bottom - B.top} rx={10} fill={WOOD.mid} {...sw} strokeWidth={8} />
      <rect x={B.x + 18} y={B.top + 24} width={B.w - 36} height={B.bottom - B.top - 44} fill={WOOD.dark} />
      {/* books on the top two shelves */}
      {[0, 1].map((row) => {
        let bx = B.x + 26;
        const floorY = shelves[row + 1] - 8;
        return Array.from({ length: 9 }).map((_, i) => {
          const w = 22 + ((i * 7 + row * 5) % 4) * 6;
          const h = 112 + ((i * 13 + row * 3) % 5) * 9;
          const tilt = row === 0 && i === 6 ? -12 : 0;
          const x = bx;
          bx += w + 2;
          if (x + w > B.x + B.w - 26) return null;
          if (row === 1 && i >= 5) return null;
          return (
            <g key={`${row}-${i}`} transform={`rotate(${tilt} ${x + w / 2} ${floorY})`}>
              <rect x={x} y={floorY - h} width={w} height={h} rx={3} fill={BOOK_COLORS[(i + row * 3) % BOOK_COLORS.length]} {...sw} strokeWidth={4} />
              <path d={`M ${x + 4} ${floorY - h + 18} L ${x + w - 4} ${floorY - h + 18}`} stroke={colors.white} strokeWidth={4} opacity={0.7} />
            </g>
          );
        });
      })}
      {/* a little photo frame + snow-globe-ish ball on shelf 2 */}
      <g transform={`translate(${B.x + 250} ${shelves[2] - 8})`}>
        <rect x={-36} y={-92} width={72} height={92} rx={6} fill={colors.white} {...sw} strokeWidth={5} />
        <rect x={-26} y={-82} width={52} height={60} fill={colors.skyLight} />
        <circle cx={0} cy={-58} r={14} fill={colors.sunLight} />
      </g>
      {/* yarn basket on the bottom shelf */}
      <g transform={`translate(${B.x + 110} ${shelves[3] - 6})`}>
        <circle cx={-34} cy={-74} r={34} fill={colors.sunLight} {...sw} strokeWidth={5} />
        <circle cx={22} cy={-80} r={38} fill={colors.skyLight} {...sw} strokeWidth={5} />
        <path d="M -60 -84 Q -34 -110 -8 -80 M 0 -100 Q 30 -120 52 -88" fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
        <path d="M -86 -64 L 86 -64 L 70 0 L -70 0 Z" fill={WOOD.light} {...sw} strokeWidth={6} />
        <path d="M -78 -40 L 78 -40 M -74 -18 L 74 -18" stroke={WOOD.dark} strokeWidth={5} />
      </g>
      <g transform={`translate(${B.x + 262} ${shelves[3] - 6})`}>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={-34} y={-30 - i * 26} width={68 - i * 6} height={24} rx={4} fill={BOOK_COLORS[i + 2]} {...sw} strokeWidth={4} />
        ))}
      </g>
      {/* shelf boards */}
      {shelves.slice(1).map((y, i) => (
        <rect key={i} x={B.x + 10} y={y - 8} width={B.w - 20} height={18} rx={4} fill={WOOD.light} {...sw} strokeWidth={5} />
      ))}
      {/* top board */}
      <rect x={B.x - 12} y={B.top - 14} width={B.w + 24} height={28} rx={8} fill={WOOD.light} {...sw} strokeWidth={7} />
    </g>
  );
};

const Sofa: React.FC = () => {
  const S = L.SOFA;
  const x1 = S.x + S.w;
  return (
    <g>
      {/* back */}
      <path d={`M ${S.x + 40} ${S.base - 60} L ${S.x + 40} ${S.back + 40} Q ${S.x + 40} ${S.back} ${S.x + 90} ${S.back} L ${x1} ${S.back} L ${x1} ${S.base - 60} Z`} fill={colors.sky} {...sw} strokeWidth={8} />
      <path d={`M ${S.x + 330} ${S.back + 16} L ${S.x + 330} ${S.seat - 20}`} stroke={colors.skyDeep} strokeWidth={6} strokeLinecap="round" />
      {/* throw pillow */}
      <g transform={`translate(${S.x + 210} ${S.seat - 60}) rotate(-12)`}>
        <path d="M -70 -66 Q 0 -80 70 -66 Q 82 0 70 66 Q 0 78 -70 66 Q -82 0 -70 -66 Z" fill={colors.coral} {...sw} strokeWidth={7} />
        <circle r={16} fill={colors.sunLight} {...sw} strokeWidth={4} />
      </g>
      <g transform={`translate(${S.x + 470} ${S.seat - 56}) rotate(8)`}>
        <path d="M -60 -58 Q 0 -70 60 -58 Q 70 0 60 58 Q 0 68 -60 58 Q -70 0 -60 -58 Z" fill={colors.sunLight} {...sw} strokeWidth={7} />
        <path d="M -30 -20 L 30 20 M 30 -20 L -30 20" stroke={colors.sun} strokeWidth={8} strokeLinecap="round" />
      </g>
      {/* seat cushions */}
      <rect x={S.x + 60} y={S.seat} width={300} height={90} rx={26} fill={colors.skyLight} {...sw} strokeWidth={7} />
      <rect x={S.x + 360} y={S.seat} width={320} height={90} rx={26} fill={colors.skyLight} {...sw} strokeWidth={7} />
      {/* base + feet */}
      <rect x={S.x + 30} y={S.seat + 80} width={S.w} height={S.base - S.seat - 100} rx={14} fill={colors.sky} {...sw} strokeWidth={7} />
      <rect x={S.x + 70} y={S.base - 24} width={26} height={26} rx={6} fill={WOOD.dark} {...sw} strokeWidth={5} />
      {/* arm */}
      <path d={`M ${S.x} ${S.base - 20} L ${S.x} ${S.seat - 60} Q ${S.x} ${S.seat - 110} ${S.x + 50} ${S.seat - 110} L ${S.x + 70} ${S.seat - 110} Q ${S.x + 120} ${S.seat - 110} ${S.x + 120} ${S.seat - 60} L ${S.x + 120} ${S.base - 20} Z`} fill={colors.sky} {...sw} strokeWidth={8} />
      <path d={`M ${S.x + 22} ${S.seat - 80} Q ${S.x + 60} ${S.seat - 96} ${S.x + 98} ${S.seat - 80}`} fill="none" stroke={colors.skyLight} strokeWidth={9} strokeLinecap="round" />
    </g>
  );
};

/** Everything behind the cast. */
export const LivingRoomBack: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <svg width={L.W} height={L.H} style={{ position: "absolute", left: 0, top: 0 }}>
    {/* wall: cream with soft stripes */}
    <rect width={L.W} height={L.FLOOR_Y} fill={colors.cream} />
    {Array.from({ length: 19 }).map((_, i) => (
      <rect key={i} x={i * 80 + 20} y={0} width={36} height={L.FLOOR_Y} fill="#fdeec9" />
    ))}
    {Array.from({ length: 18 }).map((_, i) => (
      <circle key={i} cx={i * 80 + 60} cy={(i % 2) * 110 + 110} r={5} fill={colors.sunLight} />
    ))}
    {/* picture rail */}
    <rect x={0} y={180} width={L.W} height={14} fill={colors.white} {...sw} strokeWidth={4} />
    <Window frame={frame} />
    <CatPortrait />
    <Clock frame={frame} />
    {/* floor */}
    <rect x={0} y={L.FLOOR_Y} width={L.W} height={L.H - L.FLOOR_Y} fill={WOOD.floor} />
    {Array.from({ length: 9 }).map((_, i) => {
      const y = L.FLOOR_Y + 40 + i * i * 7 + i * 22;
      return <path key={i} d={`M 0 ${y} L ${L.W} ${y}`} stroke={WOOD.floorDark} strokeWidth={4} />;
    })}
    {Array.from({ length: 16 }).map((_, i) => {
      const row = i % 4;
      const y0 = L.FLOOR_Y + 40 + row * row * 7 + row * 22;
      const y1 = L.FLOOR_Y + 40 + (row + 1) * (row + 1) * 7 + (row + 1) * 22;
      const x = ((i * 397) % 1300) + 60;
      return <path key={`v${i}`} d={`M ${x} ${y0} L ${x} ${y1}`} stroke={WOOD.floorDark} strokeWidth={4} />;
    })}
    {/* baseboard */}
    <rect x={0} y={L.FLOOR_Y - 26} width={L.W} height={30} fill={colors.white} {...sw} strokeWidth={5} />
    <FloorLamp frame={frame} />
    <Sofa />
    <Bookshelf />
    {/* rug */}
    <ellipse cx={L.RUG.cx} cy={L.RUG.cy} rx={L.RUG.rx} ry={L.RUG.ry} fill={colors.coralLight} {...sw} strokeWidth={7} />
    <ellipse cx={L.RUG.cx} cy={L.RUG.cy} rx={L.RUG.rx - 40} ry={L.RUG.ry - 22} fill="none" stroke={colors.sunLight} strokeWidth={12} strokeDasharray="30 18" />
    <ellipse cx={L.RUG.cx} cy={L.RUG.cy} rx={L.RUG.rx - 110} ry={L.RUG.ry - 50} fill={colors.coral} opacity={0.5} />
  </svg>
);

/** The coffee table (in front of the cast). */
export const CoffeeTable: React.FC = () => {
  const T = L.TABLE;
  return (
    <svg width={L.W} height={L.H} style={{ position: "absolute", left: 0, top: 0 }}>
      <ellipse cx={(T.x0 + T.x1) / 2} cy={T.feet + 4} rx={(T.x1 - T.x0) / 2 + 10} ry={18} fill={INK} opacity={0.14} />
      {[T.x0 + 34, T.x1 - 34].map((x) => (
        <path key={x} d={`M ${x - 18} ${T.front + 30} L ${x + 18} ${T.front + 30} L ${x + 10} ${T.feet} L ${x - 10} ${T.feet} Z`} fill={WOOD.dark} {...sw} strokeWidth={6} />
      ))}
      {/* lower shelf with a magazine */}
      <rect x={T.x0 + 30} y={T.feet - 90} width={T.x1 - T.x0 - 60} height={20} rx={6} fill={WOOD.mid} {...sw} strokeWidth={5} />
      <rect x={T.x0 + 160} y={T.feet - 104} width={130} height={14} rx={3} fill={colors.skyLight} {...sw} strokeWidth={4} />
      {/* top: surface (seen from slightly above) + front edge */}
      <path d={`M ${T.x0 + 18} ${T.surface - 34} L ${T.x1 - 18} ${T.surface - 34} L ${T.x1} ${T.front} L ${T.x0} ${T.front} Z`} fill={WOOD.light} {...sw} strokeWidth={7} />
      <path d={`M ${T.x0 + 60} ${T.surface - 20} L ${T.x1 - 200} ${T.surface - 20}`} stroke={colors.white} strokeWidth={5} strokeLinecap="round" opacity={0.5} />
      <rect x={T.x0 - 4} y={T.front} width={T.x1 - T.x0 + 8} height={34} rx={10} fill={WOOD.mid} {...sw} strokeWidth={7} />
    </svg>
  );
};
