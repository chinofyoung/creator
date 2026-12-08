import React from "react";
import { rng } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { ElectraPlan, Floatplane, SwellLines } from "./earhart-shapes";

/**
 * Beat 1 hook: the twin-engine Electra in plan view, small and high against a pale overcast sky,
 * open ocean to the horizon below and nothing else in sight. drift 0..1 moves the plane and swell.
 */
export const ElectraOverSea: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("eaover");
  const hz = 420;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="0.55" stopColor={D4} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <Blur id={id("b")} sd={14} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.8} minR={0.4} color={D0} opacity={0.38} />
      <g fill={D5} opacity={0.6} filter={`url(#${id("b")})`}>
        <ellipse cx={170 + drift * 40} cy={330} rx={260} ry={30} />
        <ellipse cx={640 + drift * 30} cy={370} rx={240} ry={22} />
      </g>
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
      <rect y={hz} width={800} height={4} fill={D5} opacity={0.5} />
      <HalftoneBands id={id("sht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.8} minR={0.6} color={D0} opacity={0.45} dir="up" />
      <SwellLines seed={701} y0={hz + 4} y1={620} dx={drift * 40} color={D4} />
      {/* the Electra, banking a touch, seen from below, climbing away across the sky */}
      <g transform={`translate(${420 + drift * 40},${210 - drift * 20}) rotate(18) scale(0.6)`}>
        <ElectraPlan fill={D0} prop={D1} />
      </g>
    </svg>
  );
};

/** Where Howland sits in HowlandSpeck (fractions of the 800 x 620 box): centre and a ring radius. */
export const HOWLAND_POINT = { x: 520 / 800, y: 300 / 620, r: 40 / 800 };

/**
 * Beat 4: straight down on the open Pacific. Swell and cloud shadows everywhere, and one tiny flat
 * island with a pale reef ring, small enough to miss. drift 0..1 slides the cloud shadows and swell.
 */
export const HowlandSpeck: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("eahowl");
  const cx = HOWLAND_POINT.x * 800;
  const cy = HOWLAND_POINT.y * 620;
  const r = rng(711);
  const clouds = Array.from({ length: 9 }).map(() => ({ x: r() * 900 - 50, y: r() * 680 - 30, rx: 50 + r() * 80, ry: 26 + r() * 40 }));
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("sea")} cx="0.55" cy="0.45" r="0.75">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D1} />
        </radialGradient>
        <Blur id={id("b")} sd={16} />
        <Blur id={id("b3")} sd={3} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={1} color={D0} opacity={0.4} />
      <SwellLines seed={712} y0={0} y1={620} n={120} dx={drift * 30} color={D4} persp={false} />
      {/* cloud shadows drifting over the water */}
      <g fill={D0} opacity={0.35} filter={`url(#${id("b")})`}>
        {clouds.map((c, i) => (
          <ellipse key={i} cx={c.x + drift * 50} cy={c.y} rx={c.rx} ry={c.ry} />
        ))}
      </g>
      {/* the island: pale shallows, surf ring, flat sandy oval */}
      <ellipse cx={cx} cy={cy} rx={30} ry={46} fill={D4} opacity={0.65} filter={`url(#${id("b3")})`} transform={`rotate(-8 ${cx} ${cy})`} />
      <ellipse cx={cx} cy={cy} rx={17} ry={32} fill="none" stroke={D6} strokeWidth={4} opacity={0.9} transform={`rotate(-8 ${cx} ${cy})`} />
      <ellipse cx={cx} cy={cy} rx={12} ry={26} fill={D6} transform={`rotate(-8 ${cx} ${cy})`} />
      <ellipse cx={cx + 2} cy={cy - 4} rx={5} ry={13} fill={D5} transform={`rotate(-8 ${cx} ${cy})`} />
    </svg>
  );
};

/**
 * Beat 8: a Navy scout floatplane, small and low over an empty grey swell under a hazy sun,
 * nothing on the water. drift 0..1 flies the plane across and slides the swell.
 */
export const SearchPlaneSea: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("easearch");
  const hz = 330;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D5} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="0.5" stopColor={D2} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <radialGradient id={id("sun")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={6} maxR={2.6} minR={0.4} color={D0} opacity={0.3} />
      <circle cx={600} cy={120} r={140} fill={`url(#${id("sun")})`} />
      <rect x={-40} y={hz - 50} width={880} height={36} rx={18} fill={D5} opacity={0.5} filter={`url(#${id("b")})`} />
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("sht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.8} minR={0.6} color={D0} opacity={0.45} dir="up" />
      {/* sun glitter path on the water */}
      <path d={`M560,${hz} L640,${hz} L760,620 L440,620 Z`} fill={D5} opacity={0.18} />
      <SwellLines seed={721} y0={hz + 4} y1={620} n={90} dx={drift * 40} color={D5} />
      {/* the floatplane and its faint shadow on the sea */}
      <ellipse cx={280 + drift * 120} cy={470} rx={70} ry={7} fill={D0} opacity={0.3} filter={`url(#${id("b")})`} />
      <g transform={`translate(${280 + drift * 120},210) rotate(-3) scale(1.15)`}>
        <Floatplane fill={D0} />
      </g>
    </svg>
  );
};
