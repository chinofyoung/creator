import React from "react";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

const CLOCK = { x: 400, y: 190, r: 92 };

/** The wall clock face in KeepersKitchen, as fractions of the 800 x 620 box (for a MarkerCircle). */
export const KITCHEN_CLOCK = { x: CLOCK.x / 800, y: CLOCK.y / 620, r: CLOCK.r / 800 };

/**
 * Beat 6: the keepers' kitchen. A big stopped wall clock over a bare table, an upright chair,
 * and a cold range with its door shut. Nothing on the table; no figures.
 * hour/minute set the stopped hands (default 8 and 45, the hands only, no claim about the real time).
 */
export const KeepersKitchen: React.FC<SceneProps & { hour?: number; minute?: number }> = ({ w, h, hour = 8, minute = 45 }) => {
  const id = useIds("flkitchen");
  const ma = (minute / 60) * 360;
  const ha = ((hour % 12) / 12) * 360 + (minute / 60) * 30;
  const hand = (a: number, len: number) => {
    const rad = ((a - 90) * Math.PI) / 180;
    return `M${CLOCK.x},${CLOCK.y} L${CLOCK.x + Math.cos(rad) * len},${CLOCK.y + Math.sin(rad) * len}`;
  };
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("wall")} cx="0.5" cy="0.3" r="0.75">
          <stop offset="0" stopColor={D5} />
          <stop offset="0.6" stopColor={D3} />
          <stop offset="1" stopColor={D1} />
        </radialGradient>
        <linearGradient id={id("floor")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <Blur id={id("b")} sd={6} />
      </defs>
      <rect width={800} height={460} fill={`url(#${id("wall")})`} />
      <HalftoneBands id={id("wht")} x={0} y={0} w={800} h={460} bands={6} maxR={2.4} minR={0.5} color={D0} opacity={0.3} dir="up" />
      {/* tongue-and-groove dado */}
      <rect y={330} width={800} height={130} fill={D2} />
      <g stroke={D1} strokeWidth={2}>
        {Array.from({ length: 27 }).map((_, i) => (
          <line key={i} x1={i * 30 + 6} y1={334} x2={i * 30 + 6} y2={460} />
        ))}
      </g>
      <rect y={324} width={800} height={10} fill={D1} />
      <rect y={460} width={800} height={160} fill={`url(#${id("floor")})`} />
      {/* range at left: cold, door shut, flue up the wall */}
      <g fill={D0}>
        <rect x={34} y={0} width={34} height={300} />
        <rect x={10} y={296} width={150} height={20} />
        <rect x={20} y={316} width={130} height={170} />
      </g>
      <rect x={40} y={340} width={90} height={60} fill={D1} />
      <rect x={52} y={420} width={66} height={44} fill={D1} />
      <circle cx={112} cy={370} r={4} fill={D3} />
      {/* clock: case, pendulum box, face, stopped hands */}
      <rect x={CLOCK.x - 18} y={CLOCK.y + CLOCK.r - 6} width={36} height={60} fill={D0} />
      <circle cx={CLOCK.x + 3} cy={CLOCK.y + 4} r={CLOCK.r + 16} fill={D0} opacity={0.35} filter={`url(#${id("b")})`} />
      <circle cx={CLOCK.x} cy={CLOCK.y} r={CLOCK.r + 14} fill={D0} />
      <circle cx={CLOCK.x} cy={CLOCK.y} r={CLOCK.r} fill={D6} />
      <g stroke={D0} strokeLinecap="round">
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const r0 = i % 3 === 0 ? CLOCK.r - 24 : CLOCK.r - 16;
          return (
            <line
              key={i}
              x1={CLOCK.x + Math.cos(a) * r0}
              y1={CLOCK.y + Math.sin(a) * r0}
              x2={CLOCK.x + Math.cos(a) * (CLOCK.r - 6)}
              y2={CLOCK.y + Math.sin(a) * (CLOCK.r - 6)}
              strokeWidth={i % 3 === 0 ? 7 : 4}
            />
          );
        })}
        <path d={hand(ha, CLOCK.r * 0.5)} strokeWidth={10} />
        <path d={hand(ma, CLOCK.r * 0.78)} strokeWidth={6} />
      </g>
      <circle cx={CLOCK.x} cy={CLOCK.y} r={7} fill={D0} />
      {/* bare table */}
      <g fill={D0}>
        <rect x={250} y={392} width={330} height={18} />
        <rect x={262} y={410} width={14} height={120} />
        <rect x={554} y={410} width={14} height={120} />
        <rect x={300} y={410} width={10} height={100} opacity={0.7} />
        <rect x={520} y={410} width={10} height={100} opacity={0.7} />
      </g>
      {/* one upright chair, tucked in at right */}
      <g fill={D0}>
        <rect x={604} y={300} width={12} height={232} />
        <rect x={604} y={300} width={70} height={12} />
        <rect x={604} y={334} width={70} height={8} />
        <rect x={596} y={418} width={98} height={12} />
        <rect x={680} y={430} width={12} height={102} />
      </g>
      {/* shelf with two lamps / tins, right wall */}
      <rect x={640} y={150} width={140} height={10} fill={D0} />
      <rect x={660} y={110} width={26} height={40} fill={D1} />
      <rect x={710} y={120} width={40} height={30} fill={D1} />
    </svg>
  );
};

/** Hook peg anchors in CoatHooks, as fractions of the 800 x 620 box, left to right. */
const HOOK_X = [230, 400, 570];
const HOOK_Y = 170;
export const COAT_HOOKS = HOOK_X.map((x) => ({ x: x / 800, y: HOOK_Y / 620 }));
/** Centre of a hanging coat body on hook i, as fractions (for the red circle round the left-behind coat). */
export const coatCentre = (i: number) => ({ x: HOOK_X[i] / 800, y: (HOOK_Y + 220) / 620, rx: 110 / 800, ry: 200 / 620 });

/** A long oilskin coat hanging from a peg at (x, y). */
const Oilskin: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <path
      d={`M${x - 14},${y + 6} Q${x},${y - 4} ${x + 14},${y + 6} L${x + 46},${y + 26} L${x + 66},${y + 56} L${x + 86},${y + 230} L${x + 66},${y + 236} L${x + 58},${y + 120} L${x + 74},${y + 380} L${x - 74},${y + 380} L${x - 58},${y + 120} L${x - 66},${y + 236} L${x - 86},${y + 230} L${x - 66},${y + 56} L${x - 46},${y + 26} Z`}
      fill={D0}
    />
    {/* collar, front opening, buttons, gloss */}
    <path d={`M${x - 26},${y + 18} L${x},${y + 70} L${x + 26},${y + 18}`} stroke={D2} strokeWidth={4} fill="none" />
    <path d={`M${x},${y + 70} L${x + 4},${y + 378}`} stroke={D2} strokeWidth={3} />
    {[120, 180, 240, 300].map((dy) => (
      <circle key={dy} cx={x - 14} cy={y + dy} r={5} fill={D3} />
    ))}
    <path d={`M${x - 44},${y + 90} Q${x - 52},${y + 220} ${x - 46},${y + 360}`} stroke={D4} strokeWidth={6} fill="none" opacity={0.45} strokeLinecap="round" />
    <path d={`M${x + 34},${y + 110} Q${x + 40},${y + 220} ${x + 36},${y + 340}`} stroke={D4} strokeWidth={4} fill="none" opacity={0.3} strokeLinecap="round" />
  </g>
);

/**
 * Beat 7: three coat hooks on a board. `coats` (0..3) hang from the right: with coats=1 the
 * left two hooks are bare and one oilskin hangs on the right hook (index 2).
 */
export const CoatHooks: React.FC<SceneProps & { coats?: number }> = ({ w, h, coats = 1 }) => {
  const id = useIds("flhooks");
  const n = Math.max(0, Math.min(3, Math.round(coats)));
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("wall")} cx="0.5" cy="0.35" r="0.8">
          <stop offset="0" stopColor={D6} />
          <stop offset="0.55" stopColor={D4} />
          <stop offset="1" stopColor={D2} />
        </radialGradient>
        <Blur id={id("b")} sd={7} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("wall")})`} />
      <HalftoneBands id={id("wht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.4} color={D0} opacity={0.28} dir="up" />
      {/* whitewashed stone courses */}
      <g stroke={D3} strokeWidth={2} opacity={0.5}>
        {[70, 250, 330, 410, 490, 570].map((y) => (
          <line key={y} x1={0} y1={y} x2={800} y2={y} />
        ))}
      </g>
      {/* the hook board */}
      <rect x={110} y={140} width={580} height={56} fill={D1} />
      <rect x={110} y={140} width={580} height={8} fill={D3} />
      <circle cx={130} cy={168} r={6} fill={D0} />
      <circle cx={670} cy={168} r={6} fill={D0} />
      {HOOK_X.map((x, i) => {
        const has = i >= 3 - n;
        return (
          <g key={x}>
            {/* shadow + iron double hook */}
            {!has ? <path d={`M${x + 8},${HOOK_Y + 8} l0,52 q0,26 26,22`} stroke={D0} strokeWidth={10} fill="none" opacity={0.25} filter={`url(#${id("b")})`} /> : null}
            <circle cx={x} cy={HOOK_Y} r={13} fill={D0} />
            <path d={`M${x},${HOOK_Y} l0,52 q0,26 26,22 M${x},${HOOK_Y + 14} q-10,-34 -24,-30`} stroke={D0} strokeWidth={9} fill="none" strokeLinecap="round" />
            {has ? <Oilskin x={x} y={HOOK_Y + 30} /> : null}
          </g>
        );
      })}
      {/* floor line */}
      <rect y={580} width={800} height={40} fill={D1} />
    </svg>
  );
};
