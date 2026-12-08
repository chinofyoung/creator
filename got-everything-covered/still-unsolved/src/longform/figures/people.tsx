import React from "react";
import { INK, PHOTO, rng } from "../../kit/inks";
import { TYPE } from "../../kit/fonts";
import { clamp01, useSvgId } from "../../kit/anim";
import { Fibres } from "../../kit/desk";
import { Pine } from "../../kit/scenes/cooper-shapes";
import { Blur, CloudBank, D0, D1, D2, D3, D4, D5, D6, FH, FigSvg, FigureScene, FW, HalftoneBands, LampBg, NightSky, Pt, RainW, Silhouette, Skeleton, useIds } from "./common";

// ---- poses ------------------------------------------------------------------------------------

export type CooperPose = "seated" | "standing" | "stairs" | "jump";

/** Cooper skeletons, feet (or seat contact) near y = 0, about 360 units tall standing. */
export const COOPER_POSES: Record<CooperPose, Skeleton> = {
  standing: {
    view: "front",
    head: [0, -334],
    neck: [0, -300],
    hip: [0, -172],
    armFar: [[-54, -224], [-52, -152]],
    armNear: [[56, -224], [60, -152]],
    legFar: [[-17, -88], [-19, 0]],
    legNear: [[17, -88], [21, 0]],
  },
  seated: {
    view: "side",
    facing: 1,
    head: [8, -268],
    neck: [2, -238],
    hip: [-16, -112],
    armFar: [[0, -168], [48, -138]],
    armNear: [[10, -176], [44, -222]],
    legFar: [[66, -116], [70, -6]],
    legNear: [[60, -110], [80, -2]],
  },
  stairs: {
    view: "side",
    facing: -1,
    head: [-6, -334],
    neck: [-2, -304],
    hip: [4, -176],
    armFar: [[-26, -236], [-52, -206]],
    armNear: [[14, -232], [8, -170]],
    legFar: [[-28, -92], [-36, 40]],
    legNear: [[14, -92], [20, 0]],
  },
  jump: {
    view: "side",
    facing: 1,
    head: [126, -132],
    neck: [98, -128],
    hip: [-22, -112],
    armFar: [[86, -196], [128, -236]],
    armNear: [[70, -66], [118, -40]],
    legFar: [[-96, -150], [-166, -132]],
    legNear: [[-92, -84], [-160, -56]],
  },
};

/** The silhouette alone (an SVG <g>), feet at (x, y). Use inside any figure scene. */
export const CooperFigure: React.FC<{
  pose?: CooperPose;
  x?: number;
  y?: number;
  scale?: number;
  hat?: boolean;
  raincoat?: boolean;
  sunglasses?: boolean;
  briefcase?: boolean;
  chute?: boolean;
  waistBag?: boolean;
  fill?: string;
  rim?: string;
}> = ({ pose = "standing", x = 0, y = 0, scale = 1, hat = false, raincoat = false, sunglasses = false, briefcase, chute, waistBag, fill = D0, rim = D3 }) => {
  const s = COOPER_POSES[pose];
  const withCase = briefcase ?? pose === "standing";
  const hand = s.armNear[1];
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <Silhouette
        s={s}
        fill={fill}
        rim={rim}
        dress={{ hat: hat ? "fedora" : false, coat: raincoat, sunglasses, chute: chute ?? (pose === "stairs" || pose === "jump"), waistBag: waistBag ?? pose === "stairs" }}
      />
      {withCase ? (
        // slim black attache case hanging from the near hand
        <g transform={`translate(${hand[0] + 6},${hand[1] + 4})`}>
          <path d="M-14,0 L-14,-8 Q-14,-12 -10,-12 L10,-12 Q14,-12 14,-8 L14,0" stroke={fill} strokeWidth={5} fill="none" />
          <rect x={-10} y={0} width={66} height={92} rx={5} fill={fill} transform="translate(-28,0)" />
          <path d="M-36,16 L36,16" stroke={D2} strokeWidth={2} />
        </g>
      ) : null}
    </g>
  );
};

/**
 * Cooper as a faceless noir silhouette in one of four poses, inside its own duotone print (never a
 * face, never a likeness). Backdrops: seated = cabin row with a rain-dark window and cigarette smoke;
 * standing = under a single airport light; stairs = on the lowered aft stair in the rain; jump =
 * falling into cloud. bg "none" draws only the figure (transparent) for layering.
 * x / y = feet in the 1100 x 620 box; drift 0..1 moves smoke / rain / cloud.
 */
export const CooperSilhouette: React.FC<
  FigureScene & { pose?: CooperPose; hat?: boolean; raincoat?: boolean; sunglasses?: boolean; bg?: "auto" | "none"; cigarette?: boolean }
> = ({ w, h, drift = 0, pose = "standing", x, y, scale, hat = false, raincoat = false, sunglasses = false, bg = "auto", cigarette }) => {
  const id = useIds("lfcooper");
  const smoke = cigarette ?? pose === "seated";
  const def: Record<CooperPose, [number, number, number]> = {
    standing: [550, 560, 1.3],
    seated: [560, 520, 1.45],
    stairs: [520, 372, 0.85],
    jump: [560, 380, 1.2],
  };
  const [fx, fy, fs] = [x ?? def[pose][0], y ?? def[pose][1], scale ?? def[pose][2]];
  const fig = <CooperFigure pose={pose} x={fx} y={fy} scale={fs} hat={hat} raincoat={raincoat} sunglasses={sunglasses} />;
  if (bg === "none") return <FigSvg w={w} h={h}>{fig}</FigSvg>;
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={12} />
        <Blur id={id("b4")} sd={4} />
        <radialGradient id={id("cone")} cx="0.5" cy="0" r="1">
          <stop offset="0" stopColor={D6} stopOpacity={0.75} />
          <stop offset="0.7" stopColor={D5} stopOpacity={0.12} />
          <stop offset="1" stopColor={D5} stopOpacity={0} />
        </radialGradient>
      </defs>
      {pose === "standing" ? (
        <>
          <LampBg id={id} cx={0.5} cy={0.1} r={0.8} hi={D3} />
          {/* terminal glass wall behind: tall mullions, rain on the glass */}
          <g opacity={0.55}>
            {Array.from({ length: 12 }).map((_, i) => (
              <rect key={i} x={i * 100 - 10} y={60} width={6} height={420} fill={D1} />
            ))}
            <rect x={0} y={60} width={FW} height={8} fill={D1} />
            <rect x={0} y={478} width={FW} height={6} fill={D1} />
          </g>
          {/* the lamp and its cone */}
          <rect x={fx - 4} y={-10} width={8} height={40} fill={D0} />
          <path d={`M${fx - 34},40 L${fx + 34},40 L${fx + 22},26 L${fx - 22},26 Z`} fill={D0} />
          <path d={`M${fx - 30},42 L${fx + 30},42 L${fx + 260},${FH} L${fx - 260},${FH} Z`} fill={`url(#${id("cone")})`} />
          <rect x={0} y={fy} width={FW} height={FH - fy} fill={D1} opacity={0.85} />
          <ellipse cx={fx} cy={fy + 6} rx={220} ry={26} fill={D4} opacity={0.5} filter={`url(#${id("b")})`} />
          <ellipse cx={fx + 8} cy={fy + 2} rx={90} ry={10} fill={D0} opacity={0.75} filter={`url(#${id("b4")})`} />
          <g transform={`translate(0,${drift * 20})`}>
            <RainW seed={611} n={70} opacity={0.18} slant={0.08} drift={drift} />
          </g>
          {fig}
        </>
      ) : pose === "seated" ? (
        <>
          <LampBg id={id} cx={0.55} cy={0.25} r={0.75} hi={D3} />
          {/* cabin wall, overhead bin line, a window with rain */}
          <rect x={0} y={0} width={FW} height={110} fill={D1} />
          <rect x={0} y={104} width={FW} height={8} fill={D2} />
          <g>
            {[220, 840].map((wx) => (
              <g key={wx}>
                <rect x={wx - 46} y={170} width={92} height={130} rx={40} fill={D2} />
                <rect x={wx - 36} y={180} width={72} height={110} rx={32} fill={D0} />
              </g>
            ))}
          </g>
          {/* seat behind him (row 18), headrest cloth */}
          <rect x={fx - 150} y={fy - 330} width={110} height={320} rx={30} fill={D2} />
          <rect x={fx - 140} y={fy - 330} width={90} height={70} rx={16} fill={D5} opacity={0.9} />
          <rect x={fx - 170} y={fy - 140} width={240} height={46} rx={18} fill={D2} />
          {/* the seat in front, its back to us */}
          <rect x={fx + 210} y={fy - 300} width={120} height={300} rx={30} fill={D1} />
          <rect x={fx + 170} y={fy - 150} width={60} height={14} rx={4} fill={D3} />
          {/* tray: a glass */}
          <path d={`M${fx + 182},${fy - 186} L${fx + 206},${fy - 186} L${fx + 203},${fy - 152} L${fx + 185},${fy - 152} Z`} fill={D5} opacity={0.8} />
          <rect x={0} y={fy} width={FW} height={FH - fy} fill={D0} />
          {fig}
          {smoke ? <Smoke from={[fx + 44 * fs + 4, fy - 226 * fs]} drift={drift} id={id("b4")} /> : null}
        </>
      ) : pose === "stairs" ? (
        <>
          <NightSky id={id} top={D1} mid={D3} bottom={D2} />
          <CloudBank id={id("b")} seed={621} y={560} dx={-drift * 80} fill={D1} />
          {/* rear belly and the lowered stair, rising to the upper right */}
          <path d={`M${fx + 140},0 L${FW},0 L${FW},150 L${fx + 300},210 Q${fx + 210},200 ${fx + 140},150 Z`} fill={D0} />
          <path d={`M${fx + 200},168 L${fx + 330},206`} stroke={D5} strokeWidth={6} opacity={0.6} />
          <StairFlight x0={fx + 210} y0={190} x1={fx - 290} y1={190 + 500 * 0.95} fill={D0} />
          <g transform={`translate(${-drift * 60},0)`}>
            <RainW seed={622} n={150} opacity={0.34} slant={0.9} drift={drift} />
          </g>
          {fig}
        </>
      ) : (
        <>
          <NightSky id={id} top={D0} mid={D2} bottom={D1} />
          <CloudBank id={id("b")} seed={631} y={140} dx={drift * 100} fill={D3} opacity={0.5} />
          <CloudBank id={id("b")} seed={632} y={560} dx={-drift * 140} fill={D1} opacity={0.95} />
          <g transform={`translate(0,${-drift * 40})`}>
            <RainW seed={633} n={130} opacity={0.3} slant={-0.15} drift={drift * 2} len={1.4} />
          </g>
          {fig}
        </>
      )}
    </FigSvg>
  );
};

/** Faint cigarette smoke rising from `from`, curling with drift. */
const Smoke: React.FC<{ from: Pt; drift: number; id: string }> = ({ from, drift, id }) => {
  const [x, y] = from;
  const k = drift * 30;
  return (
    <g filter={`url(#${id})`} fill="none" stroke={D5} strokeLinecap="round" opacity={0.55}>
      <path d={`M${x},${y} C${x + 18 + k * 0.3},${y - 40} ${x - 20},${y - 70} ${x + 6 + k * 0.4},${y - 120} S${x + 30},${y - 180} ${x + 10 + k},${y - 230}`} strokeWidth={5} />
      <path d={`M${x + 4},${y - 60} C${x + 40},${y - 100} ${x + 10 - k * 0.3},${y - 150} ${x + 50},${y - 200}`} strokeWidth={3} opacity={0.6} />
    </g>
  );
};

/** A flight of airstair treads from (x0, y0) down to (x1, y1), with a handrail. */
export const StairFlight: React.FC<{ x0: number; y0: number; x1: number; y1: number; fill?: string; rail?: boolean }> = ({ x0, y0, x1, y1, fill = D0, rail = true }) => {
  const n = 9;
  const len = Math.hypot(x1 - x0, y1 - y0);
  const ux = (x1 - x0) / len;
  const uy = (y1 - y0) / len;
  return (
    <g>
      <path d={`M${x0},${y0} L${x1},${y1} L${x1},${y1 + 16} L${x0},${y0 + 16} Z`} fill={fill} />
      {Array.from({ length: n }).map((_, i) => {
        const t = (i + 0.5) / n;
        const px = x0 + (x1 - x0) * t;
        const py = y0 + (y1 - y0) * t;
        return <rect key={i} x={px - 18} y={py - 8} width={36} height={8} fill={fill} />;
      })}
      {rail ? (
        <g stroke={fill} strokeWidth={5} fill="none">
          <path d={`M${x0 - uy * 0},${y0 - 120} L${x1},${y1 - 120}`} />
          {[0.1, 0.5, 0.9].map((t) => (
            <line key={t} x1={x0 + (x1 - x0) * t} y1={y0 + (y1 - y0) * t - 120} x2={x0 + (x1 - x0) * t} y2={y0 + (y1 - y0) * t} />
          ))}
        </g>
      ) : null}
      {ux ? null : null}
    </g>
  );
};

// ---- the flight attendant ------------------------------------------------------------------------

export type AttendantPose = "standing" | "walking" | "seated" | "reaching";

export const ATTENDANT_POSES: Record<AttendantPose, Skeleton> = {
  standing: {
    view: "front",
    head: [0, -318],
    neck: [0, -288],
    hip: [0, -176],
    armFar: [[-40, -220], [-38, -158]],
    armNear: [[40, -220], [40, -158]],
    legFar: [[-10, -90], [-11, 0]],
    legNear: [[10, -90], [11, 0]],
  },
  walking: {
    view: "side",
    facing: 1,
    head: [6, -318],
    neck: [2, -288],
    hip: [-2, -176],
    armFar: [[16, -226], [34, -174]],
    armNear: [[-16, -228], [-36, -178]],
    legFar: [[-22, -92], [-44, -4]],
    legNear: [[20, -92], [34, 0]],
  },
  seated: {
    view: "side",
    facing: 1,
    head: [10, -262],
    neck: [6, -232],
    hip: [-6, -118],
    armFar: [[14, -170], [52, -134]],
    armNear: [[16, -170], [56, -130]],
    legFar: [[62, -116], [62, -4]],
    legNear: [[66, -112], [70, 0]],
  },
  reaching: {
    view: "side",
    facing: -1,
    head: [-12, -314],
    neck: [-6, -286],
    hip: [4, -176],
    armFar: [[-24, -226], [-20, -170]],
    armNear: [[-44, -244], [-92, -240]],
    legFar: [[-10, -90], [-12, 0]],
    legNear: [[12, -90], [16, 0]],
  },
};

/** Stewardess silhouette alone (SVG <g>), feet at (x, y). 1971 skirt uniform, flip hairdo, small cap. No face. */
export const AttendantFigure: React.FC<{ pose?: AttendantPose; x?: number; y?: number; scale?: number; fill?: string; rim?: string; handbag?: boolean; tray?: boolean }> = ({
  pose = "standing",
  x = 0,
  y = 0,
  scale = 1,
  fill = D0,
  rim = D3,
  handbag = false,
  tray = false,
}) => {
  const s = ATTENDANT_POSES[pose];
  const far = s.armFar[1];
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {handbag ? (
        <g transform={`translate(${far[0]},${far[1]})`}>
          <path d="M-12,0 Q0,-18 12,0" stroke={fill} strokeWidth={3} fill="none" />
          <path d="M-22,0 L22,0 L26,40 L-26,40 Z" fill={fill} />
        </g>
      ) : null}
      <Silhouette s={s} fill={fill} rim={rim} dress={{ kind: "skirt", hat: "cap" }} />
      {tray ? <rect x={s.armNear[1][0] - 40} y={s.armNear[1][1] - 6} width={80} height={6} fill={fill} /> : null}
    </g>
  );
};

/**
 * A flight attendant as a silhouette (no likeness) in her own print: the 727 aisle receding behind
 * her under the cabin lights. pose "reaching" takes the note across the aisle; handbag shows the bag
 * the note went into. bg "none" = figure only. x / y = feet in the 1100 x 620 box.
 */
export const Attendant: React.FC<FigureScene & { pose?: AttendantPose; handbag?: boolean; bg?: "auto" | "none" }> = ({
  w,
  h,
  drift = 0,
  pose = "standing",
  x = 560,
  y = 560,
  scale = 1.35,
  handbag = false,
  bg = "auto",
}) => {
  const id = useIds("lfatt");
  const fig = <AttendantFigure pose={pose} x={x} y={y} scale={scale} handbag={handbag} />;
  if (bg === "none") return <FigSvg w={w} h={h}>{fig}</FigSvg>;
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={10} />
      </defs>
      <CabinAisle id={id} drift={drift} />
      <ellipse cx={x} cy={y + 4} rx={120} ry={12} fill={D0} opacity={0.6} filter={`url(#${id("b")})`} />
      {fig}
    </FigSvg>
  );
};

/** One-point-perspective 727 aisle: seat backs either side, ceiling light strip, curtain at the far end. */
export const CabinAisle: React.FC<{ id: (n: string) => string; drift?: number; vx?: number; vy?: number }> = ({ id, drift = 0, vx = 560, vy = 250 }) => {
  const rows = 8;
  return (
    <g>
      <LampBg id={id} cx={vx / FW} cy={0.38} r={0.6} hi={D4} />
      {/* ceiling and floor planes */}
      <path d={`M0,0 L${FW},0 L${vx + 80},${vy - 60} L${vx - 80},${vy - 60} Z`} fill={D1} opacity={0.8} />
      <path d={`M0,${FH} L${FW},${FH} L${vx + 60},${vy + 70} L${vx - 60},${vy + 70} Z`} fill={D1} opacity={0.9} />
      <path d={`M${vx - 26},${vy - 60} L${vx + 26},${vy - 60} L${vx + 200},0 L${vx - 200},0 Z`} fill={D5} opacity={0.35} />
      {/* curtain at the far end */}
      <rect x={vx - 80} y={vy - 60} width={160} height={130} fill={D3} />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x={vx - 76 + i * 23} y={vy - 60} width={3} height={130} fill={D2} />
      ))}
      {/* seat backs, receding */}
      {Array.from({ length: rows }).map((_, i) => {
        const t = Math.pow((i + drift * 0.6) / rows, 1.6);
        const k = 1 - t;
        const sx = 80 + (vx - 160) * t;
        const sy = FH - 40 - (FH - 40 - vy - 70) * t;
        const sw = 230 * k + 40;
        const sh = 300 * k + 50;
        return (
          <g key={i}>
            <rect x={sx - sw} y={sy - sh} width={sw} height={sh} rx={22 * k + 6} fill={i % 2 ? D2 : D1} />
            <rect x={sx - sw + 8 * k} y={sy - sh} width={sw - 16 * k} height={sh * 0.22} rx={10 * k + 3} fill={D5} opacity={0.7} />
            <rect x={FW - sx} y={sy - sh} width={sw} height={sh} rx={22 * k + 6} fill={i % 2 ? D2 : D1} />
            <rect x={FW - sx + 8 * k} y={sy - sh} width={sw - 16 * k} height={sh * 0.22} rx={10 * k + 3} fill={D5} opacity={0.7} />
          </g>
        );
      }).reverse()}
    </g>
  );
};

// ---- the search line -----------------------------------------------------------------------------

/**
 * Spring 1972: a distant line of searchers in rain ponchos moving through wet second-growth forest,
 * an Army helicopter (Huey) silhouette overhead. progress 0..1 walks the line left to right; n = searchers.
 */
export const SearchTeam: React.FC<FigureScene & { n?: number; progress?: number; helicopter?: boolean; rain?: boolean }> = ({
  w,
  h,
  drift = 0,
  n = 9,
  progress = 0,
  helicopter = true,
  rain = true,
  x = 0,
  y = 0,
  scale = 1,
}) => {
  const id = useIds("lfsearch");
  const r = rng(641);
  const walk = progress * 120;
  const people = Array.from({ length: n }).map((_, i) => ({
    x: 120 + i * ((FW - 240) / Math.max(1, n - 1)) + r() * 30,
    y: 470 + r() * 40 - (i % 2) * 18,
    s: 0.34 + r() * 0.06,
    phase: r(),
  }));
  const walkPose = (ph: number): Skeleton => {
    const a = Math.sin((ph + progress * 6) * Math.PI * 2);
    return {
      view: "side",
      facing: 1,
      head: [8, -318],
      neck: [4, -288],
      hip: [0, -176],
      armFar: [[18 * a, -226], [34 * a, -170]],
      armNear: [[-18 * a, -226], [-34 * a, -170]],
      legFar: [[22 * a, -92], [40 * a, 0]],
      legNear: [[-22 * a, -92], [-40 * a, 0]],
    };
  };
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={14} />
        <Blur id={id("b3")} sd={3} />
      </defs>
      <NightSky id={id} top={D3} mid={D4} bottom={D4} />
      {/* far ridge, mist, mid trees */}
      <g fill={D3}>
        {Array.from({ length: 44 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 26 - 10 - drift * 10},${300 + ((i * 17) % 20)})`}>
            <Pine h={70 + ((i * 29) % 40)} fill={D3} seed={650 + i} />
          </g>
        ))}
        <rect x={0} y={310} width={FW} height={320} fill={D3} />
      </g>
      <ellipse cx={550} cy={330} rx={700} ry={60} fill={D5} opacity={0.5} filter={`url(#${id("b")})`} />
      <g>
        {Array.from({ length: 22 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 54 - 20 - drift * 24},${430 + ((i * 23) % 30)})`}>
            <Pine h={150 + ((i * 37) % 70)} fill={D2} seed={700 + i} />
          </g>
        ))}
      </g>
      <rect x={0} y={480} width={FW} height={FH - 480} fill={D2} />
      <HalftoneBands id={id("ght")} x={0} y={470} w={FW} h={150} bands={4} maxR={2.6} minR={1} color={D0} opacity={0.5} dir="up" />
      {/* the line of searchers */}
      <g transform={`translate(${x + walk * 0.5},${y}) scale(${scale})`}>
        {people.map((p, i) => (
          <g key={i} transform={`translate(${p.x},${p.y}) scale(${p.s})`}>
            <Silhouette s={walkPose(p.phase)} fill={D0} rim={D2} dress={{ poncho: true, tie: false }} />
            {/* walking stick */}
            <line x1={50} y1={-170} x2={70} y2={0} stroke={D0} strokeWidth={8} />
          </g>
        ))}
      </g>
      {/* foreground ferns and trunks */}
      <g fill={D0}>
        <rect x={40 - drift * 40} y={0} width={34} height={FH} />
        <rect x={980 - drift * 40} y={0} width={46} height={FH} />
        {Array.from({ length: 16 }).map((_, i) => (
          <path key={i} d={`M${i * 72 - drift * 50},${FH} Q${i * 72 + 20 - drift * 50},${FH - 60} ${i * 72 + 60 - drift * 50},${FH - 70} Q${i * 72 + 30 - drift * 50},${FH - 40} ${i * 72 + 40 - drift * 50},${FH}`} />
        ))}
      </g>
      {helicopter ? (
        <g transform={`translate(${760 - drift * 80 + progress * -60},120) scale(0.9)`}>
          <Huey fill={D1} />
        </g>
      ) : null}
      {rain ? <RainW seed={661} n={140} opacity={0.3} slant={0.15} drift={drift} /> : null}
    </FigSvg>
  );
};

/** Bell UH-1 "Huey" side silhouette (Army, 1972), nose to the left, centred near (0,0), about 230 wide. */
export const Huey: React.FC<{ fill?: string }> = ({ fill = D1 }) => (
  <g fill={fill}>
    <path d="M-110,-6 Q-118,-34 -90,-40 L-10,-44 L20,-40 L36,-22 L150,-14 L150,-6 L36,4 L20,14 L-80,16 Q-108,12 -110,-6 Z" />
    <path d="M140,-16 L156,-44 L164,-44 L158,-8 Z" />
    <rect x={-20} y={-60} width={30} height={18} rx={4} />
    <rect x={-5} y={-66} width={4} height={8} />
    <rect x={-150} y={-70} width={300} height={3.5} />
    <path d="M-80,24 L40,24 M-60,16 L-62,24 M20,16 L22,24" stroke={fill} strokeWidth={4} />
    <circle cx={156} cy={-30} r={14} fill="none" stroke={fill} strokeWidth={2} opacity={0.6} />
  </g>
);

// ---- the artist's sketch -------------------------------------------------------------------------

/**
 * A stylised pencil-sketch card labelled "ARTIST'S SKETCH", centred on (x, y) in frame px.
 * Graphite outline of a man in a dark suit, white shirt and narrow tie, hair and the outline of
 * sunglasses only: no eyes, nose or mouth, so it reads as an illustration, never a likeness.
 * draw 0..1 sketches the strokes on.
 */
export const CompositeSketch: React.FC<{ x: number; y: number; scale?: number; rot?: number; draw?: number; label?: string }> = ({
  x,
  y,
  scale = 1,
  rot = 2,
  draw = 1,
  label = "ARTIST'S SKETCH",
}) => {
  const W = 420;
  const H = 520;
  const id = useSvgId("lfsketch");
  const p = clamp01(draw);
  const st = (k: number) => ({ pathLength: 1, strokeDasharray: `${clamp01(p * 1.6 - k * 0.6)} 2` });
  const graphite = D1;
  const r = rng(671);
  const hatch = Array.from({ length: 34 }).map((_, i) => ({ x: 92 + i * 7 + r() * 3, len: 60 + r() * 40 }));
  return (
    <div
      style={{
        position: "absolute",
        left: x - (W * scale) / 2,
        top: y - (H * scale) / 2,
        width: W,
        height: H,
        transform: `scale(${scale}) rotate(${rot}deg)`,
        transformOrigin: "0 0",
        background: PHOTO,
        boxShadow: "0 12px 22px rgba(0,0,0,0.55), 0 1px 2px rgba(0,0,0,0.4)",
      }}
    >
      <Fibres w={W} h={H} strength={0.45} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id={id}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} />
            <feDisplacementMap in="SourceGraphic" scale={2.4} />
          </filter>
        </defs>
        <g filter={`url(#${id})`} fill="none" stroke={graphite} strokeLinecap="round" strokeLinejoin="round" opacity={0.85}>
          {/* hair mass, combed back, with a side part */}
          <path d="M140,150 Q138,86 210,78 Q286,76 288,150 Q290,128 276,110 Q240,92 196,104 Q160,116 150,160" strokeWidth={3} {...st(0)} />
          <path d="M150,130 Q200,96 270,112 M156,120 Q206,86 262,98 M170,104 L196,96" strokeWidth={1.6} {...st(0.1)} />
          {/* head outline: brow, cheek, jaw, ears; no features */}
          <path d="M146,150 Q140,236 168,272 Q196,300 214,302 Q238,300 262,272 Q288,236 284,150" strokeWidth={3} {...st(0.15)} />
          <path d="M146,178 Q132,180 134,204 Q138,224 150,226 M284,178 Q298,180 296,204 Q292,224 280,226" strokeWidth={2.4} {...st(0.2)} />
          {/* wraparound sunglasses outline (dark lenses as hatching), the only thing on the face */}
          <path d="M156,190 Q186,182 210,192 Q214,214 200,220 Q170,224 160,212 Z M222,192 Q248,182 276,190 Q272,214 262,220 Q234,224 222,212 Z M210,194 L222,194" strokeWidth={2.4} {...st(0.3)} />
          {/* neck, collar, narrow tie, lapels */}
          <path d="M184,292 L182,330 M246,292 L248,330" strokeWidth={2.4} {...st(0.35)} />
          <path d="M182,330 L214,372 L248,330 M200,342 L214,372 L228,342" strokeWidth={2.4} {...st(0.4)} />
          <path d="M208,352 L204,470 L214,486 L224,470 L220,352 Z" strokeWidth={2.4} {...st(0.45)} />
          <path d="M182,330 Q120,346 70,380 L52,500 M248,330 Q310,346 360,380 L378,500" strokeWidth={3} {...st(0.5)} />
          <path d="M182,330 L170,380 L196,420 L214,500 M248,330 L260,380 L234,420 L216,500" strokeWidth={2.4} {...st(0.55)} />
        </g>
        {/* graphite shading: jacket hatching, hair tone, lens tone */}
        <g stroke={graphite} strokeWidth={1.2} opacity={0.35 * clamp01(p * 2 - 1)}>
          {hatch.map((hh, i) => (
            <line key={i} x1={hh.x - 40} y1={400 + (i % 3) * 6} x2={hh.x - 70} y2={400 + hh.len} />
          ))}
          {Array.from({ length: 18 }).map((_, i) => (
            <line key={`h${i}`} x1={150 + i * 7} y1={150 - (i % 4) * 6} x2={170 + i * 7} y2={104} />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`g${i}`} x1={162 + i * 5} y1={212} x2={170 + i * 5} y2={190} />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`k${i}`} x1={228 + i * 5} y1={212} x2={236 + i * 5} y2={190} />
          ))}
        </g>
        {/* typed caption strip */}
        <rect x={0} y={H - 56} width={W} height={56} fill={PHOTO} />
        <line x1={24} y1={H - 58} x2={W - 24} y2={H - 58} stroke={D3} strokeWidth={1.5} />
        <text x={W / 2} y={H - 20} textAnchor="middle" fontFamily={TYPE} fontSize={28} fill={INK} letterSpacing={2}>
          {label}
        </text>
      </svg>
    </div>
  );
};

/** A small child kneeling in the sand, seen from behind (no face): hunched back, hood-less head, soles showing. Feet at (0,0). */
export const KneelingChild: React.FC<{ fill?: string; rim?: string }> = ({ fill = D0, rim = D2 }) => {
  const shape = (c: string) => (
    <g fill={c}>
      <circle cx={-6} cy={-150} r={24} />
      <path d="M-46,-118 Q-10,-136 30,-120 Q52,-86 50,-40 Q48,-8 30,0 L-40,0 Q-58,-8 -60,-40 Q-62,-90 -46,-118 Z" />
      <path d="M-44,-96 Q-70,-70 -58,-40 M38,-98 Q66,-72 58,-44" stroke={c} strokeWidth={16} strokeLinecap="round" fill="none" />
      <ellipse cx={-34} cy={2} rx={16} ry={7} />
      <ellipse cx={26} cy={2} rx={16} ry={7} />
    </g>
  );
  return (
    <g>
      <g transform="translate(-3,-3)">{shape(rim)}</g>
      {shape(fill)}
    </g>
  );
};

/** For dark prints where a figure needs a horizon of black forest (used by the stairs and jump scenes). */
export const ForestStrip: React.FC<{ seed: number; y: number; fill?: string; hMin?: number; hMax?: number; gap?: number; dx?: number }> = ({
  seed,
  y,
  fill = D0,
  hMin = 50,
  hMax = 110,
  gap = 26,
  dx = 0,
}) => {
  const r = rng(seed);
  const trees: { x: number; h: number }[] = [];
  for (let tx = -60; tx < FW + 60; tx += gap * (0.6 + r() * 0.7)) trees.push({ x: tx, h: hMin + r() * (hMax - hMin) });
  return (
    <g>
      {trees.map((t, i) => (
        <g key={i} transform={`translate(${(t.x + dx).toFixed(1)},${y})`}>
          <Pine h={t.h} fill={fill} seed={seed * 7 + i} />
        </g>
      ))}
      <rect x={-60} y={y - 2} width={FW + 120} height={FH} fill={fill} />
    </g>
  );
};

