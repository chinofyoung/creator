import React from "react";
import { rng } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { Rain } from "./flannan-shapes";
import { Briefcase, Jet727, MoneySack, ParachutePack, Pine, RottedBill } from "./cooper-shapes";

/**
 * Blank fields on the TicketStub, as fractions of the 800 x 620 box, for typed overlays:
 * name = the passenger line, from / to = the two route boxes.
 */
export const TICKET_FIELDS = {
  name: { x: 260 / 800, y: 238 / 620, w: 430 / 800, h: 60 / 620 },
  from: { x: 260 / 800, y: 336 / 620, w: 190 / 800, h: 56 / 620 },
  to: { x: 500 / 800, y: 336 / 620, w: 190 / 800, h: 56 / 620 },
};

/**
 * Beat 2: a 1971 airline passenger ticket coupon, close up under the lamp. Every field is left blank
 * (no names printed) so the typed card can fill it. A perforated stub on the left carries a tiny 727 emblem.
 */
export const TicketStub: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("cpticket");
  const r = rng(531);
  const rows = (x: number, y: number, n: number, maxW: number) =>
    Array.from({ length: n }).map((_, i) => <rect key={i} x={x} y={y + i * 14} width={maxW * (0.45 + r() * 0.55)} height={6} fill={D3} opacity={0.7} />);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("lamp")} cx="0.5" cy="0.42" r="0.65">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D0} />
        </radialGradient>
        <linearGradient id={id("paper")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={D6} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <Blur id={id("b")} sd={10} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("lamp")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.4} />
      {/* shadow, then the coupon */}
      <rect x={92} y={176} width={640} height={310} rx={12} fill={D0} opacity={0.6} filter={`url(#${id("b")})`} />
      <rect x={80} y={160} width={640} height={300} rx={10} fill={`url(#${id("paper")})`} />
      <HalftoneBands id={id("pht")} x={80} y={160} w={640} h={300} bands={5} maxR={1.6} minR={0.4} color={D2} opacity={0.35} dir="up" />
      {/* stub: perforation, emblem, punched hole */}
      <g fill={D1}>
        {Array.from({ length: 20 }).map((_, i) => (
          <circle key={i} cx={232} cy={172 + i * 14.5} r={3} />
        ))}
      </g>
      <circle cx={156} cy={210} r={36} fill="none" stroke={D1} strokeWidth={4} />
      <g transform="translate(156,214) scale(0.1)">
        <Jet727 fill={D1} edge={D1} />
      </g>
      {rows(104, 268, 5, 104)}
      <circle cx={156} cy={418} r={14} fill={D0} />
      {/* header band */}
      <rect x={244} y={172} width={464} height={44} fill={D1} />
      <rect x={260} y={186} width={150} height={14} fill={D4} opacity={0.8} />
      <rect x={600} y={186} width={92} height={14} fill={D4} opacity={0.8} />
      {/* passenger line (blank) */}
      <rect x={260} y={230} width={64} height={6} fill={D2} />
      <rect x={260} y={238} width={430} height={60} fill={D6} stroke={D2} strokeWidth={2.5} />
      {/* from / to boxes (blank) with the arrow */}
      <rect x={260} y={326} width={50} height={6} fill={D2} />
      <rect x={500} y={326} width={36} height={6} fill={D2} />
      <rect x={260} y={336} width={190} height={56} fill={D6} stroke={D2} strokeWidth={2.5} />
      <rect x={500} y={336} width={190} height={56} fill={D6} stroke={D2} strokeWidth={2.5} />
      <path d="M458,364 L490,364 M480,354 L492,364 L480,374" stroke={D1} strokeWidth={4} fill="none" />
      {/* fare and coupon rows */}
      {rows(260, 410, 3, 180)}
      <rect x={560} y={408} width={130} height={34} fill="none" stroke={D2} strokeWidth={2.5} />
      <rect x={572} y={420} width={70} height={10} fill={D3} />
    </svg>
  );
};

/** Beat 3: a closed briefcase standing on an airline seat, a dark rain-streaked window beside it. */
export const BriefcaseSeat: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("cpcase");
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("wall")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={D1} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
        <linearGradient id={id("seat")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="1" stopColor={D3} />
        </linearGradient>
        <clipPath id={id("win")}>
          <rect x={606} y={110} width={120} height={170} rx={50} />
        </clipPath>
        <Blur id={id("b")} sd={10} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("wall")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.4} />
      {/* cabin window: night and rain */}
      <rect x={596} y={100} width={140} height={190} rx={58} fill={D3} />
      <g clipPath={`url(#${id("win")})`}>
        <rect x={600} y={100} width={140} height={190} fill={D0} />
        <g transform={`translate(${560 - drift * 40},40) scale(0.3)`}>
          <Rain seed={541} n={60} opacity={0.5} slant={0.1} />
        </g>
      </g>
      {/* the seat: backrest, headrest cloth, cushion, armrest */}
      <rect x={196} y={70} width={340} height={400} rx={46} fill={`url(#${id("seat")})`} />
      <path d="M196,170 L536,170" stroke={D2} strokeWidth={3} opacity={0.6} />
      <rect x={226} y={70} width={280} height={84} rx={18} fill={D6} />
      <rect x={160} y={420} width={420} height={110} rx={30} fill={D3} />
      <rect x={160} y={420} width={420} height={18} rx={9} fill={D4} />
      <rect x={530} y={380} width={70} height={36} rx={12} fill={D1} />
      <rect x={560} y={400} width={30} height={220} fill={D1} />
      {/* floor */}
      <rect x={0} y={530} width={800} height={90} fill={D0} />
      {/* soft shadow and the briefcase */}
      <ellipse cx={380} cy={432} rx={140} ry={16} fill={D0} opacity={0.5} filter={`url(#${id("b")})`} />
      <g transform="translate(380,432) scale(1.2)">
        <Briefcase fill={D0} edge={D2} shine={D5} />
      </g>
    </svg>
  );
};

/** Beat 4: the ransom laid out under a lamp: a cinched money sack between four parachute packs. */
export const MoneyParachutes: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("cpmoney");
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("lamp")} cx="0.5" cy="0.35" r="0.7">
          <stop offset="0" stopColor={D5} />
          <stop offset="0.6" stopColor={D3} />
          <stop offset="1" stopColor={D1} />
        </radialGradient>
        <Blur id={id("b")} sd={10} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("lamp")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.4} />
      {/* table top */}
      <rect x={0} y={470} width={800} height={150} fill={D2} />
      <HalftoneBands id={id("tht")} x={0} y={470} w={800} h={150} bands={4} maxR={2.6} minR={1} color={D0} opacity={0.5} dir="up" />
      <ellipse cx={400} cy={520} rx={380} ry={30} fill={D0} opacity={0.45} filter={`url(#${id("b")})`} />
      {/* four parachute packs, two each side */}
      {[105, 235, 565, 695].map((x, i) => (
        <g key={x} transform={`translate(${x},${508 - (i === 0 || i === 3 ? 0 : 14)}) scale(0.92)`}>
          <ParachutePack fill={D1} edge={D3} ring={D5} />
        </g>
      ))}
      {/* the money sack, front and centre */}
      <g transform="translate(400,548) scale(1.32)">
        <MoneySack fill={D0} edge={D2} />
      </g>
    </svg>
  );
};

/** Where the bills lie in RiverbankBills (fractions of the 800 x 620 box) for a MarkerCircle. */
export const RIVERBANK_BILLS = { x: 400 / 800, y: 478 / 620, r: 180 / 800 };

/**
 * Beat 8: February 1980, the sandy Columbia shore. Three rotted bundles of bills half-buried in the sand,
 * the river and the far wooded bank behind. drift 0..1 moves the ripples on the water.
 */
export const RiverbankBills: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("cpriver");
  const r = rng(551);
  const hz = 250;
  const dx = drift * 30;
  const pebbles = Array.from({ length: 70 }).map(() => ({ x: r() * 800, y: 360 + r() * 260, rx: 2 + r() * 6 }));
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D5} />
        </linearGradient>
        <linearGradient id={id("water")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
        <linearGradient id={id("sand")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
        <Blur id={id("b")} sd={6} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={5} maxR={2.4} minR={0.5} color={D0} opacity={0.35} />
      {/* far wooded bank */}
      <g>
        {Array.from({ length: 40 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 21 - 10},${hz - 4})`}>
            <Pine h={28 + ((i * 37) % 23)} fill={D1} seed={560 + i} />
          </g>
        ))}
        <rect x={0} y={hz - 6} width={800} height={10} fill={D1} />
      </g>
      {/* the river */}
      <rect y={hz + 4} width={800} height={130} fill={`url(#${id("water")})`} />
      <g fill={D5} opacity={0.45}>
        {Array.from({ length: 26 }).map((_, i) => (
          <rect key={i} x={((i * 97) % 820) - 20 + dx * ((i % 3) + 1) * 0.4} y={hz + 14 + ((i * 41) % 110)} width={30 + ((i * 13) % 50)} height={2.5} rx={1} />
        ))}
      </g>
      {/* wet edge, then the sand */}
      <path d="M0,384 Q200,368 400,380 Q600,392 800,374 L800,620 L0,620 Z" fill={`url(#${id("sand")})`} />
      <path d="M0,384 Q200,368 400,380 Q600,392 800,374" stroke={D5} strokeWidth={4} fill="none" opacity={0.6} />
      <HalftoneBands id={id("sht")} x={0} y={370} w={800} h={250} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
      <g fill={D1} opacity={0.5}>
        {pebbles.map((p, i) => (
          <ellipse key={i} cx={p.x} cy={p.y} rx={p.rx} ry={p.rx * 0.6} />
        ))}
      </g>
      {/* the bundles, half buried */}
      <ellipse cx={400} cy={490} rx={190} ry={40} fill={D0} opacity={0.35} filter={`url(#${id("b")})`} />
      <g transform="translate(310,466) rotate(-12) scale(1.4)">
        <RottedBill seed={571} fill={D5} ink={D1} />
      </g>
      <g transform="translate(490,446) rotate(9) scale(1.3)">
        <RottedBill seed={572} fill={D6} ink={D1} />
      </g>
      <g transform="translate(405,508) rotate(-3) scale(1.45)">
        <RottedBill seed={573} fill={D5} ink={D1} />
      </g>
      {/* sand drifted over their edges */}
      <g filter={`url(#${id("b")})`}>
        <path d="M150,620 L180,540 Q300,500 360,528 Q420,552 470,530 Q560,500 650,540 L680,620 Z" fill={D3} opacity={0.95} />
        <path d="M470,474 Q510,470 560,484 L560,500 L470,498 Z" fill={D4} opacity={0.85} />
      </g>
    </svg>
  );
};
