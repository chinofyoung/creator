import React from "react";
import { MANILA, MANILA_SHADE, PHOTO } from "../inks";
import { D0, D1, D2, D3, D4, D5 } from "./tones";
import { GlyphText } from "./voynich-glyphs";

// Manuscript drawings as plain <g> groups in an 800 x 620 box, our own pastiche in noir inks
// (slate ink outlines, grey washes; none of the real manuscript's green or blue pigments).
// Each scene file places them on vellum; ManuscriptSpread shrinks them onto its pages.

const pen = { stroke: D0, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Vellum page background with a soft edge burn. `id` must be unique per instance. */
export const VellumDefs: React.FC<{ id: string }> = ({ id }) => (
  <radialGradient id={id} cx="0.5" cy="0.45" r="0.72">
    <stop offset="0" stopColor={PHOTO} />
    <stop offset="0.6" stopColor={MANILA} />
    <stop offset="1" stopColor={MANILA_SHADE} />
  </radialGradient>
);

/** A fanciful plant: tangled bulb roots, one stalk, oversized lobed leaves, a cup flower. */
export const PlantDrawing: React.FC<{ glyphs?: boolean }> = ({ glyphs = true }) => (
  <g>
    {glyphs && (
      <>
        <GlyphText x={50} y={70} width={250} rows={3} lh={34} scale={0.85} seed={11} color={D1} sw={2.4} />
        <GlyphText x={510} y={70} width={250} rows={3} lh={34} scale={0.85} seed={23} color={D1} sw={2.4} />
      </>
    )}
    {/* roots: a swollen bulb with tangled, looping tendrils */}
    <g fill="none" {...pen} strokeWidth={7}>
      <path d="M380,500 C300,520 250,560 190,548 C150,540 160,500 200,510 C240,520 220,580 160,596" />
      <path d="M400,510 C390,560 330,590 300,612" />
      <path d="M420,505 C470,520 520,560 590,540 C640,526 630,486 590,500 C556,512 580,570 640,600" />
      <path d="M410,512 C430,560 480,580 500,616" />
      <path d="M392,508 C350,540 380,580 420,570 C460,560 440,530 412,540" />
      <path d="M250,560 C240,590 270,600 262,618 M560,556 C580,590 552,600 560,618" />
      <path d="M370,512 C320,500 280,470 240,486 C200,500 230,540 270,530 C310,520 300,470 250,456" />
      <path d="M430,512 C480,500 520,470 560,486 C600,500 570,540 530,530 C490,520 500,470 550,456" />
      <path d="M396,514 C380,580 440,600 452,560 C460,530 410,540 420,600" />
    </g>
    <path d="M326,504 C310,424 490,424 474,504 C466,540 334,540 326,504 Z" fill={D3} {...pen} strokeWidth={4} />
    <path d="M360,486 C380,470 420,470 440,486" fill="none" stroke={D1} strokeWidth={3} />
    {/* stalk */}
    <path d="M396,460 C390,380 410,300 400,190" fill="none" {...pen} strokeWidth={7} />
    {/* oversized lobed leaves */}
    {[
      "M398,400 C330,410 250,380 210,330 C260,320 230,290 290,300 C300,270 350,300 340,320 C370,330 380,370 398,400 Z",
      "M402,360 C470,370 560,340 600,290 C550,282 580,250 520,260 C510,230 460,262 470,282 C440,292 420,330 402,360 Z",
      "M398,280 C350,280 300,250 290,210 C330,214 320,190 352,200 C360,180 392,210 380,226 C392,240 396,262 398,280 Z",
    ].map((d, i) => (
      <g key={i}>
        <path d={d} fill={i === 1 ? D4 : D3} {...pen} strokeWidth={4} />
      </g>
    ))}
    <g fill="none" stroke={D1} strokeWidth={2.5}>
      <path d="M398,400 C340,370 280,350 230,334" />
      <path d="M402,360 C470,330 530,300 590,292" />
      <path d="M398,280 C360,250 330,226 300,214" />
    </g>
    {/* cup flower with a crown of stiff petals */}
    <path d="M350,190 C350,130 450,130 450,190 C450,214 350,214 350,190 Z" fill={D2} {...pen} strokeWidth={4} />
    <g fill={D4} {...pen} strokeWidth={3.5}>
      {[-60, -36, -12, 12, 36, 60].map((a, i) => (
        <path key={i} transform={`translate(400,150) rotate(${a})`} d="M-10,0 C-14,-40 -4,-70 0,-76 C4,-70 14,-40 10,0 Z" />
      ))}
    </g>
    <path d="M356,160 C380,148 420,148 444,160" fill="none" stroke={D5} strokeWidth={3} />
  </g>
);

/** A circular star chart: rings of stars, a rayed sun at the hub, glyph labels round the rim. */
export const StarWheel: React.FC<{ glyphs?: boolean }> = ({ glyphs = true }) => {
  const cx = 400;
  const cy = 318;
  const stars = Array.from({ length: 16 }).map((_, i) => {
    const a = (i / 16) * Math.PI * 2;
    const r = i % 2 ? 196 : 226;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
  });
  return (
    <g>
      <circle cx={cx} cy={cy} r={276} fill={D5} {...pen} strokeWidth={5} />
      <circle cx={cx} cy={cy} r={252} fill="none" {...pen} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={170} fill={PHOTO} {...pen} strokeWidth={4} />
      <circle cx={cx} cy={cy} r={110} fill={D4} {...pen} strokeWidth={3.5} />
      {/* spokes dividing the rings into segments */}
      <g {...pen} strokeWidth={3}>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={cx + Math.cos(a) * 170} y1={cy + Math.sin(a) * 170} x2={cx + Math.cos(a) * 252} y2={cy + Math.sin(a) * 252} />;
        })}
      </g>
      {/* eight-pointed stars in the outer band */}
      <g fill={D0}>
        {stars.map((s, i) => (
          <path
            key={i}
            transform={`translate(${s.x},${s.y}) rotate(${i * 11})`}
            d="M0,-15 L4,-4 L15,0 L4,4 L0,15 L-4,4 L-15,0 L-4,-4 Z"
          />
        ))}
      </g>
      {/* rim glyphs: short invented words in the band between the circles */}
      {glyphs &&
        Array.from({ length: 6 }).map((_, i) => {
          const a = (i / 6) * 360 + 15;
          return (
            <g key={i} transform={`translate(${cx},${cy}) rotate(${a}) translate(0,-138)`}>
              <GlyphText x={-56} y={10} width={112} scale={0.7} seed={60 + i} color={D1} sw={2.4} />
            </g>
          );
        })}
      {/* the sun: wavy rays round a plain disc */}
      <g fill="none" {...pen} strokeWidth={4}>
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * 360;
          return <path key={i} transform={`translate(${cx},${cy}) rotate(${a})`} d="M0,-58 C10,-70 -10,-82 0,-96" />;
        })}
      </g>
      <circle cx={cx} cy={cy} r={52} fill={PHOTO} {...pen} strokeWidth={4} />
      <circle cx={cx} cy={cy} r={34} fill={D3} {...pen} strokeWidth={3} />
    </g>
  );
};

/**
 * Pipes and pools: two tubs joined by fat branching tubes, rippled water, and tiny abstract
 * round heads bobbing in the water (just dots, no bodies, nothing nude).
 */
export const PoolsDrawing: React.FC<{ glyphs?: boolean; drift?: number }> = ({ glyphs = true, drift = 0 }) => {
  const bob = Math.sin(drift * Math.PI * 2) * 3;
  const heads: [number, number][] = [
    [180, 400],
    [236, 396],
    [292, 402],
    [520, 452],
    [578, 448],
    [634, 454],
  ];
  return (
    <g>
      {glyphs && <GlyphText x={60} y={70} width={680} rows={2} lh={36} scale={0.85} seed={77} color={D1} sw={2.4} />}
      {/* the tubes: fat, segmented, curling between the pools */}
      <g fill="none" strokeLinecap="round">
        {["M120,420 C100,300 160,190 260,170 C380,146 420,250 520,230 C620,210 680,280 690,420", "M420,236 C420,320 480,340 500,456"].map(
          (d, i) => (
            <g key={i}>
              <path d={d} stroke={D0} strokeWidth={38} />
              <path d={d} stroke={D4} strokeWidth={28} />
              <path d={d} stroke={D0} strokeWidth={28} strokeDasharray="4 30" strokeLinecap="butt" />
            </g>
          ),
        )}
      </g>
      {/* left pool (higher) and right pool (lower) */}
      <path d="M100,404 L360,404 L346,520 Q230,540 116,520 Z" fill={D2} stroke={D0} strokeWidth={5} strokeLinejoin="round" />
      <path d="M440,456 L720,456 L704,576 Q580,596 456,576 Z" fill={D2} stroke={D0} strokeWidth={5} strokeLinejoin="round" />
      <g fill="none" stroke={D4} strokeWidth={3} opacity={0.8}>
        <path d={`M118,${428 + bob} q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0`} />
        <path d={`M462,${480 - bob} q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0`} />
        <path d="M130,470 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0" opacity={0.5} />
        <path d="M474,526 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0" opacity={0.5} />
      </g>
      {/* tiny abstract heads, only round dots above the waterline */}
      <g fill={D1} stroke={D0} strokeWidth={2}>
        {heads.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y + (i % 2 ? bob : -bob)} r={11} />
        ))}
      </g>
      {/* water pouring from the tube mouths */}
      <g fill={D4} stroke={D0} strokeWidth={2.5}>
        <path d="M108,404 Q118,380 132,404 Z" />
        <path d="M680,456 Q692,420 704,456 Z" />
      </g>
    </g>
  );
};
