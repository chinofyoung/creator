import React from "react";
import { ink } from "../palette";
import { LewisGun } from "./LewisGun";
import { Soldier } from "./Soldier";
import { ell, offFor, ParentScale, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";

export type TruckProps = {
  /** Ground point under the middle of the truck, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 720 px long, 440 px tall with the gun. */
  scale?: number;
  /** Direction of travel (cab end). Default "right". */
  facing?: "left" | "right";
  /** 0..1 vertical jolt: body lifts and tips, front wheel hops. Animate e.g. |sin|. */
  bounce?: number;
  /** Lewis gun on a tripod in the bed, aimed back over the tailgate. */
  withGun?: boolean;
  /** 0..1 = one full wheel rotation (seamless at 1), independent of bounce. Animate as (frame / N) % 1. */
  wheelPhase?: number;
  /**
   * Optional figures standing in the bed (e.g. a gunner), drawn behind the gun and the bed's side
   * panel. Coordinates are truck-local, drawn as if facing right: the bed floor is at y = -180,
   * spanning x = -320..-28 (see TRUCK_BED).
   */
  crew?: React.ReactNode;
};

/** Truck-local anchors (facing right, ground centre at 0,0) for composing crew in the bed. */
export const TRUCK_BED = { floorY: -180, x0: -320, x1: -28, gunnerX: -70 };

// The body is drawn in the approved test frame's coordinates, then shifted so the
// ground centre sits at the origin.
const OX = 380;
const OY = 1442;
const WINDOW = "M370,1022 L478,1022 L514,1126 L370,1126Z";

/** A 1930s flatbed truck in brick and mustard, with a driver and an optional Lewis gun. */
export const Truck: React.FC<TruckProps> = ({ x, y, scale = 1, facing = "right", bounce = 0, withGun = true, wheelPhase, crew }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("truck");
  const dir = facing === "left" ? -1 : 1;
  const b = Math.max(0, Math.min(1, bounce));
  // Spoke rotation: one full turn per wheelPhase unit; without it, the old small bounce-driven turn.
  const spin = wheelPhase === undefined ? b * 0.6 : (((wheelPhase % 1) + 1) % 1) * Math.PI * 2;

  const planks = [];
  for (let i = 0; i < 6; i++) planks.push(`M60,${1156 + i * 17} L352,${1156 + i * 17}`);

  const wheel = (cx: number, cy: number, key: string) => (
    <g key={key}>
      <circle cx={cx} cy={cy} r={90} fill={ink.outline} />
      <circle cx={cx} cy={cy} r={64} fill="none" stroke={ink.paper} strokeWidth={3} opacity={0.25} />
      {/* tyre valve: makes a full rotation visible */}
      <circle cx={cx + Math.cos(spin) * 70} cy={cy + Math.sin(spin) * 70} r={5} fill={ink.mustard} />
      <circle cx={cx} cy={cy} r={48} fill={ink.paper} stroke={ink.outline} strokeWidth={w} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2 + spin;
        return (
          <path
            key={i}
            d={`M${cx + Math.cos(a) * 16},${cy + Math.sin(a) * 16} L${cx + Math.cos(a) * 46},${cy + Math.sin(a) * 46}`}
            stroke={ink.outline}
            strokeWidth={w * 0.7}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={16} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.8} />
    </g>
  );

  return (
    <ParentScale.Provider value={screen}>
      <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
        <defs>
          <clipPath id={`${id}-win`}>
            <path d={WINDOW} />
          </clipPath>
        </defs>
        <g transform={`translate(${-OX},${-OY})`}>
          {/* ground shadow */}
          <path d="M30,1436 L700,1436 L740,1462 L0,1462Z" fill={ink.outline} opacity={0.3} />
          {wheel(168, 1352, "w1")}
          {wheel(478, 1352 - 14 * b, "w2")}
          {/* everything sprung: lifts and tips back on a jolt */}
          <g transform={`translate(0,${-28 * b}) rotate(${-3 * b} 168 1352)`}>
            {/* chassis */}
            <Plate d="M40,1262 L640,1262 L640,1304 L40,1304Z" fill={ink.navy2} w={w} off={off} />
            {/* cab */}
            <Plate
              d="M350,1262 L350,1018 Q350,992 378,992 L488,992 L528,1128 L632,1138 Q660,1144 660,1176 L660,1262Z"
              fill={ink.brick}
              w={w}
              off={off}
            />
            <path d="M362,1136 L362,1250 M362,1192 L520,1192" stroke={ink.outline} strokeWidth={w * 0.55} fill="none" />
            <path d={WINDOW} fill={ink.paper} />
            <path d={WINDOW} fill="url(#ht-navy)" opacity={0.5} />
            {/* driver, seen through the window */}
            <g clipPath={`url(#${id}-win)`}>
              <Soldier x={428} y={1244} scale={0.66} pose="stand" expression="gritted" />
            </g>
            <Plate d="M364,1122 L516,1122 L516,1142 L364,1142Z" fill={ink.brick} w={w} off={off} />
            <path d={WINDOW} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
            {/* hood louvres, radiator, headlamp, bumper */}
            {!lod && <path d="M538,1150 L538,1250 M566,1152 L566,1250 M594,1154 L594,1250" stroke={ink.outline} strokeWidth={w * 0.55} />}
            <Plate d="M656,1160 L692,1160 L692,1262 L656,1262Z" fill={ink.paper} w={w} off={off} />
            <path d="M666,1170 L666,1252 M676,1170 L676,1252 M684,1170 L684,1252" stroke={ink.outline} strokeWidth={w * 0.4} />
            <Plate d={ell(676, 1146, 24, 20)} fill={ink.mustard} w={w} off={off} />
            <Plate d="M648,1290 L708,1290 L708,1312 L648,1312Z" fill={ink.navy2} w={w} off={off} />
            {/* fenders */}
            <Plate d="M72,1352 Q72,1238 168,1238 Q264,1238 264,1352 L242,1352 Q242,1270 168,1270 Q94,1270 94,1352Z" fill={ink.brick} w={w} off={off} />
            <Plate d="M382,1352 Q382,1238 478,1238 Q574,1238 574,1352 L552,1352 Q552,1270 478,1270 Q404,1270 404,1352Z" fill={ink.brick} w={w} off={off} />
            {/* bed back wall (behind crew) */}
            <path d="M60,1176 L352,1176 L352,1262 L60,1262Z" fill={ink.outline} opacity={0.35} />
            {crew && <g transform={`translate(${OX},${OY})`}>{crew}</g>}
            {withGun && <LewisGun x={200} y={1206} scale={0.7} angleDeg={174} />}
            {/* bed side panel: low flatbed sides with planks */}
            <Plate d="M60,1196 L352,1196 L352,1262 L60,1262Z" fill={ink.mustard} w={w} off={off} />
            {!lod && <path d={planks.slice(3).join(" ")} stroke={ink.outline} strokeWidth={w * 0.5} />}
            <path d="M60,1196 L352,1196 L352,1214 L60,1214Z" fill="url(#ht-brick)" opacity={0.5} />
            <Plate d="M50,1184 L362,1184 L362,1204 L50,1204Z" fill={ink.brick} w={w} off={off} />
            <Plate d="M56,1204 L72,1204 L72,1262 L56,1262Z M334,1204 L350,1204 L350,1262 L334,1262Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} />
          </g>
          {b > 0.15 && (
            <path
              d={`M60,1450 l-40,0 M90,1462 l-60,0 M400,1450 l-30,0`}
              stroke={ink.outline}
              strokeWidth={w * 0.8}
              strokeLinecap="round"
              opacity={Math.min(1, b * 1.5)}
            />
          )}
        </g>
      </g>
    </ParentScale.Provider>
  );
};
