import React from "react";
import { rng } from "../../kit/inks";
import { TYPE } from "../../kit/fonts";
import { clamp01 } from "../../kit/anim";
import { Blur, D0, D1, D2, D3, D4, D5, D6, FH, FigSvg, FigureScene, FW, HalftoneBands, LampBg, useIds } from "./common";

// Props from the case: the briefcase, the money bag, the bundles of twenties, the clip-on tie.
// All duotone slate prints; red never appears inside them (marks go on top).

/**
 * The black attache case on his knees, seen from the front and a little above. open 0..1 lifts the
 * lid (0.2–0.3 = "just enough for her to see inside"); wires shows what was inside in shadow:
 * banded cylinders like sticks of dynamite, a battery block, coiled wire. x / y = centre of the case.
 */
export const Briefcase: React.FC<FigureScene & { open?: number; wires?: boolean }> = ({ w, h, drift = 0, open = 0, wires = true, x = 550, y = 360, scale = 1.7 }) => {
  const id = useIds("lfcase");
  const o = clamp01(open);
  const L = -220;
  const R = 220;
  const rimY = 40; // seam on the front face (case-local)
  const baseY = 130;
  const backY = rimY - 36;
  const lidLift = 140 * o + (o > 0 ? 18 : 0);
  const lidFrontB = rimY - lidLift; // lid's lower front edge
  const lidInset = 18 * o;
  const lidFaceH = 50 * (1 - o * 0.7);
  const lidTop = lidFrontB - lidFaceH;
  const r = rng(761);
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={12} />
        <Blur id={id("b3")} sd={3} />
        <clipPath id={id("gap")}>
          <path d={`M${L + lidInset},${lidFrontB} L${R - lidInset},${lidFrontB} L${R},${rimY} L${L},${rimY} Z`} />
        </clipPath>
        <linearGradient id={id("in")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="1" stopColor={D3} />
        </linearGradient>
      </defs>
      <LampBg id={id} cx={0.5} cy={0.25} r={0.75} hi={D3} />
      {/* his lap / the seat: dark trouser fabric under the case */}
      <path d={`M0,${y + 120} Q${x},${y + 70} ${FW},${y + 120} L${FW},${FH} L0,${FH} Z`} fill={D1} />
      <path d={`M${x - 360},${y + 110} Q${x - 240},${y + 160} ${x - 120},${FH} M${x + 360},${y + 110} Q${x + 240},${y + 160} ${x + 120},${FH}`} stroke={D0} strokeWidth={6} fill="none" opacity={0.7} />
      <g transform={`translate(${x},${y}) scale(${scale})`}>
        <ellipse cx={0} cy={baseY + 16} rx={260} ry={20} fill={D0} opacity={0.6} filter={`url(#${id("b")})`} />
        {/* interior, seen through the gap */}
        {o > 0 ? (
          <g clipPath={`url(#${id("gap")})`}>
            <rect x={L} y={lidFrontB - 10} width={R - L} height={rimY - lidFrontB + 20} fill={`url(#${id("in")})`} />
            {wires ? (
              <g>
                {/* sticks: banded cylinders lying side by side */}
                {Array.from({ length: 6 }).map((_, i) => {
                  const cx = -150 + i * 30;
                  return (
                    <g key={i}>
                      <rect x={cx - 12} y={backY - 4} width={24} height={rimY - backY + 4} rx={11} fill={D4} />
                      <rect x={cx - 12} y={backY + 8} width={24} height={5} fill={D1} />
                      <rect x={cx - 12} y={backY + 26} width={24} height={5} fill={D1} />
                      <rect x={cx - 6} y={backY} width={4} height={rimY - backY} fill={D5} opacity={0.5} />
                    </g>
                  );
                })}
                {/* battery block */}
                <rect x={60} y={backY + 2} width={70} height={rimY - backY - 4} rx={4} fill={D2} />
                <rect x={70} y={backY - 4} width={12} height={8} fill={D5} />
                {/* wires, looping across */}
                <g fill="none" strokeLinecap="round">
                  <path d={`M-160,${backY + 18} C-90,${rimY + 10} -20,${backY - 10} 66,${backY + 10}`} stroke={D6} strokeWidth={3.5} />
                  <path d={`M-100,${rimY - 6} C-40,${backY - 6} 20,${rimY + 4} 96,${backY + 6}`} stroke={D5} strokeWidth={3} />
                  <path d={`M130,${backY + 14} C170,${backY - 10} 190,${rimY} 150,${rimY - 4}`} stroke={D6} strokeWidth={3} />
                </g>
              </g>
            ) : null}
            {/* the glint of light falling in */}
            <rect x={L} y={rimY - 6} width={R - L} height={6} fill={D5} opacity={0.4} />
          </g>
        ) : null}
        {/* lower half: front face with the latches */}
        <rect x={L} y={rimY} width={R - L} height={baseY - rimY} rx={6} fill={D0} />
        <path d={`M${L + 10},${rimY + 6} L${R - 10},${rimY + 6}`} stroke={D2} strokeWidth={2} opacity={0.8} />
        <rect x={L - 4} y={rimY - 2} width={R - L + 8} height={5} rx={2} fill={D2} />
        {[-150, 150].map((lx) => (
          <rect key={lx} x={lx - 14} y={rimY - 6} width={28} height={22} rx={3} fill={D3} />
        ))}
        <rect x={L + 4} y={baseY - 10} width={R - L - 8} height={4} fill={D1} />
        {/* the lid: closed it is a top face and the upper front strip; it lifts back as open grows */}
        {o < 0.02 ? (
          <path d={`M${L},${rimY} L${R},${rimY} L${R},${rimY - 50} L${R - 30},${rimY - 86} L${L + 30},${rimY - 86} L${L},${rimY - 50} Z`} fill={D0} />
        ) : (
          <g>
            {/* lid underside lining, visible as it rises */}
            <path d={`M${L + lidInset},${lidFrontB} L${R - lidInset},${lidFrontB} L${R - 30},${backY - 2} L${L + 30},${backY - 2} Z`} fill={D2} opacity={o > 0.5 ? 1 : 0} />
            <path d={`M${L + lidInset},${lidFrontB} L${R - lidInset},${lidFrontB} L${R - lidInset},${lidTop} L${R - 30 - lidInset},${lidTop - 36 * (1 - o)} L${L + 30 + lidInset},${lidTop - 36 * (1 - o)} L${L + lidInset},${lidTop} Z`} fill={D0} />
          </g>
        )}
        <path d={`M${L + 30},${(o < 0.02 ? rimY - 86 : lidTop - 36 * (1 - o)) + 3} L${R - 30},${(o < 0.02 ? rimY - 86 : lidTop - 36 * (1 - o)) + 3}`} stroke={D3} strokeWidth={2.5} opacity={0.55} />
        {/* handle on the front of the lid */}
        <g transform={`translate(0,${o < 0.02 ? rimY - 50 : lidTop})`}>
          <path d="M-46,0 L-46,-22 Q-46,-30 -38,-30 L38,-30 Q46,-30 46,-22 L46,0" stroke={D0} strokeWidth={12} fill="none" />
          <path d="M-40,-27 L40,-27" stroke={D3} strokeWidth={2} />
        </g>
      </g>
      <g opacity={0.25}>
        {Array.from({ length: 30 }).map((_, i) => (
          <circle key={i} cx={r() * FW} cy={r() * 300 + drift * 30} r={1.4 + r() * 1.5} fill={D5} />
        ))}
      </g>
    </FigSvg>
  );
};

/**
 * The ransom bag: a cinched canvas bank sack (no markings), standing under a lamp on the cabin floor.
 * x / y = foot of the sack.
 */
export const MoneyBag: React.FC<FigureScene> = ({ w, h, drift = 0, x = 550, y = 540, scale = 1 }) => {
  const id = useIds("lfbag");
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={12} />
        <linearGradient id={id("canvas")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={D4} />
          <stop offset="0.45" stopColor={D5} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
      </defs>
      <LampBg id={id} cx={0.48} cy={0.2} r={0.8} hi={D4} />
      {/* floor: ribbed aisle carpet */}
      <rect x={0} y={y - 30} width={FW} height={FH} fill={D2} />
      <g stroke={D1} strokeWidth={3} opacity={0.5}>
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={0} y1={y - 20 + i * 12} x2={FW} y2={y - 20 + i * 12} />
        ))}
      </g>
      <ellipse cx={x + 30} cy={y + 2} rx={240 * scale} ry={26} fill={D0} opacity={0.6} filter={`url(#${id("b")})`} />
      <g transform={`translate(${x},${y}) scale(${scale * 1.75}) rotate(${drift * 2})`}>
        {/* the neck, cinched with a cord */}
        <path d="M-26,-182 Q-62,-216 -48,-238 Q-22,-226 0,-240 Q22,-226 48,-238 Q62,-216 26,-182 Z" fill={`url(#${id("canvas")})`} />
        <path d="M-28,-180 Q-104,-142 -106,-70 Q-110,-6 -62,0 L62,0 Q110,-6 106,-70 Q104,-142 28,-180 Z" fill={`url(#${id("canvas")})`} />
        {/* folds and seams */}
        <g stroke={D2} fill="none" strokeLinecap="round">
          <path d="M-62,-124 Q-84,-70 -72,-20 M18,-152 Q38,-92 28,-18 M-20,-168 Q-30,-120 -24,-80" strokeWidth={3} opacity={0.75} />
          <path d="M-96,-40 Q0,-24 96,-40" strokeWidth={2} strokeDasharray="5 5" opacity={0.7} />
        </g>
        <rect x={-32} y={-190} width={64} height={12} rx={5} fill={D1} />
        <path d="M30,-184 Q74,-160 66,-126 Q60,-112 52,-118" stroke={D1} strokeWidth={4} fill="none" />
        {/* a blank stencil panel (no bank name) */}
        <rect x={-46} y={-104} width={92} height={40} fill="none" stroke={D2} strokeWidth={2} opacity={0.7} />
      </g>
    </FigSvg>
  );
};

/** One $20-style banknote, top view, centred at (0,0), 236 x 100. No portrait: an empty hatched oval. */
const Bill: React.FC<{ fill?: string; ink?: string }> = ({ fill = D5, ink = D2 }) => (
  <g>
    <rect x={-118} y={-50} width={236} height={100} fill={fill} />
    <rect x={-110} y={-42} width={220} height={84} fill="none" stroke={ink} strokeWidth={2} />
    <rect x={-104} y={-36} width={208} height={72} fill="none" stroke={ink} strokeWidth={1} opacity={0.6} />
    <ellipse cx={0} cy={0} rx={30} ry={34} fill="none" stroke={ink} strokeWidth={2.5} />
    <g stroke={ink} strokeWidth={1} opacity={0.45}>
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={-24 + i * 6} y1={-26} x2={-24 + i * 6} y2={26} />
      ))}
    </g>
    <circle cx={-66} cy={0} r={14} fill="none" stroke={ink} strokeWidth={2} />
    <circle cx={66} cy={0} r={14} fill="none" stroke={ink} strokeWidth={2} />
    <text x={-98} y={-18} fontFamily={TYPE} fontSize={18} fill={ink}>20</text>
    <text x={78} y={34} fontFamily={TYPE} fontSize={18} fill={ink}>20</text>
  </g>
);

/**
 * Bundles of twenties, top view. rotted 0..1 decays them: ragged, eaten edges, holes, dark water
 * stains, flakes crumbling off, the paper band gone soft (1 = the Tena Bar state). count 1..3 bundles.
 * ground "desk" (lamp, evidence table) or "sand" (damp sand, half buried). x / y = centre of the group.
 */
export const CashBundle: React.FC<FigureScene & { rotted?: number; count?: number; ground?: "desk" | "sand" }> = ({
  w,
  h,
  drift = 0,
  rotted = 0,
  count = 1,
  ground = "desk",
  x = 550,
  y = 330,
  scale = 1,
}) => {
  const id = useIds("lfcash");
  const rot = clamp01(rotted);
  const lay = count <= 1 ? [{ dx: 0, dy: 0, a: -6 }] : count === 2 ? [{ dx: -150, dy: -20, a: -10 }, { dx: 150, dy: 30, a: 7 }] : [{ dx: -230, dy: -40, a: -12 }, { dx: 210, dy: -50, a: 9 }, { dx: -10, dy: 100, a: -3 }];
  const r = rng(771);
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={10} />
        <Blur id={id("b3")} sd={3} />
        <linearGradient id={id("sand")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
      </defs>
      {ground === "sand" ? (
        <>
          <rect width={FW} height={FH} fill={`url(#${id("sand")})`} />
          <HalftoneBands id={id("sht")} x={0} y={0} w={FW} h={FH} bands={6} maxR={2.8} minR={0.8} color={D0} opacity={0.5} dir="up" />
          <g fill={D1} opacity={0.45}>
            {Array.from({ length: 90 }).map((_, i) => (
              <ellipse key={i} cx={r() * FW} cy={r() * FH} rx={2 + r() * 6} ry={1.5 + r() * 3} />
            ))}
          </g>
          <g stroke={D5} strokeWidth={2} fill="none" opacity={0.35}>
            {Array.from({ length: 8 }).map((_, i) => (
              <path key={i} d={`M-20,${60 + i * 74} Q300,${40 + i * 74 + drift * 6} 560,${64 + i * 74} T1120,${56 + i * 74}`} />
            ))}
          </g>
        </>
      ) : (
        <>
          <LampBg id={id} cx={0.5} cy={0.45} r={0.7} hi={D4} />
          <rect x={0} y={0} width={FW} height={FH} fill={D2} opacity={0.25} />
        </>
      )}
      <g transform={`translate(${x},${y}) scale(${scale})`}>
        {lay.map((l, i) => (
          <g key={i} transform={`translate(${l.dx},${l.dy}) rotate(${l.a}) scale(1.25)`}>
            <OneBundle rot={rot} seed={780 + i} id={id(`bun${i}`)} blur={id("b3")} sand={ground === "sand"} />
          </g>
        ))}
      </g>
    </FigSvg>
  );
};

const OneBundle: React.FC<{ rot: number; seed: number; id: string; blur: string; sand: boolean }> = ({ rot, seed, id, blur, sand }) => {
  const r = rng(seed);
  // ragged outline: jitter grows with rot
  const pts: string[] = [];
  const amp = 22 * rot;
  const edge = (x0: number, y0: number, x1: number, y1: number, n: number) => {
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const nx = -(y1 - y0);
      const ny = x1 - x0;
      const l = Math.hypot(nx, ny);
      const j = (r() - 0.25) * amp;
      pts.push(`${(x0 + (x1 - x0) * t + (nx / l) * -j).toFixed(1)},${(y0 + (y1 - y0) * t + (ny / l) * -j).toFixed(1)}`);
    }
  };
  edge(-118, -50, 118, -50, 16);
  edge(118, -50, 118, 50, 7);
  edge(118, 50, -118, 50, 16);
  edge(-118, 50, -118, -50, 7);
  const holes = Array.from({ length: Math.round(7 * rot) }).map(() => ({ x: -100 + r() * 200, y: -40 + r() * 80, rx: 5 + r() * 14, ry: 4 + r() * 9 }));
  const stains = Array.from({ length: 5 }).map(() => ({ x: -100 + r() * 200, y: -40 + r() * 80, rx: 30 + r() * 50, ry: 18 + r() * 26 }));
  const flakes = Array.from({ length: Math.round(14 * rot) }).map(() => ({ x: -150 + r() * 300, y: -80 + r() * 160, s: 3 + r() * 8, a: r() * 180 }));
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <polygon points={pts.join(" ")} />
        </clipPath>
      </defs>
      {/* shadow and the stack edges below the top note */}
      <rect x={-118} y={-46} width={236} height={110} fill={D0} opacity={0.55} filter={`url(#${blur})`} transform="translate(8,10)" />
      <g clipPath={`url(#${id})`}>
        <rect x={-118} y={-50} width={236} height={112} fill={D3} />
        <g stroke={D2} strokeWidth={1.2}>
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={i} x1={-118} y1={52 + i * 2} x2={118} y2={52 + i * 2} />
          ))}
        </g>
        <Bill fill={rot > 0.5 ? D4 : D5} ink={D2} />
        {/* paper band across the middle (blank) */}
        <rect x={-26} y={-52} width={52} height={104} fill={D6} opacity={1 - rot * 0.55} />
        <rect x={-26} y={-52} width={52} height={104} fill="none" stroke={D3} strokeWidth={1.5} opacity={1 - rot * 0.6} />
        {/* water stains and decay */}
        <g opacity={rot} filter={`url(#${blur})`}>
          {stains.map((s, i) => (
            <ellipse key={i} cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} fill={i % 2 ? D1 : D2} opacity={0.55} />
          ))}
        </g>
        <g fill={sand ? D2 : D0}>
          {holes.map((hh, i) => (
            <ellipse key={i} cx={hh.x} cy={hh.y} rx={hh.rx} ry={hh.ry} />
          ))}
        </g>
      </g>
      {/* sand drifted over the edge */}
      {sand ? <path d="M-150,40 Q-60,20 0,46 Q70,66 150,30 L150,90 L-150,90 Z" fill={D3} opacity={0.9 * rot} filter={`url(#${blur})`} /> : null}
      <g fill={D4} opacity={0.85}>
        {flakes.map((f, i) => (
          <rect key={i} x={f.x} y={f.y} width={f.s} height={f.s * 0.6} transform={`rotate(${f.a} ${f.x} ${f.y})`} />
        ))}
      </g>
    </g>
  );
};

/**
 * Exhibit: the black clip-on tie with its tie clip (a bright clip with a pale round inlay), laid out on
 * pale evidence cloth under a lab lamp. The tie is narrow, 1970s, with a woven texture and the clip-on
 * hardware at the knot. x / y = knot, rot = angle of the tie.
 */
export const ClipOnTie: React.FC<FigureScene & { rot?: number }> = ({ w, h, drift = 0, x = 470, y = 110, scale = 1, rot = -24 }) => {
  const id = useIds("lftie");
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={8} />
        <radialGradient id={id("lab")} cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor={D6} />
          <stop offset="0.6" stopColor={D4} />
          <stop offset="1" stopColor={D2} />
        </radialGradient>
        <pattern id={id("weave")} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={6} height={6} fill={D0} />
          <rect width={3} height={6} fill={D1} />
        </pattern>
        <linearGradient id={id("metal")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={D6} />
          <stop offset="0.5" stopColor={D4} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
      </defs>
      <rect width={FW} height={FH} fill={`url(#${id("lab")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={FW} h={FH} bands={6} maxR={2.2} minR={0.5} color={D1} opacity={0.35} />
      {/* evidence cloth folds and a scale ruler */}
      <g stroke={D3} strokeWidth={3} fill="none" opacity={0.6}>
        <path d="M0,520 Q300,500 600,540 T1100,520" />
        <path d="M80,0 Q120,300 60,620" />
      </g>
      <g transform={`translate(760,520) rotate(-4)`}>
        <rect x={0} y={0} width={300} height={36} fill={D6} stroke={D2} strokeWidth={2} />
        {Array.from({ length: 30 }).map((_, i) => (
          <line key={i} x1={10 + i * 9.6} y1={0} x2={10 + i * 9.6} y2={i % 5 === 0 ? 18 : 10} stroke={D1} strokeWidth={1.5} />
        ))}
      </g>
      <g transform={`translate(${x},${y + drift * 6}) rotate(${rot}) scale(${scale})`}>
        {/* shadow */}
        <path d="M-30,10 L30,10 L58,430 L0,480 L-58,430 Z" fill={D0} opacity={0.4} filter={`url(#${id("b")})`} transform="translate(14,14)" />
        {/* the blade */}
        <path d="M-24,40 L24,40 L52,420 L0,466 L-52,420 Z" fill={`url(#${id("weave")})`} />
        <path d="M-24,40 L24,40 L52,420 L0,466 L-52,420 Z" fill="none" stroke={D2} strokeWidth={2} />
        {/* the pre-tied knot */}
        <path d="M-34,0 L34,0 L24,46 L-24,46 Z" fill={D0} stroke={D2} strokeWidth={2} />
        <path d="M-20,8 L18,40" stroke={D2} strokeWidth={2} opacity={0.6} />
        {/* clip-on hardware peeking above the knot */}
        <path d="M-22,0 L-22,-36 Q-22,-44 -14,-44 L14,-44 Q22,-44 22,-36 L22,0" stroke={`url(#${id("metal")})`} strokeWidth={5} fill="none" />
        <path d="M-12,-44 L-12,-14 M12,-44 L12,-14" stroke={D4} strokeWidth={3} />
        {/* the tie clip across the blade, with its round pale inlay */}
        <g transform="translate(0,196) rotate(-3)">
          <rect x={-74} y={-7} width={148} height={14} rx={6} fill={`url(#${id("metal")})`} stroke={D2} strokeWidth={1.5} />
          <circle cx={0} cy={0} r={13} fill={D6} stroke={D3} strokeWidth={2} />
          <circle cx={-3} cy={-3} r={4} fill={D6} opacity={0.7} />
        </g>
      </g>
    </FigSvg>
  );
};

/** One rotted bundle as an SVG <g> (236 x 100, centred at 0,0) for composing into other scenes. */
export const CashBundleGlyph: React.FC<{ seed?: number; rotted?: number; sand?: boolean }> = ({ seed = 1, rotted = 1, sand = true }) => {
  const id = useIds("lfcashg");
  return (
    <g>
      <defs>
        <Blur id={id("b")} sd={3} />
      </defs>
      <OneBundle rot={clamp01(rotted)} seed={790 + seed} id={id("c")} blur={id("b")} sand={sand} />
    </g>
  );
};
