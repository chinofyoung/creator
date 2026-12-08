# Ep02 Task 1 review package — diff vs snap/base1 (Task 1 files only; src/kit/Caption.tsx, type.tsx, audio.tsx, EndCard.tsx and src/episodes/ep01 changed concurrently by Ep01 agent and are excluded)
--- docs/superpowers/sdd-ep02/snap/base1/src/Root.tsx	2026-12-08 01:27:49
+++ src/Root.tsx	2026-12-08 01:33:29
@@ -3,6 +3,7 @@
 import { NoirHook } from "./styles/NoirHook";
 import { NoirBeat } from "./styles/NoirBeat";
 import { KitSheet, KIT_W, KIT_H } from "./KitSheet";
+import { KitSheetEp02, KIT02_W, KIT02_H } from "./KitSheetEp02";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 
@@ -11,6 +12,7 @@
     <Still id="NoirHook" component={NoirHook} width={1080} height={1920} />
     <Still id="NoirBeat" component={NoirBeat} width={1080} height={1920} />
     <Still id="KitSheet" component={KitSheet} width={KIT_W} height={KIT_H} />
+    <Still id="KitSheetEp02" component={KitSheetEp02} width={KIT02_W} height={KIT02_H} />
     <Composition
       id="Ep01"
       component={Ep01}
--- docs/superpowers/sdd-ep02/snap/base1/src/kit/scenes/index.ts	2026-12-08 01:27:49
+++ src/kit/scenes/index.ts	2026-12-08 01:33:07
@@ -7,3 +7,7 @@
 export { Hull, Waterspout, EmptySeaDusk, EMPTY_SEA_HORIZON } from "./sea";
 export { EmptyDeck, PumpParts, EMPTY_DECK_GAP } from "./deck";
 export { BarrelVapour, BarrelGlyph, LifeboatGlyph } from "./cargo";
+export { Galleon, ShipDeparting, ArmadaHorizon, StormShip } from "./roanoke-sea";
+export { EmptyPalisade, DismantledClearing, CroatoanShoreDusk } from "./roanoke-land";
+export { CarvedPost, CradleQuill, DigTrench, CARVED_POST_WORD } from "./roanoke-objects";
+export { OuterBanksMap, OUTER_BANKS_POINTS } from "./roanoke-map";
--- docs/superpowers/sdd-ep02/snap/base1/package.json	2026-12-08 01:27:49
+++ package.json	2026-12-08 01:33:29
@@ -9,6 +9,7 @@
     "still:hook": "remotion still src/index.ts NoirHook docs/screenshots/noir-style-hook.png",
     "still:beat": "remotion still src/index.ts NoirBeat docs/screenshots/noir-style-beat.png",
     "still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png",
+    "still:kit02": "remotion still src/index.ts KitSheetEp02 docs/screenshots/kit-sheet-ep02.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01"
   },
   "dependencies": {

===== NEW src/kit/scenes/roanoke-land.tsx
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

===== NEW src/kit/scenes/roanoke-map.tsx
import React from "react";
import { INK, PHOTO } from "../inks";
import { TYPE } from "../fonts";
import { clamp01 } from "../anim";
import { Blur, D0, D1, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

// Window: lon -77.0..-74.93, lat 36.3..35.0, onto 800 x 620 (cos-lat corrected).
const X = (lon: number) => (lon + 77) * 386.5;
const Y = (lat: number) => (36.3 - lat) * 477;
const P = (lon: number, lat: number) => `${X(lon).toFixed(1)},${Y(lat).toFixed(1)}`;
const poly = (pts: [number, number][]) => "M" + pts.map(([lo, la]) => P(lo, la)).join(" L") + " Z";

// Simplified mainland, with Albemarle Sound cut in from the east and Pamlico Sound to the south-east.
const MAINLAND: [number, number][] = [
  [-77.1, 36.4], [-75.97, 36.4], [-75.88, 36.2], [-75.94, 36.12], [-76.25, 36.13], [-76.6, 36.1], [-76.92, 36.14],
  [-77.02, 36.06], [-76.7, 35.98], [-76.3, 35.97], [-76.0, 35.95], [-75.79, 35.92], [-75.75, 35.82], [-75.8, 35.68],
  [-75.95, 35.55], [-76.15, 35.45], [-76.45, 35.38], [-76.55, 35.3], [-76.45, 35.2], [-76.55, 35.12], [-76.4, 35.02],
  [-76.3, 34.9], [-77.1, 34.9],
];
// Barrier islands (the Outer Banks), drawn as thick strokes.
const BANKS_N = `M${P(-75.9, 36.4)} Q${P(-75.66, 36.05)} ${P(-75.56, 35.8)}`;
const BANKS_S = `M${P(-75.52, 35.77)} Q${P(-75.44, 35.5)} ${P(-75.52, 35.25)} Q${P(-75.6, 35.21)} ${P(-75.76, 35.19)}`;

const ROANOKE = { x: X(-75.665), y: Y(35.88) };
const CROATOAN = { x: X(-75.52), y: Y(35.3) };
const ROUTE = `M${ROANOKE.x},${ROANOKE.y + 34} C${ROANOKE.x + 10},${ROANOKE.y + 150} ${CROATOAN.x - 70},${CROATOAN.y - 140} ${CROATOAN.x - 24},${CROATOAN.y - 22}`;

/** Island centres in the OuterBanksMap scene as fractions of the 800 x 620 box (for a MarkerCircle). */
export const OUTER_BANKS_POINTS = {
  roanoke: { x: ROANOKE.x / 800, y: ROANOKE.y / 620 },
  croatoan: { x: CROATOAN.x / 800, y: CROATOAN.y / 620 },
};

const Tag: React.FC<{ x: number; y: number; text: string; size?: number; dim?: boolean }> = ({ x, y, text, size = 44, dim }) => {
  const wpx = text.length * size * 0.62 + 24;
  return (
    <g opacity={dim ? 0.7 : 1}>
      <rect x={x} y={y} width={wpx} height={size * 1.35} fill={PHOTO} />
      <text x={x + 12} y={y + size * 1.02} fontFamily={TYPE} fontSize={size} fill={INK} letterSpacing={1}>
        {text}
      </text>
    </g>
  );
};

/**
 * Beats 2 and 8: duotone Outer Banks of North Carolina. Roanoke Island sits in the sound behind
 * the barrier islands; Croatoan (today's Hatteras) is the cape to the south.
 * highlight: which island gets the lit halo and the full-strength tag.
 * route / progress: the dotted line from Roanoke south to Croatoan, drawn over progress 0..1.
 * routeColor: defaults to the dark map ink; pass RED for the beat 8 marker line.
 */
export const OuterBanksMap: React.FC<
  SceneProps & { highlight?: "roanoke" | "croatoan"; route?: boolean; progress?: number; routeColor?: string; labels?: boolean }
> = ({ w, h, highlight = "roanoke", route = false, progress = 1, routeColor = D0, labels = true }) => {
  const id = useIds("obx");
  const p = clamp01(progress);
  const hi = highlight === "roanoke" ? ROANOKE : CROATOAN;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={D5} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={1} />
          <stop offset="0.6" stopColor={D6} stopOpacity={0.6} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
        <mask id={id("m")} maskUnits="userSpaceOnUse" x={0} y={0} width={800} height={620}>
          <path d={ROUTE} pathLength={1} fill="none" stroke="#fff" strokeWidth={24} strokeDasharray={`${p} 2`} />
        </mask>
        <Blur id={id("b")} sd={6} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.5} color={D3} opacity={0.5} />
      {/* graticule every half degree */}
      <g stroke={D3} strokeWidth={1.2} opacity={0.55}>
        {[-76.5, -76, -75.5, -75].map((lo) => (
          <line key={lo} x1={X(lo)} y1={0} x2={X(lo)} y2={620} />
        ))}
        {[36, 35.5].map((la) => (
          <line key={la} x1={0} y1={Y(la)} x2={800} y2={Y(la)} />
        ))}
      </g>
      {/* halo behind the highlighted island */}
      <ellipse cx={hi.x} cy={hi.y} rx={110} ry={110} fill={`url(#${id("halo")})`} />
      {/* land */}
      <path d={poly(MAINLAND)} fill={D0} stroke={D1} strokeWidth={2} strokeLinejoin="round" />
      <g stroke={D0} strokeWidth={11} strokeLinecap="round" fill="none">
        <path d={BANKS_N} />
        <path d={BANKS_S} />
      </g>
      <ellipse cx={ROANOKE.x} cy={ROANOKE.y} rx={15} ry={34} fill={D0} transform={`rotate(-12 ${ROANOKE.x} ${ROANOKE.y})`} />
      {/* ring on the highlighted island */}
      <circle cx={hi.x} cy={hi.y} r={48} fill="none" stroke={D0} strokeWidth={3} strokeDasharray="10 8" opacity={0.8} />
      {/* route */}
      {route ? (
        <path d={ROUTE} fill="none" stroke={routeColor} strokeWidth={7} strokeLinecap="round" strokeDasharray="2 16" mask={`url(#${id("m")})`} />
      ) : null}
      {route && p >= 1 ? <circle cx={CROATOAN.x - 24} cy={CROATOAN.y - 22} r={8} fill={routeColor} /> : null}
      {labels ? (
        <>
          <Tag x={ROANOKE.x - 290} y={ROANOKE.y - 30} text="ROANOKE" dim={highlight !== "roanoke"} />
          <Tag x={CROATOAN.x - 330} y={CROATOAN.y + 30} text="CROATOAN" dim={highlight !== "croatoan"} />
        </>
      ) : null}
    </svg>
  );
};

===== NEW src/kit/scenes/roanoke-objects.tsx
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

===== NEW src/kit/scenes/roanoke-sea.tsx
import React from "react";
import { rng } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

/**
 * Flat late-1500s galleon silhouette: waterline at y=0, bow to the right.
 * Stern castle x ~ -232, beakhead tip x ~ +300, bowsprit tip ~ (336,-138), main masthead y ~ -404.
 * `sail` lets the sails sit a tone lighter than the hull.
 */
export const Galleon: React.FC<{ fill?: string; sail?: string; rigging?: boolean; flags?: boolean }> = ({
  fill = D0,
  sail,
  rigging = true,
  flags = true,
}) => {
  const sf = sail ?? fill;
  return (
    <g>
      {rigging ? (
        <g stroke={fill} strokeWidth={2.4} fill="none">
          <path d="M22,-402 L-226,-112 M22,-402 L262,-92 M150,-334 L330,-134 M-118,-300 L-232,-114" />
          <path d="M22,-402 L-30,-74 M22,-402 L80,-72 M150,-334 L120,-80 M150,-334 L196,-92" />
        </g>
      ) : null}
      {/* masts */}
      <rect x={18} y={-404} width={9} height={340} fill={fill} />
      <rect x={146} y={-336} width={8} height={250} fill={fill} />
      <rect x={-122} y={-302} width={7} height={210} fill={fill} />
      {/* bowsprit + spritsail */}
      <path d="M214,-84 L338,-140" stroke={fill} strokeWidth={9} strokeLinecap="round" />
      <path d="M262,-120 L318,-128 Q324,-96 314,-70 L258,-66 Q252,-94 262,-120 Z" fill={sf} />
      {/* main course + topsail (billowing to the right) */}
      <path d="M-62,-250 L104,-254 Q130,-180 110,-112 L-58,-108 Q-40,-180 -62,-250 Z" fill={sf} />
      <path d="M-40,-354 L84,-358 Q102,-310 90,-268 L-36,-264 Q-22,-310 -40,-354 Z" fill={sf} />
      <path d="M-70,-252 L112,-256 M-48,-356 L92,-360" stroke={fill} strokeWidth={7} strokeLinecap="round" />
      {/* fore course + topsail */}
      <path d="M92,-216 L208,-220 Q228,-160 212,-102 L96,-100 Q108,-160 92,-216 Z" fill={sf} />
      <path d="M106,-306 L194,-308 Q208,-270 198,-234 L108,-232 Q118,-270 106,-306 Z" fill={sf} />
      <path d="M86,-218 L214,-222 M100,-308 L200,-310" stroke={fill} strokeWidth={6} strokeLinecap="round" />
      {/* mizzen lateen */}
      <path d="M-212,-96 L-58,-296" stroke={fill} strokeWidth={5} strokeLinecap="round" />
      <path d="M-206,-104 L-64,-288 Q-96,-190 -114,-104 Z" fill={sf} />
      {flags ? (
        <g fill={fill}>
          <path d="M27,-404 L27,-430 L70,-422 L27,-414 Z" />
          <path d="M154,-336 L154,-356 L188,-350 L154,-344 Z" />
          <path d="M-115,-302 L-115,-320 L-86,-314 L-115,-308 Z" />
        </g>
      ) : null}
      {/* hull: high stern castle, low waist, forecastle, beakhead */}
      <path
        d="M-232,-118 L-150,-122 L-146,-92 L54,-80 L112,-88 L118,-104 L206,-104 L212,-80 L300,-70 L224,-46 L196,6 Q0,18 -196,8 Q-226,-40 -232,-118 Z"
        fill={fill}
      />
      <path d="M-226,-128 L-156,-132" stroke={fill} strokeWidth={8} />
    </g>
  );
};

/** Beat 4a: White sails home. A galleon heads off to the right, leaving the dark shore behind. */
export const ShipDeparting: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("depart");
  const r = rng(61);
  const hz = 380;
  const dx = drift * 50;
  const waves = Array.from({ length: 70 }).map(() => {
    const y = hz + 6 + Math.pow(r(), 1.5) * 236;
    const k = (y - hz) / 240;
    return { x: r() * 840 - 20, y, w: 12 + k * 80 + r() * 26, o: 0.12 + k * 0.3 };
  });
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="0.6" stopColor={D4} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="0.5" stopColor={D2} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <Blur id={id("b")} sd={14} />
        <Blur id={id("b2")} sd={2} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={280} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
      <ellipse cx={560} cy={hz - 20} rx={380} ry={90} fill={D6} opacity={0.55} filter={`url(#${id("b")})`} />
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
      {waves.map((v, i) => (
        <rect key={i} x={v.x} y={v.y} width={v.w} height={2.2} rx={1} fill={D5} opacity={v.o} />
      ))}
      {/* wake trailing back toward the shore */}
      <path d="M340,452 Q240,470 130,500" stroke={D5} strokeWidth={4} fill="none" opacity={0.55} />
      <path d="M350,462 Q260,492 170,540" stroke={D5} strokeWidth={3} fill="none" opacity={0.4} />
      {/* the ship, sailing away to the right */}
      <g transform="translate(500,450) scale(0.78)">
        <path d="M-200,6 L196,6 L170,40 L-180,40 Z" fill={D0} opacity={0.3} filter={`url(#${id("b2")})`} />
        <Galleon fill={D0} />
      </g>
      <ellipse cx={520 + dx} cy={hz + 10} rx={300} ry={16} fill={D5} opacity={0.4} filter={`url(#${id("b")})`} />
      {/* dark shore in the foreground, bottom left */}
      <path d="M0,520 Q90,500 170,530 Q230,556 300,620 L0,620 Z" fill={D0} />
      <g stroke={D0} strokeWidth={3} strokeLinecap="round" fill="none">
        {[30, 52, 70, 96, 120, 150, 178, 206].map((x, i) => (
          <path key={x} d={`M${x},${528 - (i % 3) * 2} q${4 + (i % 2) * 6},-${30 + (i % 3) * 14} ${12 + (i % 2) * 8},-${44 + (i % 4) * 10}`} />
        ))}
      </g>
    </svg>
  );
};

/** Beat 4b: 1588. A line of Armada galleons along a smoky horizon, the nearest at centre. */
export const ArmadaHorizon: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("armada");
  const r = rng(67);
  const hz = 400;
  const dx = drift * 40;
  // [x, scale, tone]: far wings small and pale, near centre big and dark
  const fleet: [number, number, string][] = [
    [40, 0.13, D3], [110, 0.15, D3], [180, 0.17, D2], [250, 0.2, D2], [330, 0.25, D1],
    [520, 0.27, D1], [600, 0.21, D2], [670, 0.17, D2], [735, 0.15, D3], [790, 0.13, D3],
  ];
  const waves = Array.from({ length: 60 }).map(() => {
    const y = hz + 6 + Math.pow(r(), 1.5) * 210;
    const k = (y - hz) / 220;
    return { x: r() * 840 - 20, y, w: 10 + k * 70 + r() * 24, o: 0.1 + k * 0.28 };
  });
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="0.55" stopColor={D3} />
          <stop offset="1" stopColor={D5} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
        <Blur id={id("b1")} sd={1.2} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={7} maxR={3} minR={0.5} color={D0} opacity={0.4} />
      {/* smoke drifting off the line */}
      {[
        [120, 300, 240, 30],
        [420, 250, 300, 36],
        [660, 310, 220, 26],
      ].map(([x, y, rx, ry], i) => (
        <ellipse key={i} cx={x + dx} cy={y} rx={rx} ry={ry} fill={D2} opacity={0.5} filter={`url(#${id("b")})`} />
      ))}
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
      {waves.map((v, i) => (
        <rect key={i} x={v.x} y={v.y} width={v.w} height={2} rx={1} fill={D5} opacity={v.o} />
      ))}
      {fleet.map(([x, s, tone], i) => (
        <g key={i} transform={`translate(${x},${hz + 2}) scale(${s})`} filter={s < 0.2 ? `url(#${id("b1")})` : undefined}>
          <Galleon fill={tone} rigging={s > 0.2} />
        </g>
      ))}
      {/* the flagship, nearest */}
      <g transform={`translate(420,${hz + 34}) scale(0.48)`}>
        <Galleon fill={D0} />
      </g>
      <rect y={hz - 1} width={800} height={2} fill={D5} opacity={0.5} />
      <ellipse cx={400} cy={hz + 50} rx={420} ry={14} fill={D4} opacity={0.35} filter={`url(#${id("b")})`} />
    </svg>
  );
};

/** Beat 9: the storm. A galleon heels hard between dark swells under rain. */
export const StormShip: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("storm");
  const r = rng(71);
  const rain = Array.from({ length: 90 }).map(() => ({ x: r() * 900 - 50, y: r() * 560, l: 30 + r() * 50 }));
  const sway = drift * 30;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D0} />
          <stop offset="0.6" stopColor={D2} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <linearGradient id={id("swell")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <Blur id={id("b")} sd={10} />
        <Blur id={id("b3")} sd={3} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={420} bands={7} maxR={3} minR={0.6} color={D0} opacity={0.45} />
      {/* break of light low on the horizon behind the ship */}
      <rect x={-40} y={350} width={880} height={40} rx={20} fill={D5} opacity={0.5} filter={`url(#${id("b")})`} />
      {/* far swell line */}
      <path d="M0,400 Q120,370 240,392 Q360,410 480,380 Q600,356 800,388 L800,620 L0,620 Z" fill={D3} />
      <HalftoneBands id={id("seaht")} x={0} y={370} w={800} h={250} bands={5} maxR={2.8} minR={0.8} color={D0} opacity={0.5} dir="up" />
      {/* the ship, heeling to port */}
      <g transform={`translate(${430 + sway * 0.3},430) rotate(-17) scale(0.74)`}>
        <Galleon fill={D0} flags={false} />
      </g>
      {/* spray thrown up at the bow */}
      <path d="M560,400 Q580,350 610,372 Q630,330 650,380 Q670,360 676,410 Z" fill={D5} opacity={0.55} filter={`url(#${id("b3")})`} />
      {/* big foreground swell, crest breaking over the hull line */}
      <path
        d={`M0,470 Q80,430 170,452 Q250,470 320,440 Q390,410 440,452 Q520,520 640,480 Q720,452 800,466 L800,620 L0,620 Z`}
        fill={`url(#${id("swell")})`}
      />
      <path d="M170,452 Q250,470 320,440 Q390,410 440,452" stroke={D5} strokeWidth={5} fill="none" opacity={0.7} />
      <path d="M640,480 Q720,452 800,466" stroke={D5} strokeWidth={4} fill="none" opacity={0.6} />
      <path d="M0,560 Q140,520 280,556 Q420,590 560,548 Q680,516 800,548 L800,620 L0,620 Z" fill={D0} />
      <path d="M0,560 Q140,520 280,556" stroke={D4} strokeWidth={3} fill="none" opacity={0.5} />
      {/* rain */}
      <g stroke={D5} strokeWidth={1.6} opacity={0.35}>
        {rain.map((d, i) => (
          <line key={i} x1={d.x} y1={d.y} x2={d.x - d.l * 0.35} y2={d.y + d.l} />
        ))}
      </g>
      {/* storm cloud base */}
      <path d="M0,0 L800,0 L800,90 Q720,130 640,104 Q560,140 470,110 Q380,146 300,112 Q210,140 130,104 Q60,126 0,96 Z" fill={D0} />
    </svg>
  );
};

===== NEW src/KitSheetEp02.tsx
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  ArmadaHorizon,
  CarvedPost,
  CradleQuill,
  CroatoanShoreDusk,
  Desk,
  DigTrench,
  DismantledClearing,
  EmptyPalisade,
  Grain,
  INK,
  LampAndVignette,
  MANILA,
  OuterBanksMap,
  Print,
  RED,
  ShipDeparting,
  StencilTitle,
  StormShip,
  Typed,
} from "./kit";

export const KIT02_W = 2160;
export const KIT02_H = 3360;

const SCENES: [string, React.ReactNode][] = [
  ["EMPTY PALISADE", <EmptyPalisade />],
  ["OUTER BANKS · ROANOKE", <OuterBanksMap highlight="roanoke" />],
  ["CRADLE QUILL", <CradleQuill />],
  ["SHIP DEPARTING", <ShipDeparting />],
  ["ARMADA HORIZON", <ArmadaHorizon />],
  ["DISMANTLED CLEARING", <DismantledClearing />],
  ["CARVED POST · 0.3", <CarvedPost reveal={0.3} />],
  ["CARVED POST · 0.6", <CarvedPost reveal={0.6} />],
  ["CARVED POST · 1", <CarvedPost reveal={1} />],
  ["OUTER BANKS · CROATOAN", <OuterBanksMap highlight="croatoan" route routeColor={RED} />],
  ["CROATOAN SHORE DUSK", <CroatoanShoreDusk />],
  ["STORM SHIP", <StormShip />],
  ["DIG TRENCH", <DigTrench />],
];

/** Ep02 (Roanoke) evidence art: every new scene at rest, plus CarvedPost mid-reveal and both map states. */
export const KitSheetEp02: React.FC = () => (
  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
    <Desk cx={1080} cy={1700} w={KIT02_W} h={KIT02_H * 1.15} />
    <StencilTitle lines={["CASE 02 · ROANOKE"]} x={60} y={70} size={110} />
    <Typed text="EP02 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
    {SCENES.map(([name, scene], i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      return (
        <Print
          key={name}
          x={50 + col * 710}
          y={300 + row * 600}
          w={680}
          h={540}
          rot={i % 2 ? 1 : -1}
          scene={scene}
          label={name}
          labelSize={34}
          pin={i % 3 === 1}
        />
      );
    })}
    <LampAndVignette cx={1080} cy={1700} w={KIT02_W} h={KIT02_H * 1.15} />
    <Grain seed={5} w={KIT02_W} h={KIT02_H} />
  </AbsoluteFill>
);
