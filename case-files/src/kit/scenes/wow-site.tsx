import React from "react";
import { rng } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { BigEar, RoundTree, StarField, TreeLine } from "./wow-shapes";

/**
 * Beat 1 hook: Big Ear at night in a 3/4 view, the flat reflector and paraboloid dark against a starry
 * sky, the moonlit ground plane between them. drift 0..1 twinkles the stars and slides the haze.
 */
export const BigEarNight: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("wownight");
  const hz = 470;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D0} />
          <stop offset="0.7" stopColor={D1} />
          <stop offset="1" stopColor={D3} />
        </linearGradient>
        <Blur id={id("b")} sd={18} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      {/* faint band of the Milky Way, diagonal */}
      <path d="M-40,40 Q300,200 840,240 L840,330 Q300,300 -40,140 Z" fill={D3} opacity={0.35} filter={`url(#${id("b")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.6} minR={0.5} color={D0} opacity={0.35} />
      <StarField seed={601} n={170} yMax={hz - 20} twinkle={drift} />
      {/* low horizon glow so the structures read as silhouettes */}
      <ellipse cx={420 + drift * 30} cy={hz - 10} rx={520} ry={70} fill={D4} opacity={0.45} filter={`url(#${id("b")})`} />
      {/* distant tree line */}
      <TreeLine seed={602} x0={-20} x1={820} y={hz} hMin={14} hMax={30} fill={D1} />
      {/* field */}
      <rect y={hz} width={800} height={620 - hz} fill={D1} />
      <HalftoneBands id={id("fht")} x={0} y={hz} w={800} h={620 - hz} bands={4} maxR={2.6} minR={1} color={D0} opacity={0.5} dir="up" />
      <g transform="translate(-34,-40) scale(1.1)">
        <BigEar fill={D0} edge={D2} plane={D4} />
      </g>
      <rect y={560} width={800} height={60} fill={D0} opacity={0.6} />
    </svg>
  );
};

/**
 * Beat 2: standing on Big Ear's ground plane, the aluminium sheet running away in perspective to the
 * huge tilted flat reflector wall, lattice and trusses dark against an overcast sky.
 */
export const BigEarField: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("wowfield");
  const hz = 392;
  const vx = 400;
  // the flat reflector wall: base y=hz from 60..740, leaning back (top narrower)
  const top = 150;
  const xl = 60;
  const xr = 740;
  const tl = 96;
  const tr = 704;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("plane")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D5} />
          <stop offset="1" stopColor={D3} />
        </linearGradient>
        <Blur id={id("b")} sd={14} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={6} maxR={2.4} minR={0.4} color={D0} opacity={0.3} />
      <ellipse cx={300 + drift * 60} cy={90} rx={300} ry={40} fill={D6} opacity={0.4} filter={`url(#${id("b")})`} />
      {/* trusses behind the wall, seen past its ends and through its top */}
      <g stroke={D0} strokeWidth={7} strokeLinecap="round">
        <line x1={tl} y1={top} x2={xl - 50} y2={hz} />
        <line x1={tr} y1={top} x2={xr + 50} y2={hz} />
        <line x1={tl + 4} y1={top + 4} x2={xl - 70} y2={top + 110} />
        <line x1={tr - 4} y1={top + 4} x2={xr + 70} y2={top + 110} />
      </g>
      {/* the wall */}
      <path d={`M${xl},${hz} L${xr},${hz} L${tr},${top} L${tl},${top} Z`} fill={D0} />
      <g stroke={D2} strokeWidth={2.4}>
        {Array.from({ length: 15 }).map((_, i) => {
          const t = (i + 1) / 16;
          return <line key={`v${i}`} x1={xl + (xr - xl) * t} y1={hz} x2={tl + (tr - tl) * t} y2={top} />;
        })}
        {Array.from({ length: 7 }).map((_, j) => {
          const t = (j + 1) / 8;
          return <line key={`h${j}`} x1={xl + (tl - xl) * t} y1={hz + (top - hz) * t} x2={xr + (tr - xr) * t} y2={hz + (top - hz) * t} />;
        })}
      </g>
      <path d={`M${xl},${hz} L${xr},${hz} L${tr},${top} L${tl},${top} Z`} fill="none" stroke={D0} strokeWidth={6} />
      {/* ground plane in perspective */}
      <path d={`M${xl},${hz} L${xr},${hz} L1000,620 L-200,620 Z`} fill={`url(#${id("plane")})`} />
      <g stroke={D2} strokeWidth={1.8} opacity={0.75}>
        {Array.from({ length: 13 }).map((_, i) => {
          const x = xl + ((xr - xl) * i) / 12;
          return <line key={i} x1={x} y1={hz} x2={vx + (x - vx) * 2.6} y2={620} />;
        })}
        {[0.04, 0.1, 0.19, 0.31, 0.47, 0.68, 0.94].map((t) => (
          <line key={t} x1={-200} y1={hz + (620 - hz) * t} x2={1000} y2={hz + (620 - hz) * t} />
        ))}
      </g>
      <HalftoneBands id={id("pht")} x={0} y={hz} w={800} h={620 - hz} bands={4} maxR={2.2} minR={0.5} color={D0} opacity={0.35} dir="up" />
      {/* feed-horn house on rails at the foot of the wall (mid tone so it reads against the wall) */}
      <g fill={D2} stroke={D0} strokeWidth={3}>
        <rect x={360} y={hz - 34} width={80} height={36} />
        <path d={`M352,${hz - 34} L400,${hz - 58} L448,${hz - 34} Z`} />
        <rect x={300} y={hz} width={200} height={5} />
      </g>
    </svg>
  );
};

/** Where to hang the "DEMOLISHED 1998" tag on EmptyField: the bare ground (fractions of the 800 x 620 viewBox; exact only in an 800:620 box). */
export const EMPTY_FIELD_TAG = { x: 300 / 800, y: 470 / 620 };

/**
 * Beat 11: where Big Ear stood, today. A flat mown field under a pale overcast sky, a small flat marker
 * stone in the grass, a tree line far off and one bare tree. drift 0..1 slides the clouds.
 */
export const EmptyField: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("wowempty");
  const hz = 360;
  const r = rng(611);
  const grass = Array.from({ length: 160 }).map(() => {
    const y = hz + 8 + Math.pow(r(), 1.6) * (620 - hz);
    return { x: r() * 800, y, l: 3 + ((y - hz) / (620 - hz)) * 14 };
  });
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("field")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
        <Blur id={id("b")} sd={16} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={6} maxR={2.2} minR={0.4} color={D2} opacity={0.3} />
      <g fill={D5} opacity={0.7} filter={`url(#${id("b")})`}>
        <ellipse cx={180 + drift * 60} cy={110} rx={200} ry={30} />
        <ellipse cx={590 + drift * 40} cy={190} rx={240} ry={26} />
      </g>
      <TreeLine seed={612} x0={-20} x1={820} y={hz} hMin={20} hMax={44} fill={D2} />
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("field")})`} />
      <HalftoneBands id={id("fht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.4} dir="up" />
      <g stroke={D1} strokeWidth={1.6} opacity={0.6}>
        {grass.map((g, i) => (
          <line key={i} x1={g.x} y1={g.y} x2={g.x + g.l * 0.2} y2={g.y - g.l} />
        ))}
      </g>
      {/* mowing stripes receding to the trees, and a small flat marker stone */}
      <g fill={D4} opacity={0.18}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${-200 + i * 400},620 L${80 + i * 260},620 L${330 + i * 70},${hz} L${270 + i * 90},${hz} Z`} />
        ))}
      </g>
      <g transform="translate(470,452)">
        <ellipse cx={0} cy={6} rx={46} ry={7} fill={D1} opacity={0.5} />
        <path d="M-36,4 L36,4 L30,-12 L-30,-12 Z" fill={D1} />
        <path d="M-30,-12 L30,-12 L28,-15 L-28,-15 Z" fill={D4} />
      </g>
      {/* the one bare tree */}
      <g transform="translate(640,500)">
        <ellipse cx={0} cy={4} rx={70} ry={8} fill={D1} opacity={0.6} />
        <RoundTree h={260} fill={D0} seed={613} bare />
      </g>
    </svg>
  );
};
