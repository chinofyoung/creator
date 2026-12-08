import React from "react";
import { clamp01 } from "../../kit/anim";
import { JET_STAIR_HINGE, Jet727 } from "../../kit/scenes/cooper-shapes";
import { Blur, CloudBank, D0, D1, D2, D3, D4, D5, D6, FH, FigSvg, FigureScene, FW, HalftoneBands, LampBg, NightSky, RainW, useIds } from "./common";
import { CooperFigure, ForestStrip } from "./people";

// The 727, its aft airstair, and the parachutes. Generic early-70s airline livery in duotone
// (light crown, a dark cheatline through the windows, a dark tail), no names, no logos.

const FUSELAGE =
  "M312,4 Q306,-22 256,-26 L-196,-26 L-296,-15 L-306,-5 L-298,4 L-200,22 L-180,26 L238,26 Q298,24 312,4 Z";
const FIN = "M-150,-24 L-252,-166 L-300,-168 L-302,-16 Z";

/**
 * Side-view 727 (nose right, Jet727 local units: centreline y 0, nose x 312, tail x -306, belly y 26)
 * with the livery painted in duotone over the kit silhouette. lit 0..1 = how much the livery shows
 * (0 = pure night silhouette, 1 = under floodlights). lights = cabin windows, beacon and nav lights.
 * stairs 0..1 lowers the aft airstair. gear draws the undercarriage.
 */
export const Jet727Livery: React.FC<{ id: (n: string) => string; stairs?: number; lights?: boolean; gear?: boolean; lit?: number; fill?: string }> = ({
  id,
  stairs = 0,
  lights = false,
  gear = false,
  lit = 1,
  fill = D0,
}) => {
  const l = clamp01(lit);
  return (
    <g>
      <defs>
        <clipPath id={id("fus")}>
          <path d={FUSELAGE} />
        </clipPath>
        <linearGradient id={id("crown")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D6} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <radialGradient id={id("navglow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={1} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
      </defs>
      <Jet727 fill={fill} edge={D2} stairs={stairs} windows={false} gear={gear} />
      {l > 0 ? (
        <g opacity={l}>
          <g clipPath={`url(#${id("fus")})`}>
            {/* white crown, bare-metal belly */}
            <rect x={-320} y={-30} width={640} height={24} fill={`url(#${id("crown")})`} />
            <rect x={-320} y={6} width={640} height={24} fill={D3} />
            {/* cheatline through the windows */}
            <rect x={-320} y={-14} width={640} height={14} fill={D1} />
            <rect x={-320} y={-1} width={640} height={3} fill={D2} />
            {/* cockpit windows */}
            <path d="M270,-18 L292,-18 L300,-10 L270,-10 Z" fill={D0} />
            {/* doors */}
            <rect x={226} y={-20} width={14} height={34} fill="none" stroke={D2} strokeWidth={1.5} />
          </g>
          {/* dark tail with a pale band (no logo) */}
          <path d={FIN} fill={D1} />
          <path d="M-200,-96 L-226,-130 L-288,-131 L-288,-96 Z" fill={D4} opacity={0.75} />
          {/* engine nacelle highlight */}
          <path d="M-128,-28 L-210,-26 L-240,-20" stroke={D4} strokeWidth={3} fill="none" opacity={0.7} />
        </g>
      ) : null}
      {lights ? (
        <g>
          <g fill={D6} opacity={0.9}>
            {Array.from({ length: 24 }).map((_, i) => (
              <rect key={i} x={206 - i * 14} y={-11} width={6} height={7} rx={2} />
            ))}
          </g>
          {/* anti-collision beacon on the belly and the tail, nav light on the tail cone */}
          <circle cx={0} cy={28} r={16} fill={`url(#${id("navglow")})`} />
          <circle cx={-262} cy={-150} r={14} fill={`url(#${id("navglow")})`} />
          <circle cx={-306} cy={-5} r={10} fill={`url(#${id("navglow")})`} />
        </g>
      ) : null}
    </g>
  );
};

/**
 * The 727 from behind and below (centre at the tail cone, (0,0)): T-tail, the two side engine pods and
 * the centre exhaust, swept wings with dihedral, and the aft airstair hanging under the tail.
 * stairs 0..1 lowers it (foreshortened toward the viewer), lit fills the opening with cabin light.
 */
export const Jet727Rear: React.FC<{ id: (n: string) => string; stairs?: number; fill?: string; edge?: string; glow?: string; gear?: boolean }> = ({
  id,
  stairs = 1,
  fill = D0,
  edge = D2,
  glow = D6,
  gear = false,
}) => {
  const s = clamp01(stairs);
  const len = 230 * s;
  return (
    <g>
      <defs>
        <linearGradient id={id("stairglow")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={glow} stopOpacity={0.95} />
          <stop offset="1" stopColor={glow} stopOpacity={0.15} />
        </linearGradient>
      </defs>
      {/* wings: far behind, thin, rising to the tips */}
      <path d="M-40,40 L-560,-6 L-566,4 L-40,58 Z" fill={fill} />
      <path d="M40,40 L560,-6 L566,4 L40,58 Z" fill={fill} />
      {/* fuselage seen end-on, tapering to the tail cone */}
      <ellipse cx={0} cy={10} rx={74} ry={70} fill={fill} />
      <ellipse cx={0} cy={10} rx={74} ry={70} fill="none" stroke={edge} strokeWidth={3} opacity={0.6} />
      {/* fin and the T-tail */}
      <path d="M-14,-50 L-8,-262 L8,-262 L14,-50 Z" fill={fill} />
      <path d="M-200,-250 L200,-250 L196,-264 L-196,-264 Z" fill={fill} />
      <path d="M-200,-250 L-206,-258 L-196,-264 M200,-250 L206,-258 L196,-264" fill={fill} />
      {/* side engines on short pylons */}
      {[-1, 1].map((k) => (
        <g key={k}>
          <rect x={k > 0 ? 60 : -96} y={-34} width={36} height={14} fill={fill} />
          <circle cx={k * 116} cy={-28} r={34} fill={fill} />
          <circle cx={k * 116} cy={-28} r={20} fill={D1} />
          <circle cx={k * 116} cy={-28} r={8} fill={edge} />
        </g>
      ))}
      {/* centre exhaust in the tail cone */}
      <circle cx={0} cy={-6} r={24} fill={D1} />
      <circle cx={0} cy={-6} r={9} fill={edge} />
      {gear ? (
        <g fill={fill}>
          <rect x={-150} y={40} width={10} height={70} />
          <rect x={140} y={40} width={10} height={70} />
          <rect x={-164} y={104} width={38} height={26} rx={6} />
          <rect x={126} y={104} width={38} height={26} rx={6} />
        </g>
      ) : null}
      {s > 0 ? (
        <g>
          {/* the opening and the lowered stair, coming toward the viewer */}
          <path d={`M-34,58 L34,58 L30,${70} L-30,${70} Z`} fill={glow} opacity={0.5 + 0.5 * s} />
          <path d={`M-30,66 L30,66 L${44},${66 + len} L${-44},${66 + len} Z`} fill={`url(#${id("stairglow")})`} opacity={0.75} />
          <g stroke={fill} strokeWidth={5}>
            {Array.from({ length: 8 }).map((_, i) => {
              const t = (i + 1) / 9;
              const y = 66 + len * Math.pow(t, 1.15);
              const hw = 30 + 14 * t;
              return <line key={i} x1={-hw} y1={y} x2={hw} y2={y} />;
            })}
          </g>
          <path d={`M-30,66 L-44,${66 + len} M30,66 L44,${66 + len}`} stroke={fill} strokeWidth={8} />
          <path d={`M-34,${66 - 40} L-52,${66 + len - 60} M34,${66 - 40} L52,${66 + len - 60}`} stroke={fill} strokeWidth={4} opacity={0.9} />
        </g>
      ) : null}
    </g>
  );
};

export type Boeing727View = "side" | "rear" | "tarmac";

/**
 * The 727 as a duotone print. view "side" = in flight past the camera, night cloud; "rear" = the low
 * angle on the tail with the aft stair hanging open (the C.2 shot); "tarmac" = parked on a wet,
 * half-lit apron under floodlights (Seattle, Reno), livery readable. stairs 0..1, lights (windows,
 * beacons, floodlit livery), rain. x / y = aircraft centre in the 1100 x 620 box, scale its size.
 * bg "none" = aircraft only. gear defaults on for tarmac.
 */
export const Boeing727: React.FC<
  FigureScene & { view?: Boeing727View; stairs?: number; lights?: boolean; rain?: boolean; gear?: boolean; bg?: "auto" | "none"; tilt?: number }
> = ({ w, h, drift = 0, view = "side", x, y, scale, stairs = 0, lights = true, rain = true, gear, bg = "auto", tilt = 0 }) => {
  const id = useIds("lf727");
  const defs = <defs><Blur id={id("b")} sd={14} /><Blur id={id("b4")} sd={4} /><Blur id={id("b2")} sd={2} /></defs>;
  if (view === "rear") {
    const cx = x ?? 550;
    const cy = y ?? 210;
    const sc = scale ?? 0.92;
    const jet = (
      <g transform={`translate(${cx},${cy}) scale(${sc}) rotate(${tilt})`}>
        <Jet727Rear id={id} stairs={stairs} gear={gear} />
      </g>
    );
    if (bg === "none") return <FigSvg w={w} h={h}>{defs}{jet}</FigSvg>;
    return (
      <FigSvg w={w} h={h}>
        {defs}
        <NightSky id={id} top={D1} mid={D3} bottom={D2} />
        <ellipse cx={cx} cy={cy + 40} rx={460} ry={170} fill={D4} opacity={0.55} filter={`url(#${id("b")})`} />
        <CloudBank id={id("b")} seed={711} y={70} dx={drift * 120} fill={D2} opacity={0.55} />
        <CloudBank id={id("b")} seed={712} y={590} dx={-drift * 160} fill={D1} opacity={0.95} />
        {jet}
        {/* light spilling down out of the open stair */}
        {stairs > 0 ? <ellipse cx={cx} cy={cy + 66 * sc + 230 * sc * stairs} rx={90} ry={40} fill={D6} opacity={0.25 * stairs} filter={`url(#${id("b")})`} /> : null}
        {rain ? (
          <g transform={`translate(${-drift * 40},0)`}>
            <RainW seed={713} n={170} opacity={0.36} slant={0.55} drift={drift} len={1.3} />
          </g>
        ) : null}
      </FigSvg>
    );
  }
  if (view === "tarmac") {
    const hz = 380;
    const cx = x ?? 560;
    const cy = y ?? hz - 74 * 1.25 + 10 + 60;
    const sc = scale ?? 1.25;
    const jet = (
      <g transform={`translate(${cx},${cy}) scale(${sc})`}>
        <Jet727Livery id={id} stairs={stairs} lights={lights} gear={gear ?? true} lit={lights ? 1 : 0.6} />
      </g>
    );
    if (bg === "none") return <FigSvg w={w} h={h}>{defs}{jet}</FigSvg>;
    return (
      <FigSvg w={w} h={h}>
        {defs}
        <defs>
          <radialGradient id={id("flood")} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={D6} stopOpacity={0.95} />
            <stop offset="0.5" stopColor={D5} stopOpacity={0.4} />
            <stop offset="1" stopColor={D5} stopOpacity={0} />
          </radialGradient>
          <linearGradient id={id("tar")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={D3} />
            <stop offset="1" stopColor={D0} />
          </linearGradient>
        </defs>
        <NightSky id={id} top={D0} mid={D1} bottom={D2} h={hz} />
        {/* floodlight masts and their pools */}
        {[170, 960].map((mx) => (
          <g key={mx}>
            <rect x={mx - 3} y={110} width={6} height={hz - 110} fill={D0} />
            <rect x={mx - 26} y={100} width={52} height={12} fill={D0} />
            <circle cx={mx} cy={112} r={40} fill={`url(#${id("flood")})`} />
          </g>
        ))}
        <ellipse cx={cx} cy={hz - 40} rx={520} ry={170} fill={`url(#${id("flood")})`} opacity={0.7} />
        {/* the far terminal, a few lit windows */}
        <rect x={0} y={hz - 30} width={FW} height={30} fill={D1} />
        <g fill={D5} opacity={0.5}>
          {Array.from({ length: 22 }).map((_, i) => (i % 3 === 1 ? null : <rect key={i} x={24 + i * 50} y={hz - 22} width={16} height={6} />))}
        </g>
        <rect y={hz} width={FW} height={FH - hz} fill={`url(#${id("tar")})`} />
        <HalftoneBands id={id("tarht")} x={0} y={hz} w={FW} h={FH - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
        {/* wet reflections */}
        <g opacity={0.4} filter={`url(#${id("b4")})`}>
          <ellipse cx={cx} cy={hz + 130 + drift * 6} rx={300 * (sc / 1.25)} ry={14} fill={D5} />
          <rect x={cx - 380 * (sc / 1.25)} y={hz + 70} width={760 * (sc / 1.25)} height={8} fill={D0} />
          {[170, 960].map((mx) => (
            <rect key={mx} x={mx - 6} y={hz + 10} width={12} height={150 + drift * 10} fill={D5} opacity={0.6} />
          ))}
        </g>
        <path d={`M0,${hz + 170} L${FW},${hz + 150}`} stroke={D4} strokeWidth={3} strokeDasharray="44 30" opacity={0.5} />
        {jet}
        {rain ? <RainW seed={721} n={110} opacity={0.24} slant={0.15} drift={drift} /> : null}
      </FigSvg>
    );
  }
  // side, in flight
  const cx = x ?? 590;
  const cy = y ?? 300;
  const sc = scale ?? 1.35;
  const jet = (
    <g transform={`translate(${cx},${cy}) scale(${sc}) rotate(${-3 + tilt})`}>
      <Jet727Livery id={id} stairs={stairs} lights={lights} gear={gear ?? false} lit={0.28} />
    </g>
  );
  if (bg === "none") return <FigSvg w={w} h={h}>{defs}{jet}</FigSvg>;
  return (
    <FigSvg w={w} h={h}>
      {defs}
      <NightSky id={id} />
      <ellipse cx={cx - 20} cy={cy + 10} rx={540} ry={140} fill={D4} opacity={0.7} filter={`url(#${id("b")})`} />
      <ellipse cx={cx - 60} cy={cy + 10} rx={300} ry={64} fill={D5} opacity={0.45} filter={`url(#${id("b")})`} />
      <CloudBank id={id("b4")} seed={731} y={540} dx={-drift * 120} fill={D1} />
      <path d="M0,580 Q300,548 550,574 Q820,600 1100,566 L1100,620 L0,620 Z" fill={D0} />
      {jet}
      {rain ? <RainW seed={732} n={150} opacity={0.32} slant={0.35} drift={drift} /> : null}
    </FigSvg>
  );
};

/**
 * Close on the 727's tail cone in flight, the aft airstair hanging open and lit, forest far below in
 * the rain. open 0..1 lowers the stair; wind 0..1 bends the rain flat and adds streaks; figure puts
 * Cooper (faceless, small) on the stair; vane 0..1 swings the Cooper vane (the hinged paddle) down
 * under the tail so it locks the stair (the 3.9 diagram). drift 0..1 moves rain and mist.
 */
export const AftStairs: React.FC<FigureScene & { open?: number; wind?: number; figure?: boolean; vane?: number; forest?: boolean }> = ({
  w,
  h,
  drift = 0,
  open = 1,
  wind = 0.6,
  figure = false,
  vane = 0,
  forest = true,
  x = 900,
  y = 150,
  scale = 2.9,
}) => {
  const id = useIds("lfaft");
  const o = clamp01(open);
  const wd = clamp01(wind);
  const [hx, hy] = JET_STAIR_HINGE;
  const ang = 34 * o;
  // stair foot in world units, for the figure
  const a = (ang * Math.PI) / 180;
  const k = 0.55;
  const fx = x + scale * (hx - 118 * k * Math.cos(a));
  const fy = y + scale * (hy + 118 * k * Math.sin(a));
  const v = clamp01(vane);
  // Cooper vane: a small paddle hinged under the tail, just aft of the stair
  const vx = x + scale * (hx - 100);
  const vy = y + scale * 6;
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={14} />
        <Blur id={id("b4")} sd={4} />
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.75} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
      </defs>
      <NightSky id={id} top={D1} mid={D3} bottom={D2} />
      {forest ? (
        <>
          <ForestStrip seed={741} y={500} fill={D2} hMin={30} hMax={60} gap={18} dx={-drift * 30} />
          <ellipse cx={550 - drift * 60} cy={500} rx={700} ry={40} fill={D4} opacity={0.5} filter={`url(#${id("b")})`} />
          <ForestStrip seed={742} y={580} fill={D0} hMin={60} hMax={120} gap={26} dx={-drift * 70} />
        </>
      ) : (
        <CloudBank id={id("b")} seed={743} y={560} dx={-drift * 120} fill={D1} />
      )}
      {/* cloud scud racing past */}
      <CloudBank id={id("b")} seed={744} y={90} dx={-drift * 300 - 100} fill={D2} opacity={0.5} ry={30} />
      {/* light from the opening */}
      <ellipse cx={x + scale * (hx - 60)} cy={y + scale * 50} rx={260} ry={160} fill={`url(#${id("glow")})`} opacity={o} />
      <g transform={`translate(${x},${y}) scale(${scale})`}>
        <Jet727 fill={D0} edge={D2} stairs={o} />
      </g>
      {v > 0 ? (
        <g>
          <g transform={`rotate(${-80 + 80 * v} ${vx} ${vy})`}>
            <path d={`M${vx - 4},${vy} L${vx + 4},${vy} L${vx + 8},${vy + 70} Q${vx},${vy + 80} ${vx - 8},${vy + 70} Z`} fill={D0} stroke={D5} strokeWidth={2} />
          </g>
          {/* airflow arrows holding it */}
          <g stroke={D5} strokeWidth={3} fill="none" opacity={0.6 * v}>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${vx + 220},${vy + 20 + i * 26} L${vx + 40},${vy + 20 + i * 26} M${vx + 56},${vy + 10 + i * 26} L${vx + 40},${vy + 20 + i * 26} L${vx + 56},${vy + 30 + i * 26}`} />
            ))}
          </g>
        </g>
      ) : null}
      {figure && o > 0.9 ? <CooperFigure pose="stairs" x={fx + 40} y={fy - 14} scale={0.4} /> : null}
      {/* wind: long streaks, rain bent flat */}
      <g opacity={wd}>
        <g stroke={D5} strokeWidth={1.4} opacity={0.35}>
          {Array.from({ length: 22 }).map((_, i) => {
            const yy = (i * 53) % 600 + 10;
            const xx = ((i * 211 - drift * 2400) % 1500 + 1500) % 1500 - 200;
            return <line key={i} x1={xx} y1={yy} x2={xx + 160 + (i % 4) * 40} y2={yy - 6} />;
          })}
        </g>
      </g>
      <RainW seed={745} n={170} opacity={0.36} slant={0.35 + 1.4 * wd} drift={drift} len={1 + wd * 0.6} />
    </FigSvg>
  );
};

/**
 * The parachutes. open 0 (or packed) = a back pack and a chest reserve laid on an evidence table under
 * the lamp (harness straps, ripcord D-ring); open > 0 = a round military canopy in the night sky,
 * inflating as open goes to 1. No figure under it unless figure is set (it never shows a face).
 */
export const Parachute: React.FC<FigureScene & { open?: number; packed?: boolean; count?: number; figure?: boolean }> = ({
  w,
  h,
  drift = 0,
  open = 0,
  packed,
  count = 2,
  figure = false,
  x = 550,
  y,
  scale = 1,
}) => {
  const id = useIds("lfchute");
  const o = packed ? 0 : clamp01(open);
  if (o <= 0) {
    const yy = y ?? 520;
    const xs = count <= 1 ? [0] : count === 2 ? [-150, 150] : count === 3 ? [-260, 0, 260] : [-330, -110, 110, 330];
    return (
      <FigSvg w={w} h={h}>
        <defs>
          <Blur id={id("b")} sd={10} />
        </defs>
        <LampBg id={id} cx={0.5} cy={0.3} r={0.75} hi={D5} />
        <rect x={0} y={yy - 10} width={FW} height={FH - yy + 10} fill={D2} />
        <HalftoneBands id={id("tht")} x={0} y={yy - 10} w={FW} h={FH - yy + 10} bands={4} maxR={2.6} minR={1} color={D0} opacity={0.5} dir="up" />
        <ellipse cx={x} cy={yy + 20} rx={520 * scale} ry={30} fill={D0} opacity={0.45} filter={`url(#${id("b")})`} />
        {xs.map((dx, i) => {
          const reserve = i % 2 === 1;
          return (
            <g key={i} transform={`translate(${x + dx * scale},${yy + 10}) scale(${scale * (reserve ? 1.05 : 1.45)})`}>
              {reserve ? <ChestReserve /> : <BackPack />}
            </g>
          );
        })}
      </FigSvg>
    );
  }
  const cy = y ?? 200;
  const infl = o;
  const R = 230 * scale;
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={14} />
      </defs>
      <NightSky id={id} top={D0} mid={D2} bottom={D1} />
      <CloudBank id={id("b")} seed={751} y={120} dx={drift * 90} fill={D3} opacity={0.45} />
      <CloudBank id={id("b")} seed={752} y={590} dx={-drift * 120} fill={D1} />
      <g transform={`translate(${x},${cy + drift * 30})`}>
        <Canopy r={R} inflate={infl} />
        {figure ? <CooperFigure pose="jump" x={-10} y={R * 1.55 + 40} scale={0.22 * scale} chute={false} waistBag /> : null}
      </g>
      <RainW seed={753} n={120} opacity={0.28} slant={0.25} drift={drift} />
    </FigSvg>
  );
};

/** Round canopy centred at (0,0) (the apex is at -r*0.55), lines converging at (0, r*1.55). inflate 0..1. */
export const Canopy: React.FC<{ r: number; inflate?: number; fill?: string; seam?: string }> = ({ r, inflate = 1, fill = D4, seam = D2 }) => {
  const k = clamp01(inflate);
  const wid = r * (0.18 + 0.82 * k);
  const top = -r * (0.25 + 0.3 * k);
  const skirt = r * 0.12;
  const gores = 12;
  const confl = r * 1.55;
  return (
    <g>
      <path d={`M${-wid},${skirt} Q${-wid},${top} 0,${top} Q${wid},${top} ${wid},${skirt} Q${wid * 0.6},${skirt - r * 0.08} 0,${skirt + 6} Q${-wid * 0.6},${skirt - r * 0.08} ${-wid},${skirt} Z`} fill={fill} />
      <g stroke={seam} strokeWidth={2} fill="none" opacity={0.8}>
        {Array.from({ length: gores - 1 }).map((_, i) => {
          const t = (i + 1) / gores;
          const gx = -wid + 2 * wid * t;
          return <path key={i} d={`M${gx},${skirt - Math.abs(gx) * 0.02} Q${gx * 0.8},${top * 0.9} 0,${top}`} />;
        })}
      </g>
      {/* vent and the suspension lines */}
      <circle cx={0} cy={top + 4} r={6} fill={seam} />
      <g stroke={D1} strokeWidth={1.4} opacity={0.75}>
        {Array.from({ length: gores + 1 }).map((_, i) => {
          const gx = -wid + (2 * wid * i) / gores;
          return <line key={i} x1={gx} y1={skirt} x2={0} y2={confl} />;
        })}
      </g>
    </g>
  );
};

/**
 * Military-style back pack lying flat, seen from above: square container with its closing flaps and
 * pins, the ripcord housing curving to a D-ring, and the harness straps looping out to the sides.
 * Foot at (0,0), about 170 x 200 plus straps.
 */
export const BackPack: React.FC<{ fill?: string; edge?: string; ring?: string }> = ({ fill = D1, edge = D3, ring = D5 }) => (
  <g>
    {/* harness: shoulder loops and leg straps spilling out */}
    <g stroke={fill} strokeWidth={12} fill="none" strokeLinecap="round">
      <path d="M-60,-190 Q-120,-230 -150,-160 Q-170,-90 -100,-60" />
      <path d="M60,-190 Q120,-230 150,-160 Q170,-90 100,-60" />
      <path d="M-50,0 Q-80,40 -150,30 M50,0 Q80,40 150,30" />
    </g>
    <g fill={edge}>
      <rect x={-112} y={-72} width={20} height={14} rx={3} />
      <rect x={92} y={-72} width={20} height={14} rx={3} />
    </g>
    <rect x={-85} y={-200} width={170} height={200} rx={16} fill={fill} />
    {/* flaps: four panels meeting in a cross, closing pins along the seam */}
    <path d="M-85,-100 L85,-100 M0,-200 L0,0" stroke={edge} strokeWidth={3} opacity={0.8} />
    <path d="M-70,-186 L-10,-112 M70,-186 L10,-112 M-70,-14 L-10,-88 M70,-14 L10,-88" stroke={edge} strokeWidth={2} opacity={0.45} />
    {[-150, -100, -50].map((y) => (
      <rect key={y} x={-5} y={y - 5} width={10} height={10} rx={2} fill={ring} />
    ))}
    {/* ripcord housing and the D-ring */}
    <path d="M0,-150 Q60,-170 96,-130 Q118,-100 108,-70" stroke={edge} strokeWidth={6} fill="none" />
    <path d="M100,-74 L120,-74 Q134,-60 120,-46 L100,-46 Z" stroke={ring} strokeWidth={5} fill="none" />
  </g>
);

/** Chest-mounted reserve: a flat rectangular pack with a carry handle, foot at (0,0), about 150 x 90. */
export const ChestReserve: React.FC<{ fill?: string; edge?: string }> = ({ fill = D1, edge = D3 }) => (
  <g>
    <rect x={-75} y={-90} width={150} height={90} rx={14} fill={fill} />
    <path d="M-75,-46 L75,-46" stroke={edge} strokeWidth={3} />
    <rect x={-20} y={-60} width={40} height={10} rx={4} fill={edge} />
    <rect x={-90} y={-70} width={16} height={22} rx={4} fill={edge} />
    <rect x={74} y={-70} width={16} height={22} rx={4} fill={edge} />
  </g>
);

