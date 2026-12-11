import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../kit/Camera";
import { CAST_LU, CAST_SHOULDERS, CastArm, CastView, CastWho, Person } from "../kit/Person";
import { Piece } from "../kit/Piece";
import { Pip } from "../kit/Pip";
import { getPiece, isHidden, pieceNames, UNIT } from "../kit/pieces";
import { stageScaleOf, WorldPiece } from "../kit/WorldPiece";
import { Frame } from "../kit/transform";

// Ep03 "Noah Builds a Boat" design sheets (Task 2): the new pieces (D/pieces/episodes/ep03.py) and key shots that
// prove the look before the scenes are built:
//   Ep03Pieces       contact sheet of every Ep03 world piece (ui, dryland, ark, measure, food, pairs, hammer)
//   Ep03Family       the family of eight (Person kit, "family/*"): line-up at group scale + poses (hammer, cubit)
//   Ep03KeyLand      beats 1-2: lots of families on the earth (little houses), Noah's house with a small glow above it
//   Ep03KeyLight     beat 3: God speaks to Noah, only as light from above; Pip BESIDE the light
//   Ep03KeyCubit     beat 5.3-5.4: one cubit = Noah's elbow to fingertip; Pip's tiny wing against the same ruler
//   Ep03KeyField     beat 5.5: the ark outline = one and a half football fields (no numbers)
//   Ep03KeyCutaway   beat 5.7: roof, side door, three levels with rooms
//   Ep03KeyStages    beat 7.3: the build stages (frame, half hull, full hull + pitch, cabin + roof, finished)
//   Ep03KeyBuild     beat 7.3-7.4: Noah hammering at the half-built ark, Pip cheering on a plank
//   Ep03KeyReady     beat 10: the finished ark (door open, ramp), the family of eight, animal pairs, food; clear sky
// Scene tasks: copy the staging numbers from here. WorldPiece x/y = drawing origin (stage layers: 0, 0).

const FONT = "'Arial Rounded MT Bold','SF Pro Rounded',ui-rounded,'Nunito','Varela Round',system-ui,sans-serif";

// ------------------------------------------------------------------ helpers for scenes
/** The ark rig in build stages (every part shares the origin = ground under the middle of the keel).
 *  stage 1 frame, 2 half hull, 3 full hull, 4 + cabin and roof, 5 finished (door open + ramp). pitch = pitch-coat opacity. */
export const Ark: React.FC<{ x: number; y: number; scale?: number; stage: 1 | 2 | 3 | 4 | 5; pitch?: number; doorOpen?: boolean }> = ({
  x,
  y,
  scale = 1,
  stage,
  pitch = 0,
  doorOpen,
}) => {
  const open = doorOpen ?? stage === 5;
  return (
    <>
      <WorldPiece name="ark/shadow" x={x} y={y} scale={scale} />
      <WorldPiece name="ark/blocks" x={x} y={y} scale={scale} />
      {stage >= 4 ? <WorldPiece name="ark/cabin" x={x} y={y} scale={scale} /> : null}
      {stage >= 4 ? <WorldPiece name="ark/roof" x={x} y={y} scale={scale} /> : null}
      <WorldPiece name="ark/ribs" x={x} y={y} scale={scale} />
      {stage >= 2 ? <WorldPiece name="ark/planks-low" x={x} y={y} scale={scale} /> : null}
      {stage >= 3 ? <WorldPiece name="ark/planks-high" x={x} y={y} scale={scale} /> : null}
      {stage >= 3 && pitch > 0 ? <WorldPiece name="ark/pitch-coat" x={x} y={y} scale={scale} opacity={pitch} /> : null}
      {stage >= 3 ? <WorldPiece name={open ? "ark/door-open" : "ark/door-closed"} x={x} y={y} scale={scale} /> : null}
      {stage >= 5 || (open && stage >= 3) ? <WorldPiece name="ark/ramp" x={x} y={y} scale={scale} /> : null}
    </>
  );
};

/** A rig of world pieces that share one origin (animals). */
const Rig: React.FC<{ parts: string[]; x: number; y: number; scale?: number; flipX?: boolean }> = ({ parts, x, y, scale = 1, flipX }) => (
  <Frame x={x} y={y} scale={scale} flipX={flipX}>
    {parts.map((p) => (
      <WorldPiece key={p} name={p} />
    ))}
  </Frame>
);
const RIGS = {
  elephant: ["animals/elephant-tail", "animals/elephant-legs-far", "animals/elephant-body", "animals/elephant-legs", "animals/elephant-head"],
  giraffe: ["animals/giraffe-legs-far", "animals/giraffe-tail", "animals/giraffe-neck", "animals/giraffe-body", "animals/giraffe-legs", "animals/giraffe-head"],
  lion: ["animals/lion-tail", "animals/lion-body", "animals/lion-head"],
  lamb: ["animals/lamb-legs", "animals/lamb-body", "animals/lamb-head"],
  rabbit: ["animals/rabbit-ears", "animals/rabbit-body", "animals/rabbit-head"],
  zebra: ["pairs/zebra-legs-far", "pairs/zebra-tail", "pairs/zebra-body", "pairs/zebra-legs", "pairs/zebra-head"],
  bear: ["pairs/bear-body", "pairs/bear-head"],
};

/** Elbow point (stage px) and forearm angle of a Person's arm, for laying measure/cubit-* along the forearm.
 *  Not for flipX figures. Angle 0 = forearm hanging down; the ruler runs along +x, so rotate it by (angle - 90)... see CubitArm. */
export function elbowOf(view: CastView, side: "L" | "R", x: number, y: number, scale: number, arm: CastArm): [number, number] {
  const [sx, sy] = CAST_SHOULDERS[view][side];
  const a = (arm.shoulder * Math.PI) / 180;
  const ex = sx + CAST_LU * -Math.sin(a);
  const ey = sy + CAST_LU * Math.cos(a);
  return [x + ex * UNIT * scale, y + ey * UNIT * scale];
}

/** The cubit bracket + ruler laid along a forearm (elbow -> fingertip, one cubit at the person's scale). */
export const CubitArm: React.FC<{ view: CastView; side: "L" | "R"; x: number; y: number; scale: number; arm: CastArm; lift?: number; ruler?: boolean }> = ({
  view,
  side,
  x,
  y,
  scale,
  arm,
  lift = 14,
  ruler = false,
}) => {
  const [ex, ey] = elbowOf(view, side, x, y, scale, arm);
  const total = arm.shoulder + arm.elbow + (arm.wrist ?? 0);
  // forearm direction (hanging = +y rotated by total, clockwise) -> the ruler's +x axis is that direction
  const rot = total + 90;
  // the normal on the "upper" side of the forearm (for a level forearm pointing right: straight up)
  const nx = Math.sin((rot * Math.PI) / 180);
  const ny = -Math.cos((rot * Math.PI) / 180);
  const off = lift * UNIT * scale;
  return (
    <>
      {ruler ? <WorldPiece name="measure/cubit-ruler" x={ex + nx * off * 2.2} y={ey + ny * off * 2.2} scale={scale} rotate={rot} /> : null}
      <WorldPiece name="measure/cubit-bracket" x={ex + nx * off} y={ey + ny * off} scale={scale} rotate={rot} />
    </>
  );
};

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
  return (
    <div style={{ position: "relative", width: cw, height: ch, borderRadius: 12, background: "#F3E8D2", overflow: "hidden" }}>
      <Piece name={name} x={x} y={y} scale={S} />
      <div style={{ position: "absolute", left: 0, bottom: 4, width: cw, textAlign: "center", fontFamily: FONT, fontSize: 15, color: "#6B4A35" }}>
        {name}
      </div>
    </div>
  );
};

const WIDE = /^(ui\/|dryland\/(sky-golden|hills-far|houses-far|field|field-near)$|ark\/(shadow|blocks|ribs|planks-|pitch-coat|cabin|roof|cutaway)|measure\/(field|ark-outline))/;
const EP03_UI = ["ui/title-ep03", "ui/verse-card-ep03", "ui/end-tease-ep04"];

const Group: React.FC<{ names: string[] }> = ({ names }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
    {names.map((n) => (WIDE.test(n) ? <Cell key={n} name={n} cw={378} ch={220} /> : <Cell key={n} name={n} cw={185} ch={170} />))}
  </div>
);

export const EP03_SHEET_H = 2500;

export const Ep03Pieces: React.FC = () => (
  <AbsoluteFill style={{ background: "#E8D9BC", padding: 24 }}>
    <div style={{ fontFamily: FONT, fontSize: 40, color: "#5E321F", marginBottom: 12 }}>Pip&apos;s Bible Stories · Ep03 pieces</div>
    <Group names={EP03_UI} />
    <Group names={pieceNames("dryland/")} />
    <Group names={pieceNames("ark/")} />
    <Group names={[...pieceNames("measure/"), ...pieceNames("food/"), ...pieceNames("pairs/"), "family/hammer"]} />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ family sheet
const Label: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
  <div style={{ position: "absolute", left: x - 150, top: y, width: 300, textAlign: "center", fontFamily: FONT, fontSize: 20, color: "#6B4A35" }}>
    {text}
  </div>
);

export const FAMILY: { who: CastWho; label: string }[] = [
  { who: "japheth-wife", label: "Japheth's wife" },
  { who: "japheth", label: "Japheth" },
  { who: "ham-wife", label: "Ham's wife" },
  { who: "ham", label: "Ham" },
  { who: "noah", label: "Noah" },
  { who: "noah-wife", label: "Noah's wife" },
  { who: "shem", label: "Shem" },
  { who: "shem-wife", label: "Shem's wife" },
];

/** Noah's hammering pose (3q facing viewer-right): the FAR arm (armR, in front of him on the right) holds the hammer;
 *  the near arm raised would hide behind his beard. Tap: ease HAMMER_UP <-> HAMMER_DOWN with tilt 20 <-> 95. */
export const HAMMER_UP: CastArm = { shoulder: -125, elbow: -25, hand: "grip" };
export const HAMMER_DOWN: CastArm = { shoulder: -80, elbow: -20, hand: "grip" };
/** Noah's cubit pose (front): viewer-right arm, upper arm down, forearm level to the right, open hand. */
export const CUBIT_ARM: CastArm = { shoulder: -8, elbow: -82, hand: "open" };

export const Ep03Family: React.FC = () => (
  <AbsoluteFill style={{ background: "#E8D9BC" }}>
    <div style={{ position: "absolute", left: 30, top: 20, fontFamily: FONT, fontSize: 40, color: "#5E321F" }}>Ep03 family · family/* (Person kit)</div>
    {/* row 1: the eight at group scale (0.62) */}
    {FAMILY.map((f, i) => (
      <React.Fragment key={f.who}>
        <Person who={f.who} x={150 + i * 230} y={430} scale={0.62} view="front" expr={i % 3 === 0 ? "calm" : "happy"} />
        <Label x={150 + i * 230} y={440} text={f.label} />
      </React.Fragment>
    ))}
    {/* row 2: poses at scale 0.8 */}
    <Person who="noah" x={200} y={1010} scale={0.8} view="3q" expr="happy" armR={HAMMER_UP} held={{ name: "family/hammer", tilt: 20 }} />
    <Label x={200} y={1020} text="Noah · hammer up" />
    <Person who="noah" x={500} y={1010} scale={0.8} view="3q" expr="calm" armR={HAMMER_DOWN} held={{ name: "family/hammer", tilt: 95 }} />
    <Label x={500} y={1020} text="Noah · tap" />
    <Person who="noah" x={830} y={1010} scale={0.8} view="front" expr="talk" armR={CUBIT_ARM} />
    <CubitArm view="front" side="R" x={830} y={1010} scale={0.8} arm={CUBIT_ARM} />
    <Label x={830} y={1020} text="Noah · one cubit" />
    <Person who="noah" x={1120} y={1010} scale={0.8} view="3q" expr="awe" headTilt={-8} />
    <Label x={1120} y={1020} text="Noah · awe (listening)" />
    <Person who="noah-wife" x={1360} y={1010} scale={0.8} view="3q" expr="happy" armL={{ shoulder: -40, elbow: -60, hand: "open" }} />
    <Label x={1360} y={1020} text="wife · welcome" />
    <Person who="shem" x={1560} y={1010} scale={0.8} view="3q" expr="talk" flipX />
    <Person who="japheth" x={1760} y={1010} scale={0.8} view="3q" expr="happy" armL={{ shoulder: 150, elbow: 10, hand: "wave" }} />
    <Label x={1660} y={1020} text="Shem · Japheth (3/4)" />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ shared backdrops
const DryLand: React.FC<{ golden?: boolean; houses?: boolean }> = ({ golden = false, houses = false }) => (
  <>
    <WorldPiece name={golden ? "dryland/sky-golden" : "sky/day"} />
    <WorldPiece name="dryland/hills-far" />
    {houses ? <WorldPiece name="dryland/houses-far" /> : null}
    <WorldPiece name="dryland/field" />
  </>
);
const Vignette: React.FC = () => <WorldPiece name="light/vignette" />;

// ------------------------------------------------------------------ beats 1-2: the land, Noah's house
export const Ep03KeyLand: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <DryLand houses />
      {/* 6:8 'But Noah found favor': a small warm glow from above over Noah's house (light/*, never on a person) */}
      <WorldPiece name="light/glow-disc" x={1290} y={600} scale={0.42} opacity={0.8} />
      <WorldPiece name="dryland/cypress-a" x={1000} y={830} scale={0.8} />
      <WorldPiece name="dryland/cypress-b" x={1060} y={840} scale={0.8} />
      <WorldPiece name="dryland/house-noah" x={1290} y={850} scale={0.9} />
      <WorldPiece name="dryland/tent" x={1640} y={860} scale={0.7} />
      <WorldPiece name="food/jar" x={1480} y={870} scale={0.6} />
      <Pip x={420} y={900} scale={0.4} view="3q" expr="neutral" wingL={10} wingR={10} />
    </Camera>
    <WorldPiece name="dryland/field-near" />
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 3: God speaks to Noah, only as light from above
export const LIGHT_AT: [number, number] = [860, -120];
export const Ep03KeyLight: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <DryLand />
      <WorldPiece name="dryland/house-noah" x={1500} y={850} scale={0.8} />
      <WorldPiece name="dryland/cypress-a" x={260} y={840} scale={0.9} />
      <WorldPiece name="light/ray-fan" x={LIGHT_AT[0]} y={LIGHT_AT[1]} scale={0.85} opacity={0.55} />
      <WorldPiece name="light/glow-disc" x={LIGHT_AT[0]} y={LIGHT_AT[1] + 60} scale={0.9} opacity={0.8} />
      {/* the light reaching Noah: a soft warm pool around him (Noah may stand in it; Pip never does) */}
      <WorldPiece name="light/glow-disc" x={860} y={780} scale={0.5} opacity={0.45} />
      <Person who="noah" x={860} y={960} scale={0.85} view="3q" expr="awe" headTilt={-8} armL={{ shoulder: -25, elbow: -55, hand: "open" }} />
      <Pip x={1240} y={930} scale={0.36} view="3q" expr="amazed" wingL={20} wingR={20} flipX />
    </Camera>
    <WorldPiece name="dryland/field-near" />
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 5.3-5.4: one cubit, and Pip's wing
export const Ep03KeyCubit: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <DryLand />
      <WorldPiece name="ark/plank-stack" x={1520} y={1000} scale={1} />
      <Person who="noah" x={700} y={1150} scale={1.55} view="front" expr="happy" armR={CUBIT_ARM} />
      <CubitArm view="front" side="R" x={700} y={1150} scale={1.55} arm={CUBIT_ARM} ruler />
      {/* 5.4: Pip on the plank stack, his wing stretched out over the same one-cubit ruler */}
      <WorldPiece name="measure/cubit-ruler" x={1420} y={752} scale={1.55} />
      <Pip x={1400} y={826} scale={0.7} view="front" expr="giggling" wingL={15} wingR={100} />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 5.5: one and a half football fields
const FX = 330;
const FS = 1.2;
export const Ep03KeyField: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <DryLand />
      <WorldPiece name="measure/ark-outline" x={FX} y={700} scale={FS} />
      <WorldPiece name="measure/field" x={FX} y={880} scale={FS} />
      {/* the half field: the same strip, clipped to half its length */}
      <div style={{ position: "absolute", left: FX + 480 * FS, top: 880 - 140 * FS, width: 240 * FS, height: 160 * FS, overflow: "hidden" }}>
        <WorldPiece name="measure/field" x={0} y={140 * FS} scale={FS} />
      </div>
      <Pip x={1560} y={960} scale={0.42} view="3q" expr="amazed" wingL={60} wingR={55} flipX />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 5.7: roof, side door, three levels
export const Ep03KeyCutaway: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <DryLand />
      <WorldPiece name="ark/shadow" x={860} y={900} scale={1.15} />
      <WorldPiece name="ark/cutaway" x={860} y={900} scale={1.15} />
      <Pip x={1700} y={930} scale={0.4} view="3q" expr="curious" wingL={15} wingR={15} flipX />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 7.3: the build stages
export const Ep03KeyStages: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <DryLand />
      <Ark x={330} y={700} scale={0.42} stage={1} />
      <Ark x={960} y={700} scale={0.42} stage={2} />
      <Ark x={1590} y={700} scale={0.42} stage={3} pitch={0.9} />
      <Ark x={600} y={1000} scale={0.42} stage={4} pitch={1} />
      <Ark x={1300} y={1000} scale={0.42} stage={5} pitch={1} />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 7.3-7.4: building
export const Ep03KeyBuild: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <DryLand />
      <WorldPiece name="dryland/cypress-a" x={140} y={800} scale={0.8} />
      <WorldPiece name="dryland/cypress-b" x={220} y={810} scale={0.8} />
      <WorldPiece name="dryland/stump" x={330} y={880} scale={0.9} />
      <Ark x={1240} y={860} scale={0.82} stage={2} />
      <WorldPiece name="ark/ladder" x={1500} y={872} scale={0.9} rotate={12} />
      <WorldPiece name="ark/plank-stack" x={560} y={960} scale={0.8} />
      <WorldPiece name="dryland/log-pile" x={330} y={1010} scale={0.8} />
      <WorldPiece name="ark/pitch-pot" x={1700} y={990} scale={0.7} />
      <WorldPiece name="ark/saw" x={760} y={1010} scale={0.7} rotate={-8} />
      <Person who="noah" x={860} y={1000} scale={0.72} view="3q" expr="happy" armR={HAMMER_UP} held={{ name: "family/hammer", tilt: 20 }} />
      <Pip x={560} y={826} scale={0.36} view="front" expr="giggling" wingL={70} wingR={70} />
    </Camera>
    <WorldPiece name="dryland/field-near" />
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ beat 10: everyone is ready (nobody boards)
export const READY_FAMILY: { who: CastWho; x: number; y: number; s: number; expr: "calm" | "happy" }[] = [
  { who: "shem-wife", x: 110, y: 975, s: 0.43, expr: "happy" },
  { who: "shem", x: 205, y: 978, s: 0.43, expr: "calm" },
  { who: "ham-wife", x: 300, y: 975, s: 0.43, expr: "happy" },
  { who: "ham", x: 395, y: 978, s: 0.43, expr: "happy" },
  { who: "japheth", x: 150, y: 1045, s: 0.48, expr: "happy" },
  { who: "noah", x: 260, y: 1050, s: 0.48, expr: "happy" },
  { who: "noah-wife", x: 370, y: 1048, s: 0.48, expr: "happy" },
  { who: "japheth-wife", x: 480, y: 1045, s: 0.48, expr: "calm" },
];
export const Ep03KeyReady: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <DryLand golden />
      <WorldPiece name="birds/dove-a" x={760} y={250} scale={0.9} />
      <WorldPiece name="birds/dove-b" x={830} y={225} scale={0.85} />
      <WorldPiece name="birds/teal-a" x={1500} y={190} scale={0.8} />
      <WorldPiece name="birds/teal-b" x={1560} y={215} scale={0.75} />
      <WorldPiece name="dryland/cypress-a" x={1860} y={800} scale={0.75} />
      <Rig parts={RIGS.giraffe} x={1720} y={830} scale={0.75} />
      <Rig parts={RIGS.giraffe} x={1800} y={845} scale={0.7} />
      <Ark x={1170} y={850} scale={0.72} stage={5} pitch={0.85} />
      <WorldPiece name="food/hay" x={1530} y={880} scale={0.6} />
      <Rig parts={RIGS.zebra} x={580} y={900} scale={0.62} />
      <Rig parts={RIGS.zebra} x={660} y={915} scale={0.6} />
      <Rig parts={RIGS.lion} x={760} y={930} scale={0.6} flipX />
      <Rig parts={RIGS.lion} x={850} y={940} scale={0.56} flipX />
      <Rig parts={RIGS.elephant} x={1520} y={1010} scale={0.78} />
      <Rig parts={RIGS.elephant} x={1730} y={1020} scale={0.72} />
      <Rig parts={RIGS.bear} x={1010} y={985} scale={0.55} flipX />
      <Rig parts={RIGS.bear} x={1100} y={995} scale={0.5} flipX />
      <Rig parts={RIGS.lamb} x={1240} y={1000} scale={0.5} />
      <Rig parts={RIGS.lamb} x={1310} y={1010} scale={0.46} />
      <Rig parts={RIGS.rabbit} x={900} y={1030} scale={0.5} />
      <Rig parts={RIGS.rabbit} x={950} y={1036} scale={0.46} />
      <WorldPiece name="food/sacks-pair" x={1395} y={905} scale={0.5} />
      <WorldPiece name="food/basket-fruit" x={1300} y={915} scale={0.45} />
      <WorldPiece name="food/jar-tall" x={1235} y={918} scale={0.4} />
      {/* the family of eight in two rows: sons and their wives behind, Noah and his wife in front */}
      {READY_FAMILY.map((f) => (
        <Person key={f.who} who={f.who} x={f.x} y={f.y} scale={f.s} view="3q" expr={f.expr} />
      ))}
      <Pip x={560} y={520} scale={0.34} view="3q" expr="happy" feet="tuck" wingL={60} wingR={55} />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);
