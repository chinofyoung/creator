import React from "react";
import { MANILA, MANILA_SHADE, PHOTO } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { GlyphText } from "./voynich-glyphs";
import { PlantDrawing, PoolsDrawing, StarWheel, VellumDefs } from "./voynich-drawings";

// Ep03 manuscript scenes. Our own invented pastiche, noir inks only.

const svgBox = (w?: number, h?: number) => ({
  viewBox: "0 0 800 620",
  preserveAspectRatio: "xMidYMid slice",
  style: sceneSvg(w, h),
});

/** Shared lamp-lit dark backdrop for objects on a desk. */
const DarkDesk: React.FC<{ id: (n: string) => string; cy?: number }> = ({ id, cy = 0.5 }) => (
  <>
    <defs>
      <radialGradient id={id("lamp")} cx="0.5" cy={cy} r="0.7">
        <stop offset="0" stopColor={D3} />
        <stop offset="0.55" stopColor={D2} />
        <stop offset="1" stopColor={D0} />
      </radialGradient>
    </defs>
    <rect width={800} height={620} fill={`url(#${id("lamp")})`} />
    <HalftoneBands id={id("dht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.3} />
  </>
);

/** Beat 1: an open manuscript spread. Plant page left, text and star wheel right. */
export const ManuscriptSpread: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("spread");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <VellumDefs id={id("vel")} />
        <linearGradient id={id("gut")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={D0} stopOpacity={0} />
          <stop offset="0.5" stopColor={D0} stopOpacity={0.55} />
          <stop offset="1" stopColor={D0} stopOpacity={0} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
      </defs>
      <DarkDesk id={id} />
      {/* shadow and page-block edges under the spread */}
      <ellipse cx={400} cy={560} rx={380} ry={34} fill={D0} opacity={0.7} filter={`url(#${id("b")})`} />
      <path d="M40,110 Q220,80 400,112 Q580,80 760,110 L766,566 Q580,540 400,572 Q220,540 34,566 Z" fill={MANILA_SHADE} stroke={D1} strokeWidth={3} />
      {/* the two pages, bowed toward the gutter */}
      <path d="M52,96 Q226,66 400,100 L400,556 Q226,524 50,552 Z" fill={`url(#${id("vel")})`} />
      <path d="M400,100 Q574,66 748,96 L750,552 Q574,524 400,556 Z" fill={`url(#${id("vel")})`} />
      {/* left: the plant, with a text block over it */}
      <GlyphText x={84} y={136} width={290} rows={2} lh={26} scale={0.62} seed={3} color={D1} sw={2.6} />
      <g transform="translate(66,176) scale(0.42,0.6)">
        <PlantDrawing glyphs={false} />
      </g>
      {/* right: text block, then a small star wheel */}
      <GlyphText x={428} y={136} width={290} rows={6} lh={26} scale={0.62} seed={5} color={D1} sw={2.6} />
      <g transform="translate(476,300) scale(0.3)">
        <StarWheel glyphs={false} />
      </g>
      <GlyphText x={428} y={500} width={120} rows={2} lh={24} scale={0.62} seed={9} color={D1} sw={2.6} />
      <rect x={340} y={70} width={120} height={500} fill={`url(#${id("gut")})`} />
      <path d="M400,100 L400,556" stroke={D1} strokeWidth={2} />
    </svg>
  );
};

/** Beat 2: the closed book. A thick, worn limp-vellum codex lying at an angle under the lamp. */
export const ClosedVellumBook: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("codex");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <linearGradient id={id("cover")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={PHOTO} />
          <stop offset="0.5" stopColor={MANILA} />
          <stop offset="1" stopColor={MANILA_SHADE} />
        </linearGradient>
        <Blur id={id("b")} sd={14} />
      </defs>
      <DarkDesk id={id} cy={0.45} />
      <ellipse cx={410} cy={500} rx={320} ry={52} fill={D0} opacity={0.8} filter={`url(#${id("b")})`} />
      {/* page block: the front edge and the right edge, ruled with leaves */}
      <path d="M140,380 L560,470 L560,530 L140,440 Z" fill={D5} stroke={D0} strokeWidth={4} strokeLinejoin="round" />
      <path d="M560,470 L690,330 L690,388 L560,530 Z" fill={D4} stroke={D0} strokeWidth={4} strokeLinejoin="round" />
      <g stroke={D3} strokeWidth={1.6}>
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M146,${388 + i * 6} L556,${478 + i * 6}`} />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={`r${i}`} d={`M564,${478 + i * 6} L686,${338 + i * 6}`} />
        ))}
      </g>
      {/* the cover: limp vellum lapping over the edges, wavy, with worn corners */}
      <path
        d="M128,372 Q120,356 140,350 L272,206 Q290,190 312,194 L690,276 Q712,284 702,304 L576,466 Q566,482 546,478 L148,392 Q130,388 128,372 Z"
        fill={`url(#${id("cover")})`}
        stroke={D0}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <HalftoneBands id={id("cht")} x={120} y={190} w={600} h={300} bands={5} maxR={2.2} minR={0.4} color={D2} opacity={0.28} />
      {/* creases, stains and the spine fold */}
      <g fill="none" stroke={D3} strokeWidth={3} opacity={0.7}>
        <path d="M160,362 L300,214" />
        <path d="M350,260 Q420,300 470,290" />
        <path d="M420,380 Q480,350 560,370" />
      </g>
      <ellipse cx={500} cy={330} rx={64} ry={26} fill={D3} opacity={0.3} transform="rotate(14 500 330)" />
      {/* a leather tie thong across the fore-edge */}
      <path d="M640,300 Q660,360 610,420 Q590,450 620,500" fill="none" stroke={D0} strokeWidth={7} strokeLinecap="round" />
      <circle cx={640} cy={298} r={8} fill={D0} />
      <path d="M150,372 L556,458" stroke={D6} strokeWidth={2} opacity={0.5} />
    </svg>
  );
};

/** Beat 5a: a vellum page with a fanciful plant, tangled roots and glyph text. */
export const OddPlant: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("plant");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <VellumDefs id={id("vel")} />
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("vel")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.4} color={D2} opacity={0.2} dir="up" />
      <PlantDrawing />
      <rect width={800} height={620} fill="none" stroke={D0} strokeWidth={40} opacity={0.16} filter={`url(#${id("b")})`} />
    </svg>
  );
};

/** Beat 5b: a vellum page with a circular star chart. */
export const StarChart: React.FC<SceneProps & { drift?: number }> = ({ w, h, drift = 0 }) => {
  const id = useIds("stars");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <VellumDefs id={id("vel")} />
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("vel")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.4} color={D2} opacity={0.2} dir="up" />
      <g transform={`rotate(${drift * 6} 400 318)`}>
        <StarWheel />
      </g>
      <rect width={800} height={620} fill="none" stroke={D0} strokeWidth={40} opacity={0.16} filter={`url(#${id("b")})`} />
    </svg>
  );
};

/** Beat 5c: pipes and pools, with tiny abstract round heads in the water only. `drift` bobs the water. */
export const PipesPools: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("pools");
  return (
    <svg {...svgBox(w, h)}>
      <defs>
        <VellumDefs id={id("vel")} />
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("vel")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.4} color={D2} opacity={0.2} dir="up" />
      <PoolsDrawing drift={drift} />
      <rect width={800} height={620} fill="none" stroke={D0} strokeWidth={40} opacity={0.16} filter={`url(#${id("b")})`} />
    </svg>
  );
};
