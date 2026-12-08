import React from "react";
import { clamp01, easeInOutCubic } from "../anim";
import { D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { StaticNoise } from "./intrusion-shapes";

/** SwitchRack's big lever pivot (fractions of the 800 x 620 box). */
export const SWITCH_PIVOT = { x: 400 / 800, y: 410 / 620 };

/** Round panel meter with a needle at fraction v (0 left .. 1 right), centred on (x,y). */
const Meter: React.FC<{ x: number; y: number; v: number }> = ({ x, y, v }) => {
  const a = (-130 + v * 80) * (Math.PI / 180);
  return (
    <g>
      <rect x={x - 34} y={y - 30} width={68} height={52} rx={6} fill={D1} />
      <path d={`M${x - 26},${y + 12} A30,30 0 0 1 ${x + 26},${y + 12} Z`} fill={D5} />
      <line x1={x} y1={y + 12} x2={x + Math.cos(a) * 28} y2={y + 12 + Math.sin(a) * 28} stroke={D0} strokeWidth={2.5} strokeLinecap="round" />
    </g>
  );
};

/**
 * Beat 5: a control-room equipment rack: a small monitor on top, a row of panel meters, a big
 * frequency-change lever on a plate with two indicator lamps, patch jacks with drooping cords below.
 * flip 0..1 throws the lever from left to right; the left lamp goes dark, the right lamp lights,
 * and the monitor's snow clears to a calm picture. drift 0..1 re-rolls the snow and nudges the meters.
 */
export const SwitchRack: React.FC<SceneProps & { flip?: number }> = ({ w, h, drift = 0, flip = 0 }) => {
  const id = useIds("intrack");
  const f = easeInOutCubic(clamp01(flip));
  const px = SWITCH_PIVOT.x * 800;
  const py = SWITCH_PIVOT.y * 620;
  const lever = -48 + 96 * f; // degrees from vertical
  const la = (lever * Math.PI) / 180;
  const tip = { x: px + Math.sin(la) * 120, y: py - Math.cos(la) * 120 };
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("wall")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <clipPath id={id("mon")}>
          <rect x={300} y={70} width={200} height={112} rx={10} />
        </clipPath>
      </defs>
      <rect width={800} height={620} fill={`url(#${id("wall")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.4} />
      {/* neighbouring racks, darker and out of the light */}
      <g fill={D0} opacity={0.7}>
        <rect x={20} y={30} width={170} height={600} />
        <rect x={610} y={30} width={170} height={600} />
      </g>
      <g fill={D2} opacity={0.5}>
        {[80, 150, 220, 290, 360, 430, 500].map((y) => (
          <g key={y}>
            <rect x={34} y={y} width={142} height={40} />
            <rect x={624} y={y} width={142} height={40} />
          </g>
        ))}
      </g>
      {/* the rack frame */}
      <rect x={230} y={30} width={340} height={600} fill={D0} />
      <g fill={D2}>
        {Array.from({ length: 28 }).map((_, i) => (
          <g key={i}>
            <rect x={240} y={44 + i * 21} width={6} height={6} />
            <rect x={554} y={44 + i * 21} width={6} height={6} />
          </g>
        ))}
      </g>
      {/* monitor */}
      <rect x={288} y={58} width={224} height={136} rx={14} fill={D1} />
      <g clipPath={`url(#${id("mon")})`}>
        <rect x={300} y={70} width={200} height={112} fill={D3} />
        <rect x={300} y={140} width={200} height={42} fill={D2} />
        <g opacity={1 - f}>
          <StaticNoise x={300} y={70} w={200} h={112} seed={871 + Math.floor(drift * 24)} />
        </g>
      </g>
      <rect x={300} y={70} width={200} height={112} rx={10} fill="none" stroke={D0} strokeWidth={4} />
      {/* meters */}
      <rect x={254} y={214} width={292} height={78} fill={D2} />
      {[0, 1, 2].map((i) => (
        <Meter key={i} x={306 + i * 94} y={256} v={0.3 + 0.4 * Math.abs(Math.sin(drift * 9 + i * 1.7)) * (i === 1 ? 1 - f * 0.6 : 1)} />
      ))}
      {/* switch plate, two lamps, the big lever */}
      <rect x={254} y={306} width={292} height={168} fill={D3} />
      <rect x={254} y={306} width={292} height={168} fill="none" stroke={D0} strokeWidth={4} />
      <g stroke={D0} strokeWidth={4} strokeLinecap="round">
        <line x1={px - 96} y1={py - 82} x2={px - 80} y2={py - 68} />
        <line x1={px + 96} y1={py - 82} x2={px + 80} y2={py - 68} />
      </g>
      <circle cx={px - 106} cy={py - 2} r={14} fill={D0} />
      <circle cx={px + 106} cy={py - 2} r={14} fill={D0} />
      <circle cx={px - 106} cy={py - 2} r={10} fill={D6} opacity={1 - f} />
      <circle cx={px + 106} cy={py - 2} r={10} fill={D6} opacity={f} />
      <rect x={px - 50} y={py - 22} width={100} height={44} rx={8} fill={D1} />
      <line x1={px} y1={py} x2={tip.x} y2={tip.y} stroke={D0} strokeWidth={22} strokeLinecap="round" />
      <line x1={px} y1={py} x2={tip.x} y2={tip.y} stroke={D4} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      <circle cx={tip.x} cy={tip.y} r={22} fill={D0} />
      <circle cx={tip.x - 6} cy={tip.y - 6} r={6} fill={D4} opacity={0.7} />
      <circle cx={px} cy={py} r={18} fill={D0} />
      {/* patch bay and cords */}
      <rect x={254} y={490} width={292} height={90} fill={D2} />
      <g fill={D0}>
        {Array.from({ length: 24 }).map((_, i) => (
          <circle key={i} cx={274 + (i % 12) * 23} cy={512 + Math.floor(i / 12) * 34} r={5} />
        ))}
      </g>
      <g stroke={D0} strokeWidth={5} fill="none" strokeLinecap="round">
        <path d="M297,512 Q330,600 412,546" />
        <path d="M366,512 Q420,610 504,512" />
        <path d="M458,546 Q470,620 530,600" />
      </g>
    </svg>
  );
};
