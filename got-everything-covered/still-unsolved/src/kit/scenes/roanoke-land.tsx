import React from "react";
import { rng } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

/** Sharpened palisade logs between x0..x1; top(x) and ground(x) give the line, width(x) the log width. */
const Stakes: React.FC<{
  x0: number;
  x1: number;
  top: (x: number) => number;
  ground: (x: number) => number;
  width: (x: number) => number;
  fill: string;
  seed: number;
  gap?: [number, number];
}> = ({ x0, x1, top, ground, width, fill, seed, gap }) => {
  const r = rng(seed);
  const logs: string[] = [];
  let x = x0;
  while (x < x1) {
    const lw = width(x);
    const inGap = gap && x + lw > gap[0] && x < gap[1];
    if (!inGap) {
      const t = top(x) + (r() - 0.5) * lw * 0.9;
      const tip = lw * 0.9;
      const g = ground(x) + 4;
      logs.push(`M${x.toFixed(1)},${g.toFixed(1)} L${x.toFixed(1)},${(t + tip).toFixed(1)} L${(x + lw / 2).toFixed(1)},${t.toFixed(1)} L${(x + lw).toFixed(1)},${(t + tip).toFixed(1)} L${(x + lw).toFixed(1)},${g.toFixed(1)} Z`);
    }
    x += lw + Math.max(1.5, lw * 0.07);
  }
  return <path d={logs.join(" ")} fill={fill} />;
};

/** Tall coastal pine: bare trunk, flat tufted crown. Base at (x, y), height h. */
const Pine: React.FC<{ x: number; y: number; h: number; fill: string }> = ({ x, y, h, fill }) => (
  <g fill={fill}>
    <path d={`M${x - h * 0.018},${y} L${x - h * 0.01},${y - h * 0.85} L${x + h * 0.01},${y - h * 0.85} L${x + h * 0.018},${y} Z`} />
    <path d={`M${x - h * 0.012},${y - h * 0.8} L${x - h * 0.1},${y - h * 0.86} M${x + h * 0.01},${y - h * 0.84} L${x + h * 0.11},${y - h * 0.9}`} stroke={fill} strokeWidth={h * 0.012} />
    <ellipse cx={x} cy={y - h * 0.95} rx={h * 0.15} ry={h * 0.075} />
    <ellipse cx={x - h * 0.1} cy={y - h * 0.88} rx={h * 0.1} ry={h * 0.055} />
    <ellipse cx={x + h * 0.11} cy={y - h * 0.9} rx={h * 0.1} ry={h * 0.055} />
    <ellipse cx={x + h * 0.03} cy={y - h * 1.01} rx={h * 0.09} ry={h * 0.05} />
  </g>
);

/** Beat 1 hook: the empty palisade in fog, running away from the eye, its gate standing open. */
export const EmptyPalisade: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("pal");
  const dx = drift * 60;
  const lerp = (a: number, b: number, x: number) => a + (b - a) * (x / 800);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="0.7" stopColor={D5} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("ground")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <Blur id={id("b")} sd={14} />
        <Blur id={id("b3")} sd={3} />
        <Blur id={id("b1")} sd={1.2} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={300} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
      {/* pines fading into the fog */}
      <g opacity={0.75} filter={`url(#${id("b1")})`}>
        <path d="M420,444 Q430,404 470,410 Q500,380 540,400 Q580,372 620,396 Q670,368 720,392 Q770,376 820,396 L820,444 Z" fill={D3} />
        {[470, 540, 620, 700, 770].map((x, i) => (
          <Pine key={x} x={x} y={440} h={250 + (i % 2) * 60} fill={D3} />
        ))}
      </g>
      <rect y={430} width={800} height={190} fill={`url(#${id("ground")})`} />
      <HalftoneBands id={id("ght")} x={0} y={430} w={800} h={190} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.4} dir="up" />
      {/* the palisade, tall at left, receding right; the gate gap stands open */}
      <Stakes
        x0={-30}
        x1={820}
        top={(x) => lerp(70, 318, x)}
        ground={(x) => lerp(612, 446, x)}
        width={(x) => 52 - 34 * (x / 800)}
        fill={D0}
        seed={5}
        gap={[488, 560]}
      />
      {/* gate post shadow on the ground through the gap */}
      <path d="M492,460 L560,452 L640,470 L540,488 Z" fill={D6} opacity={0.35} filter={`url(#${id("b3")})`} />
      {/* fog drifting across the foot of the wall */}
      <ellipse cx={300 + dx} cy={570} rx={360} ry={30} fill={D5} opacity={0.5} filter={`url(#${id("b")})`} />
      <ellipse cx={620 - dx} cy={460} rx={260} ry={22} fill={D6} opacity={0.55} filter={`url(#${id("b")})`} />
      <ellipse cx={140 + dx * 0.6} cy={330} rx={220} ry={18} fill={D5} opacity={0.3} filter={`url(#${id("b")})`} />
    </svg>
  );
};

/** Beat 5: inside the palisade. The houses taken down: one bare frame, its timbers stacked on the ground. */
export const DismantledClearing: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("clear");
  const dx = drift * 50;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("ground")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={360} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={260} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.4} />
      {/* the far palisade wall closing the clearing */}
      <Stakes x0={-10} x1={810} top={() => 262} ground={() => 362} width={() => 20} fill={D2} seed={9} />
      <rect y={356} width={800} height={264} fill={`url(#${id("ground")})`} />
      <HalftoneBands id={id("ght")} x={0} y={356} w={800} h={264} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.4} dir="up" />
      <ellipse cx={420 + dx} cy={364} rx={460} ry={20} fill={D6} opacity={0.6} filter={`url(#${id("b")})`} />
      {/* faint footprints of a second house: post stubs */}
      <g fill={D1}>
        {[600, 650, 700, 740].map((x) => (
          <rect key={x} x={x} y={392} width={9} height={22} />
        ))}
      </g>
      {/* the bare frame: posts, tie beam, one rafter pair; the other rafter leaning down */}
      <g fill={D0}>
        <rect x={218} y={232} width={18} height={316} />
        <rect x={470} y={232} width={18} height={316} />
        <rect x={204} y={222} width={300} height={16} />
        <path d="M222,226 L352,110 L364,122 L238,236 Z" />
        <path d="M352,110 L484,224 L470,236 L344,124 Z" />
        <rect x={348} y={118} width={12} height={110} />
        {/* the second frame, half taken down */}
        <rect x={110} y={330} width={14} height={218} />
        <path d="M118,334 L230,236 L236,246 L126,344 Z" />
        <path d="M478,300 L640,532 L626,540 L466,312 Z" />
      </g>
      {/* timbers stacked on the ground */}
      <g fill={D0}>
        <path d="M120,560 L520,548 L522,566 L120,578 Z" />
        <path d="M180,540 L560,530 L562,546 L180,556 Z" />
        <path d="M520,580 L760,560 L762,576 L524,596 Z" />
      </g>
      <g fill={D2}>
        {[[520, 557], [562, 538], [762, 568]].map(([x, y]) => (
          <ellipse key={x} cx={x} cy={y} rx={5} ry={9} />
        ))}
      </g>
      <ellipse cx={360} cy={600} rx={420} ry={20} fill={D0} opacity={0.4} filter={`url(#${id("b")})`} />
    </svg>
  );
};

/** Arched-roof house, seen side-on and far off: base at (x, y), width w. */
const LongHouse: React.FC<{ x: number; y: number; w: number; fill: string }> = ({ x, y, w, fill }) => {
  const hh = w * 0.42;
  return (
    <path d={`M${x},${y} L${x},${y - hh * 0.45} Q${x + w * 0.04},${y - hh} ${x + w * 0.5},${y - hh} Q${x + w * 0.96},${y - hh} ${x + w},${y - hh * 0.45} L${x + w},${y} Z`} fill={fill} />
  );
};

/**
 * Beat 8: Croatoan Island at dusk, seen from the water. A quiet village of arched-roof houses
 * among the trees, cook-fire smoke rising, a canoe drawn up on the beach. No figures.
 */
export const CroatoanShoreDusk: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("cro");
  const r = rng(83);
  const hz = 392;
  const sw = drift * 18;
  const glints = Array.from({ length: 40 }).map(() => ({ x: r() * 820 - 20, y: hz + 22 + Math.pow(r(), 1.3) * 200, w: 20 + r() * 60 }));
  const trees: [number, number, number][] = [
    [110, 60, 34], [170, 74, 40], [240, 66, 36], [300, 88, 44], [470, 92, 46], [540, 70, 38], [610, 96, 48], [690, 76, 40], [760, 64, 36],
  ];
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="0.55" stopColor={D3} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
        <Blur id={id("b4")} sd={4} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.8} minR={0.4} color={D0} opacity={0.35} />
      <ellipse cx={420} cy={hz - 30} rx={380} ry={80} fill={D6} opacity={0.6} filter={`url(#${id("b")})`} />
      {/* cook-fire smoke, rising and leaning with the breeze */}
      <g stroke={D5} fill="none" strokeLinecap="round" opacity={0.6} filter={`url(#${id("b4")})`}>
        <path d={`M420,330 Q410,260 ${434 + sw},200 Q${458 + sw},150 ${444 + sw * 1.5},90`} strokeWidth={14} />
        <path d={`M578,340 Q570,280 ${590 + sw},230 Q${608 + sw},180 ${598 + sw * 1.5},130`} strokeWidth={11} />
      </g>
      {/* the island: a low line of trees */}
      <path d={`M60,${hz} Q90,${hz - 30} 130,${hz - 34} L760,${hz - 40} Q800,${hz - 40} 820,${hz - 20} L820,${hz} Z`} fill={D0} />
      <g fill={D0}>
        {trees.map(([x, hh, rr], i) =>
          i % 2 ? (
            <Pine key={x} x={x} y={hz - 30} h={hh + 70} fill={D0} />
          ) : (
            <g key={x}>
              <rect x={x - 4} y={hz - 40 - hh * 0.6} width={8} height={hh * 0.6} />
              <ellipse cx={x - rr * 0.5} cy={hz - 34 - hh * 0.6} rx={rr * 0.8} ry={rr * 0.45} />
              <ellipse cx={x + rr * 0.5} cy={hz - 38 - hh * 0.6} rx={rr * 0.75} ry={rr * 0.42} />
              <ellipse cx={x} cy={hz - 50 - hh * 0.6} rx={rr * 0.7} ry={rr * 0.45} />
            </g>
          ),
        )}
      </g>
      {/* the village in the clearing */}
      <g>
        <LongHouse x={310} y={hz - 8} w={110} fill={D1} />
        <LongHouse x={432} y={hz - 4} w={140} fill={D1} />
        <LongHouse x={590} y={hz - 8} w={100} fill={D1} />
        <g stroke={D3} strokeWidth={2} opacity={0.7}>
          <path d={`M320,${hz - 30} Q365,${hz - 50} 410,${hz - 30} M444,${hz - 30} Q502,${hz - 56} 560,${hz - 30} M600,${hz - 30} Q640,${hz - 48} 680,${hz - 30}`} fill="none" />
        </g>
        <rect x={354} y={hz - 26} width={20} height={18} fill={D0} />
        <rect x={490} y={hz - 24} width={24} height={20} fill={D0} />
        <rect x={630} y={hz - 26} width={20} height={18} fill={D0} />
        {/* fire glow between the houses */}
        <ellipse cx={578} cy={hz - 8} rx={10} ry={6} fill={D6} />
        <ellipse cx={578} cy={hz - 12} rx={34} ry={14} fill={D6} opacity={0.35} filter={`url(#${id("b4")})`} />
      </g>
      {/* beach and canoe */}
      <path d={`M40,${hz + 4} Q300,${hz - 10} 820,${hz} L820,${hz + 10} L40,${hz + 10} Z`} fill={D3} />
      <path d={`M230,${hz + 2} Q236,${hz + 12} 260,${hz + 12} L330,${hz + 12} Q350,${hz + 12} 354,${hz + 2} Z`} fill={D0} />
      {/* water */}
      <rect y={hz + 8} width={800} height={620 - hz - 8} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("seaht")} x={0} y={hz + 8} w={800} h={620 - hz - 8} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.4} dir="up" />
      {/* reflection of the island and the fire */}
      <rect x={60} y={hz + 10} width={760} height={30} fill={D0} opacity={0.3} filter={`url(#${id("b4")})`} />
      <rect x={570} y={hz + 16} width={16} height={60} fill={D6} opacity={0.35} filter={`url(#${id("b4")})`} />
      {glints.map((g, i) => (
        <rect key={i} x={g.x} y={g.y} width={g.w} height={2} fill={D5} opacity={0.3} />
      ))}
    </svg>
  );
};
