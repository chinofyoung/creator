import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { RED } from "../../../kit/inks";
import { clamp01 } from "../../../kit/anim";
import { IndexCard } from "../../../kit/paper";
import { Boeing727 } from "../../figures/aircraft";
import { EvidencePrint, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { MapWestCoast } from "../parts/places2";
import { camAt, DeskStage, driftAt, ramp, typedLines } from "../parts/stage";

/**
 * Chapter 2, the route: 2.5 a schematic west-coast map, Mexico City ringed, the red line Seattle -> Reno
 * and a dotted line on toward Mexico (ROUTE APPROXIMATE up for the whole beat); 2.6 the FLIGHT
 * INSTRUCTIONS card types one line per typewriter hit, the 727 print beside it lowers its gear and then
 * its aft stair, and AFT STAIRS OPEN is underlined in red.
 */

/** 2.5 "He wanted Mexico City, with a fuel stop in Reno, Nevada. And he told them exactly how to fly." */
export const B25Route: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const mexico = wordAt("2.5", "Mexico");
  const cityEnd = wordEnd("2.5", "City,");
  const fuel = wordAt("2.5", "fuel");
  const nevada = wordEnd("2.5", "Nevada.");
  const told = wordAt("2.5", "told");
  const lines = ["DESTINATION", "MEXICO CITY", "FUEL STOP: RENO, NV"];
  const typed = typedLines(f, lines, [0, mexico, fuel], 0.6);
  const cam = camAt(
    [
      [0, { x: 920, y: 560, scale: 1.06 }],
      [cityEnd, { x: 960, y: 580, scale: 1.0 }],
      [nevada, { x: 940, y: 520, scale: 1.06 }],
      [told, { x: 960, y: 520, scale: 1.08 }],
      [200, { x: 960, y: 510, scale: 1.1 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} overlay={<TypedTag text="ROUTE APPROXIMATE" x={1580} y={150} size={36} rot={2} dot enterFrame={-20} />}>
      <IndexCard x={200} y={300} w={460} h={300} rot={-2} title={lines[0]} lines={lines.slice(1)} size={30} titleSize={30} typeProgress={typed} enter={1} pin={{ x: 240, y: 18 }} />
      <EvidencePrint x={680} y={70} w={680} h={880} rot={1} enterFrame={-40} label="SCHEMATIC · NOT TO SCALE" labelSize={28}>
        <MapWestCoast
          drift={driftAt(f, 0.3)}
          ring={ramp(f, cityEnd + 2, 14)}
          route={ramp(f, fuel - 2, 40, Easing.inOut(Easing.sin))}
          onward={ramp(f, nevada - 4, 40, Easing.inOut(Easing.sin))}
        />
      </EvidencePrint>
    </DeskStage>
  );
};

const INSTR = ["UNDER 10,000 FT", "SLOW", "GEAR DOWN", "FLAPS 15°", "UNPRESSURIZED", "AFT STAIRS OPEN"];
const CARD = { x: 150, y: 150, w: 820, h: 640, size: 46, titleSize: 34 };

/** 2.6 "Low, under ten thousand feet. Slow. Landing gear down. Wing flaps lowered. The cabin unpressurized. And the rear stairs, open." */
export const B26Instructions: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const gear = wordAt("2.6", "gear");
  const stairs = wordAt("2.6", "stairs,");
  const open = wordAt("2.6", "open.");
  // one line per typewriter hit (two of them retimed in DBC.tsx so no line is half-typed in a review frame)
  const starts = [0, wordAt("2.6", "under"), wordAt("2.6", "Slow."), wordAt("2.6", "Landing"), 154, wordAt("2.6", "cabin"), 264];
  const typed = typedLines(f, ["FLIGHT INSTRUCTIONS", ...INSTR], starts, 0.6);
  // the red underline under the last line (IndexCard line metrics: lines start 18 px under the title rule)
  const lineH = CARD.size * 1.21;
  const linesTop = 34 + CARD.titleSize * 1.5 + 18;
  const uy = linesTop + 5 * lineH + CARD.size * 1.12;
  const uw = INSTR[5].length * CARD.size * 0.6;
  const u = clamp01(ramp(f, open - 2, 14));
  const cam = camAt(
    [
      [0, { x: 720, y: 470, scale: 1.16 }],
      [150, { x: 800, y: 500, scale: 1.1 }],
      [stairs - 10, { x: 960, y: 540, scale: 1.0 }],
      [326, { x: 1000, y: 550, scale: 1.04 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam}>
      <EvidencePrint x={1080} y={250} w={720} h={480} rot={2} enterFrame={-40} label="THE 727 · AS ORDERED" labelSize={30}>
        <Boeing727 view="side" lights rain gear={f >= gear} stairs={ramp(f, stairs - 4, 24)} drift={driftAt(f, 0.35)} x={545} scale={1.2} />
      </EvidencePrint>
      <IndexCard x={CARD.x} y={CARD.y} w={CARD.w} h={CARD.h} rot={-1.2} title="FLIGHT INSTRUCTIONS" lines={INSTR} size={CARD.size} titleSize={CARD.titleSize} typeProgress={typed} enter={1} pin={{ x: 410, y: 18 }}>
        {u > 0 ? (
          <svg width={CARD.w} height={CARD.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path d={`M30,${uy} Q${30 + uw / 2},${uy + 7} ${40 + uw},${uy - 3}`} pathLength={1} stroke={RED} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray={`${u} 2`} opacity={0.92} />
          </svg>
        ) : null}
      </IndexCard>
    </DeskStage>
  );
};
