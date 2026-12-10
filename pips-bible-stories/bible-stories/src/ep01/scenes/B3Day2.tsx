import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lin, popScale, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { clampCam, DayCard, EveningMorning, eveningMorning, PopPiece, Vignette } from "./common";

// Beat 3, Day 2 (3.1-3.4). "God made a great wide space in the middle of the waters. It divided the waters below
// from the waters above." The page starts all water (a sea above meeting the sea below); the waters part, the
// upper water lifts away and the clouds (the waters above) pop in. "God called that space sky." 3.3: Pip flies up
// into it for the first time. 3.4: evening and morning (no stars before Day 4), "a second day".

const B = (id: string) => segById(id).startFrame - segById("3.1").startFrame;
const END = beatSpan("3").duration;

const CLOUDS: [string, number][] = [
  ["sky/cloud-d", 192],
  ["sky/cloud-b", 200],
  ["sky/cloud-a", 210],
  ["sky/cloud-c", 222],
];

/** The Day 2-3 daytime sky with drifting clouds (cloud pop-in frames optional). */
export const DaySky: React.FC<{ f: number; pops?: [string, number][] }> = ({ f, pops }) => (
  <>
    <WorldPiece name="sky/day" />
    {(pops ?? CLOUDS.map(([n]) => [n, -999] as [string, number])).map(([n, at], i) => (
      <PopPiece key={n} name={n} s={at < -100 ? 1 : popScale(f, at)} dx={wave(f, 900 + i * 130, 24, i)} dy={wave(f, 200 + i * 40, 3, i)} />
    ))}
  </>
);

export const B3Day2: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b32 = B("3.2");
  const b33 = B("3.3");
  const b34 = B("3.4");

  // the waters part: the upper sea lifts away ("a great wide space in the middle of the waters" @82-131)
  const part = ramp(f, 80, 205);
  const upperY = -527 - part * 900;
  const lowerY = 30 * (1 - ramp(f, 80, 160)); // the lower sea settles down to its home a touch

  // a soft light sweep when God names the sky (3.2)
  const sweep = lin(f, b32 + 10, b32 + 90);

  // Pip: flies up into the new sky on 3.3, then glides slowly back left through 3.4
  let pip: React.ReactNode = null;
  if (f >= b33 - 4) {
    const k = f - b33;
    if (k < 70) {
      const t = ramp(k, -4, 70, (x) => 1 - Math.pow(1 - x, 2));
      const [px, py] = qbez(t, [-120, 1050], [650, 260], [1240, 470]);
      pip = (
        <Pip
          x={px}
          y={py}
          scale={1.1}
          view="side"
          expr="happy"
          mouth={mouth}
          wingL={flap(k, 8, 20, 140)}
          wingR={flap(k, 8, 20, 140, 0.6)}
          feet="tuck"
          scarfAngle={64 + wave(k, 6, 12)}
        />
      );
    } else {
      // a slow glide: a couple of beats, then wings out
      const t = lin(k, 70, END - b33);
      const px = 1240 - t * 560;
      const py = 470 + wave(k, 90, 18) - t * 30;
      const turn = k >= 105; // turns to glide back left after "fly!"
      pip = (
        <Pip
          x={turn ? px : 1240 + wave(k, 60, 10)}
          y={py}
          scale={1.1}
          view={turn ? "side" : "3q"}
          flipX={turn}
          expr="happy"
          mouth={mouth}
          wingL={turn ? 95 + wave(k, 24, 22) : flap(k, 12, 40, 140)}
          wingR={turn ? 90 + wave(k, 24, 22, 0.5) : flap(k, 12, 50, 140, 0.4)}
          feet="tuck"
          blink={blinkAt(k, 80, 20)}
          scarfAngle={60 + wave(k, 10, 10)}
        />
      );
    }
  }

  const em = eveningMorning(f, b34 + 8, b34 + 52, b34 + 105);

  const cam = clampCam(
    keys(f, [0, 210, b33, b33 + 70, END], [1.0, 1.03, 1.03, 1.08, 1.06]),
    keys(f, [0, b33, b33 + 70, END], [960, 960, 1060, 900]),
    keys(f, [0, END], [540, 528]),
  );

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <DaySky f={f} pops={CLOUDS} />
        <WorldPiece name="light/light-sweep" x={-800 + sweep * 3500} y={540} opacity={0.35 * Math.sin(Math.PI * sweep)} />
        {/* the waters above (the sea-plate turned over), lifting away */}
        {part < 1 ? <WorldPiece name="water/sea-plate" y={upperY} scaleY={-1.7} /> : null}
        <WorldPiece name="water/sea-plate" y={lowerY} x={wave(f, 400, 14)} />
        {pip}
      </Camera>
      <EveningMorning {...em} />
      <Vignette />
      <DayCard n={2} f={f} windows={[[10, 150], [b34 + 78, END]]} />
    </AbsoluteFill>
  );
};
