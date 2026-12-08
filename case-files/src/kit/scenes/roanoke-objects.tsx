import React from "react";
import { rng } from "../inks";
import { clamp01 } from "../anim";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

// Knife-cut capitals, each in a 58 x 110 cell (straight cuts, the way letters are cut into wood).
const LETTERS: Record<string, string> = {
  C: "M58,6 L16,6 L2,28 L2,82 L16,104 L58,104",
  R: "M4,110 L4,4 L40,4 L56,20 L56,40 L40,56 L4,56 M28,56 L58,110",
  O: "M16,4 L42,4 L56,24 L56,86 L42,106 L16,106 L2,86 L2,24 Z",
  A: "M2,110 L29,2 L56,110 M13,70 L45,70",
  T: "M0,4 L58,4 M29,4 L29,110",
  N: "M4,110 L4,2 L54,108 L54,0",
};
const WORD = "CROATOAN";
const CELL = 78;
const LX = 400 - (WORD.length * CELL - (CELL - 58)) / 2; // left of the first letter
const LY = 244; // top of the letters

/** Where the carved word sits in the CarvedPost scene, as fractions of the 800 x 620 box. */
export const CARVED_POST_WORD = {
  x: LX / 800,
  y: LY / 620,
  w: (WORD.length * CELL - (CELL - 58)) / 800,
  h: 110 / 620,
};

/**
 * Beat 6: close-up of a weathered palisade post with CROATOAN cut across it.
 * reveal 0..1 carves the word letter by letter. Each letter owns 1/8 of the range; its cuts draw on
 * over the first 40% of that slot, then it holds whole, so any still shows only whole letters
 * except during the brief cut: 0 = bare post, 0.3 = "CRO", 0.6 = "CROAT", 1 = the whole word.
 */
export const CarvedPost: React.FC<SceneProps & { reveal?: number }> = ({ w, h, reveal = 1 }) => {
  const id = useIds("post");
  const r = rng(91);
  const p = clamp01(reveal) * WORD.length;
  const grain = Array.from({ length: 34 }).map(() => {
    const x = 70 + r() * 660;
    return { x, wob: (r() - 0.5) * 24, o: 0.25 + r() * 0.35, sw: 1.5 + r() * 2.5 };
  });
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("log")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={D1} />
          <stop offset="0.18" stopColor={D3} />
          <stop offset="0.4" stopColor={D5} />
          <stop offset="0.7" stopColor={D4} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <Blur id={id("b")} sd={8} />
      </defs>
      {/* neighbouring logs in shadow */}
      <rect width={800} height={620} fill={D0} />
      <rect x={-40} y={0} width={86} height={620} fill={D1} />
      <rect x={754} y={0} width={86} height={620} fill={D1} />
      {/* the post face */}
      <rect x={52} y={0} width={696} height={620} fill={`url(#${id("log")})`} />
      <HalftoneBands id={id("ht")} x={52} y={0} w={696} h={620} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.35} />
      {/* grain, a split and a knot */}
      <g fill="none" stroke={D2}>
        {grain.map((g, i) => (
          <path key={i} d={`M${g.x},0 Q${g.x + g.wob},160 ${g.x - g.wob * 0.5},310 T${g.x + g.wob * 0.3},620`} strokeWidth={g.sw} opacity={g.o} />
        ))}
      </g>
      <path d="M560,0 L566,90 L558,170 L564,214" stroke={D0} strokeWidth={5} fill="none" />
      <path d="M248,620 L242,540 L250,450 L246,400" stroke={D0} strokeWidth={4} fill="none" />
      <ellipse cx={640} cy={470} rx={26} ry={40} fill={D2} />
      <ellipse cx={640} cy={470} rx={12} ry={22} fill={D1} />
      {/* the carving */}
      {WORD.split("").map((ch, i) => {
        const k = clamp01((p - i) * 2.5);
        if (k <= 0) return null;
        const x = LX + i * CELL;
        const dash = { pathLength: 1, strokeDasharray: `${k} 2` };
        return (
          <g key={i} transform={`translate(${x},${LY})`} fill="none" strokeLinejoin="round" strokeLinecap="round">
            {/* lit lower lip of the cut, then the dark groove */}
            <path d={LETTERS[ch]} {...dash} stroke={D6} strokeWidth={7} transform="translate(3,4)" opacity={0.85} />
            <path d={LETTERS[ch]} {...dash} stroke={D0} strokeWidth={12} />
          </g>
        );
      })}
      {/* soft vignette top and bottom */}
      <rect x={0} y={-40} width={800} height={90} fill={D0} opacity={0.5} filter={`url(#${id("b")})`} />
      <rect x={0} y={580} width={800} height={90} fill={D0} opacity={0.5} filter={`url(#${id("b")})`} />
    </svg>
  );
};

/** Beat 3: a small record icon. A hooded wooden cradle, a quill standing in an inkpot beside it. */
export const CradleQuill: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("cradle");
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} />
          <stop offset="0.6" stopColor={D5} />
          <stop offset="1" stopColor={D3} />
        </radialGradient>
        <Blur id={id("b")} sd={8} />
      </defs>
      <rect width={800} height={620} fill={D3} />
      <ellipse cx={400} cy={300} rx={460} ry={360} fill={`url(#${id("glow")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.5} color={D0} opacity={0.35} dir="up" />
      <rect y={520} width={800} height={100} fill={D2} />
      <rect y={518} width={800} height={4} fill={D1} />
      <ellipse cx={360} cy={528} rx={260} ry={16} fill={D0} opacity={0.5} filter={`url(#${id("b")})`} />
      {/* cradle: hood at left, open body, rockers */}
      <g fill={D0}>
        <path d="M150,470 L150,250 Q150,196 214,196 L262,196 Q292,196 292,240 L292,330 L540,330 L540,470 Z" />
        <path d="M110,500 Q330,560 580,500 L580,516 Q330,578 110,516 Z" />
        <rect x={168} y={466} width={20} height={44} />
        <rect x={500} y={466} width={20} height={44} />
        <circle cx={150} cy={250} r={14} />
        <circle cx={540} cy={322} r={12} />
      </g>
      {/* panel lines and a blanket edge */}
      <g stroke={D2} strokeWidth={4} fill="none">
        <path d="M176,250 Q176,222 214,222 L262,222" />
        <rect x={316} y={360} width={92} height={84} />
        <rect x={426} y={360} width={92} height={84} />
      </g>
      <path d="M292,330 Q340,300 400,318 Q460,300 540,322 L540,334 L292,334 Z" fill={D4} />
      {/* inkpot and quill */}
      <g fill={D0}>
        <path d="M612,520 L612,470 Q612,450 640,446 L680,446 Q708,450 708,470 L708,520 Z" />
        <rect x={634} y={432} width={52} height={18} rx={4} />
      </g>
      <path d="M660,440 L726,150" stroke={D0} strokeWidth={5} strokeLinecap="round" />
      <path d="M690,300 Q700,210 734,124 Q760,210 718,300 Q706,270 698,262 Z" fill={D0} />
      <path d="M700,290 L730,150" stroke={D4} strokeWidth={2.5} />
    </svg>
  );
};

/** Beat 11: the dig. A trench cut through the layers, a pot shard in the wall, a trowel in the spoil. */
export const DigTrench: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("dig");
  const r = rng(97);
  const strata = [
    { y: 214, c: D4 },
    { y: 270, c: D5 },
    { y: 330, c: D4 },
    { y: 400, c: D3 },
    { y: 456, c: D2 },
  ];
  const wav = (y: number) =>
    `M150,${y} ` + Array.from({ length: 9 }).map((_, i) => `L${150 + (i + 1) * 60},${(y + (r() - 0.5) * 12).toFixed(1)}`).join(" ");
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <clipPath id={id("wall")}>
          <path d="M150,180 L690,180 L690,500 L150,500 Z" />
        </clipPath>
        <Blur id={id("b")} sd={8} />
      </defs>
      <rect width={800} height={190} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={190} bands={4} maxR={2.4} minR={0.5} color={D0} opacity={0.35} />
      {/* ground surface with grass */}
      <rect y={170} width={800} height={450} fill={D2} />
      <g stroke={D0} strokeWidth={3} strokeLinecap="round">
        {Array.from({ length: 40 }).map((_, i) => {
          const x = i * 21 + (i % 3) * 4;
          return <line key={i} x1={x} y1={176} x2={x + (i % 2 ? 5 : -4)} y2={156 + (i % 4) * 3} />;
        })}
      </g>
      {/* far wall of the trench, banded with layers */}
      <g clipPath={`url(#${id("wall")})`}>
        <rect x={150} y={180} width={540} height={320} fill={D3} />
        {strata.map((s, i) => (
          <path key={i} d={`${wav(s.y)} L690,520 L150,520 Z`} fill={s.c} />
        ))}
        <HalftoneBands id={id("wht")} x={150} y={180} w={540} h={320} bands={5} maxR={2.4} minR={0.6} color={D0} opacity={0.35} />
      </g>
      {/* side walls and floor in shadow */}
      <path d="M150,180 L210,240 L210,470 L150,500 Z" fill={D0} opacity={0.75} />
      <path d="M690,180 L630,240 L630,470 L690,500 Z" fill={D0} opacity={0.55} />
      <path d="M150,500 L690,500 L760,620 L80,620 Z" fill={D0} />
      {/* the pot shard, exposed in a layer */}
      <path d="M340,352 Q392,330 446,346 L436,384 Q392,372 350,388 Z" fill={D0} />
      <path d="M356,360 Q394,348 432,358 M354,372 Q394,360 430,370" stroke={D3} strokeWidth={2.5} fill="none" />
      {/* survey string and stakes along the near edge */}
      <g fill={D0}>
        <rect x={140} y={140} width={8} height={44} />
        <rect x={690} y={140} width={8} height={44} />
      </g>
      <path d="M144,146 Q420,160 694,146" stroke={D5} strokeWidth={2} fill="none" />
      {/* spoil heap and the trowel stuck in it */}
      <path d="M500,620 Q580,540 680,552 Q770,556 820,590 L820,620 Z" fill={D0} />
      <path d="M530,606 Q600,550 680,560" stroke={D3} strokeWidth={3} fill="none" opacity={0.7} />
      <g transform="translate(676,520) rotate(-30) scale(1.55)">
        <path d="M-14,-40 L14,-40 L22,-10 L0,46 L-22,-10 Z" fill={D6} stroke={D0} strokeWidth={2} />
        <path d="M0,-40 L0,40" stroke={D2} strokeWidth={2} />
        <rect x={-4} y={-74} width={8} height={36} fill={D0} />
        <rect x={-11} y={-178} width={22} height={108} rx={10} fill={D0} />
        <rect x={-6} y={-170} width={4} height={90} rx={2} fill={D3} opacity={0.6} />
      </g>
      <ellipse cx={420} cy={604} rx={320} ry={16} fill={D0} opacity={0.4} filter={`url(#${id("b")})`} />
    </svg>
  );
};
