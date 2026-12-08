import React from "react";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { ISLAND_PATH, LighthouseStation, Rain, Steamer, WaveDashes } from "./flannan-shapes";

/** Beat 1 hook: the lighthouse on its cliff-top rock in a gale, surf breaking white at the foot. */
export const LighthouseStorm: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("flstorm");
  const sw = drift * 24;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D0} />
          <stop offset="0.55" stopColor={D2} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <linearGradient id={id("swell")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
        <Blur id={id("b4")} sd={4} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={430} bands={7} maxR={3} minR={0.6} color={D0} opacity={0.45} />
      {/* pale break in the sky behind the tower */}
      <ellipse cx={470} cy={230} rx={340} ry={80} fill={D5} opacity={0.55} filter={`url(#${id("b")})`} />
      {/* far sea */}
      <path d="M0,470 Q160,452 320,468 Q480,484 640,462 Q720,452 800,466 L800,620 L0,620 Z" fill={D3} />
      <HalftoneBands id={id("seaht")} x={0} y={450} w={800} h={170} bands={4} maxR={2.8} minR={0.8} color={D0} opacity={0.5} dir="up" />
      {/* the rock and station */}
      <path d={ISLAND_PATH(250, 720, 380, 580)} fill={D0} />
      <path d="M300,460 L330,500 L320,560 M650,420 L670,480 L660,540" stroke={D1} strokeWidth={4} fill="none" />
      <g transform="translate(470,382) scale(1.15)">
        <LighthouseStation fill={D0} glass={D4} />
      </g>
      {/* surf exploding against the foot of the rock */}
      <g filter={`url(#${id("b4")})`} fill={D5}>
        <path d={`M200,520 Q230,${440 - sw} 280,470 Q300,${400 - sw} 340,452 Q360,500 380,540 L200,560 Z`} opacity={0.75} />
        <path d={`M640,520 Q680,${430 - sw} 720,470 Q750,${410 - sw} 780,480 L800,560 L640,560 Z`} opacity={0.6} />
      </g>
      {/* foreground swell */}
      <path d="M0,540 Q120,500 240,530 Q360,560 480,524 Q600,494 800,530 L800,620 L0,620 Z" fill={`url(#${id("swell")})`} />
      <path d="M0,540 Q120,500 240,530 Q360,560 480,524" stroke={D5} strokeWidth={4} fill="none" opacity={0.6} />
      <Rain seed={401} opacity={0.32} />
      <path d="M0,0 L800,0 L800,50 Q700,76 610,58 Q520,80 430,60 Q330,82 240,62 Q140,78 60,58 L0,64 Z" fill={D0} />
    </svg>
  );
};

/** Beat 4: night, 15 Dec 1900. A steamer with lit portholes passes the island; its lantern is dark. */
export const SteamerDarkLight: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("flsteam");
  const hz = 380;
  const dx = drift * 40;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D0} />
          <stop offset="0.7" stopColor={D1} />
          <stop offset="1" stopColor={D3} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
        <Blur id={id("b2")} sd={2} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.4} />
      {/* thin moonlit cloud band */}
      <ellipse cx={300} cy={150} rx={260} ry={26} fill={D3} opacity={0.5} filter={`url(#${id("b")})`} />
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
      <WaveDashes seed={411} hz={hz} depth={230} dx={dx} color={D4} />
      {/* the island on the horizon, right; dark station, no light */}
      <path d={ISLAND_PATH(500, 790, hz - 70, hz + 4)} fill={D0} />
      <g transform={`translate(650,${hz - 70}) scale(0.62)`}>
        <LighthouseStation fill={D0} glass={D0} />
      </g>
      {/* the steamer, nearer, left of centre, heading right */}
      <g transform={`translate(${250 + dx * 0.3},${hz + 112}) scale(0.82)`}>
        <path d="M-200,4 L230,4 L210,30 L-180,30 Z" fill={D0} opacity={0.35} filter={`url(#${id("b2")})`} />
        <Steamer fill={D0} ports smoke={D2} />
      </g>
      {/* porthole reflections */}
      <g fill={D5} opacity={0.35}>
        {[-150, -110, -70, -30, 10, 50, 90].map((x) => (
          <rect key={x} x={250 + dx * 0.3 + x * 0.82 - 2} y={hz + 124} width={4} height={18} />
        ))}
      </g>
    </svg>
  );
};

/** Beat 5: the relief steamer pitching bow-up between heavy swells, spray over the fo'c'sle. */
export const ReliefShipSeas: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("flrelief");
  const sway = drift * 20;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="0.6" stopColor={D3} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <linearGradient id={id("swell")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <Blur id={id("b")} sd={10} />
        <Blur id={id("b3")} sd={3} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={400} bands={7} maxR={3} minR={0.6} color={D0} opacity={0.45} />
      <rect x={-40} y={330} width={880} height={40} rx={20} fill={D5} opacity={0.45} filter={`url(#${id("b")})`} />
      {/* far swell line */}
      <path d="M0,390 Q100,350 210,378 Q320,404 430,360 Q540,330 650,372 Q730,396 800,370 L800,620 L0,620 Z" fill={D2} />
      <HalftoneBands id={id("seaht")} x={0} y={350} w={800} h={270} bands={5} maxR={2.8} minR={0.8} color={D0} opacity={0.5} dir="up" />
      {/* the steamer climbing a swell, bow up */}
      <g transform={`translate(${390 + sway * 0.3},418) rotate(-13) scale(0.86)`}>
        <Steamer fill={D0} smoke={D2} />
      </g>
      {/* spray over the bow */}
      <path d="M560,330 Q590,270 620,300 Q650,250 672,310 Q700,290 706,350 L580,370 Z" fill={D5} opacity={0.6} filter={`url(#${id("b3")})`} />
      {/* big foreground swell hiding the lower hull */}
      <path d="M0,452 Q90,404 190,430 Q300,462 380,430 Q460,398 540,446 Q640,500 740,450 Q780,434 800,440 L800,620 L0,620 Z" fill={`url(#${id("swell")})`} />
      <path d="M190,430 Q300,462 380,430 Q460,398 540,446" stroke={D5} strokeWidth={5} fill="none" opacity={0.7} />
      <path d="M0,550 Q150,506 300,546 Q450,584 600,540 Q700,512 800,540 L800,620 L0,620 Z" fill={D0} />
      <path d="M0,550 Q150,506 300,546" stroke={D4} strokeWidth={3} fill="none" opacity={0.5} />
      <Rain seed={421} n={70} opacity={0.3} slant={0.45} />
      <path d="M0,0 L800,0 L800,70 Q700,100 600,80 Q500,108 400,84 Q300,110 200,82 Q100,104 0,80 Z" fill={D1} />
    </svg>
  );
};

/** Beat 11: dusk, today. The station on its rock in silhouette, the lantern lit, one long beam. drift swings the beam. */
export const LighthouseBeamDusk: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("flbeam");
  const hz = 430;
  const lx = 470;
  const ly = 346 - 212 * 0.84;
  const ang = -8 - drift * 14;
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
        <linearGradient id={id("beam")} gradientUnits="userSpaceOnUse" x1={lx} y1={0} x2={lx - 560} y2={0}>
          <stop offset="0" stopColor={D6} stopOpacity={0.85} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </linearGradient>
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={1} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
        <Blur id={id("b")} sd={14} />
        <Blur id={id("b3")} sd={3} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={300} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
      <ellipse cx={200} cy={hz - 10} rx={320} ry={50} fill={D6} opacity={0.6} filter={`url(#${id("b")})`} />
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
      <WaveDashes seed={431} hz={hz} depth={180} n={50} />
      {/* the beam, out to the left over the sea */}
      <g transform={`rotate(${ang} ${lx} ${ly})`} filter={`url(#${id("b3")})`}>
        <path d={`M${lx},${ly - 4} L${lx - 560},${ly - 62} L${lx - 560},${ly + 52} L${lx},${ly + 4} Z`} fill={`url(#${id("beam")})`} />
      </g>
      <circle cx={lx} cy={ly} r={40} fill={`url(#${id("glow")})`} />
      {/* rock and station */}
      <path d={ISLAND_PATH(300, 700, 346, hz + 40)} fill={D0} />
      <g transform={`translate(${lx},346) scale(0.84)`}>
        <LighthouseStation fill={D0} glass={D6} />
      </g>
    </svg>
  );
};
