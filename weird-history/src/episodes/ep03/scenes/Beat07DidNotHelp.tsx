import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Stamp } from "../../../kit/Stamp";
import { ink } from "../../../kit/palette";
import { beat, BeatProps, sfxLocal } from "../timeline";
import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { SilDefs } from "./parts/Town";
import { BAND, DECK, MUSICIAN_SCALE, StageSet } from "./parts/StageSet";
import { SourNote } from "./parts/Props";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ORIGIN: [number, number] = [475, 1050];
const STAMP = { x: 475, y: 470 };

/**
 * Beat 7, the comic peak: "It did not help." Beat 6's stage carries straight on (same layout,
 * same loop phases) until the slam, where everything freezes, the frame washes out like a
 * stopped film, and a huge brick "DID NOT HELP" stamp slams onto the council's cure. Then the
 * one thing still moving: the fife lets out a sour, sagging note.
 */
export const Beat07DidNotHelp: React.FC<BeatProps> = ({ beatFrame: f }) => {
  const freezeAt = sfxLocal(7, "slam", 12);
  const sourAt = sfxLocal(7, "sour", 18);
  const frozen = f >= freezeAt;
  // (the stamp cuts in on the slam, 2 frames into its thump, so it is already solid on that frame)
  // pick up beat 6's clock, then stop it dead on the slam
  const t = beat(6).durationInFrames + Math.min(f, freezeAt);
  const zoom = frozen ? 1.12 : 1.06; // beat 6 ends its push-in at 1.06; the freeze snaps in
  const shake = jolt(f, freezeAt, 26, 12);
  const flash = frozen ? interpolate(f, [freezeAt, freezeAt + 5], [0.5, 0], clamp) : 0;
  const slam = interpolate(f, [freezeAt, freezeAt + 3], [1.35, 1], clamp);
  const [, fifeX] = BAND.find(([i]) => i === "fife") ?? ["fife", 330, 0];
  const tip: [number, number] = [fifeX + 106 * MUSICIAN_SCALE, DECK - 248 * MUSICIAN_SCALE];
  return (
    <Paper>
      <AbsoluteFill
        style={{
          transform: `translate(${shake[0]}px, ${shake[1]}px) scale(${zoom})`,
          transformOrigin: `${ORIGIN[0]}px ${ORIGIN[1]}px`,
        }}
      >
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <SilDefs />
          <StageSet t={t} />
          {frozen && (
            <g>
              {/* freeze-frame: washed out, with a coarse navy screen over it */}
              <rect x={-200} y={-200} width={1480} height={2320} fill={ink.paper} opacity={0.38} />
              <rect x={-200} y={-200} width={1480} height={2320} fill="url(#ht-navy)" opacity={0.22} />
            </g>
          )}
          <SourNote x={tip[0]} y={tip[1]} f={f - sourAt} />
          <rect x={-200} y={-200} width={1480} height={2320} fill={ink.paper} opacity={flash} />
        </Layer>
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${slam})`, transformOrigin: `${STAMP.x}px ${STAMP.y}px` }}>
        {/* a paper slab under the stamp, so it reads hard against the frozen frame */}
        {frozen && (
          <div
            style={{
              position: "absolute",
              left: STAMP.x - 430,
              top: STAMP.y - 88,
              width: 860,
              height: 176,
              background: ink.paper,
              opacity: 0.9,
              transform: "rotate(-8deg)",
              boxShadow: `10px 12px 0 ${ink.outline}`,
            }}
          />
        )}
        {frozen && <Stamp text="DID NOT HELP" color={ink.brick} x={STAMP.x} y={STAMP.y} rotateDeg={-8} enterFrame={freezeAt - 2} fontSize={104} />}
      </AbsoluteFill>
    </Paper>
  );
};
