import React from "react";
import { colors, displayFont } from "../theme";

// ---------------------------------------------------------------------------
// Jess's bedroom (world px, 1440 x 1920: wider than the frame, the camera pans).
// Reusable across episodes. <BedroomBack/> draws everything behind the cast:
// wall, fairy lights, window with curtains, posters, bed (left), desk (right)
// and the floor + rug. Fern sits on the desk at BEDROOM.FERN_SPOT.
// Props that stand in the room (ring light, beanbag) live in src/props/.
// ---------------------------------------------------------------------------

export const BEDROOM = {
  W: 1440,
  H: 1920,
  /** Wall / floor line. */
  FLOOR_Y: 1480,
  WINDOW: { x: 90, y: 300, w: 360, h: 420 },
  /** Bed along the wall, headboard at the left. */
  BED: { x: -40, w: 620, mattressTop: 1250 },
  /** Desk top surface (things on the desk stand on DESK.top). */
  DESK: { x: 1060, w: 460, top: 1180 },
  /** Fern's pot-bottom centre on the desk. */
  FERN_SPOT: { x: 1222, y: 1182 },
};

const INK = colors.ink;
const R = BEDROOM;
const sw = { stroke: INK, strokeLinejoin: "round" as const };

const Star: React.FC<{ x: number; y: number; r: number; fill: string; stroke?: number; rot?: number }> = ({ x, y, r, fill, stroke = 0, rot = 0 }) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rr = i % 2 ? r * 0.48 : r;
    return `${Math.cos(a) * rr},${Math.sin(a) * rr}`;
  }).join(" ");
  return <polygon points={pts} transform={`translate(${x} ${y}) rotate(${rot})`} fill={fill} stroke={stroke ? INK : "none"} strokeWidth={stroke} strokeLinejoin="round" />;
};

/** Fairy lights strung across the top of the wall; `frame` twinkles them. */
export const FairyLights: React.FC<{ frame?: number }> = ({ frame = 0 }) => {
  const x0 = -60;
  const x1 = R.W + 60;
  const y0 = 205;
  const sag = 70;
  const pt = (t: number) => ({ x: x0 + (x1 - x0) * t, y: y0 + Math.sin(Math.PI * ((t * 3) % 1)) * sag });
  const N = 30;
  const wire = Array.from({ length: 121 }, (_, i) => pt(i / 120));
  const bulbColors = [colors.sun, colors.coral, colors.leafLight, colors.skyLight];
  return (
    <g>
      <polyline points={wire.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={INK} strokeWidth={4} />
      {Array.from({ length: N }).map((_, i) => {
        const p = pt((i + 0.5) / N);
        const c = bulbColors[i % 4];
        const tw = 0.55 + 0.45 * Math.sin(frame * 0.18 + i * 1.7);
        return (
          <g key={i} transform={`translate(${p.x} ${p.y + 6})`}>
            <circle r={22} fill={c} opacity={0.22 * tw} />
            <rect x={-6} y={-6} width={12} height={10} rx={2} fill={colors.inkSoft} />
            <ellipse cx={0} cy={14} rx={9} ry={13} fill={c} stroke={INK} strokeWidth={3.5} />
            <ellipse cx={-3} cy={10} rx={2.5} ry={4} fill={colors.white} opacity={0.8} />
          </g>
        );
      })}
    </g>
  );
};

export const BedroomWindow: React.FC = () => {
  const W = R.WINDOW;
  return (
    <g>
      <rect x={W.x - 18} y={W.y - 18} width={W.w + 36} height={W.h + 36} rx={20} fill={colors.white} stroke={INK} strokeWidth={8} />
      <rect x={W.x} y={W.y} width={W.w} height={W.h} rx={10} fill={colors.sky} stroke={INK} strokeWidth={6} />
      <circle cx={W.x + 90} cy={W.y + 95} r={44} fill={colors.sunLight} />
      <g fill={colors.white} opacity={0.92}>
        <circle cx={W.x + 230} cy={W.y + 160} r={30} />
        <circle cx={W.x + 265} cy={W.y + 146} r={38} />
        <circle cx={W.x + 302} cy={W.y + 164} r={26} />
        <rect x={W.x + 230} y={W.y + 160} width={74} height={30} />
      </g>
      {/* rooftops / trees outside */}
      <path d={`M ${W.x} ${W.y + W.h - 110} Q ${W.x + 90} ${W.y + W.h - 170} ${W.x + 180} ${W.y + W.h - 115} T ${W.x + W.w} ${W.y + W.h - 130} L ${W.x + W.w} ${W.y + W.h} L ${W.x} ${W.y + W.h} Z`} fill={colors.leafLight} />
      <path d={`M ${W.x + W.w / 2} ${W.y} L ${W.x + W.w / 2} ${W.y + W.h} M ${W.x} ${W.y + W.h * 0.5} L ${W.x + W.w} ${W.y + W.h * 0.5}`} stroke={colors.white} strokeWidth={14} />
      <path d={`M ${W.x + 26} ${W.y + 60} L ${W.x + 66} ${W.y + 20}`} stroke={colors.white} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      {/* curtain rod + coral curtains with tie-backs */}
      <rect x={W.x - 70} y={W.y - 44} width={W.w + 140} height={16} rx={8} fill={colors.sunDeep} {...sw} strokeWidth={5} />
      {[-1, 1].map((side) => {
        const ex = side < 0 ? W.x - 60 : W.x + W.w + 60;
        const ix = side < 0 ? W.x + 40 : W.x + W.w - 40;
        const d = `M ${ex} ${W.y - 30} L ${ix} ${W.y - 30} Q ${ix - side * 6} ${W.y + 150} ${ex + side * -18} ${W.y + 250}
          Q ${ex - side * 10} ${W.y + 360} ${ex + side * 14} ${W.y + W.h + 50} L ${ex - side * 26} ${W.y + W.h + 50} Q ${ex - side * 40} ${W.y + 300} ${ex} ${W.y - 30} Z`;
        return (
          <g key={side}>
            <path d={d} fill={colors.coral} {...sw} strokeWidth={6} />
            <path d={`M ${ex + side * 16} ${W.y} Q ${ex + side * 10} ${W.y + 140} ${ex - side * 2} ${W.y + 240}`} fill="none" stroke={colors.coralLight} strokeWidth={8} strokeLinecap="round" />
            <rect x={ex - side * 8 - 22} y={W.y + 236} width={44} height={22} rx={10} fill={colors.sun} {...sw} strokeWidth={5} />
          </g>
        );
      })}
    </g>
  );
};

const Tape: React.FC<{ x: number; y: number; rot: number }> = ({ x, y, rot }) => (
  <rect x={-22} y={-9} width={44} height={18} fill={colors.white} opacity={0.75} transform={`translate(${x} ${y}) rotate(${rot})`} />
);

/** Three posters: planet, "VIBES" heart, and a music note, plus polaroids. */
export const Posters: React.FC = () => (
  <g>
    {/* planet poster */}
    <g transform="translate(560 330) rotate(-3)">
      <rect width={220} height={290} rx={6} fill={colors.skyDeep} {...sw} strokeWidth={7} />
      {[[30, 40], [180, 60], [60, 230], [190, 250], [110, 30], [25, 150]].map(([x, y], i) => (
        <Star key={i} x={x} y={y} r={9} fill={colors.white} />
      ))}
      <circle cx={110} cy={145} r={58} fill={colors.sun} {...sw} strokeWidth={6} />
      <path d="M 70 128 Q 110 118 150 132" fill="none" stroke={colors.sunDeep} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={110} cy={150} rx={96} ry={24} fill="none" stroke={INK} strokeWidth={13} transform="rotate(-14 110 150)" />
      <ellipse cx={110} cy={150} rx={96} ry={24} fill="none" stroke={colors.coral} strokeWidth={7} transform="rotate(-14 110 150)" />
      <path d="M 43 116 A 58 58 0 0 1 177 120" fill="none" stroke={colors.sun} strokeWidth={0} />
      <Tape x={20} y={6} rot={-30} />
      <Tape x={200} y={6} rot={30} />
    </g>
    {/* VIBES heart poster */}
    <g transform="translate(1110 300) rotate(4)">
      <rect width={200} height={260} rx={6} fill={colors.sunLight} {...sw} strokeWidth={7} />
      <path d="M 100 190 C 30 140 30 70 70 66 C 88 64 98 76 100 88 C 102 76 112 64 130 66 C 170 70 170 140 100 190 Z" fill={colors.coral} {...sw} strokeWidth={6} />
      <text x={100} y={240} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={44} fill={INK}>VIBES</text>
      <Tape x={20} y={6} rot={-30} />
      <Tape x={180} y={6} rot={30} />
    </g>
    {/* music note poster */}
    <g transform="translate(830 430) rotate(-5)">
      <rect width={150} height={190} rx={6} fill={colors.leafLight} {...sw} strokeWidth={6} />
      <path d="M 62 140 L 62 52 L 112 40 L 112 124" fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <ellipse cx={50} cy={142} rx={18} ry={13} fill={INK} transform="rotate(-20 50 142)" />
      <ellipse cx={100} cy={126} rx={18} ry={13} fill={INK} transform="rotate(-20 100 126)" />
      <Tape x={75} y={4} rot={0} />
    </g>
    {/* polaroids over the desk */}
    {[[1340, 640, 6, colors.coralLight], [1250, 690, -8, colors.skyLight]].map(([x, y, r, c], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
        <rect x={-50} y={-58} width={100} height={116} rx={4} fill={colors.white} {...sw} strokeWidth={5} />
        <rect x={-40} y={-48} width={80} height={76} fill={c as string} />
        <circle cx={0} cy={-14} r={16} fill={colors.white} opacity={0.7} />
      </g>
    ))}
  </g>
);

/** Bed along the left wall: headboard, pillow, sky blanket with stars, a star plushie. */
export const Bed: React.FC = () => {
  const B = R.BED;
  const x0 = B.x;
  const x1 = B.x + B.w;
  const top = B.mattressTop;
  return (
    <g>
      {/* headboard + footboard */}
      <rect x={x0 - 20} y={top - 260} width={90} height={260 + 230} rx={30} fill={colors.sky} {...sw} strokeWidth={8} />
      <rect x={x0 + 2} y={top - 236} width={46} height={200} rx={18} fill={colors.skyLight} />
      <rect x={x1 - 60} y={top - 70} width={70} height={300} rx={24} fill={colors.sky} {...sw} strokeWidth={8} />
      {/* frame + legs */}
      <rect x={x0 + 40} y={top + 70} width={B.w - 90} height={90} rx={12} fill={colors.white} {...sw} strokeWidth={7} />
      {[x0 + 80, x1 - 100].map((x) => (
        <rect key={x} x={x} y={top + 150} width={28} height={R.FLOOR_Y + 30 - (top + 150)} rx={8} fill={colors.sunDeep} {...sw} strokeWidth={6} />
      ))}
      {/* mattress */}
      <rect x={x0 + 50} y={top} width={B.w - 110} height={80} rx={22} fill={colors.white} {...sw} strokeWidth={7} />
      {/* pillow */}
      <path d={`M ${x0 + 70} ${top - 4} Q ${x0 + 66} ${top - 74} ${x0 + 130} ${top - 70} L ${x0 + 210} ${top - 66} Q ${x0 + 250} ${top - 60} ${x0 + 240} ${top - 4} Z`} fill={colors.white} {...sw} strokeWidth={7} />
      <path d={`M ${x0 + 100} ${top - 40} Q ${x0 + 150} ${top - 50} ${x0 + 200} ${top - 40}`} fill="none" stroke={colors.skyPale} strokeWidth={6} strokeLinecap="round" />
      {/* blanket draped over the front */}
      <path d={`M ${x0 + 200} ${top - 16} Q ${x0 + 380} ${top - 36} ${x1 - 70} ${top - 14} L ${x1 - 60} ${top + 150} Q ${x0 + 400} ${top + 176} ${x0 + 190} ${top + 150} Z`}
        fill={colors.skyLight} {...sw} strokeWidth={7} />
      <path d={`M ${x0 + 196} ${top + 30} Q ${x0 + 390} ${top + 14} ${x1 - 64} ${top + 32}`} fill="none" stroke={colors.white} strokeWidth={12} strokeLinecap="round" />
      {[[x0 + 270, top + 90], [x0 + 380, top + 70], [x0 + 470, top + 110], [x0 + 330, top + 130]].map(([x, y], i) => (
        <Star key={i} x={x} y={y} r={16} fill={colors.sunLight} rot={i * 17} />
      ))}
      {/* star plushie */}
      <g transform={`translate(${x0 + 310} ${top - 40}) rotate(-10)`}>
        <Star x={0} y={0} r={46} fill={colors.sun} stroke={6} />
        <circle cx={-12} cy={-4} r={4.5} fill={INK} />
        <circle cx={12} cy={-4} r={4.5} fill={INK} />
        <path d="M -8 8 Q 0 15 8 8" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Desk on the right: top, drawer unit, lamp, books, pencil cup. Fern stands on DESK.top. */
export const Desk: React.FC = () => {
  const D = R.DESK;
  const x0 = D.x;
  const x1 = D.x + D.w;
  return (
    <g>
      {/* leg + drawer unit */}
      <rect x={x0 + 30} y={D.top + 30} width={34} height={R.FLOOR_Y + 40 - D.top - 30} rx={8} fill={colors.sunDeep} {...sw} strokeWidth={6} />
      <rect x={x1 - 220} y={D.top + 30} width={200} height={R.FLOOR_Y + 40 - D.top - 30} rx={12} fill={colors.white} {...sw} strokeWidth={7} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={x1 - 205} y={D.top + 48 + i * 108} width={170} height={92} rx={10} fill={colors.skyPale} {...sw} strokeWidth={5} />
          <rect x={x1 - 145} y={D.top + 86 + i * 108} width={50} height={14} rx={7} fill={colors.coral} {...sw} strokeWidth={4} />
        </g>
      ))}
      {/* top */}
      <rect x={x0} y={D.top} width={D.w} height={34} rx={10} fill={colors.sun} {...sw} strokeWidth={7} />
      <path d={`M ${x0 + 14} ${D.top + 10} L ${x1 - 14} ${D.top + 10}`} stroke={colors.sunLight} strokeWidth={6} strokeLinecap="round" />
      {/* books */}
      <g transform={`translate(${x0 + 40} ${D.top})`}>
        <rect x={0} y={-36} width={110} height={36} rx={6} fill={colors.coral} {...sw} strokeWidth={5} />
        <rect x={8} y={-66} width={98} height={30} rx={6} fill={colors.skyLight} {...sw} strokeWidth={5} />
        <rect x={-4} y={-92} width={104} height={26} rx={6} fill={colors.leafLight} {...sw} strokeWidth={5} />
      </g>
      {/* pencil cup */}
      <g transform={`translate(${x1 - 160} ${D.top})`}>
        <path d="M -8 -96 L 4 -40 M 14 -104 L 12 -40 M 30 -92 L 20 -40" stroke={INK} strokeWidth={13} strokeLinecap="round" />
        <path d="M -8 -96 L 4 -40" stroke={colors.sun} strokeWidth={6} strokeLinecap="round" />
        <path d="M 14 -104 L 12 -40" stroke={colors.coral} strokeWidth={6} strokeLinecap="round" />
        <path d="M 30 -92 L 20 -40" stroke={colors.sky} strokeWidth={6} strokeLinecap="round" />
        <rect x={-18} y={-56} width={56} height={56} rx={10} fill={colors.skyDeep} {...sw} strokeWidth={5} />
      </g>
      {/* desk lamp */}
      <g transform={`translate(${x1 - 70} ${D.top})`}>
        <ellipse cx={0} cy={-8} rx={44} ry={12} fill={colors.coral} {...sw} strokeWidth={5} />
        <path d="M 0 -14 L -40 -150 L 10 -250" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 0 -14 L -40 -150 L 10 -250" fill="none" stroke={colors.coralLight} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M -20 -230 L 40 -290 L 80 -220 Z" fill={colors.coral} {...sw} strokeWidth={6} transform="rotate(-10 10 -250)" />
      </g>
    </g>
  );
};

/** Wall, fairy lights, window, posters, floor + rug, bed and desk. */
export const BedroomBack: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <svg width={R.W} height={R.H} viewBox={`0 0 ${R.W} ${R.H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <defs>
      <pattern id="bedroom-stripes" width={80} height={80} patternUnits="userSpaceOnUse">
        <rect width={80} height={80} fill={colors.skyPale} />
        <rect x={0} width={34} height={80} fill={colors.white} opacity={0.5} />
      </pattern>
      <pattern id="bedroom-planks" width={240} height={70} patternUnits="userSpaceOnUse">
        <rect width={240} height={70} fill={colors.sunLight} />
        <path d="M 0 68 L 240 68 M 150 0 L 150 70" stroke={colors.sunDeep} strokeWidth={4} opacity={0.35} />
      </pattern>
    </defs>
    {/* overscan so camera shake never shows an edge */}
    <rect x={-200} y={-200} width={R.W + 400} height={R.H + 400} fill="url(#bedroom-stripes)" />
    {/* floor */}
    <rect x={-200} y={R.FLOOR_Y} width={R.W + 400} height={R.H - R.FLOOR_Y + 200} fill="url(#bedroom-planks)" />
    <rect x={-200} y={R.FLOOR_Y - 26} width={R.W + 400} height={30} fill={colors.white} stroke={INK} strokeWidth={6} />
    {/* rug */}
    <ellipse cx={760} cy={1760} rx={560} ry={120} fill={colors.coral} stroke={INK} strokeWidth={7} />
    <ellipse cx={760} cy={1760} rx={500} ry={94} fill={colors.coralLight} />
    <ellipse cx={760} cy={1760} rx={430} ry={70} fill="none" stroke={colors.white} strokeWidth={6} strokeDasharray="22 16" opacity={0.8} />
    <FairyLights frame={frame} />
    <BedroomWindow />
    <Posters />
    <Bed />
    <Desk />
  </svg>
);
