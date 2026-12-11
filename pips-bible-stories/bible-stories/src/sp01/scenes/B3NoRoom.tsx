import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { blinkAt, flap, keys, popScale, qbez, ramp, sp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt } from "../timeline";
import { clampCam, Folk, LAND_BOUNDS, Manger, MemoryCard, NightSky, ShelterBack, ShelterFront, Stage, TownBack, TownStreet, Vignette } from "./common";

// Beat 3, no room (3.1-3.5, Luke 2:6-7).
// 3.1 "While they were there, the day had come for her to give birth.": Bethlehem at night, a busy street; Joseph and
// Mary at the inn door, which opens a crack and closes again (full).
// 3.2 "She gave birth to her firstborn son. His name was Jesus.": dissolve to the sheltered feeding place, lamplight;
// Mary kneels by the manger (tender), Joseph stands by; the camera eases toward the baby on "Jesus" (no glow on him:
// only the oil lamp's warm light).
// 3.3 "She wrapped him in bands of cloth and laid him in a feeding trough": close on the baby in the manger; "because
// there was no room for them in the inn": a memory card of the full, busy inn pops up.
// 3.4 "A feeding trough is a manger, a box where the animals eat their food.": wider; the donkey and cow nibble.
// 3.5 Pip: "Aww... a tiny baby, right where the animals eat!": Pip has fluttered in and sits on the straw by the cow, at
// the side, never in the lamp's glow.

const END = beatSpan("3").duration;
// segment starts (beat-relative): 3.1 0, 3.2 126, 3.3 282, 3.4 525, 3.5 677
// words: 3.1 birth@98; 3.2 gave@134 son@191 Jesus@251; 3.3 wrapped@292 cloth@330 trough@395 because@421 inn@479;
// 3.4 manger@568 box@607 animals@626 food@655; 3.5 tiny@714 baby@731 animals@781 eat@798
const S32 = 126;
const JESUS = 248;
const INN = 416;
const S34 = 525;
const CHEW = 600;
const PIP_IN = 640;
const PIP_LAND = 676;
const PIP: [number, number] = [1795, 905];

export const B3NoRoom: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  // ---- 3.1 the town
  const door = keys(f, [0, 14, 30, 78, 96], [0, 0, 0.6, 0.6, 0]);
  const shelter = ramp(f, S32 - 6, S32 + 22);
  const townCam = clampCam(keys(f, [0, S32], [1.18, 1.3]), keys(f, [0, S32], [1180, 1250]), 640, LAND_BOUNDS);

  // ---- 3.2-3.5 the shelter
  const g = f - S32;
  const babyK = ramp(f, S32, S32 + 30);
  const card = popScale(f, INN) * (1 - ramp(f, 505, 522));
  const chew = ramp(f, CHEW - 10, CHEW + 10);
  const zoom = keys(f, [S32, JESUS - 20, JESUS + 30, 292, 420, 505, S34 + 30, 677, 712, END], [1.02, 1.08, 1.3, 1.5, 1.52, 1.5, 1.04, 1.04, 1.3, 1.34]);
  const cx = keys(f, [S32, JESUS + 30, 292, S34 + 30, 677, 712, END], [960, 960, 960, 960, 1000, 1400, 1440]);
  const cy = keys(f, [S32, JESUS + 30, 292, S34 + 30, 677, 712, END], [560, 680, 780, 560, 580, 720, 720]);
  const cam = clampCam(zoom, cx, cy, LAND_BOUNDS);

  // Pip flutters in on the right during 3.4 and lands on the straw by the cow
  let pip: React.ReactNode = null;
  if (f >= PIP_IN) {
    if (f < PIP_LAND) {
      const t = ramp(f, PIP_IN, PIP_LAND, (x) => 1 - Math.pow(1 - x, 2));
      const [px, py] = qbez(t, [2150, 500], [1900, 560], PIP);
      pip = <Pip x={px} y={py} scale={0.5} view="side" flipX expr="happy" mouth={mouth} wingL={flap(f, 7, 25, 135)} wingR={flap(f, 7, 25, 135, 0.6)} feet="tuck" />;
    } else {
      const settle = (1 - sp(f, PIP_LAND, 8, 180)) * -10;
      const aww = f >= 690 && f < 760;
      pip = (
        <Pip
          x={PIP[0]}
          y={PIP[1] + settle + wave(f, 70, 1.5)}
          scale={0.5}
          view="3q"
          flipX
          expr={aww ? "happy" : "amazed"}
          mouth={mouth}
          headTilt={aww ? 10 + wave(f, 40, 3) : wave(f, 60, 4)}
          wingL={aww ? keys(f, [690, 700], [14, 95]) : 16 + wave(f, 40, 3)}
          wingR={aww ? keys(f, [690, 700], [14, 95]) : 16 + wave(f, 40, 3, 1)}
          blink={blinkAt(f, 97, 30)}
        />
      );
    }
  }

  return (
    <AbsoluteFill style={{ background: "#1B2346" }}>
      {shelter < 1 ? (
        <AbsoluteFill>
          <Camera zoom={townCam.zoom} x={townCam.x} y={townCam.y}>
            <NightSky f={f} />
            <TownBack />
            <TownStreet f={f} door={door} />
            <Folk f={f} who="joseph" x={1300} y={1010} scale={0.62} view="3q" expr={f > 90 ? "calm" : "talk"} flipX armL={{ shoulder: -40 + wave(f, 30, 6), elbow: -50, hand: "open" }} />
            <Folk f={f} phase={2} who="mary" x={1420} y={1015} scale={0.6} view="3q" expr="calm" flipX />
          </Camera>
        </AbsoluteFill>
      ) : null}
      {shelter > 0 ? (
        <AbsoluteFill style={{ opacity: shelter }}>
          <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
            <ShelterBack f={f} chew={chew} />
            <Manger f={f} baby="sleep" babyS={babyK} />
            <Folk f={g} who="mary" x={700} y={960} scale={0.8} view="3q" expr="tender" pose="kneel" armL={{ shoulder: -20 + wave(f, 120, 3), elbow: -60, hand: "open" }} />
            <Folk f={g} phase={2} who="joseph" x={1240} y={950} scale={0.8} view="3q" expr={f >= JESUS ? "happy" : "calm"} flipX />
            {pip}
            <ShelterFront />
          </Camera>
          <MemoryCard cx={470} cy={280} s={0.3} k={card} tilt={-3 + wave(f, 100, 0.6)}>
            <Stage>
              <NightSky f={f} />
              <TownBack />
              <TownStreet f={f} door={0} />
            </Stage>
          </MemoryCard>
        </AbsoluteFill>
      ) : null}
      <Vignette />
    </AbsoluteFill>
  );
};
