import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Bucket } from "../../../kit/figures/Bucket";
import { Ghirlandina, MUSEUM_PLAQUE, MuseumCase } from "../../../kit/figures/ItalianCities";
import { BeatProps, ramp, segLocal, sfxLocal } from "../timeline";
import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { InkedStamp } from "./parts/Rivals";
import { ArchWindow, NightStars } from "./parts/Stage";

const FLOOR = 1330;
const C_X = 660;
const C_S = 1.42;
const WIN = { x0: 90, x1: 420, yTop: 330, ySill: 1110 };

/**
 * Beat 10: "And Modena kept it." The bucket sits in a museum glass case on a navy plinth, a little
 * brass plaque below; through a tall arched window behind, the Ghirlandina. "The bucket is still
 * there today," — "1325 → TODAY" stamps on the ding. "…seven hundred years later." The window sky
 * flickers day–night–day as the centuries race by; the bucket doesn't move.
 */
export const Beat10Museum: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const ding = sfxLocal(10, "ding", 58);
  const years = segLocal(10, 2); // "seven hundred years later."
  const cIn = enter(f, 0, 13, 120);
  const cy = interpolate(cIn, [0, 1], [900, 0]);
  // centuries flicking past in the window: night washes in and out, faster and faster
  const t = Math.max(0, f - years);
  const night = t > 0 && f < durationInFrames - 6 ? 0.5 - 0.5 * Math.cos(t * t * 0.012 + t * 0.25) : 0;
  const glint = ramp(f, 14, 34);
  const plaqueX = C_X + (MUSEUM_PLAQUE.x + MUSEUM_PLAQUE.width / 2) * C_S;
  const plaqueY = FLOOR + (MUSEUM_PLAQUE.y + MUSEUM_PLAQUE.height / 2) * C_S;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[C_X, 900]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          {/* gallery wall */}
          <rect x={0} y={0} width={1080} height={FLOOR} fill={ink.navy2} />
          <rect x={0} y={0} width={1080} height={FLOOR} fill="url(#ht-navy)" opacity={0.5} />
          <path d={`M0,${FLOOR - 120} L1080,${FLOOR - 120}`} stroke={ink.mustard} strokeWidth={10} />
          <path d={`M0,${FLOOR - 120} L1080,${FLOOR - 120}`} stroke={ink.outline} strokeWidth={3} opacity={0.6} />
          <ArchWindow id="ep05-b10-win" {...WIN}>
            <rect x={WIN.x0} y={WIN.yTop} width={WIN.x1 - WIN.x0} height={WIN.ySill - WIN.yTop} fill={ink.paper} />
            <circle cx={WIN.x0 + 90} cy={WIN.yTop + 260} r={160} fill="url(#ht-mustard)" opacity={0.6} />
            <rect x={WIN.x0} y={WIN.yTop} width={WIN.x1 - WIN.x0} height={WIN.ySill - WIN.yTop} fill={ink.navy} opacity={night * 0.92} />
            <NightStars x0={WIN.x0} x1={WIN.x1} y0={WIN.yTop + 40} y1={WIN.yTop + 420} k={night} />
            <Ghirlandina x={(WIN.x0 + WIN.x1) / 2 + 20} y={WIN.ySill + 120} scale={0.78} />
            {/* Modena's rooftops along the sill */}
            {[
              [WIN.x0 - 10, 150, 90],
              [WIN.x0 + 120, 120, 60],
              [WIN.x0 + 230, 140, 110],
            ].map(([x, w, h], i) => (
              <g key={i}>
                <rect x={x} y={WIN.ySill - h} width={w} height={h + 10} fill={i % 2 ? ink.mustard : ink.khaki} stroke={ink.outline} strokeWidth={5} />
                <path d={`M${x - 8},${WIN.ySill - h} L${x + w / 2},${WIN.ySill - h - 40} L${x + w + 8},${WIN.ySill - h}Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
              </g>
            ))}
          </ArchWindow>
          {/* gallery floor */}
          <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill={ink.khaki} />
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={i} d={`M${-200 + i * 260},${1920} L${120 + i * 170},${FLOOR}`} stroke={ink.outline} strokeWidth={4} opacity={0.35} />
          ))}
          <path d={`M0,${FLOOR} L1080,${FLOOR}`} stroke={ink.outline} strokeWidth={8} />
          <ellipse cx={C_X} cy={FLOOR + 6} rx={290} ry={30} fill={ink.outline} opacity={0.35} />
          <g transform={`translate(0,${cy})`}>
            <MuseumCase x={C_X} y={FLOOR} scale={C_S}>
              <Bucket x={0} y={0} scale={1.2} />
            </MuseumCase>
            <text x={plaqueX} y={plaqueY - 4} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={26} letterSpacing={2} fill={ink.navy}>
              LA SECCHIA
            </text>
            <text x={plaqueX} y={plaqueY + 26} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={26} letterSpacing={2} fill={ink.navy}>
              1325
            </text>
            {/* a glint sweeping across the glass once it lands */}
            {glint > 0 && glint < 1 && (
              <path
                d={`M${C_X - 200 + glint * 400},${FLOOR - 820} l40,0 l-120,460 l-40,0Z`}
                fill={ink.paper}
                opacity={0.6 * Math.sin(glint * Math.PI)}
              />
            )}
          </g>
        </Layer>
      </PushIn>
      <Layer>
        <InkedStamp f={f} at={ding} text="1325 → TODAY" x={490} y={250} color={ink.navy} size={66} rotateDeg={-3} plate />
      </Layer>
    </Paper>
  );
};
