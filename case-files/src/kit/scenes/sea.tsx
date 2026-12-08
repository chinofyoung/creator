import React from "react";
import { rng } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

/** Seaworthy: the hull side-on, sound and riding level; the keel shows through clear water. */
export const Hull: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("hull");
  const r = rng(31);
  const wl = 372;
  const ripples = Array.from({ length: 46 }).map(() => ({ x: r() * 820 - 20, y: wl + 6 + r() * 230, w: 20 + r() * 60 }));
  const top = (x: number) => 236 - 40 * Math.pow(Math.max(0, (x - 60) / 700), 2.2); // sheer rising to the bow
  const sheer = Array.from({ length: 15 })
    .map((_, i) => {
      const x = 40 + i * 52;
      return `${i ? "L" : "M"}${x},${top(x).toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
        <Blur id={id("b2")} sd={3} />
      </defs>
      <rect width={800} height={wl} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={260} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
      <ellipse cx={400 + drift * 50} cy={wl - 10} rx={460} ry={34} fill={D6} filter={`url(#${id("b")})`} />
      {/* masts and bowsprit, cropped by the frame */}
      <rect x={300} y={0} width={12} height={240} fill={D0} />
      <rect x={540} y={0} width={12} height={240} fill={D0} />
      <path d="M300,40 L120,236 M552,30 L790,200" stroke={D0} strokeWidth={2.5} />
      <path d="M770,200 L830,150" stroke={D0} strokeWidth={10} strokeLinecap="round" />
      <rect y={wl} width={800} height={620 - wl} fill={`url(#${id("sea")})`} />
      {/* submerged hull, paler through the water */}
      <path d={`M724,${wl} Q716,446 650,468 L150,474 Q96,450 84,${wl} Z`} fill={D2} opacity={0.75} filter={`url(#${id("b2")})`} />
      <path d={`M170,474 L640,468`} stroke={D1} strokeWidth={10} opacity={0.8} filter={`url(#${id("b2")})`} />
      <HalftoneBands id={id("seaht")} x={0} y={wl} w={800} h={620 - wl} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
      {ripples.map((v, i) => (
        <rect key={i} x={v.x} y={v.y} width={v.w} height={2} fill={D5} opacity={0.3} />
      ))}
      {/* the hull above water */}
      <path d={`${sheer} L784,${top(784) - 6} Q770,300 724,${wl} L84,${wl} L40,${top(40)} Z`} fill={D0} />
      {[0.25, 0.5, 0.75].map((k) => (
        <path
          key={k}
          d={Array.from({ length: 15 })
            .map((_, i) => {
              const x = 60 + i * 46;
              const y = top(x) + (wl - top(x)) * k;
              return `${i ? "L" : "M"}${x},${y.toFixed(1)}`;
            })
            .join(" ")}
          stroke={D2}
          strokeWidth={2}
          fill="none"
          opacity={0.7}
        />
      ))}
      <path d={sheer} stroke={D3} strokeWidth={3} fill="none" opacity={0.8} />
      {/* waterline glint */}
      <rect x={84} y={wl - 2} width={640} height={4} fill={D5} opacity={0.6} />
    </svg>
  );
};

/** Theory 3: a waterspout, the funnel dropping from the cloud base to a ring of spray. */
export const Waterspout: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("spout");
  const r = rng(41);
  const hz = 420;
  const sway = drift * 24;
  const waves = Array.from({ length: 60 }).map(() => {
    const y = hz + 6 + Math.pow(r(), 1.4) * 190;
    return { x: r() * 820 - 20, y, w: 14 + ((y - hz) / 200) * 70, o: 0.15 + ((y - hz) / 200) * 0.3 };
  });
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="0.6" stopColor={D5} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <linearGradient id={id("funnel")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={D0} />
          <stop offset="0.6" stopColor={D1} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
        <Blur id={id("b")} sd={10} />
        <Blur id={id("b4")} sd={4} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.8} minR={0.4} color={D0} opacity={0.4} />
      {/* storm cloud base */}
      <path
        d="M0,0 L800,0 L800,120 Q760,150 700,134 Q660,170 600,148 Q560,180 500,160 Q470,190 420,170 Q370,196 330,160 Q280,180 240,150 Q180,172 140,140 Q80,160 0,130 Z"
        fill={D0}
      />
      <path d="M0,130 Q80,160 140,140 Q180,172 240,150" stroke={D2} strokeWidth={3} fill="none" opacity={0.6} />
      {/* the funnel */}
      <path
        d={`M380,150 Q470,150 470,172 Q440,260 ${416 + sway},340 Q${400 + sway},392 ${398 + sway},${hz - 6} L${380 + sway},${hz - 6} Q${384 + sway},380 ${394 + sway * 0.6},330 Q404,250 380,150 Z`}
        fill={`url(#${id("funnel")})`}
      />
      <path d={`M432,180 Q420,260 ${404 + sway},340`} stroke={D3} strokeWidth={3} fill="none" opacity={0.6} />
      {/* sea */}
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.5} dir="up" />
      {waves.map((v, i) => (
        <rect key={i} x={v.x} y={v.y} width={v.w} height={2.2} rx={1} fill={D5} opacity={v.o} />
      ))}
      {/* spray ring at the base */}
      <ellipse cx={390 + sway} cy={hz - 4} rx={90} ry={26} fill={D5} opacity={0.85} filter={`url(#${id("b4")})`} />
      <ellipse cx={390 + sway} cy={hz - 18} rx={60} ry={30} fill={D6} opacity={0.5} filter={`url(#${id("b")})`} />
      <ellipse cx={390 + sway} cy={hz + 4} rx={120} ry={10} fill={D0} opacity={0.4} filter={`url(#${id("b4")})`} />
    </svg>
  );
};

/** Horizon line of the EmptySeaDusk scene, as a fraction of its height (place the red "?" here). */
export const EMPTY_SEA_HORIZON = 372 / 620;

/** The lifeboat was never found: an empty sea at dusk, the sun half under the horizon. */
export const EmptySeaDusk: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("dusk");
  const r = rng(53);
  const hz = 372;
  const glitter = Array.from({ length: 26 }).map((_, i) => ({
    x: 400 + (r() - 0.5) * (16 + i * 9),
    y: hz + 8 + i * 9 + r() * 3,
    w: 34 + r() * 30 - i * 0.8,
  }));
  const swell = Array.from({ length: 36 }).map(() => ({ x: r() * 820 - 20, y: hz + 14 + r() * 230, w: 30 + r() * 80 }));
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D0} />
          <stop offset="0.6" stopColor={D1} />
          <stop offset="1" stopColor={D3} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D5} stopOpacity={0.95} />
          <stop offset="0.35" stopColor={D4} stopOpacity={0.55} />
          <stop offset="1" stopColor={D4} stopOpacity={0} />
        </radialGradient>
        <clipPath id={id("above")}>
          <rect width={800} height={hz} />
        </clipPath>
        <Blur id={id("b")} sd={6} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={7} maxR={3} minR={0.4} color={D0} opacity={0.35} />
      <ellipse cx={400} cy={hz} rx={420} ry={190} fill={`url(#${id("glow")})`} />
      {/* long low cloud streaks */}
      {[
        [80, 150, 380, 12],
        [380, 210, 460, 9],
        [-40, 262, 300, 7],
        [520, 300, 320, 6],
      ].map(([x, y, l, t], i) => (
        <rect key={i} x={x + drift * (20 + i * 8)} y={y} width={l} height={t + 4} rx={t / 2} fill={D0} opacity={0.85} filter={`url(#${id("b")})`} />
      ))}
      <g clipPath={`url(#${id("above")})`}>
        <circle cx={400} cy={hz + 10} r={70} fill={D6} />
      </g>
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.4} dir="up" />
      {swell.map((v, i) => (
        <rect key={i} x={v.x} y={v.y} width={v.w} height={2} fill={D4} opacity={0.25} />
      ))}
      {glitter.map((g, i) => (
        <rect key={`g${i}`} x={g.x - g.w / 2} y={g.y} width={g.w} height={2.6} rx={1} fill={D6} opacity={0.75 - i * 0.025} />
      ))}
      <rect y={hz - 1} width={800} height={2} fill={D5} opacity={0.6} />
    </svg>
  );
};
