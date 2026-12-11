import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../kit/Camera";
import { CastWho, Person } from "../kit/Person";
import { Piece } from "../kit/Piece";
import { Pip } from "../kit/Pip";
import { getPiece, isHidden, pieceNames } from "../kit/pieces";
import { stageScaleOf, WorldPiece } from "../kit/WorldPiece";
import { Frame } from "../kit/transform";
import { Ark } from "./Ep03DesignSheet";

// Ep04 "Safe in the Ark" design sheets (Task 2): the new pieces (D/pieces/episodes/ep04.py) and key shots that prove
// the look before the scenes are built. Ep03's ark rig, family (Person kit), food and animals are reused unchanged.
//   Ep04Pieces      contact sheet of every Ep04 piece (ui, sea, weather, afloat, interior, ararat, flight, dryground)
//   Ep04KeySea      beat 3: the ark afloat on gentle rounded waves in soft rain; Pip on the deck under the eave
//   Ep04KeyDoor     beat 2: the door shut by itself, warm seam glow + soft light from above (no hand); Pip beside
//   Ep04KeyInside   beats 4-6: the cosy lamplit cut-away; family of eight kneeling, animals asleep, Pip on a beam
//   Ep04KeyNight    beat 4: the ark at night on a calm sea (plain deep blue, no stars), windows lit warm
//   Ep04KeyWind     beat 7: wind swirls, the clouds parting, the water going down, peaks popping up
//   Ep04KeyArarat   beats 7.4-8.2: the ark resting on a mountain of Ararat, the window open, the raven going back and forth
//   Ep04KeyWindow   beat 8.5 / 9.2: Noah's hand out at the window, the dove perched on it with the olive leaf; Pip on the sill
//   Ep04KeyBirds    the raven and the dove (all poses + leaf) at Pip's scale
//   Ep04KeyEvening  beat 9.2-9.6: golden evening, the dove with the leaf; the far olive hill where she goes
//   Ep04KeyOut      beat 10: the covering lifted, dry ground with sprouts, everyone walking out down the ramp
//   Ep04KeyCards    title, verse card and end card (+ the small rainbow pop, end card only)
// Scene tasks: copy the staging numbers from here. WorldPiece x/y = drawing origin (stage layers: 0, 0).

const FONT = "'Arial Rounded MT Bold','SF Pro Rounded',ui-rounded,'Nunito','Varela Round',system-ui,sans-serif";

// ------------------------------------------------------------------ helpers for scenes
/** The finished ark afloat (Ep03 rig minus blocks / shadow / ramp) with Ep04's additions. Same origin as the Ep03 rig
 *  (ground under the middle of the keel). rock = deg (keep within +-2). seam 0..1 = the door-seam glow (7:16).
 *  roofLift 0..1 lifts the covering (8:13). Put it between sea/wave-mid and sea/wave-front. */
export const ArkAfloat: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rock?: number;
  window?: "closed" | "open";
  lit?: number;
  seam?: number;
  roofLift?: number;
  doorOpen?: boolean;
  ramp?: boolean;
}> = ({ x, y, scale = 1, rock = 0, window = "closed", lit = 0, seam = 0, roofLift = 0, doorOpen = false, ramp = false }) => (
  <Frame x={x} y={y} scale={scale} rotate={rock}>
    <WorldPiece name="ark/cabin" />
    {lit > 0 ? <WorldPiece name="afloat/windows-lit" opacity={lit} /> : null}
    <WorldPiece name={window === "open" ? "afloat/window-open" : "afloat/window-closed"} />
    <WorldPiece name="ark/roof" />
    {roofLift > 0 ? <WorldPiece name="afloat/roof-hatch" /> : null}
    <WorldPiece name="afloat/roof-cover" y={-40 * roofLift} rotate={-6 * roofLift} />
    <WorldPiece name="ark/ribs" />
    <WorldPiece name="ark/planks-low" />
    <WorldPiece name="ark/planks-high" />
    <WorldPiece name="ark/pitch-coat" opacity={0.85} />
    <WorldPiece name={doorOpen ? "ark/door-open" : "ark/door-closed"} />
    {seam > 0 ? <WorldPiece name="afloat/door-seam" opacity={seam} /> : null}
    {ramp ? <WorldPiece name="ark/ramp" /> : null}
  </Frame>
);

/** The gentle sea: horizon + three wave strips; `down` lowers the water (8:3), `phase` slides the strips. The ark goes
 *  in `between` (after wave-mid, before wave-front). */
export const Sea: React.FC<{ down?: number; phase?: number; between?: React.ReactNode; behind?: React.ReactNode }> = ({
  down = 0,
  phase = 0,
  between,
  behind,
}) => (
  <>
    {behind}
    <WorldPiece name="sea/horizon" y={down * 0.3} />
    <WorldPiece name="sea/wave-back" x={-phase * 0.6} y={down * 0.6} />
    <WorldPiece name="sea/wave-mid" x={phase * 0.8} y={down * 0.8} />
    {between}
    <WorldPiece name="sea/wave-front" x={-phase} y={down} />
  </>
);

const Rain: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <>
    <WorldPiece name="weather/rain-far" opacity={0.9 * k} />
    <WorldPiece name="weather/rain-near" opacity={0.8 * k} />
  </>
);

/** A rig of world pieces that share one origin (animals). */
const Rig: React.FC<{ parts: string[]; x: number; y: number; scale?: number; flipX?: boolean }> = ({ parts, x, y, scale = 1, flipX }) => (
  <Frame x={x} y={y} scale={scale} flipX={flipX}>
    {parts.map((p) => (
      <WorldPiece key={p} name={p} />
    ))}
  </Frame>
);
const LAMB = ["animals/lamb-legs", "animals/lamb-body", "animals/lamb-head"];
const ZEBRA = ["pairs/zebra-legs-far", "pairs/zebra-tail", "pairs/zebra-body", "pairs/zebra-legs", "pairs/zebra-head"];
const GIRAFFE = ["animals/giraffe-legs-far", "animals/giraffe-tail", "animals/giraffe-neck", "animals/giraffe-body", "animals/giraffe-legs", "animals/giraffe-head"];
const ELEPHANT = ["animals/elephant-tail", "animals/elephant-legs-far", "animals/elephant-body", "animals/elephant-legs", "animals/elephant-head"];
const LION = ["animals/lion-tail", "animals/lion-body", "animals/lion-head"];
const RABBIT = ["animals/rabbit-ears", "animals/rabbit-body", "animals/rabbit-head"];
const BEAR = ["pairs/bear-body", "pairs/bear-head"];

const Vignette: React.FC = () => <WorldPiece name="light/vignette" />;

/** The dove: pose a/b (flying) or perch, optional olive leaf in her beak (flight/dove-leaf, same origin). */
export const Dove: React.FC<{ x: number; y: number; scale?: number; pose: "a" | "b" | "perch"; leaf?: boolean; flipX?: boolean; rotate?: number }> = ({
  x,
  y,
  scale = 1,
  pose,
  leaf = false,
  flipX = false,
  rotate = 0,
}) => (
  <Frame x={x} y={y} scale={scale} flipX={flipX} rotate={rotate}>
    <WorldPiece name={`flight/dove-${pose}`} />
    {leaf ? <WorldPiece name="flight/dove-leaf" /> : null}
  </Frame>
);

// ------------------------------------------------------------------ contact sheet
const Cell: React.FC<{ name: string; cw: number; ch: number }> = ({ name, cw, ch }) => {
  const p = getPiece(name);
  if (isHidden(p)) return null;
  const ss = stageScaleOf(name);
  const natW = (p.w / 2) * ss;
  const natH = (p.h / 2) * ss;
  const fit = Math.min(1, (cw - 16) / natW, (ch - 40) / natH);
  const S = ss * fit;
  const x = cw / 2 - S * (p.w / 4 - p.pivot[0] / 2);
  const y = (ch - 28) / 2 - S * (p.h / 4 - p.pivot[1] / 2);
  const dark = /night|windows-lit|rain-|lamp-bloom|door-seam|wind-|dove|cloud-|clouds-/.test(name);
  return (
    <div style={{ position: "relative", width: cw, height: ch, borderRadius: 12, background: dark ? "#7D93AE" : "#F3E8D2", overflow: "hidden" }}>
      <Piece name={name} x={x} y={y} scale={S} />
      <div style={{ position: "absolute", left: 0, bottom: 4, width: cw, textAlign: "center", fontFamily: FONT, fontSize: 15, color: dark ? "#FFF4DC" : "#6B4A35" }}>
        {name}
      </div>
    </div>
  );
};

const WIDE = /^(ui\/|sea\/|weather\/(sky-|clouds-|rain-)|afloat\/(closeup|door-seam|window|roof|windows)|interior\/hold|ararat\/(peaks-far|peak-ark)|dryground\/ground)/;
const EP04_UI = ["ui/title-ep04", "ui/verse-card-ep04", "ui/end-tease-ep05", "ui/rainbow-pop"];

const Group: React.FC<{ names: string[] }> = ({ names }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
    {names.map((n) => (WIDE.test(n) ? <Cell key={n} name={n} cw={378} ch={220} /> : <Cell key={n} name={n} cw={185} ch={170} />))}
  </div>
);

export const EP04_SHEET_H = 2900;

export const Ep04Pieces: React.FC = () => (
  <AbsoluteFill style={{ background: "#E8D9BC", padding: 24 }}>
    <div style={{ fontFamily: FONT, fontSize: 40, color: "#5E321F", marginBottom: 12 }}>Pip&apos;s Bible Stories · Ep04 pieces</div>
    <Group names={EP04_UI} />
    <Group names={[...pieceNames("sea/"), ...pieceNames("weather/")]} />
    <Group names={[...pieceNames("afloat/"), ...pieceNames("ararat/")]} />
    <Group names={pieceNames("interior/")} />
    <Group names={[...pieceNames("flight/"), ...pieceNames("dryground/")]} />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 3: afloat in gentle rain
export const SEA_ARK: [number, number, number] = [980, 952, 0.6];
export const Ep04KeySea: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <WorldPiece name="weather/sky-rain" />
      <WorldPiece name="weather/clouds-left" />
      <WorldPiece name="weather/clouds-right" />
      <WorldPiece name="weather/cloud-c" x={1500} y={470} scale={0.8} />
      <Rain k={0.7} />
      <Sea
        between={
          <>
            <WorldPiece name="sea/ark-ripple" x={SEA_ARK[0]} y={SEA_ARK[1]} scale={SEA_ARK[2]} />
            <ArkAfloat x={SEA_ARK[0]} y={SEA_ARK[1]} scale={SEA_ARK[2]} rock={-1.2} />
            {/* Pip on the deck at the bow, under the roof's eave (out of the rain) */}
            <Pip x={SEA_ARK[0] - 420 * SEA_ARK[2]} y={SEA_ARK[1] - 333 * SEA_ARK[2]} scale={0.27} view="3q" expr="happy" mouth={0} wingL={10} wingR={10} />
          </>
        }
      />
      <WorldPiece name="weather/rain-near" x={-40} y={-200} opacity={0.6} />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 2: the door shut by itself in warm light
export const Ep04KeyDoor: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <WorldPiece name="weather/sky-overcast" />
      <WorldPiece name="weather/cloud-b" x={460} y={260} scale={0.9} />
      <WorldPiece name="weather/cloud-a" x={1560} y={200} scale={0.8} />
      <WorldPiece name="dryland/hills-far" />
      <WorldPiece name="dryland/field" />
      {/* soft light from ABOVE the ark (hub off frame), never a hand */}
      <WorldPiece name="light/ray-fan" x={820} y={-160} scale={0.8} opacity={0.4} />
      <WorldPiece name="light/glow-disc" x={820} y={-100} scale={0.85} opacity={0.6} />
      <Ark x={980} y={880} scale={0.72} stage={4} pitch={0.85} />
      <WorldPiece name="afloat/door-seam" x={980} y={880} scale={0.72} />
      {/* Pip on the roof's ridge, right of centre: beside the light, never in it */}
      <Pip x={980 + 300 * 0.72} y={880 - 548 * 0.72} scale={0.3} view="3q" expr="amazed" mouth={0} wingL={25} wingR={25} flipX />
    </Camera>
    <WorldPiece name="dryland/field-near" />
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beats 4-6: the cosy lamplit inside
export const INSIDE_FAMILY: { who: CastWho; x: number; s: number; expr: "calm" | "happy" | "peaceful"; flip?: boolean }[] = [
  { who: "noah", x: 560, s: 0.56, expr: "calm" },
  { who: "noah-wife", x: 680, s: 0.55, expr: "happy" },
  { who: "shem", x: 820, s: 0.55, expr: "happy", flip: true },
  { who: "shem-wife", x: 930, s: 0.54, expr: "peaceful", flip: true },
  { who: "ham", x: 1060, s: 0.55, expr: "calm" },
  { who: "ham-wife", x: 1170, s: 0.54, expr: "happy" },
  { who: "japheth", x: 1300, s: 0.55, expr: "happy", flip: true },
  { who: "japheth-wife", x: 1410, s: 0.54, expr: "calm", flip: true },
];
export const LAMP_AT: [number, number] = [1640, 378];
export const Ep04KeyInside: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <WorldPiece name="interior/hold" />
      {/* top level: little birds asleep, rabbits, food */}
      <WorldPiece name="interior/hay-bed" x={760} y={330} scale={0.8} />
      <WorldPiece name="interior/sleep-rabbit" x={700} y={326} scale={0.9} />
      <WorldPiece name="interior/sleep-rabbit" x={820} y={328} scale={0.85} flipX />
      <WorldPiece name="interior/roost-pair" x={1260} y={250} scale={0.9} />
      <WorldPiece name="food/sacks-pair" x={1560} y={330} scale={0.55} />
      <WorldPiece name="food/jar-tall" x={1680} y={330} scale={0.5} />
      <WorldPiece name="food/basket-grain" x={420} y={330} scale={0.55} />
      {/* middle level: the family kneeling together; the lamp on the right, far from Pip */}
      <WorldPiece name="interior/lamp-bloom" x={LAMP_AT[0] + 46 * 0.9} y={LAMP_AT[1] + 124 * 0.9} scale={0.75} opacity={0.85} />
      <WorldPiece name="interior/lamp" x={LAMP_AT[0]} y={LAMP_AT[1]} scale={0.9} />
      <WorldPiece name="interior/lamp-flame" x={LAMP_AT[0] + 46 * 0.9} y={LAMP_AT[1] + 124 * 0.9} scale={0.9} />
      <WorldPiece name="food/basket-fruit" x={1530} y={700} scale={0.5} />
      <WorldPiece name="food/jar" x={1620} y={700} scale={0.45} />
      <Rig parts={LAMB} x={1720} y={700} scale={0.62} />
      {INSIDE_FAMILY.map((p) => (
        <Person key={p.who} who={p.who} x={p.x} y={700} scale={p.s} view="3q" pose="kneel" expr={p.expr} flipX={p.flip} />
      ))}
      <WorldPiece name="interior/beam" x={330} y={520} scale={0.7} />
      <Pip x={330} y={520} scale={0.34} view="3q" expr="curious" mouth={0} wingL={10} wingR={10} />
      {/* lower level: animal pairs asleep in their stalls */}
      <WorldPiece name="interior/hay-bed" x={200} y={1040} scale={1.1} />
      <WorldPiece name="interior/sleep-elephant" x={130} y={1040} scale={0.75} />
      <WorldPiece name="interior/sleep-elephant" x={290} y={1044} scale={0.68} flipX />
      <WorldPiece name="interior/stall-a" x={620} y={1040} scale={0.95} />
      <WorldPiece name="interior/stall-b" x={1440} y={1040} scale={0.95} />
      <WorldPiece name="interior/hay-bed" x={620} y={1040} scale={1} />
      <WorldPiece name="interior/sleep-lion" x={560} y={1040} scale={0.8} />
      <WorldPiece name="interior/sleep-lion" x={700} y={1042} scale={0.75} flipX />
      <WorldPiece name="interior/hay-bed" x={1040} y={1040} scale={1} />
      <WorldPiece name="interior/sleep-zebra" x={980} y={1040} scale={0.7} />
      <WorldPiece name="interior/sleep-zebra" x={1120} y={1044} scale={0.66} flipX />
      <WorldPiece name="interior/sleep-giraffe" x={1380} y={1040} scale={0.8} />
      <WorldPiece name="interior/sleep-giraffe" x={1500} y={1044} scale={0.74} flipX />
      <WorldPiece name="interior/sleep-bear" x={1860} y={1040} scale={0.66} flipX />
      <WorldPiece name="interior/sleep-lamb" x={1640} y={1040} scale={0.7} />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 4: night on a calm sea
export const Ep04KeyNight: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <WorldPiece name="sky/night-void" />
      <div style={{ position: "absolute", inset: 0, filter: "brightness(0.5) saturate(1.1) hue-rotate(18deg)" }}>
        <Sea
          phase={120}
          between={
            <>
              <WorldPiece name="sea/ark-ripple" x={SEA_ARK[0]} y={SEA_ARK[1]} scale={SEA_ARK[2]} />
              <ArkAfloat x={SEA_ARK[0]} y={SEA_ARK[1]} scale={SEA_ARK[2]} rock={0.8} />
            </>
          }
        />
      </div>
      {/* the lit windows stay warm (drawn unfiltered over the dimmed ark) */}
      <Frame x={SEA_ARK[0]} y={SEA_ARK[1]} scale={SEA_ARK[2]} rotate={0.8}>
        <WorldPiece name="afloat/windows-lit" />
      </Frame>
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 7: the wind, the clouds part, the water goes down
export const Ep04KeyWind: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <WorldPiece name="sky/day" />
      <WorldPiece name="weather/clouds-left" x={-520} />
      <WorldPiece name="weather/clouds-right" x={520} />
      <WorldPiece name="weather/wind-a" x={560} y={330} />
      <WorldPiece name="weather/wind-b" x={1080} y={250} scale={0.9} />
      <WorldPiece name="weather/wind-c" x={1440} y={420} scale={0.8} />
      <Sea
        down={90}
        phase={60}
        behind={<WorldPiece name="ararat/peaks-far" y={70} />}
        between={
          <>
            <WorldPiece name="ararat/peak-c" x={260} y={1010} scale={0.9} />
            <WorldPiece name="ararat/peak-a" x={1660} y={1000} scale={1} />
            <WorldPiece name="sea/ark-ripple" x={SEA_ARK[0]} y={SEA_ARK[1] + 90} scale={SEA_ARK[2]} />
            <ArkAfloat x={SEA_ARK[0]} y={SEA_ARK[1] + 90} scale={SEA_ARK[2]} rock={1} />
          </>
        }
      />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beats 7.4-8.2: resting on Ararat, the raven
export const ARARAT_ARK: [number, number, number] = [940, 640, 0.55];
export const Ep04KeyArarat: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <WorldPiece name="sky/day" />
      <WorldPiece name="weather/cloud-a" x={300} y={230} scale={0.7} />
      <WorldPiece name="weather/cloud-d" x={1600} y={170} scale={0.6} />
      <Sea
        down={160}
        phase={140}
        behind={<WorldPiece name="ararat/peaks-far" />}
        between={
          <>
            <WorldPiece name="ararat/peak-b" x={250} y={960} scale={0.9} />
            <WorldPiece name="ararat/peak-c" x={1710} y={980} scale={1} />
            <WorldPiece name="ararat/peak-ark" x={ARARAT_ARK[0]} y={ARARAT_ARK[1]} scale={ARARAT_ARK[2] * 1.05} />
            <ArkAfloat x={ARARAT_ARK[0]} y={ARARAT_ARK[1]} scale={ARARAT_ARK[2]} window="open" />
          </>
        }
      />
      <WorldPiece name="flight/raven-a" x={1380} y={300} scale={0.55} />
      <WorldPiece name="flight/raven-b" x={560} y={360} scale={0.5} flipX />
      <Pip x={ARARAT_ARK[0] - 430 * ARARAT_ARK[2]} y={ARARAT_ARK[1] - 333 * ARARAT_ARK[2]} scale={0.26} view="3q" expr="amazed" mouth={0} wingL={20} wingR={20} />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 8.5 / 9.2: the dove on Noah's hand at the window
export const Ep04KeyWindow: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <WorldPiece name="afloat/closeup-room" />
      <WorldPiece name="interior/lamp-bloom" x={1130} y={330} scale={0.5} opacity={0.6} />
      <Person who="noah" x={1040} y={900} scale={1.4} view="3q" expr="happy" headTilt={-6} armL={{ shoulder: 80, elbow: 10, hand: "open" }} />
      <WorldPiece name="afloat/closeup-wall" />
      <Dove x={795} y={522} scale={0.9} pose="perch" leaf />
      <Pip x={1300} y={710} scale={0.55} view="3q" expr="happy" mouth={0} wingL={30} wingR={30} flipX />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ the raven and the dove at Pip's scale
export const Ep04KeyBirds: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <WorldPiece name="sky/day" />
      <WorldPiece name="dryland/hills-far" />
      <WorldPiece name="dryground/ground" />
      <Pip x={300} y={940} scale={0.6} view="3q" expr="happy" mouth={0} wingL={20} wingR={20} />
      <WorldPiece name="flight/raven-a" x={560} y={420} />
      <WorldPiece name="flight/raven-b" x={820} y={470} />
      <Dove x={1080} y={420} pose="a" />
      <Dove x={1320} y={470} pose="b" leaf />
      <Dove x={1560} y={440} pose="perch" />
      <Dove x={1760} y={440} pose="perch" leaf flipX />
      <WorldPiece name="flight/olive-leaf" x={1300} y={720} />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 9.2-9.6: golden evening, the olive leaf
export const Ep04KeyEvening: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <WorldPiece name="dryland/sky-golden" />
      <Sea
        down={190}
        phase={200}
        behind={
          <>
            <WorldPiece name="ararat/peaks-far" />
            <WorldPiece name="dryground/olive-hill" x={1640} y={700} scale={0.9} />
          </>
        }
        between={
          <>
            <WorldPiece name="ararat/peak-ark" x={700} y={650} scale={0.55 * 1.05} />
            <ArkAfloat x={700} y={650} scale={0.55} window="open" />
          </>
        }
      />
      <Dove x={1120} y={420} scale={0.6} pose="a" leaf flipX rotate={-6} />
      <Pip x={700 - 430 * 0.55} y={650 - 333 * 0.55} scale={0.26} view="3q" expr="amazed" mouth={0} wingL={40} wingR={40} />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 10: everyone walks out onto dry ground
export const OUT_ARK: [number, number, number] = [1260, 800, 0.62];
export const OUT_FAMILY: { who: CastWho; x: number; y: number; s: number; expr: "calm" | "happy" }[] = [
  { who: "noah", x: 760, y: 900, s: 0.5, expr: "happy" },
  { who: "noah-wife", x: 650, y: 905, s: 0.49, expr: "happy" },
  { who: "shem", x: 520, y: 930, s: 0.5, expr: "happy" },
  { who: "shem-wife", x: 420, y: 935, s: 0.49, expr: "calm" },
  { who: "ham", x: 300, y: 960, s: 0.51, expr: "happy" },
  { who: "ham-wife", x: 200, y: 965, s: 0.5, expr: "happy" },
  { who: "japheth", x: 880, y: 860, s: 0.48, expr: "happy" },
  { who: "japheth-wife", x: 980, y: 840, s: 0.47, expr: "happy" },
];
export const Ep04KeyOut: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <WorldPiece name="sky/day" />
      <WorldPiece name="dryland/hills-far" />
      <WorldPiece name="dryground/olive-tree" x={140} y={800} scale={0.8} />
      <WorldPiece name="dryground/ground" />
      <ArkAfloat x={OUT_ARK[0]} y={OUT_ARK[1]} scale={OUT_ARK[2]} doorOpen ramp roofLift={1} />
      <WorldPiece name="dryground/sprouts" x={1040} y={880} />
      <WorldPiece name="dryground/sprouts" x={560} y={1000} scale={1.1} />
      <Rig parts={ZEBRA} x={1680} y={940} scale={0.55} flipX />
      <Rig parts={ZEBRA} x={1790} y={955} scale={0.52} flipX />
      <Rig parts={RABBIT} x={1100} y={980} scale={0.5} flipX />
      <Rig parts={RABBIT} x={1170} y={992} scale={0.46} flipX />
      <Rig parts={GIRAFFE} x={1560} y={1020} scale={0.62} flipX />
      <Rig parts={ELEPHANT} x={1840} y={1050} scale={0.62} />
      <Rig parts={LION} x={1330} y={1030} scale={0.5} />
      <Rig parts={BEAR} x={1420} y={1050} scale={0.46} flipX />
      {OUT_FAMILY.map((p) => (
        <Person key={p.who} who={p.who} x={p.x} y={p.y} scale={p.s} view="3q" expr={p.expr} flipX />
      ))}
      <WorldPiece name="birds/dove-a" x={900} y={300} scale={0.9} />
      <WorldPiece name="birds/dove-b" x={980} y={270} scale={0.85} />
      <WorldPiece name="birds/teal-a" x={1500} y={220} scale={0.8} />
      <WorldPiece name="birds/gold-b" x={1580} y={250} scale={0.75} />
      <Pip x={560} y={560} scale={0.32} view="3q" expr="happy" feet="tuck" mouth={0} wingL={60} wingR={55} flipX />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ title, verse and end cards
export const Ep04KeyCards: React.FC = () => (
  <AbsoluteFill style={{ background: "#E8D9BC" }}>
    <Frame x={480} y={290} scale={0.62}>
      <WorldPiece name="ui/title-plate" />
      <WorldPiece name="ui/title-channel" y={-110} />
      <WorldPiece name="ui/title-ep04" y={70} />
    </Frame>
    <Frame x={1440} y={300} scale={0.6}>
      <WorldPiece name="ui/end-plate" />
      <WorldPiece name="ui/end-tease-ep05" y={40} />
      <WorldPiece name="ui/rainbow-pop" x={380} y={-200} scale={0.9} />
    </Frame>
    <Frame x={960} y={800} scale={0.68}>
      <WorldPiece name="ui/verse-card-ep04" />
    </Frame>
  </AbsoluteFill>
);
