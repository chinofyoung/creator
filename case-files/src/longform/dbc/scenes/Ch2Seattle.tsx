import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { IndexCard } from "../../../kit/paper";
import { Boeing727, Parachute } from "../../figures/aircraft";
import { MoneyBag } from "../../figures/objects";
import { EvidencePrint, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt } from "../timeline";
import { CopyStand, CrewRow, FilmStrip, ForwardStairs } from "../parts/places2";
import { Dissolve } from "../parts/shots";
import { camAt, DeskStage, driftAt, lerpF, PrintStage, ramp, typedLines } from "../parts/stage";

/**
 * Chapter 2, Seattle: 2.1 the lone jet on a half-lit, wet apron; 2.2 the twenties under a copy camera,
 * a strip of negative unspooling (serials recorded); 2.3 the bag and the parachutes come aboard, then
 * the passengers file down the forward stair into the rain; 2.4 the empty stair, NO INJURIES, and four
 * crew still aboard.
 */

/** 2.1 "At about a quarter to six, Flight 305 landed in Seattle, on a remote, half-lit stretch of the airfield." */
export const B21Seattle: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const landed = wordAt("2.1", "landed");
  const cam = camAt(
    [
      [0, { x: 900, y: 520, scale: 1.0 }],
      [landed, { x: 960, y: 560, scale: 1.08 }],
      [224, { x: 1010, y: 590, scale: 1.2 }],
    ],
    f,
  );
  // the jet rolls the last few yards to a stop under the floods
  const jx = lerpF(f, [0, 90], [690, 560], Easing.out(Easing.cubic));
  return (
    <PrintStage cam={cam} overlay={<TypedTag text="SEATTLE · ABOUT 5:45 PM" x={1360} y={150} size={44} rot={-1.5} dot enterFrame={landed - 2} typeFrames={14} />}>
      <Boeing727 view="tarmac" lights rain drift={driftAt(f, 0.4)} x={jx} stairs={0} />
    </PrintStage>
  );
};

/** 2.2 "A Seattle bank had gathered the ransom: ten thousand twenty-dollar bills. Before it went out, the FBI photographed every serial number." */
export const B22Serials: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const ten = wordAt("2.2", "ten");
  const photo = wordAt("2.2", "photographed");
  const every = wordAt("2.2", "every");
  const pulse = (a: number) => lerpF(f, [a, a + 2, a + 9], [0, 1, 0]);
  const flash = Math.max(pulse(photo + 2), pulse(every), pulse(photo + 40), pulse(photo + 56));
  const cam = camAt(
    [
      [0, { x: 760, y: 520, scale: 1.12 }],
      [ten, { x: 700, y: 540, scale: 1.24 }],
      [photo - 6, { x: 740, y: 560, scale: 1.18 }],
      [279, { x: 960, y: 590, scale: 1.0 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} overlay={<TypedTag text="10,000 × $20 · SERIALS RECORDED" x={1250} y={100} size={40} rot={-1} dot enterFrame={photo} typeFrames={16} />}>
      <EvidencePrint x={170} y={210} w={1060} h={590} rot={-1.5} enterFrame={-30} label="EXHIBIT · THE RANSOM, PHOTOGRAPHED" labelSize={32}>
        <CopyStand drift={driftAt(f, 0.3)} flash={flash} />
      </EvidencePrint>
      <FilmStrip x={420} y={820} frames={7} len={ramp(f, photo + 4, 60, Easing.out(Easing.quad))} rot={-3} />
    </DeskStage>
  );
};

/** 2.3 "The money bag and the parachutes were brought aboard. And Cooper let the passengers go." */
export const B23Passengers: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const money = wordAt("2.3", "money");
  const chutes = wordAt("2.3", "parachutes");
  const and = wordAt("2.3", "And", 2);
  const let_ = wordAt("2.3", "let");
  const camA = camAt(
    [
      [0, { x: 760, y: 560, scale: 1.12 }],
      [and + 12, { x: 1060, y: 540, scale: 1.04 }],
    ],
    f,
  );
  const camB = camAt(
    [
      [and - 4, { x: 820, y: 560, scale: 1.12 }],
      [168, { x: 1000, y: 620, scale: 1.2 }],
    ],
    f,
  );
  const a = (
    <DeskStage cam={camA}>
      <EvidencePrint x={140} y={170} w={780} h={600} rot={-2} enterFrame={money - 24} dur={22} from="left" label="THE RANSOM BAG" labelSize={32}>
        <MoneyBag drift={driftAt(f, 0.3)} />
      </EvidencePrint>
      <EvidencePrint x={1000} y={230} w={780} h={560} rot={2} enterFrame={chutes - 6} dur={22} from="right" label="THE PARACHUTES" labelSize={32}>
        <Parachute packed count={4} />
      </EvidencePrint>
    </DeskStage>
  );
  const b = (
    <PrintStage cam={camB}>
      <ForwardStairs drift={driftAt(f, 0.4)} n={7} walk={lerpF(f, [let_ - 14, 168], [0, 0.62])} />
    </PrintStage>
  );
  return <Dissolve f={f} at={and - 6} len={12} a={a} b={b} />;
};

/** 2.4 "No one on Flight 305 was hurt. But four crew were still aboard." */
export const B24NoInjuries: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const hurt = wordAt("2.4", "hurt.");
  const four = wordAt("2.4", "four");
  const lines = ["FLIGHT 305 · SEATTLE", "NO INJURIES", "4 CREW STILL ABOARD"];
  const typed = typedLines(f, lines, [26, hurt, four + 4], 0.6);
  const cam = camAt(
    [
      [0, { x: 600, y: 470, scale: 1.55 }],
      [24, { x: 640, y: 480, scale: 1.45 }],
      [hurt, { x: 960, y: 540, scale: 1.0 }],
      [154, { x: 1000, y: 540, scale: 1.05 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam}>
      <EvidencePrint x={130} y={160} w={900} h={620} rot={-1.5} enterFrame={-40} label="THE FORWARD STAIR · EMPTY" labelSize={32}>
        <ForwardStairs drift={driftAt(f, 0.4, 0.6)} n={0} />
      </EvidencePrint>
      <IndexCard x={1090} y={250} w={700} h={540} rot={1.5} title={lines[0]} lines={lines.slice(1)} size={44} titleSize={34} typeProgress={typed} enter={ramp(f, 8, 18)} from="right" pin={{ x: 350, y: 18 }}>
        <CrewRow x={50} y={330} w={600} show={ramp(f, four, 22)} />
      </IndexCard>
    </DeskStage>
  );
};
