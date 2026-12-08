import React from "react";
import { rng } from "../inks";
import { D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

// The three style-test scenes, unchanged in look (ids are now per-instance).
// RailScene is superseded by EmptyDeck for Ep01 but kept for the style stills.

// =============================================================================
// 1. The ghost ship under sail in fog
// =============================================================================
export const ShipScene: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const dx = drift * 70;
  const id = useIds("ship");
  const r = rng(11);
  const waves = Array.from({ length: 70 }).map(() => {
    const y = 470 + Math.pow(r(), 1.6) * 170;
    const k = (y - 460) / 180;
    return { x: r() * 820 - 20, y, w: 14 + k * 70 + r() * 30, o: 0.15 + k * 0.35 };
  });
  const glints = Array.from({ length: 16 }).map((_, i) => ({
    x: 612 + (r() - 0.5) * (30 + i * 9),
    y: 474 + i * 10 + r() * 4,
    w: 20 + r() * 30 - i,
  }));
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="0.4" stopColor={D3} />
          <stop offset="0.8" stopColor={D5} />
        </linearGradient>
        <radialGradient id={id("moonglow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
          <stop offset="0.35" stopColor={D6} stopOpacity={0.45} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="0.35" stopColor={D2} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <linearGradient id={id("sail")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="0.5" stopColor={D1} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <filter id={id("fogblur")} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation={14} />
        </filter>
        <filter id={id("fogblur2")} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation={6} />
        </filter>
      </defs>

      {/* sky + moon behind fog */}
      <rect width={800} height={470} fill={`url(#${id("sky")})`} />
      <ellipse cx={370} cy={330} rx={420} ry={230} fill={`url(#${id("moonglow")})`} opacity={0.85} />
      <circle cx={610} cy={150} r={170} fill={`url(#${id("moonglow")})`} />
      <circle cx={610} cy={150} r={40} fill={D6} opacity={0.85} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={300} bands={7} maxR={3.0} minR={0.5} color={D0} opacity={0.6} />

      {/* far fog bank on horizon */}
      <ellipse cx={400} cy={455} rx={520} ry={42} fill={D5} filter={`url(#${id("fogblur")})`} opacity={0.95} />

      {/* sea */}
      <rect y={462} width={800} height={160} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("seaht")} x={0} y={462} w={800} h={160} bands={5} maxR={2.6} minR={0.7} color={D0} opacity={0.55} dir="up" />
      {waves.map((w, i) => (
        <rect key={i} x={w.x} y={w.y} width={w.w} height={2.2} rx={1} fill={D5} opacity={w.o} />
      ))}
      {glints.map((g, i) => (
        <rect key={`g${i}`} x={g.x - g.w / 2} y={g.y} width={g.w} height={2.4} rx={1} fill={D6} opacity={0.55 - i * 0.025} />
      ))}

      {/* the ship */}
      <g transform="translate(345,474) scale(1.06)">
        {/* reflection */}
        <path d="M-200,6 L180,6 L150,40 L-170,40 Z" fill={D0} opacity={0.35} filter={`url(#${id("fogblur2")})`} />

        {/* rigging behind */}
        <g stroke={D0} strokeWidth={1.8} fill="none" opacity={0.9}>
          <path d="M110,-402 L330,-96" />
          <path d="M110,-402 L-60,-382" />
          <path d="M-60,-382 L-228,-48" />
          <path d="M110,-402 L60,-46 M110,-402 L160,-48" />
          <path d="M-60,-382 L-110,-44 M-60,-382 L-12,-46" />
          <path d="M-60,-300 L110,-46" />
        </g>

        {/* main gaff sail */}
        <path d="M-63,-330 L-202,-292 Q-226,-180 -236,-62 L-63,-70 Q-78,-200 -63,-330 Z" fill={`url(#${id("sail")})`} />
        <path d="M-63,-372 L-63,-334 L-176,-300 Z" fill={D2} opacity={0.85} />
        <path d="M-60,-332 L-206,-290" stroke={D0} strokeWidth={5} />
        <path d="M-60,-70 L-240,-60" stroke={D0} strokeWidth={5} />

        {/* jibs / staysails */}
        <path d="M108,-372 L322,-98 Q240,-82 178,-60 Q150,-210 108,-372 Z" fill={`url(#${id("sail")})`} opacity={0.92} />
        <path d="M108,-300 L250,-76 L152,-56 Q138,-180 108,-300 Z" fill={D1} opacity={0.9} />
        {/* torn staysail flapping */}
        <path d="M-56,-296 L40,-180 L22,-170 L44,-150 L4,-150 Q-30,-210 -56,-296 Z" fill={D2} opacity={0.75} />

        {/* masts */}
        <rect x={106} y={-404} width={8} height={360} fill={D0} />
        <rect x={-64} y={-384} width={8} height={340} fill={D0} />
        <path d="M200,-46 L332,-97" stroke={D0} strokeWidth={8} strokeLinecap="round" />

        {/* fore yards & sails (3/4 view) */}
        {/* topgallant: furled */}
        <path d="M54,-306 L166,-312" stroke={D0} strokeWidth={9} strokeLinecap="round" />
        {/* upper topsail: blown away - shreds */}
        <path d="M40,-252 L180,-258" stroke={D0} strokeWidth={5} strokeLinecap="round" />
        <path d="M46,-252 L70,-252 L62,-212 L56,-226 L50,-196 Z" fill={D2} />
        <path d="M150,-256 L176,-257 L170,-226 L163,-236 L158,-205 L154,-232 Z" fill={D2} />
        {/* lower topsail: set */}
        <path d="M28,-196 L192,-202 Q206,-160 196,-128 L24,-122 Q14,-160 28,-196 Z" fill={`url(#${id("sail")})`} />
        <path d="M24,-196 L196,-203" stroke={D0} strokeWidth={6} strokeLinecap="round" />
        <path d="M22,-160 Q110,-150 200,-164" stroke={D0} strokeWidth={1.4} fill="none" opacity={0.6} />
        {/* foresail: blown away - tatters on the yard */}
        <path d="M4,-118 L214,-124" stroke={D0} strokeWidth={6} strokeLinecap="round" />
        <path d="M14,-118 L44,-119 L36,-90 L28,-100 L22,-74 Z" fill={D2} />
        <path d="M120,-121 L140,-122 L134,-98 L127,-104 Z" fill={D2} opacity={0.9} />
        <path d="M186,-123 L210,-124 L204,-84 L196,-96 L192,-70 Z" fill={D2} />

        {/* hull */}
        <path d="M-218,-40 L192,-50 Q208,-49 214,-44 L178,8 Q0,18 -192,8 Q-214,-12 -218,-40 Z" fill={D0} />
        <path d="M-214,-42 L194,-52" stroke={D3} strokeWidth={2} opacity={0.7} />
        <path d="M-200,-22 L200,-30" stroke={D2} strokeWidth={1.5} opacity={0.6} />
        {/* deck house / empty helm */}
        <rect x={-150} y={-62} width={56} height={22} fill={D0} />
        <circle cx={-188} cy={-62} r={11} fill="none" stroke={D0} strokeWidth={3} />
      </g>

      {/* foreground fog drifting across the hull */}
      <ellipse cx={250 + dx} cy={480} rx={300} ry={26} fill={D5} opacity={0.75} filter={`url(#${id("fogblur")})`} />
      <ellipse cx={600 - dx * 0.7} cy={492} rx={260} ry={22} fill={D5} opacity={0.6} filter={`url(#${id("fogblur")})`} />
      <ellipse cx={330 + dx * 1.3} cy={300} rx={260} ry={18} fill={D5} opacity={0.35} filter={`url(#${id("fogblur")})`} />
      <ellipse cx={120 + dx * 0.5} cy={560} rx={240} ry={30} fill={D4} opacity={0.35} filter={`url(#${id("fogblur")})`} />
    </svg>
  );
};

// =============================================================================
// 2. The captain's cabin: table set, nobody there
// =============================================================================
export const CabinScene: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("cabin");
  const planks = Array.from({ length: 14 }).map((_, i) => i * 60);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("wall")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D0} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <radialGradient id={id("portglow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.7} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={id("shaft")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D6} stopOpacity={0.4} />
          <stop offset="1" stopColor={D6} stopOpacity={0.05} />
        </linearGradient>
        <linearGradient id={id("floor")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <linearGradient id={id("tabletop")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="1" stopColor={D3} />
        </linearGradient>
        <filter id={id("cblur")}>
          <feGaussianBlur stdDeviation={10} />
        </filter>
      </defs>

      {/* back wall: planks */}
      <rect width={800} height={400} fill={`url(#${id("wall")})`} />
      {planks.map((x) => (
        <rect key={x} x={x} y={0} width={2.5} height={400} fill={D2} opacity={0.5} />
      ))}
      <rect x={0} y={60} width={800} height={10} fill={D0} />
      <rect x={0} y={384} width={800} height={16} fill={D0} />

      {/* porthole with fog outside */}
      <circle cx={560} cy={190} r={150} fill={`url(#${id("portglow")})`} />
      <circle cx={560} cy={190} r={78} fill={D0} />
      <circle cx={560} cy={190} r={66} fill={D5} />
      <rect x={494} y={204} width={132} height={52} fill={D4} opacity={0.9} />
      <circle cx={560} cy={190} r={66} fill="none" stroke={D3} strokeWidth={5} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle
          key={a}
          cx={560 + 72 * Math.cos((a * Math.PI) / 180)}
          cy={190 + 72 * Math.sin((a * Math.PI) / 180)}
          r={4}
          fill={D3}
        />
      ))}

      {/* hanging lamp, unlit */}
      <path d="M250,0 L250,96" stroke={D3} strokeWidth={3} />
      <path d="M228,96 L272,96 L264,150 L236,150 Z" fill={D0} stroke={D3} strokeWidth={3} />
      <rect x={240} y={104} width={20} height={38} fill={D2} />
      <path d="M232,150 L268,150 L258,166 L242,166 Z" fill={D0} />

      {/* floor */}
      <rect y={400} width={800} height={220} fill={`url(#${id("floor")})`} />
      {[430, 470, 520, 580].map((y) => (
        <rect key={y} x={0} y={y} width={800} height={2} fill={D0} opacity={0.55} />
      ))}
      <HalftoneBands id={id("floorht")} x={0} y={400} w={800} h={220} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.6} dir="up" />

      {/* light shaft from the porthole onto the table */}
      <path d="M500,230 L620,150 L560,560 L250,560 Z" fill={`url(#${id("shaft")})`} />

      {/* chair behind table (pushed back, askew) */}
      <g transform="translate(560,300) rotate(8)">
        <rect x={0} y={0} width={14} height={190} fill={D0} />
        <rect x={110} y={0} width={14} height={190} fill={D0} />
        <rect x={0} y={10} width={124} height={16} fill={D0} />
        <rect x={0} y={52} width={124} height={12} fill={D0} />
      </g>

      {/* second chair, knocked askew at the table end */}
      <g transform="translate(150,318) rotate(-12)">
        <rect x={0} y={0} width={14} height={200} fill={D0} />
        <rect x={96} y={0} width={14} height={200} fill={D0} />
        <rect x={0} y={8} width={110} height={18} fill={D0} />
        <rect x={0} y={50} width={110} height={12} fill={D0} />
        <rect x={0} y={118} width={110} height={14} fill={D0} />
      </g>
      {/* table */}
      <path d="M130,400 L670,400 L740,470 L60,470 Z" fill={`url(#${id("tabletop")})`} />
      <rect x={60} y={470} width={680} height={22} fill={D1} />
      <rect x={96} y={492} width={22} height={128} fill={D0} />
      <rect x={682} y={492} width={22} height={128} fill={D0} />
      <rect x={200} y={492} width={16} height={100} fill={D0} opacity={0.8} />
      <rect x={584} y={492} width={16} height={100} fill={D0} opacity={0.8} />

      {/* on the table: closed log book, tin cup, inkwell, rolled chart */}
      <path d="M200,428 L330,420 L350,452 L210,462 Z" fill={D0} />
      <path d="M206,432 L326,424" stroke={D3} strokeWidth={2} />
      <rect x={430} y={402} width={44} height={50} rx={4} fill={D1} />
      <ellipse cx={452} cy={404} rx={22} ry={6} fill={D3} />
      <path d="M474,414 Q492,426 474,440" stroke={D1} strokeWidth={6} fill="none" />
      <rect x={530} y={428} width={26} height={22} fill={D0} />
      <path d="M548,428 L572,388" stroke={D0} strokeWidth={3} />
      <rect x={590} y={440} width={110} height={18} rx={9} fill={D5} transform="rotate(-6 645 449)" />

      {/* haze */}
      <ellipse cx={560} cy={330} rx={260} ry={60} fill={D6} opacity={0.12} filter={`url(#${id("cblur")})`} />
    </svg>
  );
};

// =============================================================================
// 3. The rail: a section removed where the lifeboat went over
// =============================================================================
export const RailScene: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("rail");
  const r = rng(5);
  const waves = Array.from({ length: 40 }).map(() => ({
    x: r() * 600 - 20,
    y: 300 + r() * 170,
    w: 16 + r() * 50,
  }));
  return (
    <svg viewBox="0 0 560 520" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("rsky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("rsea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <linearGradient id={id("rdeck")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <filter id={id("rblur")}>
          <feGaussianBlur stdDeviation={12} />
        </filter>
      </defs>
      <rect width={560} height={300} fill={`url(#${id("rsky")})`} />
      <HalftoneBands id={id("rskyht")} x={0} y={0} w={560} h={220} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} />
      <rect y={290} width={560} height={230} fill={`url(#${id("rsea")})`} />
      {waves.map((w, i) => (
        <rect key={i} x={w.x} y={w.y} width={w.w} height={2} fill={D5} opacity={0.3} />
      ))}
      <ellipse cx={280} cy={292} rx={360} ry={30} fill={D5} filter={`url(#${id("rblur")})`} />

      {/* deck */}
      <path d="M0,430 L560,400 L560,520 L0,520 Z" fill={`url(#${id("rdeck")})`} />
      {/* rail: posts + top rail, with a gap in the middle */}
      <g fill={D0}>
        <path d="M0,326 L180,316 L180,336 L0,348 Z" />
        <path d="M352,307 L560,296 L560,316 L352,328 Z" />
        {[10, 70, 130, 172].map((x) => (
          <rect key={x} x={x} y={330 - x * 0.055} width={16} height={110} />
        ))}
        {[358, 420, 480, 540].map((x) => (
          <rect key={x} x={x} y={318 - (x - 352) * 0.055} width={16} height={100} />
        ))}
        {/* broken stubs */}
        <path d="M180,320 L196,322 L190,328 L198,333 L180,334 Z" />
        <path d="M352,311 L336,315 L344,318 L334,324 L352,326 Z" />
      </g>
      {/* dangling cut rope */}
      <path d="M352,326 Q340,360 352,392 Q360,410 350,424" stroke={D0} strokeWidth={4} fill="none" />
      <path d="M346,420 L342,432 M350,424 L352,436 M354,422 L360,432" stroke={D0} strokeWidth={2} />
    </svg>
  );
};
