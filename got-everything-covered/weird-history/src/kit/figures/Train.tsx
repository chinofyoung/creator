import React from "react";
import { ink } from "../palette";
import { fmt, offFor, ParentScale, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";

export type TrainProps = {
  /** Rail point under the middle of the train, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 880 px long and 340 px tall to the funnel top (steam extra). */
  scale?: number;
  /** Direction of travel (locomotive end). Default "right". */
  facing?: "left" | "right";
  /** 0..1 drives the wheels (8 turns) and the steam puffs (6 cycles). Animate as frame / total. */
  progress?: number;
  /**
   * Optional figure seen through the open carriage window (e.g. Lustig waving). Coordinates are
   * train-local, drawn as if facing right; it is drawn behind the carriage wall so only what sits
   * inside the window opening shows. See TRAIN_WINDOW.
   */
  passenger?: React.ReactNode;
};

/**
 * Train-local anchor (facing right, rail centre at 0,0) for the open carriage window:
 * cx = window centre x, top / sill = window top and bottom y, w = width.
 * A Gentleman at scale 0.55 standing at (cx - 16, sill + 84) shows head, shoulders and a waving hand.
 */
export const TRAIN_WINDOW = { cx: -196, top: -262, sill: -150, w: 104 };

const WIN = `M${TRAIN_WINDOW.cx - TRAIN_WINDOW.w / 2},${TRAIN_WINDOW.top} L${TRAIN_WINDOW.cx + TRAIN_WINDOW.w / 2},${TRAIN_WINDOW.top} L${TRAIN_WINDOW.cx + TRAIN_WINDOW.w / 2},${TRAIN_WINDOW.sill} L${TRAIN_WINDOW.cx - TRAIN_WINDOW.w / 2},${TRAIN_WINDOW.sill} Z`;

/** A 1920s steam locomotive pulling one carriage with an open window. */
export const Train: React.FC<TrainProps> = ({ x, y, scale = 1, facing = "right", progress = 0, passenger }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("train");
  const dir = facing === "left" ? -1 : 1;
  const p = Math.max(0, Math.min(1, progress));
  const spin = p * Math.PI * 2 * 8;

  const wheel = (cx: number, r: number, key: string, spokes = 8) => {
    const cy = -r;
    return (
      <g key={key}>
        <circle cx={cx} cy={cy} r={r} fill={ink.outline} />
        <circle cx={cx} cy={cy} r={r * 0.8} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.6} />
        {Array.from({ length: spokes }).map((_, i) => {
          const a = (i / spokes) * Math.PI * 2 + spin * (52 / r);
          return (
            <path
              key={i}
              d={`M${fmt(cx + Math.cos(a) * r * 0.2)},${fmt(cy + Math.sin(a) * r * 0.2)} L${fmt(cx + Math.cos(a) * r * 0.78)},${fmt(cy + Math.sin(a) * r * 0.78)}`}
              stroke={ink.outline}
              strokeWidth={w * 0.55}
            />
          );
        })}
        <circle cx={cx} cy={cy} r={r * 0.22} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
      </g>
    );
  };

  // Driving wheels share one crank phase; the coupling rod joins their crank pins.
  const DR = 50;
  const drivers = [110, 218, 326];
  const pin = (cx: number): [number, number] => [cx + Math.cos(spin) * DR * 0.5, -DR + Math.sin(spin) * DR * 0.5];
  const p0 = pin(drivers[0]);
  const p2 = pin(drivers[2]);

  // Steam: four puffs drifting back and up, growing and fading.
  const puffs = [0, 1, 2, 3].map((i) => {
    const t = (((p * 6 + i / 4) % 1) + 1) % 1;
    return { t, cx: 350 - t * 300, cy: -336 - t * 110 - Math.sin(t * Math.PI) * 20, r: 16 + t * 34 };
  });
  const puffShape = (cx: number, cy: number, r: number) => [
    [cx, cy, r],
    [cx - r * 0.85, cy + r * 0.25, r * 0.7],
    [cx + r * 0.8, cy + r * 0.3, r * 0.62],
    [cx - r * 0.2, cy - r * 0.55, r * 0.66],
  ];

  return (
    <ParentScale.Provider value={screen}>
      <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
        <defs>
          <clipPath id={`${id}-win`}>
            <path d={WIN} />
          </clipPath>
        </defs>

        {/* steam (behind everything) */}
        {puffs
          .slice()
          .sort((a, b) => b.t - a.t)
          .map((pf, i) => {
            const c = puffShape(pf.cx, pf.cy, pf.r);
            return (
              <g key={i} opacity={1 - pf.t * 0.75}>
                {c.map(([a, b, rr], j) => (
                  <circle key={`o${j}`} cx={fmt(a)} cy={fmt(b)} r={fmt(rr + w / 2)} fill={ink.outline} />
                ))}
                {c.map(([a, b, rr], j) => (
                  <circle key={`f${j}`} cx={fmt(a)} cy={fmt(b)} r={fmt(rr - w / 2)} fill={ink.paper} />
                ))}
                {!lod && <circle cx={fmt(pf.cx + pf.r * 0.3)} cy={fmt(pf.cy + pf.r * 0.3)} r={fmt(pf.r * 0.5)} fill="url(#ht-navy)" opacity={0.35} />}
              </g>
            );
          })}

        {/* ---------- carriage ---------- */}
        <path d={WIN} fill={ink.outline} />
        <g clipPath={`url(#${id}-win)`}>
          <rect x={TRAIN_WINDOW.cx - 60} y={TRAIN_WINDOW.top} width={120} height={120} fill="url(#ht-navy)" opacity={0.6} />
        </g>
        {passenger && <g clipPath={`url(#${id}-win)`}>{passenger}</g>}
        {/* carriage wall with the open window cut out */}
        <Plate
          d={`M-440,-280 L-36,-280 L-36,-86 L-440,-86 Z ${WIN.replace(/M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) Z/, "M$1,$2 L$7,$8 L$5,$6 L$3,$4 Z")}`}
          fill={ink.navy2}
          w={w}
          off={off}
        />
        <path d="M-120,-280 L-36,-280 L-36,-86 L-110,-86Z" fill="url(#ht-navy)" opacity={0.55} />
        <path d="M-440,-122 L-36,-122 M-440,-110 L-36,-110" stroke={ink.mustard} strokeWidth={5} />
        {/* closed windows */}
        {[-392, -300, -96].map((wx) => (
          <g key={wx}>
            <Plate d={`M${wx - 34},-250 L${wx + 34},-250 L${wx + 34},-170 L${wx - 34},-170 Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} />
            {!lod && <path d={`M${wx - 24},-178 L${wx + 6},-244 M${wx - 6},-176 L${wx + 22},-238`} stroke={ink.navy2} strokeWidth={5} opacity={0.35} />}
          </g>
        ))}
        {/* open window frame + sill */}
        <path d={WIN} fill="none" stroke={ink.outline} strokeWidth={w} />
        <Plate d={`M${TRAIN_WINDOW.cx - TRAIN_WINDOW.w / 2 - 8},${TRAIN_WINDOW.sill} L${TRAIN_WINDOW.cx + TRAIN_WINDOW.w / 2 + 8},${TRAIN_WINDOW.sill} L${TRAIN_WINDOW.cx + TRAIN_WINDOW.w / 2 + 8},${TRAIN_WINDOW.sill + 12} L${TRAIN_WINDOW.cx - TRAIN_WINDOW.w / 2 - 8},${TRAIN_WINDOW.sill + 12} Z`} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
        {/* roof */}
        <Plate d="M-452,-276 Q-446,-306 -400,-308 L-76,-308 Q-30,-306 -24,-276 Z" fill={ink.navy} w={w} off={off} />
        {/* doors */}
        {!lod && <path d="M-440,-268 L-440,-96 M-36,-268 L-36,-96" stroke={ink.outline} strokeWidth={w * 0.5} />}
        {/* underframe + bogies */}
        <Plate d="M-430,-86 L-46,-86 L-46,-66 L-430,-66 Z" fill={ink.outline} w={w * 0.6} off={0} />
        {wheel(-382, 30, "c1", 6)}
        {wheel(-312, 30, "c2", 6)}
        {wheel(-164, 30, "c3", 6)}
        {wheel(-94, 30, "c4", 6)}
        {/* coupling */}
        <path d="M-46,-78 L-10,-78" stroke={ink.outline} strokeWidth={w * 1.4} strokeLinecap="round" />

        {/* ---------- locomotive ---------- */}
        {/* cab */}
        <Plate d="M-14,-300 L112,-300 L112,-90 L-14,-90 Z" fill={ink.brick} w={w} off={off} />
        <path d="M70,-300 L112,-300 L112,-90 L78,-90Z" fill="url(#ht-navy)" opacity={0.45} />
        <Plate d="M14,-276 L84,-276 L84,-206 L14,-206 Z" fill={ink.paper} w={w * 0.8} off={off * 0.5} />
        {!lod && <path d="M24,-212 L52,-270 M44,-210 L70,-266" stroke={ink.navy2} strokeWidth={5} opacity={0.35} />}
        <Plate d="M-28,-298 Q-24,-318 0,-318 L110,-318 Q126,-318 126,-298 Z" fill={ink.navy} w={w} off={off} />
        {/* boiler */}
        <Plate d="M112,-232 L356,-232 L356,-100 L112,-100 Z" fill={ink.navy} w={w} off={off} />
        <path d="M112,-132 L356,-132 L356,-100 L112,-100Z" fill={ink.outline} opacity={0.3} />
        {!lod && <path d="M120,-216 L346,-216" stroke={ink.paper} strokeWidth={4} opacity={0.3} strokeLinecap="round" />}
        {[170, 236, 302].map((bx) => (
          <path key={bx} d={`M${bx},-232 L${bx},-100`} stroke={ink.mustard} strokeWidth={7} />
        ))}
        {/* smokebox */}
        <Plate d="M352,-240 L398,-240 Q406,-170 398,-96 L352,-96 Z" fill={ink.outline} w={w * 0.7} off={0} />
        {!lod && [-216, -188, -160, -132].map((ry) => <circle key={ry} cx={392} cy={ry} r={2.6} fill={ink.paper} opacity={0.5} />)}
        {/* funnel */}
        <Plate d="M346,-240 L340,-298 L326,-318 L392,-318 L378,-298 L372,-240 Z" fill={ink.outline} w={w * 0.7} off={0} />
        <path d="M341,-292 L377,-292" stroke={ink.brick} strokeWidth={8} />
        {/* domes */}
        <Plate d="M212,-230 Q212,-266 236,-268 Q260,-266 260,-230 Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
        <Plate d="M276,-230 Q278,-252 290,-252 Q302,-252 304,-230 Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
        <path d="M150,-232 L150,-258" stroke={ink.outline} strokeWidth={w * 1.1} strokeLinecap="round" />
        <circle cx={150} cy={-262} r={6} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} />
        {/* headlamp */}
        <Plate d="M392,-266 L414,-266 L414,-242 L392,-242 Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
        {/* running board, buffer beam, buffers */}
        <Plate d="M-14,-100 L420,-100 L420,-80 L-14,-80 Z" fill={ink.outline} w={w * 0.6} off={0} />
        <Plate d="M404,-112 L432,-112 L432,-70 L404,-70 Z" fill={ink.brick} w={w * 0.7} off={off * 0.4} />
        <path d="M432,-100 L448,-100 M432,-82 L448,-82" stroke={ink.outline} strokeWidth={w * 1.3} strokeLinecap="round" />
        {/* wheels */}
        {wheel(408, 26, "lead", 6)}
        {drivers.map((dx, i) => wheel(dx, DR, `d${i}`))}
        {/* coupling rod and crank pins */}
        <path d={`M${fmt(p0[0])},${fmt(p0[1])} L${fmt(p2[0])},${fmt(p2[1])}`} stroke={ink.outline} strokeWidth={10 + w} strokeLinecap="round" />
        <path d={`M${fmt(p0[0])},${fmt(p0[1])} L${fmt(p2[0])},${fmt(p2[1])}`} stroke={ink.paper} strokeWidth={8} strokeLinecap="round" />
        {drivers.map((dx) => {
          const [a, b] = pin(dx);
          return <circle key={dx} cx={fmt(a)} cy={fmt(b)} r={5} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />;
        })}
      </g>
    </ParentScale.Provider>
  );
};
