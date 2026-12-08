import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { BreweryFacade, VatRow } from "../../../kit/figures/Brewery";
import { Londoner } from "../../../kit/figures/Londoner";
import { GeorgianHouse } from "../../../kit/figures/Georgian";
import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { Cobbles } from "../../ep03/scenes/parts/Town";
import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
import { FarRooftops, LondonSky, Smoke, VatHouse } from "./parts/London";

const HORIZON = 1040;
const STREET = 1300;
const FLOOR = 1330;
const VAT_S = 1.18;

/**
 * Beat 2: "OCT 17, 1814 · ST GILES". The Horse Shoe Brewery's street front, its chimney smoking.
 * On "giant wooden vats…" the front lifts away like a cutaway, revealing the vat house: towering
 * wooden vats bound with iron hoops on a plank gantry, the workers tiny beside them.
 */
export const Beat02Brewery: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const stampAt = sfxLocal(2, "stamp", 12);
  const vats = segLocal(2, 1); // "giant wooden vats held thousands of barrels of dark porter."
  const lift = smooth(ramp(f, vats - 6, vats + 12));
  const liftY = interpolate(lift, [0, 1], [0, -1960]);
  return (
    <Paper>
      {/* the vat house behind the front */}
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <VatHouse floor={FLOOR} />
          <VatRow x={540} y={FLOOR} scale={VAT_S} count={4} />
          {/* workers, tiny beside the vats: one on the gantry, two on the floor */}
          <Londoner x={300} y={FLOOR - (458 + 70) * VAT_S + 2} scale={0.3} variant="worker" pose="stroll" phase={(f / 30) % 1} facing="right" />
          <Londoner x={540} y={FLOOR + 6} scale={0.4} variant="worker" pose="note" facing="left" />
          <Londoner x={60 + f * 0.7} y={FLOOR + 10} scale={0.42} variant="worker" pose="stroll" phase={(f / 28) % 1} facing="right" />
        </Layer>
      </PushIn>
      {/* the street front, lifting away */}
      {lift < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${liftY}px)` }}>
          <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
            <Layer>
              <HalftoneDefs />
              <SkyDefs />
              <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
              <LondonSky horizon={HORIZON} />
              <FarRooftops y={HORIZON} spireX={900} />
              <GeorgianHouse x={-40} y={STREET} scale={1.1} variant={1} />
              <GeorgianHouse x={1110} y={STREET} scale={1.1} variant={0} />
              <Smoke x={790} y={470} t={f} scale={1.3} />
              <BreweryFacade x={475} y={STREET} scale={1.32} />
              <Cobbles y={STREET} seed={23} />
              {/* the cut edge of the lifting front */}
              <rect x={0} y={1905} width={1080} height={30} fill={ink.outline} />
            </Layer>
          </PushIn>
        </div>
      )}
      <Layer>
        <InkedStamp f={f} at={stampAt} text="OCT 17, 1814 · ST GILES" x={475} y={300} color={ink.brick} size={50} rotateDeg={-3} plate />
      </Layer>
    </Paper>
  );
};
