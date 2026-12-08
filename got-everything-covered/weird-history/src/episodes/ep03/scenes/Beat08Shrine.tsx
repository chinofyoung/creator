import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Dancer, DancerTint } from "../../../kit/figures/Dancer";
import { HillChapel, Stage } from "../../../kit/figures/MedievalTown";
import { BeatProps, dancePhase, segLocal, sfxLocal } from "../timeline";
import { enter, jolt, Layer, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { SilDefs } from "./parts/Town";
import { SquareBackdrop, STAGE } from "./parts/StageSet";
import { BellRings, ImpactTicks, NoMusicSign } from "./parts/Props";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (t: number) => t * t * (3 - 2 * t);

const SIGN = { x: 475, y: 560 };
const CHAPEL = { x: 790, y: 760, scale: 0.92 };

/** The climb: a cubic from the foot of the hill (left, near) up to the chapel's plateau. */
const PATH: [number, number][] = [
  [10, 1320],
  [380, 1290],
  [500, 900],
  [700, 712],
];
/** Distant peaks behind the hill (a mountain shrine): [x, peak y]. */
const PEAKS: [number, number][] = [
  [-120, 880], [90, 700], [260, 820], [420, 640], [600, 790], [820, 610], [1000, 760], [1200, 660],
];
const bez = (u: number): [number, number] => {
  const v = 1 - u;
  const [a, b, c, d] = PATH;
  return [
    v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0],
    v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1],
  ];
};

/** The pilgrims: [start position along the path, variant, tint, loop offset]. Leader first. */
const LINE: [number, "troffea" | "woman" | "man", DancerTint, number][] = [
  [0.66, "troffea", "khaki", 0],
  [0.54, "man", "mustard", 7],
  [0.43, "woman", "navy2", 13],
  [0.32, "woman", "khaki", 4],
  [0.21, "man", "brick", 10],
  [0.1, "woman", "mustard", 16],
];
const SPEED = 0.0011; // path per frame: a slow, tired trudge

/**
 * Beat 8: "So they banned the music" – the empty stage, and a NO MUSIC notice (a crossed-out lute)
 * slams onto its posts on the stamp. On "and sent the dancers to a mountain shrine" the frame
 * slides to a hill: a line of weary dancers trudges up the ridge toward a little chapel, whose
 * bell tolls. On "In red shoes." the camera drops to the nearest pilgrim's bright brick shoes.
 */
export const Beat08Shrine: React.FC<BeatProps> = ({ beatFrame: f }) => {
  const signAt = sfxLocal(8, "stamp", 10);
  const bellAt = sfxLocal(8, "bell", 112);
  const hillAt = segLocal(8, 1) - 8; // just ahead of "and sent the dancers..."
  const shoesAt = segLocal(8, 2); // "In red shoes."
  const pSign = enter(f, signAt - 4, 11, 260);
  const signY = interpolate(pSign, [0, 1], [-900, 0]);
  const shakeA = jolt(f, signAt, 18, 10);
  const slide = ease(interpolate(f, [hillAt, hillAt + 12], [0, 1], clamp));
  // the zoom onto the shoes of the last pilgrim in line (nearest the camera)
  const pZoom = ease(interpolate(f, [shoesAt - 4, shoesAt + 14], [0, 1], clamp));
  const tail = LINE.length - 1;
  const tailU = (k: number) => LINE[tail][0] + SPEED * Math.max(0, k - hillAt);
  const focus = bez(tailU(f)); // track the walker, so the shoes stay framed
  const z = 1 + 2.4 * pZoom;
  const target: [number, number] = [475, 1200];
  const fx = focus[0] + (target[0] - focus[0]) * pZoom;
  const fy = focus[1] + (target[1] - focus[1]) * pZoom;
  const bell: [number, number] = [CHAPEL.x, CHAPEL.y + CHAPEL.scale * (-60 - 262)];
  return (
    <Paper>
      {/* A: the empty stage and the ban */}
      {slide < 1 && (
        <AbsoluteFill style={{ transform: `translate(${-1080 * slide + shakeA[0]}px, ${shakeA[1]}px)` }}>
          <Layer>
            <HalftoneDefs />
            <SkyDefs />
            <SilDefs />
            <SquareBackdrop rays={f} />
            <Stage x={STAGE.x} y={STAGE.y} scale={STAGE.scale} />
            <g transform={`translate(0,${signY})`}>
              <NoMusicSign x={SIGN.x} y={SIGN.y} scale={0.92} postsTo={1190} />
            </g>
          </Layer>
        </AbsoluteFill>
      )}
      {/* B: the climb to the shrine */}
      {slide > 0 && (
        <AbsoluteFill style={{ transform: `translateX(${1080 * (1 - slide)}px)` }}>
          <Layer>
            <HalftoneDefs />
            <SkyDefs />
            <g transform={`translate(${fx},${fy}) scale(${z}) translate(${-focus[0]},${-focus[1]})`}>
              <rect x={-3000} y={-3000} width={7000} height={8000} fill={ink.paper} />
              <g opacity={0.35}>
                <Sunburst cx={CHAPEL.x} cy={CHAPEL.y - 200} rays={22} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} radius={1700} />
              </g>
              {/* the mountains, with paper snowcaps */}
              <path d={`M-400,1100 ${PEAKS.map(([px, py]) => `L${px},${py}`).join(" ")} L1480,1100Z`} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
              {PEAKS.map(([px, py], i) => (
                <path key={i} d={`M${px - 38},${py + 46} L${px},${py} L${px + 38},${py + 46} L${px + 14},${py + 34} L${px},${py + 48} L${px - 14},${py + 34}Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
              ))}
              <rect x={-400} y={1000} width={1880} height={1400} fill={ink.navy2} />
              {/* the hill: the walkers climb its top edge */}
              <path
                d={`M-3000,1324 L${PATH[0][0]},${PATH[0][1]} C${PATH[1][0]},${PATH[1][1]} ${PATH[2][0]},${PATH[2][1]} ${PATH[3][0]},${PATH[3][1]} L3000,712 L3000,5000 L-3000,5000Z`}
                fill={ink.khaki}
                stroke={ink.outline}
                strokeWidth={8}
              />
              <rect x={-3000} y={700} width={7000} height={5000} fill="url(#ht-navy)" opacity={0.12} />
              <HillChapel x={CHAPEL.x} y={CHAPEL.y} scale={CHAPEL.scale} />
              <BellRings x={bell[0]} y={bell[1]} f={f - bellAt} size={0.9} />
              {LINE.map(([u0, variant, tint, off], i) => {
                const u = Math.min(0.97, u0 + SPEED * Math.max(0, f - hillAt));
                const [px, py] = bez(u);
                const s = interpolate(u, [0, 1], [0.8, 0.4]);
                return (
                  <Dancer
                    key={i}
                    x={px}
                    y={py + 4}
                    scale={s}
                    variant={variant}
                    tint={tint}
                    facing="right"
                    pose="walk"
                    shoes="red"
                    phase={dancePhase(f, off, 30)}
                    expression={variant === "man" || s < 0.5 ? "dazed" : "weary"}
                  />
                );
              })}
            </g>
            {/* a little shine on the red shoes */}
            {pZoom > 0.9 && <ImpactTicks x={target[0] + 24} y={target[1] - 6} f={(f - shoesAt - 14) % 15} r={110} />}
          </Layer>
        </AbsoluteFill>
      )}
    </Paper>
  );
};
