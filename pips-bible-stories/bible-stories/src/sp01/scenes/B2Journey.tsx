import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { blinkAt, flap, keys, lerp, lin, popScale, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt } from "../timeline";
import { clampCam, Folk, LAND_BOUNDS, PopPiece, stepBob, Vignette } from "./common";

// Beat 2, the journey (2.1-2.5, Luke 2:1-5). Daytime hills with a winding road.
// 2.1 "Caesar Augustus gave an order": a paper scroll (the order) unrolls in the sky; "Everyone had to go to their own
// town, to be counted": it lifts away and little travellers (crowd silhouettes) walk along the far road.
// 2.2 "Joseph ... went from the town of Nazareth, to David's city ... Bethlehem": Joseph and Mary walk in from the left.
// 2.3 "Mary went with him. She was going to have a baby!": the camera eases in on them; Mary smiles, Joseph looks back.
// 2.4 "So they traveled a long way": the day turns to evening (sky to warm dusk) as they keep walking; wide.
// 2.5 Pip: "That's a long trip! Are we there yet?": Pip flutters in from behind and flies along above them, a bit tired. No donkey (the text
// doesn't say how they travelled).

const END = beatSpan("2").duration;
// segment starts (beat-relative): 2.1 0, 2.2 257, 2.3 519, 2.4 642, 2.5 780
// words: 2.1 order@106 Everyone@139 town@199 counted@228; 2.2 Joseph@257 Nazareth@401 Bethlehem@487;
// 2.3 Mary@519 baby@610; 2.4 long@678 Bethlehem@745; 2.5 trip@816 yet@864
const ORDER = 40;
const AWAY = 135;
const WALK0 = 250;
const S23 = 519;
const S24 = 642;
const S25 = 780;

export const B2Journey: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);

  // the scroll: pops + unrolls on "gave an order", lifts away on "Everyone"
  const scrollIn = popScale(f, ORDER);
  const unroll = ramp(f, ORDER + 4, ORDER + 30);
  const scrollOut = ramp(f, AWAY, AWAY + 30);
  // travellers on the far road
  const trav = ramp(f, AWAY + 10, AWAY + 40) * (1 - ramp(f, WALK0 + 40, WALK0 + 80));

  // Joseph and Mary walk left -> right
  const jx = lerp(-150, 1420, ramp(f, WALK0, END - 20, (t) => t));
  const walking = f >= WALK0;
  const dusk = ramp(f, S24, S24 + 110);

  const zoom = keys(f, [0, AWAY, WALK0, S23 - 10, S23 + 30, S24 - 10, S24 + 40, S25, END], [1.08, 1.1, 1.14, 1.2, 1.42, 1.42, 1.12, 1.16, 1.22]);
  const cx = keys(f, [0, AWAY, WALK0 + 60, END], [960, 1000, 520, 1300]);
  const camX = lerp(cx, jx + 60, ramp(f, WALK0, WALK0 + 140));
  const cy = keys(f, [0, AWAY, WALK0, S23 + 30, S24 + 40, END], [520, 560, 700, 760, 700, 680]);
  const cam = clampCam(zoom, camX, cy, LAND_BOUNDS);

  const joseph = jx;
  const mary = jx - 200;
  const bobJ = walking ? stepBob(f, 16, 7) : 0;
  const bobM = walking ? stepBob(f + 8, 16, 7) : 0;
  const sway = (ph: number) => (walking ? wave(f + ph, 32, 1.6) : 0);

  // Pip (2.5): flutters in from the right and flies along above them
  const pipIn = ramp(f, S25 - 30, S25 + 10);
  const pipX = lerp(jx - 700, jx + 150, pipIn);
  const pipY = 520 + wave(f, 30, 10);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <WorldPiece name="sky/day" />
        <WorldPiece name="sky/dawn" opacity={dusk} />
        <WorldPiece name="bethlehem/road" />
        <WorldPiece name="bethlehem/palm" x={1660} y={760} scale={0.55} rotate={wave(f, 150, 1)} />
        <WorldPiece name="bethlehem/palm" x={240} y={800} scale={0.6} rotate={wave(f, 170, 1, 1)} />
        {trav > 0.01 ? (
          <>
            <WorldPiece name="bethlehem/crowd-a" x={lerp(700, 980, lin(f, AWAY, WALK0 + 80))} y={700 + stepBob(f, 18, 2)} scale={0.32} opacity={trav * 0.8} />
            <WorldPiece name="bethlehem/crowd-b" x={lerp(1500, 1250, lin(f, AWAY, WALK0 + 80))} y={735 + stepBob(f + 9, 18, 2)} scale={0.34} flipX opacity={trav * 0.8} />
          </>
        ) : null}
        {scrollIn * (1 - scrollOut) > 0.01 ? (
          <PopPiece name="bethlehem/scroll" x={960} y={420 - 500 * scrollOut} s={1.15 * scrollIn} sx={0.15 + 0.85 * unroll} rotate={wave(f, 90, 1.5)} />
        ) : null}
        {walking ? (
          <>
            <WorldPiece name="land/contact-shadow" x={mary} y={1000} scale={0.66} opacity={0.45} />
            <WorldPiece name="land/contact-shadow" x={joseph} y={990} scale={0.66} opacity={0.45} />
            <Frame x={mary} y={1000 + bobM} rotate={sway(8)}>
              <Folk f={f} phase={1} who="mary" x={0} y={0} scale={0.88} view="3q" expr={f >= S23 ? "happy" : "calm"} />
            </Frame>
            <Frame x={joseph} y={990 + bobJ} rotate={sway(0)}>
              <Folk
                f={f}
                who="joseph"
                x={0}
                y={0}
                scale={0.9}
                view="3q"
                expr={f >= S23 && f < S24 ? "happy" : "calm"}
                headTilt={f >= S23 + 20 && f < S24 ? -8 : undefined}
                armL={{ shoulder: -18 + wave(f, 32, 6), elbow: -20, hand: "rest" }}
              />
            </Frame>
          </>
        ) : null}
        {pipIn > 0.001 ? (
          <Pip
            x={pipX}
            y={pipY}
            scale={0.62}
            view="side"
            expr={f >= S25 + 50 ? "worried" : "curious"}
            mouth={mouth}
            wingL={flap(f, 8, 20, 120)}
            wingR={flap(f, 8, 20, 120, 0.6)}
            feet="tuck"
            blink={blinkAt(f, 97, 20)}
            scarfAngle={60 + wave(f, 8, 10)}
          />
        ) : null}
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};
