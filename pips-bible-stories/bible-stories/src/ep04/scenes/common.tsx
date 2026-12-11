import React, { createContext } from "react";
import { AbsoluteFill } from "remotion";
import { CastWho } from "../../kit/Person";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { clamp01, lerp, wave } from "../../episode/anim";
import { ArkAfloat, Dove, INSIDE_FAMILY, LAMP_AT } from "../../sheets/Ep04DesignSheet";
import { Fam } from "../../ep03/scenes/common";

// Shared bits for the Ep04 scenes (beats 0-6 by Task 4, beats 7-E by Task 5). The generic stage helpers live in
// src/episode/stage.tsx, the Ep03 rigs (family Fam, GodLight, animal rigs, Bird, Animal) in src/ep03/scenes/, and
// Task 2's Ep04 rigs (ArkAfloat, Sea, Dove + staging numbers) in src/sheets/Ep04DesignSheet.tsx: all re-exported here
// so the scenes import from "./common". New here:
//   ShortZoomCap   Shorts-only camera cap (as Ep02/Ep03)
//   seaPhase, arkBob   the sea strips' slow slide and the ark's gentle bob/rock (<= +-2 deg)
//   LiveSea        Sea with the strips sliding + bobbing on their own (pass f)
//   FloatingArk    ripple + ArkAfloat riding the waves (put it in LiveSea's `between`)
//   ArkOnLand      the finished ark on the field (blocks + shadow; door open/closing; ramp lifting) for beats 0-3
//   RainSky        overcast -> rain sky, drifting soft clouds (`cover` slides the cloud bank in / apart)
//   Rain           the two looping paper rain layers (k = 0..1)
//   NightVeil      day/night: plain deep-blue night sky + dimmed world (no stars, no moon)
//   Hold, Lamp, Sleeper, InsideFamily   the lamplit cut-away interior
//   FlyDove        the Ep04 dove flapping (a/b) with an optional leaf
//   walkAlong      position along a polyline (walking up the ramp)
//
// Signatures here are stable (Task 5 uses them); add new helpers rather than changing these.

export {
  Bloom,
  clampCam,
  H,
  LAND_BOUNDS,
  Layer,
  PopPiece,
  SKY_BOUNDS,
  Vignette,
  W,
} from "../../episode/stage";
export type { Bounds } from "../../episode/stage";
export { Bear, Elephant, Fam, FieldNear, FlyBird, Giraffe, GodLight, Lamb, Lion, Rabbit, stepBob, Zebra } from "../../ep03/scenes/common";
export type { RigProps } from "../../ep03/scenes/common";
export { Animal, Bird, Glint, ViewerGlow } from "../../ep03/scenes/lateKit";
export type { AnimalKind, BirdKind } from "../../ep03/scenes/lateKit";
export { ArkAfloat, ARARAT_ARK, Dove, INSIDE_FAMILY, LAMP_AT, OUT_ARK, OUT_FAMILY, Sea, SEA_ARK } from "../../sheets/Ep04DesignSheet";

/** Shorts only: caps the scene camera's zoom and (when set) holds the camera at stage x 960, so frame x = stage x and a
 * vertical window can be placed on a group wider than the episode's zoomed framing allows. Read by beats 1, 2 and the
 * interior shots of 6. The episode never sets it (Infinity = no cap, output unchanged). */
export const ShortZoomCap = createContext(Infinity);

/** Apply a ShortZoomCap value to a camera key (zoom capped; x pinned to 960 when a cap is set). */
export function capCam(cap: number, zoom: number, x: number): { zoom: number; x: number } {
  return Number.isFinite(cap) ? { zoom: Math.min(zoom, cap), x: 960 } : { zoom, x };
}

// ------------------------------------------------------------------ the sea

/** The sea strips' slow slide (px; each strip multiplies it, see Sea). One wave period every ~14 s. */
export const seaPhase = (f: number, speed = 0.55) => f * speed;

/** The floating ark's gentle motion: dy (px, at scale 1 of the rig; multiply by the ark scale) and rock (deg, <= 2). */
export function arkBob(f: number, amp = 1): { dy: number; rock: number } {
  return { dy: amp * (wave(f, 96, 9) + wave(f, 41, 2.5, 1.3)), rock: amp * (wave(f, 120, 1.3, 0.7) + wave(f, 53, 0.35)) };
}

/** Sea, with the strips sliding (each looping on its own tile period: back 360, mid 420, front 480 px, so they never
 * run out) and the water bobbing a few px. `down` lowers the water (or, positive and large, keeps it below the frame
 * while it rises). Same layer order as the design sheet's Sea (`behind`, horizon, back, mid, `between`, front). */
export const LiveSea: React.FC<{ f: number; down?: number; between?: React.ReactNode; behind?: React.ReactNode; speed?: number }> = ({
  f,
  down = 0,
  between,
  behind,
  speed = 0.55,
}) => {
  const p = seaPhase(f, speed);
  const d = down + wave(f, 110, 4);
  const loop = (v: number, period: number) => ((v % period) + period) % period;
  return (
    <>
      {behind}
      <WorldPiece name="sea/horizon" y={d * 0.3} />
      <WorldPiece name="sea/wave-back" x={-loop(p * 0.6, 360)} y={d * 0.6 + wave(f, 130, 3, 0.5)} />
      <WorldPiece name="sea/wave-mid" x={loop(p * 0.8, 420) - 210} y={d * 0.8 + wave(f, 115, 4, 1.7)} />
      {between}
      <WorldPiece name="sea/wave-front" x={-loop(p, 480)} y={d + wave(f, 100, 5, 2.9)} />
    </>
  );
};

/** The ark riding the waves: ripple + ArkAfloat bobbing and rocking. `lift` (px, stage) raises it (3.4 the waters
 * lift it up); `bob` 0..1 scales the motion (0 = still, on land). Extra ArkAfloat props pass through. */
export const FloatingArk: React.FC<
  { f: number; x: number; y: number; s: number; bob?: number; lift?: number; ripple?: number } & Omit<React.ComponentProps<typeof ArkAfloat>, "x" | "y" | "scale" | "rock">
> = ({ f, x, y, s, bob = 1, lift = 0, ripple = 1, ...rest }) => {
  const b = arkBob(f, bob);
  return (
    <>
      {ripple > 0.001 ? <WorldPiece name="sea/ark-ripple" x={x} y={y + b.dy * s * 0.4} scale={s} opacity={ripple} /> : null}
      <ArkAfloat x={x} y={y - lift + b.dy * s} scale={s} rock={b.rock} {...rest} />
    </>
  );
};

/** Pip's spot on the deck at the bow, under the roof's eave (out of the rain), for an ark at (x, y, s) — same numbers
 * as the design sheet (Ep04KeySea). Add the ark's bob dy * s yourself. */
export const deckSpot = (x: number, y: number, s: number): [number, number] => [x - 420 * s, y - 333 * s];

// ------------------------------------------------------------------ the ark on the field (beats 0-3)

/** The rig x of the door's hinge (left edge) and the door's centre / sill (rig fpx, from the Ep03 ark pieces). */
export const DOOR_HINGE_X = -238;
export const DOOR_CX = -166;
export const DOOR_SILL_Y = -60;
/** The ramp's walking line on the rig (ground foot -> sill), then into the door. */
export const RAMP_PATH: [number, number][] = [
  [-470, 10],
  [-215, -60],
  [-150, -62],
];

/**
 * The finished ark standing on the field (Ep03 stage 5 + Ep04 window): blocks, shadow, the door (closing by itself as
 * `door` goes 0 -> 1: the closed door swings in about its hinge), the ramp (lifting away as `rampUp` goes 0 -> 1),
 * the door-seam glow (`seam`), the lit windows (`lit`). `blocks` fades the blocks + shadow (the water covers them).
 */
export const ArkOnLand: React.FC<{
  x: number;
  y: number;
  scale: number;
  door?: number;
  rampUp?: number;
  seam?: number;
  lit?: number;
  blocks?: number;
  rock?: number;
}> = ({ x, y, scale, door = 0, rampUp = 0, seam = 0, lit = 0, blocks = 1, rock = 0 }) => {
  const closing = door > 0.001;
  return (
    <>
      {blocks > 0.001 ? <WorldPiece name="ark/shadow" x={x} y={y} scale={scale} opacity={blocks} /> : null}
      {blocks > 0.001 ? <WorldPiece name="ark/blocks" x={x} y={y} scale={scale} opacity={blocks} /> : null}
      <Frame x={x} y={y} scale={scale} rotate={rock}>
        <WorldPiece name="ark/cabin" />
        {lit > 0.001 ? <WorldPiece name="afloat/windows-lit" opacity={lit} /> : null}
        <WorldPiece name="afloat/window-closed" />
        <WorldPiece name="ark/roof" />
        <WorldPiece name="afloat/roof-cover" />
        <WorldPiece name="ark/ribs" />
        <WorldPiece name="ark/planks-low" />
        <WorldPiece name="ark/planks-high" />
        <WorldPiece name="ark/pitch-coat" opacity={0.85} />
        {door < 0.999 ? <WorldPiece name="ark/door-open" /> : null}
        {closing ? (
          <div
            style={{
              position: "absolute",
              left: DOOR_HINGE_X,
              top: 0,
              width: 0,
              height: 0,
              transformOrigin: "0 0",
              transform: `scaleX(${lerp(0.08, 1, clamp01(door))})`,
            }}
          >
            <WorldPiece name="ark/door-closed" x={-DOOR_HINGE_X} />
          </div>
        ) : null}
        {seam > 0.001 ? <WorldPiece name="afloat/door-seam" opacity={seam} /> : null}
        {rampUp < 0.999 ? (
          // the ramp lifts at its foot (rotating about the sill) and fades away
          <Frame x={-170} y={-60} rotate={18 * rampUp} opacity={1 - clamp01(rampUp * 1.15)}>
            <WorldPiece name="ark/ramp" x={170} y={60 - 30 * rampUp} />
          </Frame>
        ) : null}
      </Frame>
    </>
  );
};

/** A point along a polyline at 0..1 of its length (walking paths). */
export function walkAlong(pts: [number, number][], t: number): [number, number] {
  const seg: number[] = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    seg.push(d);
    total += d;
  }
  let want = clamp01(t) * total;
  for (let i = 0; i < seg.length; i++) {
    if (want <= seg[i] || i === seg.length - 1) {
      const u = seg[i] > 0 ? Math.min(1, want / seg[i]) : 1;
      return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)];
    }
    want -= seg[i];
  }
  return pts[pts.length - 1];
}

// ------------------------------------------------------------------ sky, clouds, rain, night

/**
 * The gentle sky: overcast crossfading to the rain light (`rain` 0..1), a soft cloud bank (`cover` 0 = off frame /
 * parted, 1 = across the top) and a few drifting single clouds (`singles` opacity). Never dark. Draw first, inside
 * the Camera.
 */
export const RainSky: React.FC<{ f: number; rain?: number; cover?: number; singles?: number }> = ({ f, rain = 0, cover = 0, singles = 1 }) => {
  const off = (1 - clamp01(cover)) * 760;
  return (
    <>
      <WorldPiece name="weather/sky-overcast" />
      {rain > 0.001 ? <WorldPiece name="weather/sky-rain" opacity={clamp01(rain)} /> : null}
      {singles > 0.001 ? (
        <>
          <WorldPiece name="weather/cloud-d" x={420 + wave(f, 900, 30) + f * 0.05} y={250} scale={0.8} opacity={singles} />
          <WorldPiece name="weather/cloud-c" x={1560 - f * 0.04 + wave(f, 760, 24, 1)} y={300} scale={0.85} opacity={singles} />
          <WorldPiece name="weather/cloud-a" x={1060 + wave(f, 840, 26, 2)} y={170} scale={0.6} opacity={singles * 0.9} />
        </>
      ) : null}
      {cover > 0.001 ? (
        <>
          <WorldPiece name="weather/clouds-left" x={-off + wave(f, 700, 14)} y={wave(f, 520, 4)} />
          <WorldPiece name="weather/clouds-right" x={off + wave(f, 640, 14, 1)} y={wave(f, 560, 4, 2)} />
        </>
      ) : null}
    </>
  );
};

/** The two paper rain layers, looping (x -115, y +540 per cycle; near a little faster). k = 0..1 (fade). */
export const Rain: React.FC<{ f: number; k: number; speed?: number }> = ({ f, k, speed = 1 }) => {
  if (k <= 0.001) return null;
  const far = ((f * speed) / 48) % 1;
  const near = ((f * speed) / 38) % 1;
  return (
    <>
      <WorldPiece name="weather/rain-far" x={-115 * far} y={540 * far - 540} opacity={0.85 * k} />
      <WorldPiece name="weather/rain-far" x={-115 * far + 115} y={540 * far} opacity={0.85 * k} />
      <WorldPiece name="weather/rain-near" x={-115 * near} y={540 * near - 540} opacity={0.7 * k} />
      <WorldPiece name="weather/rain-near" x={-115 * near + 115} y={540 * near} opacity={0.7 * k} />
    </>
  );
};

/** Night over the sea: the plain deep-blue night sky (no stars, no moon) over the day sky by `k`. Draw it after the
 * sky and clouds, before the sea. */
export const NightSky: React.FC<{ k: number }> = ({ k }) => (k > 0.001 ? <WorldPiece name="sky/night-void" opacity={clamp01(k)} /> : null);

/** CSS filter that dims the sea and the ark toward night by `k` (as the design sheet's Ep04KeyNight). */
export const nightFilter = (k: number) =>
  k <= 0.001 ? undefined : `brightness(${lerp(1, 0.5, k).toFixed(3)}) saturate(${lerp(1, 1.1, k).toFixed(3)}) hue-rotate(${(18 * k).toFixed(1)}deg)`;

/** A full-stage group with the night filter (inside the Camera). */
export const NightLayer: React.FC<{ k: number; children?: React.ReactNode }> = ({ k, children }) => (
  <div style={{ position: "absolute", inset: 0, filter: nightFilter(k) }}>{children}</div>
);

// ------------------------------------------------------------------ the cosy lamplit interior

/** The camera bounds of the interior (the hold's art ends at the stage edges: never show past the lower floor). */
export const INSIDE_BOUNDS = { x0: 0, x1: 1920, y0: 0, y1: 1080 };

/** The hanging lamp: sways gently about its hook; flat soft bloom (never star-like, never near Pip). */
export const Lamp: React.FC<{ f: number; x?: number; y?: number; s?: number; bloom?: number }> = ({ f, x = LAMP_AT[0], y = LAMP_AT[1], s = 0.9, bloom = 0.85 }) => {
  const sway = wave(f, 150, 1.6);
  return (
    <Frame x={x} y={y} rotate={sway}>
      <WorldPiece name="interior/lamp-bloom" x={46 * s} y={124 * s} scale={0.75 * (s / 0.9)} opacity={bloom * (0.92 + wave(f, 37, 0.05))} />
      <WorldPiece name="interior/lamp" scale={s} />
      <WorldPiece
        name="interior/lamp-flame"
        x={46 * s}
        y={124 * s}
        scale={s}
        scaleY={1 + wave(f, 9, 0.04) + wave(f, 23, 0.02)}
        rotate={wave(f, 13, 2.5)}
      />
    </Frame>
  );
};

/** A sleeping animal (interior/sleep-*), breathing slowly. */
export const Sleeper: React.FC<{ kind: "lamb" | "lion" | "bear" | "zebra" | "elephant" | "giraffe" | "rabbit"; x: number; y: number; s: number; f: number; flipX?: boolean; phase?: number }> = ({
  kind,
  x,
  y,
  s,
  f,
  flipX,
  phase = 0,
}) => <WorldPiece name={`interior/sleep-${kind}`} x={x} y={y} scale={s} flipX={flipX} scaleY={1 + 0.02 * (0.5 + 0.5 * Math.sin((2 * Math.PI * f) / 110 + phase))} />;

/** The family of eight kneeling on the middle level (INSIDE_FAMILY), breathing and blinking. `expr` overrides. */
export const InsideFamily: React.FC<{ f: number; expr?: (who: CastWho, base: "calm" | "happy" | "peaceful") => "calm" | "happy" | "peaceful" | "tender"; headTilt?: (who: CastWho) => number | undefined }> = ({
  f,
  expr,
  headTilt,
}) => (
  <>
    {INSIDE_FAMILY.map((p, i) => (
      <Fam
        key={p.who}
        who={p.who}
        f={f}
        phase={i * 0.9}
        x={p.x}
        y={700}
        scale={p.s}
        view="3q"
        pose="kneel"
        expr={expr ? expr(p.who, p.expr) : p.expr}
        flipX={p.flip}
        headTilt={headTilt ? headTilt(p.who) : undefined}
      />
    ))}
  </>
);

/**
 * The whole lamplit cut-away (Ep04KeyInside's layout), alive: the hold, top-level food, rabbits and the roosting bird
 * pair, the lamp, the family (unless `family` is false: draw your own), the lower level's sleeping pairs. `beam` draws
 * Pip's crossbeam at (330, 520). `warm` 0..1 adds a soft warm wash (no point of light). Children are drawn between
 * the middle level and the lower level (e.g. Pip).
 */
export const Hold: React.FC<{ f: number; family?: boolean; beam?: boolean; warm?: number; roost?: number; children?: React.ReactNode; familyNode?: React.ReactNode }> = ({
  f,
  family = true,
  beam = true,
  warm = 0,
  roost = 0,
  children,
  familyNode,
}) => (
  <>
    <WorldPiece name="interior/hold" />
    {/* top level: rabbits asleep on hay, the little bird pair on its perch, food */}
    <WorldPiece name="interior/hay-bed" x={760} y={330} scale={0.8} />
    <Sleeper kind="rabbit" x={700} y={326} s={0.9} f={f} />
    <Sleeper kind="rabbit" x={820} y={328} s={0.85} f={f} flipX phase={1.7} />
    <WorldPiece name="interior/roost-pair" x={1260 + roost * -6} y={250} scale={0.9} rotate={wave(f, 130, 1.2)} />
    <WorldPiece name="food/sacks-pair" x={1560} y={330} scale={0.55} />
    <WorldPiece name="food/jar-tall" x={1680} y={330} scale={0.5} />
    <WorldPiece name="food/basket-grain" x={420} y={330} scale={0.55} />
    {/* middle level: the lamp on the right, far from Pip; the family together */}
    <Lamp f={f} />
    <WorldPiece name="food/basket-fruit" x={1530} y={700} scale={0.5} />
    <WorldPiece name="food/jar" x={1620} y={700} scale={0.45} />
    <WorldPiece name="interior/sleep-lamb" x={1730} y={700} scale={0.62} scaleY={1 + 0.02 * (0.5 + 0.5 * Math.sin(f / 18))} />
    {familyNode ?? (family ? <InsideFamily f={f} /> : null)}
    {beam ? <WorldPiece name="interior/beam" x={330} y={520} scale={0.7} /> : null}
    {children}
    {/* lower level: the pairs asleep in their stalls */}
    <WorldPiece name="interior/hay-bed" x={200} y={1040} scale={1.1} />
    <Sleeper kind="elephant" x={130} y={1040} s={0.75} f={f} />
    <Sleeper kind="elephant" x={290} y={1044} s={0.68} f={f} flipX phase={2.1} />
    <WorldPiece name="interior/stall-a" x={620} y={1040} scale={0.95} />
    <WorldPiece name="interior/stall-b" x={1440} y={1040} scale={0.95} />
    <WorldPiece name="interior/hay-bed" x={620} y={1040} scale={1} />
    <Sleeper kind="lion" x={560} y={1040} s={0.8} f={f} phase={0.6} />
    <Sleeper kind="lion" x={700} y={1042} s={0.75} f={f} flipX phase={2.6} />
    <WorldPiece name="interior/hay-bed" x={1040} y={1040} scale={1} />
    <Sleeper kind="zebra" x={980} y={1040} s={0.7} f={f} phase={1.1} />
    <Sleeper kind="zebra" x={1120} y={1044} s={0.66} f={f} flipX phase={3} />
    <Sleeper kind="giraffe" x={1380} y={1040} s={0.8} f={f} phase={0.3} />
    <Sleeper kind="giraffe" x={1500} y={1044} s={0.74} f={f} flipX phase={1.9} />
    <Sleeper kind="bear" x={1860} y={1040} s={0.66} f={f} flipX phase={2.4} />
    <Sleeper kind="lamb" x={1640} y={1040} s={0.7} f={f} phase={0.9} />
    {warm > 0.001 ? (
      <div style={{ position: "absolute", inset: 0, mixBlendMode: "soft-light", opacity: clamp01(warm) }}>
        <WorldPiece name="light/warm-wash" />
      </div>
    ) : null}
  </>
);

// ------------------------------------------------------------------ birds

/** The Ep04 dove flying (wings a/b every `rate` frames), optional olive leaf. */
export const FlyDove: React.FC<{ f: number; x: number; y: number; scale?: number; leaf?: boolean; flipX?: boolean; rotate?: number; rate?: number; phase?: number }> = ({
  f,
  x,
  y,
  scale = 1,
  leaf = false,
  flipX = false,
  rotate = 0,
  rate = 5,
  phase = 0,
}) => <Dove x={x} y={y} scale={scale} pose={Math.floor((f + phase) / rate) % 2 ? "b" : "a"} leaf={leaf} flipX={flipX} rotate={rotate} />;

/** The round smiling raven flying (flight/raven-a/b). */
export const FlyRaven: React.FC<{ f: number; x: number; y: number; scale?: number; flipX?: boolean; rotate?: number; rate?: number; phase?: number }> = ({
  f,
  x,
  y,
  scale = 1,
  flipX = false,
  rotate = 0,
  rate = 6,
  phase = 0,
}) => <WorldPiece name={`flight/raven-${Math.floor((f + phase) / rate) % 2 ? "b" : "a"}`} x={x} y={y} scale={scale} flipX={flipX} rotate={rotate} />;

/** A short soft dissolve from the previous shot: a screen-fixed veil of `color` fading out over `len` frames from
 * 50 % (never opens on a blank frame; sp01 lesson). Draw last. */
export const SoftIn: React.FC<{ f: number; at?: number; len?: number; color?: string }> = ({ f, at = 0, len = 12, color = "#F3E6CF" }) => {
  const k = 1 - clamp01((f - at) / len);
  return k <= 0.001 || f < at ? null : <AbsoluteFill style={{ background: color, opacity: 0.5 * k, pointerEvents: "none" }} />;
};
