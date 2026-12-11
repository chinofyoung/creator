import React from "react";
import { AbsoluteFill } from "remotion";
import { Person, PersonProps } from "../../kit/Person";
import { Pip, PipProps } from "../../kit/Pip";
import { WorldPiece } from "../../kit/WorldPiece";
import { Frame } from "../../kit/transform";
import { blinkAt, wave } from "../../episode/anim";
import { HOST } from "../../sheets/Sp01DesignSheet";

// Shared bits for the sp01 scenes (beats 0-6 by Task 4, beats 7-E by Task 5; split: src/sp01/SPLIT.md).
// The generic stage helpers live in src/episode/stage.tsx (re-exported here so the scenes import from "./common").
// Staging numbers follow the Task 2 design sheet (src/sheets/Sp01DesignSheet.tsx).
//
// Signatures here are stable (Task 5 uses them); add new helpers rather than changing these.
//
// Picture rules (CONTENT-RULES.md + controller ruling): God only as light from above; angels are faceless glowing
// paper shapes and the angel stands OFF-CENTRE, apart from the glory light (the rays never radiate from behind it);
// no halos on anyone; Jesus is a real baby (no glow, lamplight only); Pip is never centred in any glow; Luke only.

export {
  Bloom,
  clampCam,
  H,
  LAND_BOUNDS,
  Layer,
  PaperTwig,
  PieceFilter,
  PopPiece,
  SKY_BOUNDS,
  Vignette,
  W,
} from "../../episode/stage";
export type { Bounds } from "../../episode/stage";
export { HOST } from "../../sheets/Sp01DesignSheet";
export { Lamb } from "../../ep01/scenes/B7Day6Animals";
export { GardenBackdrop } from "../../sheets/Ep02DesignSheet";

// ------------------------------------------------------------------ skies

/** Night sky + ordinary stars (a slow twinkle: the star layer breathes in opacity). No star of Bethlehem. */
export const NightSky: React.FC<{ f: number }> = ({ f }) => (
  <>
    <WorldPiece name="bethlehem/night-sky" />
    <WorldPiece name="bethlehem/stars" opacity={0.82 + wave(f, 90, 0.18)} />
  </>
);

// ------------------------------------------------------------------ Bethlehem (town at night)

/** The town backdrop: hills, the distant town and the street (draw after NightSky). */
export const TownBack: React.FC = () => (
  <>
    <WorldPiece name="bethlehem/hills-far" />
    <WorldPiece name="bethlehem/town-far" />
    <WorldPiece name="bethlehem/street" />
  </>
);

/**
 * The busy street of the design sheet (a): houses, the inn with its door (`door` 0 = shut, 1 = open; scaleX), a
 * swinging lantern and the crowd silhouettes drifting (`f` = scene frame). Ground line y ~ 850-1010.
 */
export const TownStreet: React.FC<{ f: number; door?: number; crowd?: number }> = ({ f, door = 0, crowd = 1 }) => (
  <>
    <WorldPiece name="bethlehem/house-b" x={260} y={850} />
    <WorldPiece name="bethlehem/house-a" x={560} y={850} />
    <WorldPiece name="bethlehem/inn" x={1180} y={850} />
    <WorldPiece name="bethlehem/inn-door" x={1175} y={850} scaleX={1 - 0.75 * door} />
    <WorldPiece name="bethlehem/house-c" x={1700} y={850} />
    <WorldPiece name="bethlehem/lantern" x={940} y={560} rotate={wave(f, 110, 4)} />
    {crowd > 0.01 ? (
      <>
        <WorldPiece name="bethlehem/crowd-a" x={820 + wave(f, 220, 26)} y={860 + Math.abs(wave(f, 16, 3))} scale={0.8} opacity={crowd} />
        <WorldPiece name="bethlehem/crowd-b" x={1560 - wave(f, 200, 30, 1)} y={860 + Math.abs(wave(f, 18, 3, 1))} scale={0.75} opacity={crowd} />
      </>
    ) : null}
  </>
);

// ------------------------------------------------------------------ the manger (sheltered feeding place)

/** The standing donkey rig (origin = ground). `chew` nods the head (eating). */
export const Donkey: React.FC<{ x: number; y: number; s?: number; flipX?: boolean; f: number; chew?: number }> = ({ x, y, s = 1, flipX, f, chew = 0 }) => (
  <Frame x={x} y={y} scale={s} flipX={flipX}>
    <WorldPiece name="nativity/donkey-legs" />
    <WorldPiece name="nativity/donkey-body" scaleY={1 + 0.01 * Math.sin(f / 15)} />
    <WorldPiece name="nativity/donkey-head" rotate={wave(f, 150, 2.5) + chew * (4 + wave(f, 20, 4))} />
  </Frame>
);

/** The cow lying down (origin = ground). */
export const Cow: React.FC<{ x: number; y: number; s?: number; flipX?: boolean; f: number; chew?: number }> = ({ x, y, s = 1, flipX, f, chew = 0 }) => (
  <Frame x={x} y={y} scale={s} flipX={flipX}>
    <WorldPiece name="nativity/cow-body" scaleY={1 + 0.012 * Math.sin(f / 17)} />
    <WorldPiece name="nativity/cow-head" rotate={wave(f, 170, 2.5, 1) + chew * (3 + wave(f, 22, 3))} />
  </Frame>
);

/** The oil lamp on its ledge with a flickering flame; `x, y` = the ledge (design sheet: 660, 640). */
export const OilLamp: React.FC<{ f: number; x?: number; y?: number }> = ({ f, x = 660, y = 640 }) => (
  <>
    <WorldPiece name="nativity/ledge" x={x} y={y} />
    <WorldPiece name="nativity/oil-lamp" x={x} y={y - 6} />
    <WorldPiece name="nativity/lamp-flame" x={x + 46} y={y - 26} scaleY={1 + wave(f, 9, 0.08)} rotate={wave(f, 13, 4)} />
  </>
);

/** The manger with the baby between its back and front (`baby` sleep / awake / none). Origin = manger ground. */
export const Manger: React.FC<{ x?: number; y?: number; s?: number; baby?: "sleep" | "awake" | "none"; f: number; babyS?: number }> = ({
  x = 960,
  y = 930,
  s = 1,
  baby = "sleep",
  f,
  babyS = 1,
}) => (
  <Frame x={x} y={y} scale={s}>
    <WorldPiece name="nativity/manger-back" />
    {baby !== "none" && babyS > 0.01 ? (
      <WorldPiece name={`cast/baby-${baby}`} x={0} y={-150 + wave(f, 80, 1.2)} scale={0.65 * babyS} />
    ) : null}
    <WorldPiece name="nativity/manger-front" />
  </Frame>
);

/**
 * The shelter back layers of design sheet (b): wall + doorway, warm lamplight (flickers gently), the lamp, straw,
 * the donkey (left) and the cow (right). Draw the manger + people after it, then <ShelterFront />.
 * Lamplight only: the baby himself never glows.
 */
export const ShelterBack: React.FC<{ f: number; chew?: number }> = ({ f, chew = 0 }) => (
  <>
    <WorldPiece name="nativity/shelter-back" />
    <WorldPiece name="nativity/lamp-glow" x={700} y={560} opacity={0.72 + wave(f, 11, 0.04) + wave(f, 37, 0.03)} />
    <WorldPiece name="nativity/straw-pile" x={300} y={900} />
    <Donkey x={330} y={880} s={0.9} flipX f={f} chew={chew} />
    <Cow x={1600} y={900} s={0.9} f={f} chew={chew} />
    <OilLamp f={f} />
  </>
);

export const ShelterFront: React.FC = () => <WorldPiece name="nativity/shelter-front" />;

// ------------------------------------------------------------------ the hillside (shepherds' field)

/** Hills behind the field (the far hill carries Bethlehem's tiny lights). Draw after NightSky. */
export const HillsBack: React.FC = () => (
  <>
    <WorldPiece name="shepherds/hills-far" />
    <WorldPiece name="shepherds/hills-mid" />
  </>
);

/** Campfire with alternating flames and a breathing glow; `x, y` = the fire's ground (sheet: 820, 930). */
export const Campfire: React.FC<{ f: number; x?: number; y?: number; glow?: number }> = ({ f, x = 820, y = 930, glow = 1 }) => (
  <>
    <WorldPiece name="shepherds/fire-glow" x={x} y={y - 30} opacity={glow * (0.55 + wave(f, 13, 0.05) + wave(f, 41, 0.04))} />
    <WorldPiece name="shepherds/campfire" x={x} y={y} />
    <WorldPiece name={Math.floor(f / 6) % 2 ? "shepherds/flame-a" : "shepherds/flame-b"} x={x} y={y - 14} scaleY={1 + wave(f, 8, 0.05)} />
  </>
);

/** A resting sheep that breathes (origin = ground). */
export const Sheep: React.FC<{ x: number; y: number; s?: number; flipX?: boolean; f: number; phase?: number }> = ({ x, y, s = 1, flipX, f, phase = 0 }) => (
  <WorldPiece name="shepherds/sheep-resting" x={x} y={y} scale={s} flipX={flipX} scaleY={1 + 0.015 * Math.sin(f / 16 + phase)} />
);

/** The field of design sheet (c): hillside ground, fold wall, rock, campfire and resting sheep. People go on top. */
export const HillsideField: React.FC<{ f: number; fire?: number }> = ({ f, fire = 1 }) => (
  <>
    <WorldPiece name="shepherds/hillside" />
    <WorldPiece name="shepherds/fold-wall" x={1650} y={880} />
    <Campfire f={f} glow={fire} />
    <Sheep x={1500} y={960} s={0.9} f={f} />
    <Sheep x={1720} y={990} s={0.8} flipX f={f} phase={2} />
    <WorldPiece name="shepherds/rock-a" x={560} y={950} />
    <WorldPiece name="shepherds/rock-b" x={170} y={990} />
  </>
);

// ------------------------------------------------------------------ people

/** A cast member (Person kit) with a blink and a slow breathing bob (`f` = the scene frame; `phase` staggers). */
export const Folk: React.FC<PersonProps & { f: number; phase?: number }> = ({ f, phase = 0, y, blink, ...p }) => (
  <Person {...p} y={y + wave(f, 90, 1.2 * (p.scale ?? 1), phase)} blink={blink ?? blinkAt(f, 113, phase * 31)} />
);

/** A walking step: a small bob (px) for someone walking (`f` frames, `period` per step). */
export const stepBob = (f: number, period = 16, amp = 6) => -Math.abs(Math.sin((Math.PI * f) / period)) * amp;

/** Pip with the standard idle (blink + bob); every Pip passes `mouth` (mouthAt) so the beak opens only on his lines. */
export const IdlePip: React.FC<PipProps & { f: number; phase?: number }> = ({ f, phase = 0, y, blink, ...p }) => (
  <Pip {...p} y={y + wave(f, 70, 2.5 * (p.scale ?? 1), phase)} blink={blink ?? blinkAt(f, 97, 40 + phase)} />
);

// ------------------------------------------------------------------ the glory of the Lord (light only) + angels

/**
 * "The glory of the Lord shone around them" (2:9): a warm wash and rays from ABOVE, hub off the top of the frame at
 * stage x `hubX` (default 760 = over the shepherds). `k` 0..1 fades it. The angel is drawn separately, off-centre,
 * never at the rays' hub (controller ruling). Never put Pip at the hub.
 */
export const GloryLight: React.FC<{ f: number; k: number; hubX?: number }> = ({ f, k, hubX = 760 }) => {
  if (k <= 0.001) return null;
  const dx = hubX - 960;
  return (
    <>
      <WorldPiece name="angels/glory-wash" x={dx * 0.4} opacity={k} />
      <WorldPiece name="angels/glory-rays" x={dx} y={-60} opacity={k * (0.85 + wave(f, 140, 0.1))} scale={1 + wave(f, 200, 0.015)} />
    </>
  );
};

/**
 * The angel of the Lord (2:9): a tall faceless glowing paper shape with soft wings (no head, no face, no hands, no
 * halo). Origin = its base (sheet: wings at + (-/+40, -400), glow at + (0, -280)). `k` fades + lifts it in; the wings
 * breathe and the whole shape floats gently.
 */
export const Angel: React.FC<{ x: number; y: number; s?: number; f: number; k?: number }> = ({ x, y, s = 1, f, k = 1 }) => {
  if (k <= 0.001) return null;
  const float = wave(f, 120, 8);
  const flutter = wave(f, 70, 3);
  return (
    <Frame x={x} y={y + float + (1 - k) * 40} scale={s} opacity={k}>
      <WorldPiece name="angels/angel-glow" x={0} y={-280} opacity={0.85 + wave(f, 90, 0.1)} />
      <WorldPiece name="angels/angel-wing-L" x={-40} y={-400} rotate={-flutter} />
      <WorldPiece name="angels/angel-wing-R" x={40} y={-400} rotate={flutter} />
      <WorldPiece name="angels/angel-body" />
    </Frame>
  );
};

/**
 * The heavenly host (2:13): the design sheet's deterministic scatter of small winged glows, each fading in at its own
 * time over `spread` frames from `at` (0 = all shown), bobbing gently. `k` = overall opacity.
 */
export const Host: React.FC<{ f: number; at?: number; spread?: number; k?: number; dy?: number }> = ({ f, at = -1000, spread = 90, k = 1, dy = 0 }) => (
  <>
    {HOST.map((h, i) => {
      const start = at + ((i * 37) % HOST.length) * (spread / HOST.length);
      const o = Math.max(0, Math.min(1, (f - start) / 20)) * k;
      if (o <= 0.001) return null;
      return (
        <WorldPiece
          key={i}
          name={h.name}
          x={h.x + wave(f, 150 + (i % 5) * 13, 6, i)}
          y={h.y + dy + wave(f, 110 + (i % 7) * 11, 9, i * 0.7) + (1 - o) * 20}
          scale={h.s}
          flipX={h.flip}
          opacity={o}
        />
      );
    })}
  </>
);

// ------------------------------------------------------------------ memory card (a picture inset)

/**
 * A paper "memory" card: a small framed picture of another scene (e.g. the garden for 1.1, the manger for 5.5),
 * screen-fixed. `cx, cy` = its centre in frame px, `s` = its scale of the full 1920x1080 stage, `k` 0..1 pops it in.
 * Children are a full-stage scene (drawn at 1920x1080 and scaled down).
 */
export const MemoryCard: React.FC<{ cx: number; cy: number; s: number; k: number; tilt?: number; children?: React.ReactNode }> = ({
  cx,
  cy,
  s,
  k,
  tilt = -3,
  children,
}) => {
  if (k <= 0.001) return null;
  const w = 1920 * s;
  const h = 1080 * s;
  const border = 12;
  return (
    <div
      style={{
        position: "absolute",
        left: cx - w / 2 - border,
        top: cy - h / 2 - border,
        width: w,
        height: h,
        border: `${border}px solid #F6EBD3`,
        borderRadius: 34,
        overflow: "hidden",
        boxShadow: "-4px 10px 22px rgba(30,20,40,0.45)",
        transform: `rotate(${tilt}deg) scale(${k})`,
        opacity: Math.min(1, k * 1.5),
        background: "#1B2346",
      }}
    >
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `scale(${s})` }}>
        {children}
      </div>
    </div>
  );
};

/** Full-stage container for a scene drawn inside a MemoryCard (no Camera). */
export const Stage: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ width: 1920, height: 1080 }}>{children}</AbsoluteFill>
);

// ---- Task 5 additions (beats 7-E) go below this line; keep the helpers above unchanged.
