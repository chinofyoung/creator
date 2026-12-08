import React from "react";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

/** One barrel seen end-on (head), centred at (cx, cy). */
const BarrelEnd: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={D0} />
    <circle cx={cx} cy={cy} r={r - 7} fill="none" stroke={D2} strokeWidth={5} />
    <circle cx={cx} cy={cy} r={r - 16} fill={D1} />
    {[-0.5, 0, 0.5].map((k) => (
      <line key={k} x1={cx + k * r * 0.7} y1={cy - r * 0.78} x2={cx + k * r * 0.7} y2={cy + r * 0.78} stroke={D0} strokeWidth={2.5} />
    ))}
    <path d={`M${cx - r * 0.8},${cy - r * 0.45} A${r - 3},${r - 3} 0 0 1 ${cx + r * 0.2},${cy - r * 0.93}`} stroke={D4} strokeWidth={3} fill="none" opacity={0.7} />
  </g>
);

/** Food and water: casks stacked end-on in a pyramid, backlit by the open hatch. */
export const StockedHold: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("hold");
  const r = 60;
  const rows = [5, 4, 3, 2];
  const barrels: { cx: number; cy: number }[] = [];
  rows.forEach((n, row) => {
    for (let i = 0; i < n; i++) barrels.push({ cx: 400 + (i - (n - 1) / 2) * (2 * r + 2), cy: 560 - row * (r * 1.75) });
  });
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("shaft")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
          <stop offset="1" stopColor={D5} stopOpacity={0.35} />
        </linearGradient>
        <radialGradient id={id("pool")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D5} stopOpacity={0.9} />
          <stop offset="1" stopColor={D5} stopOpacity={0} />
        </radialGradient>
        <Blur id={id("b")} sd={10} />
      </defs>
      <rect width={800} height={620} fill={D1} />
      {/* hull ribs */}
      {[40, 150, 650, 760].map((x, i) => (
        <path key={x} d={`M${x},0 Q${x + (i < 2 ? 40 : -40)},320 ${x},620`} stroke={D0} strokeWidth={26} fill="none" />
      ))}
      {/* light shaft from the hatch */}
      <path d="M300,0 L500,0 L700,620 L100,620 Z" fill={`url(#${id("shaft")})`} />
      <ellipse cx={400} cy={600} rx={360} ry={70} fill={`url(#${id("pool")})`} />
      <rect x={292} y={0} width={216} height={18} fill={D0} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.35} dir="up" />
      {/* side sacks in shadow */}
      <path d="M0,620 L0,470 Q30,430 80,450 Q120,420 150,470 L160,620 Z" fill={D0} />
      <path d="M800,620 L800,480 Q760,440 720,462 Q690,440 660,480 L650,620 Z" fill={D0} />
      {/* the stack */}
      {barrels.map((b, i) => (
        <BarrelEnd key={i} cx={b.cx} cy={b.cy} r={r} />
      ))}
      <rect x={60} y={612} width={680} height={8} fill={D0} />
      <ellipse cx={400} cy={40} rx={200} ry={40} fill={D6} opacity={0.35} filter={`url(#${id("b")})`} />
    </svg>
  );
};

/** Belongings left behind: an open sea chest, a shirt over the edge, boots beside it. */
export const SeaChest: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("chest");
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={1} />
          <stop offset="0.5" stopColor={D5} stopOpacity={0.7} />
          <stop offset="1" stopColor={D3} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={id("floor")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
      </defs>
      {/* wall */}
      <rect width={800} height={460} fill={D2} />
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={i} x={i * 60} y={0} width={2.5} height={460} fill={D1} opacity={0.6} />
      ))}
      <ellipse cx={420} cy={250} rx={380} ry={260} fill={`url(#${id("glow")})`} />
      <HalftoneBands id={id("wht")} x={0} y={0} w={800} h={460} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
      {/* floor */}
      <rect y={460} width={800} height={160} fill={`url(#${id("floor")})`} />
      {[490, 530, 580].map((y) => (
        <rect key={y} x={0} y={y} width={800} height={2} fill={D0} opacity={0.5} />
      ))}
      <g transform="translate(0,-34)">
      <ellipse cx={420} cy={560} rx={300} ry={26} fill={D0} opacity={0.55} />

      {/* lid, thrown open */}
      <path d="M232,318 L592,318 L622,150 L262,150 Z" fill={D0} />
      <path d="M262,150 L622,150" stroke={D3} strokeWidth={4} />
      <path d="M300,152 L280,316 M560,152 L548,316" stroke={D2} strokeWidth={8} />
      {/* folded clothes peeking above the rim */}
      <path d="M262,330 Q330,296 410,318 Q470,300 540,326 L540,346 L262,346 Z" fill={D3} />
      <path d="M300,320 Q350,306 400,322" stroke={D1} strokeWidth={3} fill="none" />
      {/* chest body */}
      <path d="M222,336 L602,336 L602,552 L222,552 Z" fill={D0} />
      <path d="M602,336 L652,320 L652,532 L602,552 Z" fill={D1} />
      <path d="M222,336 L602,336 L652,320 L272,320 Z" fill={D1} />
      <path d="M290,336 L290,552 M534,336 L534,552" stroke={D2} strokeWidth={9} />
      <rect x={394} y={352} width={36} height={46} rx={4} fill={D2} />
      <path d="M612,410 Q630,440 642,404" stroke={D2} strokeWidth={6} fill="none" />
      {/* shirt draped over the front edge */}
      <path d="M330,330 Q380,322 440,334 L452,350 Q446,420 470,470 L440,478 Q420,430 410,380 Q392,440 372,500 L340,494 Q356,420 346,352 Z" fill={D4} />
      <path d="M346,352 Q380,362 440,350" stroke={D2} strokeWidth={3} fill="none" />
      {/* boots */}
      <path d="M672,420 L722,420 L726,530 L790,546 Q806,552 800,572 L668,572 Z" fill={D0} />
      <path d="M672,420 L722,420" stroke={D3} strokeWidth={4} />
      <path d="M112,446 L160,440 L170,540 L230,552 Q246,558 240,578 L112,578 Z" fill={D0} transform="rotate(-6 170 510)" />
      </g>
    </svg>
  );
};
