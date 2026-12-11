import React, { useContext } from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { blinkAt, flap, keys, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { capCam, clampCam, FloatingArk, GodLight, Hold, InsideFamily, LiveSea, Rain, RainSky, SEA_ARK, ShortZoomCap, SoftIn, INSIDE_BOUNDS, Vignette } from "./common";

// Beat 6, "God remembered Noah" (6.1-6.4), Gen 8:1a.
// Shot A, outside (6.1) "God remembered Noah, all the animals, and all the livestock that were with him in the
//      ship." (the memory verse in the story): the ark on a calmer sea; warm light from ABOVE (ray fan, hub off the
//      top of the frame, + a soft glow and a warm pool) comes down and rests on the ark; the rain thins. God is only
//      light. Pip is inside (not in this shot), so nothing can halo him.
// Shot B, inside (6.2-6.4), the lamplit cut-away. 6.2 Pip on his beam: "God remembered them? Even the animals?"
//      (looking down at the sleeping pairs). 6.3 "Yes! God had not forgotten them, not for one moment. He was caring
//      for every one of them.": a slow pan along the sleeping animals, then up over the family (a soft warm wash
//      grows: no point of light); Pip flutters up to the top level. 6.4 Pip beside the little roosting bird pair:
//      "Even little birds like me!" (well away from the lamp). ShortZoomCap-aware.

const S0 = segById("6.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("6").duration;

export const B6GodRemembered: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const abs = seg.startFrame + frame;
  const mouth = mouthAt(seg, frame);
  const cap = useContext(ShortZoomCap);
  if (f < B("6.2")) return <Outside f={f} abs={abs} />;
  return <Inside f={f} abs={abs} mouth={mouth} cap={cap} />;
};

const Outside: React.FC<{ f: number; abs: number }> = ({ f, abs }) => {
  const [ax, ay, as] = SEA_ARK;
  const light = keys(f, [0, 8, 60, 225], [0, 0.15, 1, 1]);
  const rain = keys(f, [0, 200], [0.5, 0.12]);
  const zoom = keys(f, [0, 225], [1.0, 1.1]);
  const cam = clampCam(zoom, 980, keys(f, [0, 225], [560, 600]));
  return (
    <AbsoluteFill style={{ background: "#AFBCCD" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <RainSky f={abs} rain={1} cover={keys(f, [0, 225], [1, 0.82])} singles={0.5} />
        <GodLight f={f} k={light} x={ax - 20} y={-170} scale={0.85} pool={[ax, ay - 200]} poolScale={0.55} />
        <Rain f={abs} k={rain} speed={0.8} />
        <LiveSea f={abs} speed={0.4} between={<FloatingArk f={abs} x={ax} y={ay} s={as} bob={0.7} />} />
        <Rain f={abs + 17} k={rain * 0.8} speed={1} />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};

const BEAM: [number, number] = [330, 520];
const TOP: [number, number] = [1110, 330];

const Inside: React.FC<{ f: number; abs: number; mouth: number; cap: number }> = ({ f, abs, mouth, cap }) => {
  const b2 = B("6.2");
  const b3 = B("6.3");
  const b4 = B("6.4");
  const g = f - b2;
  // Pip flies from his beam to the top level near the roosting pair at the end of 6.3
  const fly = ramp(f, b4 - 46, b4 - 6, (x) => x * x * (3 - 2 * x));
  const [px, py] = fly <= 0 ? BEAM : fly >= 1 ? TOP : qbez(fly, BEAM, [760, 150], TOP);
  const flying = fly > 0 && fly < 1;
  const atTop = fly >= 1;

  let expr: React.ComponentProps<typeof Pip>["expr"] = "amazed";
  let tilt: number | undefined = 14 + wave(f, 60, 2); // looking down at the animals
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  if (f >= b3) {
    expr = "happy";
    tilt = 6 + wave(f, 80, 3);
  }
  if (flying) {
    wingL = flap(f, 7, 25, 130);
    wingR = flap(f, 7, 25, 130, 0.6);
  }
  if (atTop) {
    expr = "giggling";
    tilt = wave(f, 30, 5);
    wingL = 40 + wave(f, 14, 10);
    wingR = 40 + wave(f, 14, 10, 1);
  }

  // camera: Pip and the lower level (6.2), a slow pan along the sleeping pairs and up over the family (6.3), the top
  // level with Pip and the little birds (6.4)
  const zoom0 = keys(f, [b2, b3, b3 + 30, b3 + 150, b3 + 200, b4 - 20, b4 + 10, END], [1.26, 1.32, 1.34, 1.34, 1.2, 1.16, 1.4, 1.42]);
  const cx0 = keys(f, [b2, b3, b3 + 30, b3 + 150, b3 + 200, b4 - 20, b4 + 10, END], [600, 540, 420, 1380, 1000, 900, 1150, 1160]);
  const cy0 = keys(f, [b2, b3, b3 + 30, b3 + 150, b3 + 200, b4 - 20, b4 + 10, END], [700, 720, 860, 860, 620, 520, 360, 350]);
  const c = capCam(cap, zoom0, cx0);
  const cam = clampCam(c.zoom, c.x, cy0, INSIDE_BOUNDS);
  const warm = keys(f, [b3 + 60, b3 + 220], [0, 0.45]);

  return (
    <AbsoluteFill style={{ background: "#7A5235" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <Hold f={abs} warm={warm} roost={atTop ? 1 : 0} familyNode={<InsideFamily f={abs} expr={(_w, base) => (f >= b3 + 120 ? "happy" : base)} />}>
          <Pip
            x={px}
            y={py + (flying ? 0 : wave(f, 70, 1.5))}
            scale={flying ? 0.38 : 0.42}
            view={flying ? "side" : "3q"}
            flipX={false}
            expr={expr}
            mouth={mouth}
            headTilt={tilt}
            wingL={wingL}
            wingR={wingR}
            feet={flying ? "tuck" : "stand"}
            blink={blinkAt(f, 97, 64)}
            scarfAngle={8 + wave(f, 45, 4)}
          />
        </Hold>
      </Camera>
      <Vignette />
      <SoftIn f={g} />
    </AbsoluteFill>
  );
};
