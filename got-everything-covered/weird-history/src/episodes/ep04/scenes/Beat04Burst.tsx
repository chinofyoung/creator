import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { ink } from "../../../kit/palette";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { MolassesTank, TANK_BURST_SEAM_X } from "../../../kit/figures/MolassesTank";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { ClockFace, FarSkyline, Flash, Harbor, WinterSky } from "./parts/Boston";

const HORIZON = 1180;
const STREET = 1420;
const TANK_X = 440;
const TANK_S = 1.9;
const SEAM_X = TANK_X + TANK_BURST_SEAM_X * TANK_S;
const SEAM_Y = STREET - 250 * TANK_S;

// The failing seam's rivets, in tank-local units, matching MolassesTank's own layout (wall top -438,
// bottom -58, edge bulge 22, rivet step 24 at this size): bottom rivet first, 17 in all.
const SEAM_BOT = -58 + 21.4;
const SEAM_TOP = -438 + 21.4;
const SEAM_RIVETS: number[] = [];
for (let ry = SEAM_BOT - 14; ry > SEAM_TOP + 10; ry -= 24 * 0.9) SEAM_RIVETS.push(ry);

/** An 8-point mustard spark, centre (x, y), radius r (tank-local units). */
const spark = (x: number, y: number, r: number) => {
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    const rr = i % 2 ? r * 0.36 : r * (i % 4 ? 0.7 : 1);
    pts.push(`${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `M${pts.join(" L")} Z`;
};

/**
 * Beat 4: "Just after noon, it burst." A clock reads twenty to one. The camera creeps in on the
 * seam as its rivets pop one by one (on the rivets sfx), then on "it burst" the wall splits,
 * a white flash, and molasses gushes from the gap. Dramatic, not funny.
 */
export const Beat04Burst: React.FC<BeatProps> = ({ beatFrame: f }) => {
  const rivets = sfxLocal(4, "rivets", 2);
  const burstAt = segLocal(4, 1); // "it burst."
  const pop = ramp(f, rivets + 2, burstAt - 4); // rivets pop: burst 0 → 0.55
  const split = smooth(ramp(f, burstAt - 2, burstAt + 12)); // the seam opens: 0.55 → 1
  const burst = pop * 0.55 + split * 0.45;
  // Camera creeps toward the seam while the rivets go, then jolts on the split.
  const zoom = interpolate(smooth(ramp(f, 0, burstAt)), [0, 1], [1.02, 1.4]) + 0.05 * smooth(ramp(f, burstAt, burstAt + 30));
  const shake = jolt(f, burstAt, 22, 16);
  const tremble = f > rivets && f < burstAt ? [Math.sin(f * 2.3) * 2.5, Math.cos(f * 3.1) * 2] : [0, 0];
  const flash = interpolate(f, [burstAt - 1, burstAt + 1, burstAt + 12], [0, 0.95, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const popped = Math.min(SEAM_RIVETS.length, Math.floor(pop * SEAM_RIVETS.length));
  const crackTop = popped > 0 ? SEAM_RIVETS[popped - 1] - 8 : SEAM_BOT;
  const crack = (() => {
    let d = `M${TANK_BURST_SEAM_X},${SEAM_BOT}`;
    const n = Math.max(1, Math.round((SEAM_BOT - crackTop) / 12));
    for (let i = 1; i <= n; i++) d += ` L${TANK_BURST_SEAM_X + (i % 2 ? 4 : -4)},${(SEAM_BOT - ((SEAM_BOT - crackTop) * i) / n).toFixed(1)}`;
    return d;
  })();
  const clockOut = 1 - ramp(f, burstAt, burstAt + 2); // gone under the flash
  return (
    <Paper>
      <AbsoluteFill
        style={{
          transform: `translate(${shake[0] + tremble[0]}px, ${shake[1] + tremble[1]}px) scale(${zoom})`,
          transformOrigin: `${SEAM_X}px ${SEAM_Y}px`,
        }}
      >
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <WinterSky horizon={HORIZON} />
          <FarSkyline y={HORIZON} steepleX={860} />
          <Harbor y0={HORIZON} y1={STREET} ships={false} />
          <MolassesTank x={TANK_X} y={STREET} scale={TANK_S} paint={1} burst={burst} />
          <Cobbles y={STREET} seed={31} />
          {/* rivet pops, made legible at phone size: a big spark at each rivet as it goes, and a
              crack opening up the seam behind them (the tank draws the rivet flying off) */}
          {split < 0.05 && (
            <g transform={`translate(${TANK_X},${STREET}) scale(${TANK_S})`}>
              {popped > 0 && (
                <path
                  d={crack}
                  fill="none"
                  stroke={ink.outline}
                  strokeWidth={7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              {popped > 0 && <path d={crack} fill="none" stroke={ink.mustard} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />}
              {SEAM_RIVETS.map((ry, i) => {
                const t = pop * SEAM_RIVETS.length - i;
                if (t <= 0 || t > 1.2) return null;
                const r = 34 * (1 - t / 1.2) + 10;
                return (
                  <g key={i}>
                    <path d={spark(TANK_BURST_SEAM_X, ry, r)} fill={ink.mustard} stroke={ink.outline} strokeWidth={3} strokeLinejoin="round" />
                    <circle cx={TANK_BURST_SEAM_X} cy={ry} r={r * 0.28} fill={ink.paper} />
                  </g>
                );
              })}
            </g>
          )}
        </Layer>
      </AbsoluteFill>
      <Layer>
        <g opacity={clockOut}>
          <ClockFace x={810} y={300} r={88} h={12} m={40} />
        </g>
      </Layer>
      <Flash opacity={flash} />
    </Paper>
  );
};
