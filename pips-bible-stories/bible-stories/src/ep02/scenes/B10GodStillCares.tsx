import React, { useContext } from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../../kit/Camera";
import { Piece } from "../../kit/Piece";
import { Pip } from "../../kit/Pip";
import { PersonExpr } from "../../kit/ShouldersUpPerson";
import { WorldPiece } from "../../kit/WorldPiece";
import { blinkAt, flap, keys, lerp, popScale, qbez, ramp, wave } from "../../episode/anim";
import type { SceneComponent } from "../../episode/sceneTypes";
import { beatFrame, beatSpan, mouthAt, segById } from "../timeline";
import { Bloom, clampCam, CoverBand, Hedge, LAND_BOUNDS, Person, ShortZoomCap, SKY_BOUNDS, Vignette } from "./common";
import { CoolTint, FigCover, LightFromAbove, PAIR, PairBackdrop } from "./late";

// Beat 10, God still cares (10.1-10.5, Gen 3:20-23).
// 10.1 "The man called his wife Eve": the two-shot (as 9.5); the cool lifts. On "Eve" Adam smiles at her; she smiles.
// 10.2 "Then God made clothes for Adam and for his wife": a soft warm light from above (God only as light). The
//      bushes rise back to their usual height first, then on "clothes" the tunics appear (the first clothing) and
//      the fig-leaf coverings fade away; a few small sparkles. Both look up, then smile.
// 10.3 Pip, hovering at the right: "Aww... God made them clothes. He still took care of them!" (wings to his cheeks)
// 10.4 "But they could not stay. God sent them out of the garden...": outside the garden at sunrise; Adam and Eve, in
//      their tunics, walk slowly toward the sunrise, the garden glowing softly behind them (no cherubim, no sword,
//      no gate). The sun stays low at the right, away from their heads.
// 10.5 Pip looks back at the garden and waves a wing: "Goodbye, garden..."
// Modesty: the Hedge in front of both cut lines (raised before the coverings fade); in 10.4-10.5 a long row of bushes
// in front of the whole walk. No garden/path (it reads as a body under a cut line).

const B = (id: string) => segById(id).startFrame - segById("10.1").startFrame;
const END = beatSpan("10").duration;
const B2 = B("10.2");
const B3 = B("10.3");
const B4 = B("10.4");
const B5 = B("10.5");

const PIP_AT: [number, number] = [1490, 420];
const SINK = -130; // fig leaves on: they cover the cut (to neck +251), the sunk band (top ~neck +175) hides their hem

// ------------------------------------------------------------------ 10.4-10.5 leaving the garden

const WALK_S = 1.1;
/** how far the bush row sits below the design-sheet row: low enough that the necks and shoulder tops read */
const ROW_DY = 95;
/** the bush row in front of the walk: [x, y, scale, flip, kind] (covers x ~500-1900 at the people's cut lines) */
const ROW: [number, number, number, boolean, "a" | "b"][] = [
  [380, 1150, 1.5, false, "b"],
  [640, 1128, 1.65, false, "a"],
  [900, 1112, 1.6, true, "b"],
  [1130, 1120, 1.7, false, "a"],
  [1380, 1110, 1.6, true, "b"],
  [1610, 1124, 1.7, true, "a"],
  [1850, 1140, 1.55, false, "b"],
  [1010, 1170, 1.6, false, "b"],
  [1500, 1172, 1.6, true, "b"],
];
const FLOWERS: [number, number, number, "white" | "pink"][] = [
  [560, 1000, 1.1, "pink"],
  [800, 990, 1.0, "white"],
  [1060, 1010, 1.1, "white"],
  [1290, 996, 1.0, "pink"],
  [1530, 1004, 1.1, "white"],
  [1760, 990, 1.0, "pink"],
];

const Leaving: React.FC<{ f: number; g: number; mouth: number; pipOn: number }> = ({ f, g, mouth, pipOn }) => {
  // g = frames since 10.4 started. They walk slowly right (a gentle step bob), the camera drifting with them.
  const walk = ramp(g, 10, 300, (x) => x);
  const eveX = lerp(880, 1110, walk);
  const adamX = lerp(1230, 1460, walk);
  const bobE = Math.abs(Math.sin(g / 9)) * -6;
  const bobA = Math.abs(Math.sin(g / 9 + 1.2)) * -6;
  // "But they could not stay": calm, a little sad; looking ahead to the sunrise later
  const eveExpr: PersonExpr = g < 60 ? "sad" : "calm";
  const adamExpr: PersonExpr = g < 60 ? "sad" : g < 200 ? "calm" : "smile";
  const glow = 0.85 + 0.15 * Math.sin(g / 30);

  // Pip (10.5): hovers between and above them, facing back to the garden, waving a wing
  let pip: React.ReactNode = null;
  if (g >= pipOn - 30) {
    const t = ramp(g, pipOn - 30, pipOn - 4, (x) => 1 - Math.pow(1 - x, 2));
    const [px, py] = qbez(t, [1500, -120], [1420, 200], [1290, 385]);
    const hover = t >= 1;
    pip = (
      <Pip
        x={px}
        y={py + (hover ? wave(g, 60, 5) : 0)}
        scale={0.7}
        view={hover ? "3q" : "side"}
        flipX
        expr={g >= pipOn + 40 ? "happy" : "neutral"}
        mouth={mouth}
        headTilt={hover ? -6 + wave(g, 90, 2) : undefined}
        wingL={hover ? 100 + wave(g, 14, 22) : flap(g, 7, 40, 140)}
        wingR={hover ? flap(g, 20, 30, 70, 0.5) : flap(g, 7, 50, 140, 0.5)}
        feet="tuck"
        blink={hover && blinkAt(g, 90, 30)}
        scarfAngle={20 + wave(g, 12, 8)}
      />
    );
  }

  const cam = clampCam(keys(g, [0, 300], [1.04, 1.08]), keys(g, [0, 300], [960, 1080]), keys(g, [0, 300], [560, 560]), SKY_BOUNDS);
  return (
    <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
      <WorldPiece name="garden/sunrise-sky" />
      <WorldPiece name="sky/cloud-c" x={-500 + g * 0.15} y={-260} opacity={0.8} />
      <WorldPiece name="land/mountains" />
      <WorldPiece name="sun/rays" x={1790} y={660} scale={0.55} rotate={wave(g, 240, 3)} />
      <WorldPiece name="sun/petals" x={1790} y={660} scale={0.55} rotate={g * 0.06} />
      <WorldPiece name="sun/disc" x={1790} y={660} scale={0.55} />
      {/* the garden glowing behind them (not God-light: the garden's own warm glow), at the left */}
      <WorldPiece name="garden/edge-glow" x={380} y={600} scale={1.15} opacity={glow} />
      <Bloom x={360} y={560} r={520} squashY={0.75} opacity={0.55 * glow} inner="255,236,190" outer="255,206,140" />
      <WorldPiece name="garden/garden-wall" x={360} y={770} scale={0.95} />
      <WorldPiece name="land/hills-far" y={60} />
      <WorldPiece name="garden/ground" y={40} />
      <Person who="eve" x={eveX} y={790 + bobE} scale={WALK_S} view="3q" expr={eveExpr} headTilt={wave(g, 18, 1.5)} blink={blinkAt(g, 124, 60)} clothes />
      <Person who="adam" x={adamX} y={776 + bobA} scale={WALK_S} view="3q" expr={adamExpr} headTilt={wave(g, 18, 1.5, 1)} blink={blinkAt(g, 110, 10)} clothes />
      {/* solid paper band just above both walkers' cut lines (Adam's cut ~829 at the top of his step bob) */}
      <CoverBand x={1200} top={818} half={760} depth={420} seed={3} />
      {ROW.map(([x, y, s, fl, kd], i) => (
        <Piece key={i} name={`people-props/bush-${kd}`} x={x} y={y + ROW_DY} scale={s} flipX={fl} rotate={wave(g, 140 + i * 13, 0.8, i)} />
      ))}
      {FLOWERS.map(([x, y, s, c], i) => (
        <WorldPiece key={`fl${i}`} name={`plants/flower-${c}`} x={x} y={y + ROW_DY + 30 * s} scale={s} rotate={wave(g, 90 + i * 9, 3, i)} />
      ))}
      {pip}
    </Camera>
  );
};

// ------------------------------------------------------------------ the scene

export const B10GodStillCares: SceneComponent = ({ seg, frame }) => {
  const f = beatFrame(seg, frame);
  const zoomCap = useContext(ShortZoomCap);
  const mouth = mouthAt(seg, frame);

  if (f >= B4) {
    return (
      <AbsoluteFill style={{ background: "#F2C9A8" }}>
        <Leaving f={f} g={f - B4} mouth={mouth} pipOn={B5 - B4} />
        <Vignette />
      </AbsoluteFill>
    );
  }

  // ---- the cool lifts through 10.1-10.2
  const cool = 0.75 * (1 - ramp(f, 20, B2 + 60));
  // ---- 10.2: light from above ("God" @12), the bushes rise (@0-26), the tunics appear on "clothes" (@31-56),
  // the coverings fade (@44-74)
  const light = keys(f, [B2 + 4, B2 + 30, B2 + 110, B3 + 10], [0, 1, 1, 0]);
  const hedgeUp = ramp(f, B2 - 6, B2 + 26);
  const tunic = ramp(f, B2 + 31, B2 + 56);
  const leaves = 1 - ramp(f, B2 + 44, B2 + 74);

  // ---- expressions: sad (from 9), Adam smiles at Eve on "Eve" (10.1 @48), she smiles (@58); look up in the light
  // (10.2), smiles again (@110)
  let adamExpr: PersonExpr = "calm";
  let eveExpr: PersonExpr = "calm";
  if (f >= 46) adamExpr = "smile";
  if (f >= B2 + 10 && f < B2 + 100) {
    adamExpr = "wonder";
    eveExpr = "wonder";
  }
  if (f >= B2 + 100) eveExpr = "smile";
  const adamTilt = keys(f, [0, 40, 60, B2, B2 + 20], [0, 0, -6, -6, 0]) + wave(f, 140, 1.5);
  const eveTilt = keys(f, [0, 50, 70, B2, B2 + 20], [0, 0, -6, -6, 0]) + wave(f, 150, 1.5, 1);

  // little sparkles round them as the clothes appear
  const sparkles = (
    [
      [640, 820, 0],
      [960, 800, 6],
      [1010, 860, 10],
      [1330, 812, 4],
      [800, 760, 14],
      [1180, 750, 8],
    ] as [number, number, number][]
  ).map(([x, y, d], i) => {
    const at = B2 + 30 + d;
    const s = popScale(f, at) * (1 - ramp(f, at + 18, at + 40));
    if (s <= 0.01) return null;
    return <WorldPiece key={i} name="sky/star-small" x={x} y={y} scale={1.7 * s} rotate={(f - at) * 4} />;
  });

  // ---- Pip: hovering at the right (from 9.5); "Aww..." with his wings to his cheeks, then happy
  const aww = f >= B3 - 4 && f < B3 + 60;
  const happy = f >= B3 - 4;
  const pip = (
    <Pip
      x={PIP_AT[0]}
      y={PIP_AT[1] + wave(f, 64, 5)}
      scale={0.75}
      view="3q"
      flipX
      expr={happy ? "happy" : f >= 50 ? "neutral" : "worried"}
      mouth={mouth}
      headTilt={(aww ? -10 : happy ? -4 : 8) + wave(f, 100, 2)}
      wingL={aww ? -30 + wave(f, 30, 3) : flap(f, happy ? 16 : 24, 30, 100)}
      wingR={aww ? -30 + wave(f, 30, 3, 1) : flap(f, happy ? 16 : 24, 36, 106, 0.5)}
      feet="tuck"
      blink={blinkAt(f, 90, 30)}
      scarfAngle={14 + wave(f, 12, 8)}
    />
  );

  // ---- camera: the two-shot (Pip at the right, from 9.5), a slow push to them for the clothes, out to take in
  // Pip for 10.3. Zoom <= 1.25.
  const k = [0, 60, B2, B2 + 80, B3 - 10, B3 + 20, B4];
  const zoom = Math.min(zoomCap, keys(f, k, [1.2, 1.18, 1.18, 1.24, 1.22, 1.16, 1.18]));
  const cx = keys(f, k, [1250, 1050, 990, 985, 990, 1150, 1180]);
  const cy = keys(f, k, [610, 630, 630, 650, 640, 610, 610]);
  const cam = clampCam(zoom, Number.isFinite(zoomCap) ? 960 : cx, cy, LAND_BOUNDS);

  const { adam, eve } = PAIR;
  const lift = SINK * (1 - hedgeUp);
  const people = (clothes: boolean, opacity?: number) => (
    <>
      <Person who="adam" x={adam.x} y={adam.y} view="3q" expr={adamExpr} headTilt={adamTilt} blink={blinkAt(f, 110, 10)} clothes={clothes} opacity={opacity} />
      <Person who="eve" x={eve.x} y={eve.y} view="3q" flipX expr={eveExpr} headTilt={eveTilt} blink={blinkAt(f, 124, 60)} clothes={clothes} opacity={opacity} />
    </>
  );
  return (
    <AbsoluteFill style={{ background: "#9CC3E0" }}>
      <Camera zoom={cam.zoom} x={cam.x} y={cam.y}>
        <PairBackdrop f={f + 7760} />
        {tunic >= 1 ? people(true) : people(false)}
        {tunic > 0 && tunic < 1 ? people(true, tunic) : null}
        <FigCover x={adam.x} y={adam.y} opacity={leaves} />
        <FigCover x={eve.x} y={eve.y} flipX opacity={leaves} />
        <Hedge x={adam.x} y={adam.y} f={f} lift={lift} />
        <Hedge x={eve.x} y={eve.y} f={f} flip phase={2} lift={lift} />
        {sparkles}
        {pip}
      </Camera>
      <CoolTint k={cool} />
      <LightFromAbove f={f} k={light} x={985} />
      <Vignette />
    </AbsoluteFill>
  );
};
