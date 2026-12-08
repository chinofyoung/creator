import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { bodyFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Bucket } from "../../../kit/figures/Bucket";
import { Poet, POET_SCROLL_TITLE } from "../../../kit/figures/Poet";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Curtains, FlashBurst, Spotlight, Twinkle } from "./parts/Stage";

const FLOOR = 1300;
const P_S = 2.35;
const P_X = 245;
/** Camera flashes going off at the famous bucket: [beat-local frame, x, y]. */
const FLASHES: [number, number, number][] = [
  [6, 250, 720],
  [15, 760, 600],
  [24, 330, 1020],
  [33, 700, 930],
  [43, 230, 520],
  [52, 820, 780],
];

/**
 * Beat 9: "But the bucket got all the fame." The bucket alone on a stage in a spotlight, striking a
 * heroic tilt while camera flashes pop and stars twinkle. "A poet even wrote an epic about it."
 * The bucket glides up to a smaller spotlight at the right and a 1600s poet slides in at his
 * lectern, quill scratching (on the quill sfx), the scroll titled "THE STOLEN BUCKET".
 */
export const Beat09Epic: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const poetSeg = segLocal(9, 1); // "A poet even wrote an epic about it."
  const quill = sfxLocal(9, "quill", 66);
  const move = smooth(ramp(f, poetSeg - 10, poetSeg + 8));
  const pIn = enter(f, poetSeg - 8, 13, 130);
  const px = interpolate(pIn, [0, 1], [-700, P_X]);
  const writing = ramp(f, quill, quill + 55);
  // the bucket: centre stage and big, then up to the right
  const bx = interpolate(move, [0, 1], [475, 832]);
  const by = interpolate(move, [0, 1], [1170, 640]);
  const bs = interpolate(move, [0, 1], [1.75, 1.05]);
  const heroic = Math.sin(f / 9) * 0.12 + 0.18 * (1 - move);
  const bob = Math.abs(Math.sin(f / 7)) * 14 * (1 - move * 0.5);
  const intro = enter(f, 0, 12, 160);
  const titleX = px + (POET_SCROLL_TITLE.x + POET_SCROLL_TITLE.width / 2) * P_S;
  const titleY = FLOOR + (POET_SCROLL_TITLE.y + POET_SCROLL_TITLE.height / 2) * P_S;
  const titleOn = ramp(f, quill - 4, quill + 4);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <rect x={0} y={0} width={1080} height={FLOOR} fill={ink.navy} />
          <rect x={0} y={0} width={1080} height={FLOOR} fill="url(#ht-ink)" opacity={0.2} />
          {/* stage floor boards */}
          <rect x={0} y={FLOOR} width={1080} height={620} fill={ink.khaki} />
          {Array.from({ length: 7 }).map((_, i) => (
            <path key={i} d={`M0,${FLOOR + 40 + i * 70} L1080,${FLOOR + 40 + i * 70}`} stroke={ink.outline} strokeWidth={4} opacity={0.4} />
          ))}
          <path d={`M0,${FLOOR} L1080,${FLOOR}`} stroke={ink.outline} strokeWidth={8} />
          <Spotlight x={interpolate(move, [0, 1], [475, 860])} y0={150} fx={bx} fy={interpolate(move, [0, 1], [FLOOR - 10, by + 30])} poolW={interpolate(move, [0, 1], [460, 260])} opacity={intro} />
          {move > 0.6 && (
            <g opacity={ramp(move, 0.6, 1)}>
              {/* a little pedestal for the bucket up on the right */}
              <path d={`M${bx - 110},${by + 14} L${bx + 110},${by + 14} L${bx + 90},${FLOOR} L${bx - 90},${FLOOR}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
              <path d={`M${bx - 110},${by + 14} L${bx + 110},${by + 14} L${bx + 90},${FLOOR} L${bx - 90},${FLOOR}Z`} fill="url(#ht-brick)" opacity={0.2} />
              <rect x={bx - 128} y={by - 4} width={256} height={26} fill={ink.navy2} stroke={ink.outline} strokeWidth={6} />
            </g>
          )}
          {FLASHES.map(([at, x, y], i) => (
            <FlashBurst key={i} x={x} y={y} t={ramp(f, at, at + 9)} r={78} />
          ))}
          <g transform={`translate(0,${-bob * intro})`}>
            <g transform={`translate(${bx},${by}) rotate(${heroic * 30}) translate(${-bx},${-by})`}>
              <Bucket x={bx} y={by} scale={bs * intro} />
            </g>
          </g>
          {[0, 1, 2, 3].map((i) => {
            const a = (i / 4) * Math.PI * 2 + f / 14;
            const rr = 230 * bs;
            const tw = 0.5 + 0.5 * Math.sin(f / 5 + i * 1.6);
            return <Twinkle key={i} x={bx + Math.cos(a) * rr * 0.75} y={by - 150 * bs + Math.sin(a) * rr * 0.5} s={(14 + 16 * tw) * intro} color={i % 2 ? ink.mustard : ink.paper} />;
          })}
          {pIn > 0.01 && (
            <g>
              <Poet x={px} y={FLOOR} scale={P_S} facing="right" writing={writing} />
              <text
                x={titleX}
                y={titleY + 13}
                textAnchor="middle"
                fontFamily={bodyFont}
                fontWeight={700}
                fontSize={38}
                letterSpacing={1}
                textLength={POET_SCROLL_TITLE.width * P_S - 26}
                lengthAdjust="spacingAndGlyphs"
                fill={ink.brick}
                opacity={titleOn}
              >
                THE STOLEN BUCKET
              </text>
            </g>
          )}
          <Curtains top={0} />
        </Layer>
      </PushIn>
    </Paper>
  );
};
