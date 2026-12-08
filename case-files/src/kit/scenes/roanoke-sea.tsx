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
