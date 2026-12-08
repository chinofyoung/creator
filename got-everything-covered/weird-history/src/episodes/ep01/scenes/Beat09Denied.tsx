import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Stamp } from "../../../kit/Stamp";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { beat, BeatProps } from "../timeline";
import { enter, jolt, Layer, PushIn, raysDeg, SkyBands, SkyDefs } from "./parts/Backdrop";
import { SLIP_H, TelegramSlip } from "./parts/Telegram";

const TO = "TO: MINISTER FOR DEFENCE, CANBERRA";

/** The three requests, top to bottom. Years are from the historical record; the wording is dramatised. */
const SLIPS = [
  { y: 400, rot: -3, fromX: -1100, year: "1934", message: "EMUS BACK STOP SEND HELP STOP", stampRot: -6 },
  { y: 765, rot: 2.2, fromX: 1100, year: "1943", message: "EMUS STILL HERE STOP HELP STOP", stampRot: 5 },
  { y: 1130, rot: -1.6, fromX: -1100, year: "1948", message: "MORE EMUS STOP PLEASE HELP STOP", stampRot: -4 },
];

/** Stamp centre in slip-local space: the clear strip under the message, toward the right. */
const STAMP_LOCAL: [number, number] = [190, SLIP_H / 2 - 52];
const stampPos = (s: (typeof SLIPS)[number]): [number, number] => {
  const a = (s.rot * Math.PI) / 180;
  const [lx, ly] = STAMP_LOCAL;
  return [475 + lx * Math.cos(a) - ly * Math.sin(a), s.y + lx * Math.sin(a) + ly * Math.cos(a)];
};

/** Beat-local frames of the three stamp sfx (timeline atFrame values are absolute). */
const stampFrames = (): number[] => {
  const b = beat(9);
  const s = b.sfx.filter((x) => x.file.includes("stamp")).map((x) => x.atFrame - b.startFrame);
  return [0, 1, 2].map((i) => s[i] ?? 41 + i * 41);
};

/**
 * Beat 9: "Farmers asked for help again. Several times. The army said no." Three telegram
 * slips slide in one after another; each is stamped DENIED in brick red right on its stamp sfx.
 */
export const Beat09Denied: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stamps = stampFrames();
  // each slip arrives a little before its stamp; each thump jolts the camera
  const shake = stamps.map((s) => jolt(f, s, 10, 10)).reduce<[number, number]>((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 800]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={475} cy={800} rays={28} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f)} />
          <SkyBands y0={1250} y1={1920} opacity={0.6} />
          {SLIPS.map((s, i) => {
            const at = stamps[i] - 18;
            if (f < at) return null;
            const p = enter(f, at, 13, 150);
            const x = interpolate(p, [0, 1], [s.fromX, 0]);
            // the slip squashes a touch under the stamp
            const squash = interpolate(f - stamps[i], [0, 2, 7], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <g key={i} transform={`translate(${475 + x},${s.y}) rotate(${s.rot}) scale(${1 + squash * 0.02},${1 - squash * 0.03})`}>
                <TelegramSlip year={s.year} to={TO} message={s.message} />
              </g>
            );
          })}
        </Layer>
        {SLIPS.map((s, i) => {
          const [sx, sy] = stampPos(s);
          return <Stamp key={i} text="DENIED" color={ink.brick} x={sx} y={sy} rotateDeg={s.rot + s.stampRot} enterFrame={stamps[i]} fontSize={72} />;
        })}
      </PushIn>
    </Paper>
  );
};
