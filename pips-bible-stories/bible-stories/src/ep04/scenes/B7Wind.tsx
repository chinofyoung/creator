import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Pip } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, clamp01, keys, lerp, ramp, sp, wave } from "../../episode/anim";
import { clampCam, Vignette } from "../../episode/stage";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Rain } from "./common";
import { ArkAt, ArkRig, bobAt, FadeIn, LiveSea, RIG, rockAt } from "./lateKit";

// Beat 7, the wind (7.1-7.6), Gen 8:1b-5. One continuous shot on the sea: the ark riding gentle waves, Pip on the deck
// at the bow under the eave.
// 7.1 "Then God made a wind to pass over the earth.": soft cream paper wind swirls drift across the sky (a created
//      wind; God's only sign stays the light). The last of the light rain still falls.
// 7.2 "The rain stopped, and the water went down... and down... and down.": the rain fades on "stopped", the grey-blue
//      clouds part and the clear day sky comes through; the water (and the ark with it) steps down on each "down".
// 7.3 Pip: "Whoosh! Bye-bye, rain!" (camera in on him; a swirl whooshes past; he waves to the rain).
// 7.4 "Then the ark came to rest on the mountains of Ararat.": the water goes down a little more and the ark settles
//      gently onto a grassy mountain top just under it on "rest"; the rocking stops.
// 7.5 Pip: "The ark is sitting on a mountain!" (camera in on him, happy hop).
// 7.6 "Slowly, the tops of the mountains were visible.": the camera opens out; the water keeps going down; the far
//      range shows above the horizon and three rounded tops pop up one by one on "tops", "mountains", "visible".
// Nothing is ever in the water but the ark and the mountain tops.

const S0 = segById("7.1").startFrame;
const B = (id: string) => segById(id).startFrame - S0;
const END = beatSpan("7").duration;

export const ARK7: ArkAt = [980, 952, 0.6];

export const B7Wind: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const mouth = mouthAt(seg, frame);
  const b2 = B("7.2");
  const b3 = B("7.3");
  const b4 = B("7.4");
  const b5 = B("7.5");
  const b6 = B("7.6");

  // ---- the water: high, then down on each "down" (7.2 @218, @256, @297), the last step onto the peak on "rest"
  //      (7.4 @470), then on down (7.5-7.6) so the mountain tops show
  const down = keys(
    f,
    [0, b2 + 70, b2 + 92, b2 + 108, b2 + 130, b2 + 150, b2 + 172, b4 + 30, b4 + 58, b5 + 10, b6 + 40, END],
    [-180, -180, -140, -140, -100, -100, -60, -60, 0, 60, 150, 260],
  );
  const restK = ramp(f, b4 + 30, b4 + 60); // 0 afloat .. 1 resting on the peak
  const afloatDown = Math.min(down, 0);
  const arkY = ARK7[1] + afloatDown + bobAt(f, 1 - restK);
  const arkX = ARK7[0] + wave(f, 220, 10) * (1 - restK);
  const rock = rockAt(f, 1 - restK);

  // ---- sky: the rain light parts to the clear day on "stopped" (7.2 @165)
  const part = ramp(f, b2 + 18, b2 + 150);
  const rainK = keys(f, [0, b2 + 16, b2 + 50], [0.45, 0.45, 0]);

  // ---- the far range rises into view; three tops pop on "tops" (@668), "mountains" (@685), "visible" (@715)
  const far = keys(f, [0, b6 + 20, b6 + 110], [170, 170, 0]);
  const pop = (at: number) => (f < at ? 0 : sp(f, at, 14, 90, 0.9));
  const peaks: [string, number, number, number, number][] = [
    ["ararat/peak-c", 240, 1000, 0.95, b6 + 40],
    ["ararat/peak-b", 1700, 1012, 0.85, b6 + 58],
    ["ararat/peak-a", 1980, 1040, 0.8, b6 + 88],
  ];

  // ---- wind swirls (7.1 "wind" @38 on, and one more on Pip's "Whoosh!" 7.3 @324)
  const swirl = (name: string, at: number, dur: number, y: number, s: number, x0 = -300, x1 = 2200) => {
    if (f < at || f > at + dur) return null;
    const t = (f - at) / dur;
    const op = clamp01(t * 6) * clamp01((1 - t) * 6);
    return <WorldPiece key={`${name}${at}`} name={name} x={lerp(x0, x1, t)} y={y + wave(f, 50, 14)} scale={s * (1 + 0.06 * Math.sin(f / 9))} opacity={0.95 * op} rotate={wave(f, 70, 3)} />;
  };

  // ---- Pip on the deck at the bow (rig coordinates; he rocks with the ark)
  let pExpr: React.ComponentProps<typeof Pip>["expr"] = "curious";
  let pView: "front" | "3q" = "3q";
  let pFlip = true; // looking out over the bow, to the left
  let tilt = -10 + wave(f, 70, 3);
  let wingL = 12 + wave(f, 50, 3);
  let wingR = 12 + wave(f, 50, 3, 1);
  let hop = 0;
  if (f >= 38 && f < b2) tilt = -16 + wave(f, 40, 5); // watching the swirls go over
  if (f >= b2 + 18) {
    pExpr = "happy";
    tilt = wave(f, 60, 4);
  }
  if (f >= b3 - 4 && f < b4) {
    // "Whoosh!" (@324) wings up; "Bye-bye, rain!" (@358) a waving wing
    pView = "front";
    pFlip = false;
    pExpr = f < b3 + 28 ? "amazed" : "happy";
    wingL = f < b3 + 30 ? keys(f, [b3 - 4, b3 + 6], [12, 95]) : 60 + Math.max(0, wave(f, 14, 45));
    wingR = f < b3 + 30 ? keys(f, [b3 - 4, b3 + 6], [12, 95]) : keys(f, [b3 + 30, b3 + 40], [95, 18]);
    tilt = wave(f, 30, 5);
  }
  if (f >= b4 && f < b5) {
    pExpr = f >= b4 + 50 ? "amazed" : "curious";
    pView = "3q";
    pFlip = true;
    tilt = keys(f, [b4, b4 + 30], [0, 14]); // looking down at the mountain top under the hull
  }
  if (f >= b5 - 4 && f < b6) {
    pView = "front";
    pFlip = false;
    pExpr = "happy";
    tilt = wave(f, 40, 5);
    wingL = keys(f, [b5 - 4, b5 + 8], [12, 70]) + wave(f, 20, 8);
    wingR = keys(f, [b5 - 4, b5 + 8], [12, 70]) + wave(f, 20, 8, 1);
    hop = -Math.max(0, Math.sin(((f - b5) / 18) * Math.PI)) * 14 * (f < b5 + 36 ? 1 : 0);
  }
  if (f >= b6) {
    pExpr = "happy";
    pView = "3q";
    pFlip = f < b6 + 70; // looks left, then right as the tops pop up
    tilt = wave(f, 60, 4);
  }

  // ---- camera: wide; in on Pip for 7.3 and 7.5; open out for 7.6
  const pipWorldY = arkY + RIG.bow[1] * ARK7[2];
  const zoom = keys(f, [0, b3 - 16, b3 + 6, b4 - 6, b4 + 26, b5 - 14, b5 + 8, b6 - 4, b6 + 40, END], [1.0, 1.0, 1.3, 1.3, 1.04, 1.04, 1.3, 1.3, 1.0, 1.04]);
  const inK = clamp01((zoom - 1) / 0.3);
  const cx = lerp(960, 820, inK);
  const cy = lerp(keys(f, [0, END], [530, 545]), pipWorldY - 40, inK);
  const cam = clampCam(zoom, cx, cy);

  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <WorldPiece name="weather/sky-rain" />
        <WorldPiece name="sky/day" opacity={part} />
        <WorldPiece name="weather/clouds-left" x={-760 * part + wave(f, 200, 12)} y={-30 * part} opacity={1 - 0.3 * part} />
        <WorldPiece name="weather/clouds-right" x={760 * part + wave(f, 220, 12, 1)} y={-30 * part} opacity={1 - 0.3 * part} />
        <WorldPiece name="weather/cloud-d" x={1620 + 300 * part + wave(f, 260, 20)} y={210 - 20 * part} scale={0.7} opacity={1 - part} />
        <WorldPiece name="weather/cloud-a" x={330 + wave(f, 240, 20)} y={210} scale={0.62} opacity={part} />
        <Rain f={f} k={rainK} />
        {swirl("weather/wind-a", 34, 150, 300, 1.0)}
        {swirl("weather/wind-b", 62, 140, 190, 0.9, -200, 2100)}
        {swirl("weather/wind-c", 96, 160, 400, 0.85)}
        {swirl("weather/wind-b", 150, 140, 250, 0.8, -200, 2100)}
        {swirl("weather/wind-a", b3 - 10, 90, 330, 1.05, 300, 1900)}
        <LiveSea
          f={f}
          down={down}
          behind={<WorldPiece name="ararat/peaks-far" y={far} />}
          between={
            <>
              {peaks.map(([name, x, y, s, at]) =>
                f >= at ? <WorldPiece key={name} name={name} x={x} y={y + (1 - pop(at)) * 320} scale={s} /> : null,
              )}
              <WorldPiece name="ararat/peak-ark" x={ARK7[0]} y={ARK7[1]} scale={ARK7[2] * 1.05} />
              <WorldPiece name="sea/ark-ripple" x={arkX} y={arkY} scale={ARK7[2]} opacity={1 - restK} />
              <ArkRig x={arkX} y={arkY} scale={ARK7[2]} rock={rock}>
                <Pip
                  x={RIG.bow[0]}
                  y={RIG.bow[1] + hop + wave(f, 70, 1.5)}
                  scale={0.62}
                  view={pView}
                  flipX={pFlip}
                  expr={pExpr}
                  mouth={mouth}
                  headTilt={tilt}
                  wingL={wingL}
                  wingR={wingR}
                  blink={blinkAt(f, 92, 11)}
                  scarfAngle={14 + wave(f, 30, 8)}
                />
              </ArkRig>
            </>
          }
        />
      </Camera>
      <Vignette />
      <FadeIn t={f} len={12} from={0.35} />
    </AbsoluteFill>
  );
};
