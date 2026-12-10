import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../kit/Camera";
import { Person } from "../kit/Person";
import { Piece } from "../kit/Piece";
import { Pip } from "../kit/Pip";
import { getPiece, isHidden, pieceNames } from "../kit/pieces";
import { stageScaleOf, WorldPiece } from "../kit/WorldPiece";
import { Frame } from "../kit/transform";

// sp01 "The Very First Christmas" design sheets (Task 2): the new pieces (D/pieces/episodes/sp01.py, figures.py)
// and key shots that prove the look before the scenes are built:
//   Sp01Pieces       contact sheet of every sp01 piece group (bethlehem, nativity, shepherds, angels, ui)
//   Sp01People       (f) the cast: Mary, Joseph, three shepherds, front + 3/4, kneel, expressions, baby, crooks
//   Sp01KeyTown      (a) Bethlehem at night, busy, no room at the inn
//   Sp01KeyManger    (b) the manger in the sheltered feeding place, lamplight
//   Sp01KeyHillside  (c) shepherds on the hillside at night, sheep and a campfire
//   Sp01KeyAngel     (d) the angel and the glory light, shepherds startled, Pip at the SIDE
//   Sp01KeyHost      (e) the sky full of the heavenly host
// Scene tasks: copy the staging numbers from here. WorldPiece x/y = drawing origin (stage layers: 0, 0).

const FONT = "'Arial Rounded MT Bold','SF Pro Rounded',ui-rounded,'Nunito','Varela Round',system-ui,sans-serif";

// ------------------------------------------------------------------ contact sheet
const Cell: React.FC<{ name: string; cw: number; ch: number; dark?: boolean }> = ({ name, cw, ch, dark }) => {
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
    <div style={{ position: "relative", width: cw, height: ch, borderRadius: 12, background: dark ? "#2A3566" : "#F3E8D2", overflow: "hidden" }}>
      <Piece name={name} x={x} y={y} scale={S} />
      <div style={{ position: "absolute", left: 0, bottom: 4, width: cw, textAlign: "center", fontFamily: FONT, fontSize: 15, color: dark ? "#F3E8D2" : "#6B4A35" }}>
        {name}
      </div>
    </div>
  );
};

const STAGE = /(night-sky|stars|hills-far|town-far|street|road|shelter-|hills-mid|hillside|dawn-sky|glory-|lamp-glow|fire-glow)$/;
const DARK = /^(angels\/|bethlehem\/(stars|lantern)|shepherds\/(flame|fire-glow)|nativity\/(lamp-))/;
const SP01_UI = ["ui/title-sp01", "ui/verse-card-sp01", "ui/end-tease-sp01"];

const Group: React.FC<{ names: string[] }> = ({ names }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
    {names.map((n) =>
      STAGE.test(n) || n.startsWith("ui/") ? (
        <Cell key={n} name={n} cw={378} ch={220} dark={DARK.test(n)} />
      ) : (
        <Cell key={n} name={n} cw={185} ch={170} dark={DARK.test(n)} />
      ),
    )}
  </div>
);

export const SP01_SHEET_H = 2300;

export const Sp01Pieces: React.FC = () => (
  <AbsoluteFill style={{ background: "#E8D9BC", padding: 24 }}>
    <div style={{ fontFamily: FONT, fontSize: 40, color: "#5E321F", marginBottom: 12 }}>Pip&apos;s Bible Stories · sp01 pieces</div>
    <Group names={SP01_UI} />
    <Group names={pieceNames("bethlehem/")} />
    <Group names={pieceNames("nativity/")} />
    <Group names={pieceNames("shepherds/")} />
    <Group names={pieceNames("angels/")} />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ people sheet
const Label: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
  <div style={{ position: "absolute", left: x - 150, top: y, width: 300, textAlign: "center", fontFamily: FONT, fontSize: 20, color: "#6B4A35" }}>
    {text}
  </div>
);

export const Sp01People: React.FC = () => (
  <AbsoluteFill style={{ background: "#E8D9BC" }}>
    <div style={{ position: "absolute", left: 30, top: 20, fontFamily: FONT, fontSize: 40, color: "#5E321F" }}>sp01 cast · cast/*</div>
    {/* row 1: front, calm */}
    <Person who="mary" x={170} y={520} view="front" expr="calm" />
    <Person who="joseph" x={500} y={520} view="front" expr="calm" />
    <Person who="shepherd-elder" x={830} y={520} view="front" expr="calm" armL={{ shoulder: -20, elbow: -70, hand: "grip" }} crook="crook" />
    <Person who="shepherd-young" x={1160} y={520} view="front" expr="happy" />
    <Person who="shepherd-boy" x={1430} y={520} scale={0.78} view="front" expr="happy" />
    <Label x={170} y={530} text="Mary · calm" />
    <Label x={500} y={530} text="Joseph · calm" />
    <Label x={830} y={530} text="elder · crook" />
    <Label x={1160} y={530} text="young · happy" />
    <Label x={1430} y={530} text="boy · happy" />
    {/* babies + crooks */}
    <WorldPiece name="cast/baby-sleep" x={1720} y={200} scale={1.2} />
    <WorldPiece name="cast/baby-awake" x={1720} y={380} scale={1.2} />
    <Label x={1720} y={250} text="baby-sleep" />
    <Label x={1720} y={430} text="baby-awake" />
    {/* row 2: 3/4 poses */}
    <Person who="mary" x={180} y={1040} view="3q" expr="tender" pose="kneel" armL={{ shoulder: -20, elbow: -60, hand: "open" }} />
    <Person who="joseph" x={500} y={1040} view="3q" expr="awe" pose="kneel" />
    <Person who="shepherd-elder" x={830} y={1040} view="3q" expr="startled" armL={{ shoulder: -30, elbow: -60, hand: "grip" }} crook="crook" />
    <Person who="shepherd-young" x={1160} y={1040} view="front" expr="happy" armL={{ shoulder: 150, elbow: 10, hand: "open" }} armR={{ shoulder: -150, elbow: -10, hand: "open" }} />
    <Person who="shepherd-boy" x={1430} y={1040} scale={0.78} view="3q" expr="talk" armL={{ shoulder: -80, elbow: -30, hand: "point" }} />
    <Person who="shepherd-boy" x={1720} y={1040} scale={0.78} view="3q" expr="awe" pose="kneel" flipX />
    <Label x={180} y={1044} text="Mary · tender · kneel" />
    <Label x={500} y={1044} text="Joseph · awe · kneel" />
    <Label x={830} y={1044} text="elder · startled" />
    <Label x={1160} y={1044} text="young · praise" />
    <Label x={1430} y={1044} text="boy · point / talk" />
    <Label x={1720} y={1044} text="boy · kneel" />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ shared backdrops
const NightSky: React.FC = () => (
  <>
    <WorldPiece name="bethlehem/night-sky" />
    <WorldPiece name="bethlehem/stars" />
  </>
);

const Vignette: React.FC = () => <WorldPiece name="light/vignette" />;

// ------------------------------------------------------------------ (a) Bethlehem at night
export const Sp01KeyTown: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <NightSky />
      <WorldPiece name="bethlehem/hills-far" />
      <WorldPiece name="bethlehem/town-far" />
      <WorldPiece name="bethlehem/street" />
      <WorldPiece name="bethlehem/house-b" x={260} y={850} />
      <WorldPiece name="bethlehem/house-a" x={560} y={850} />
      <WorldPiece name="bethlehem/inn" x={1180} y={850} />
      <WorldPiece name="bethlehem/inn-door" x={1175} y={850} />
      <WorldPiece name="bethlehem/house-c" x={1700} y={850} />
      <WorldPiece name="bethlehem/lantern" x={940} y={560} />
      <WorldPiece name="bethlehem/crowd-a" x={820} y={860} scale={0.8} />
      <WorldPiece name="bethlehem/crowd-b" x={1560} y={860} scale={0.75} />
      <Person who="joseph" x={1300} y={1010} scale={0.62} view="3q" expr="talk" flipX armL={{ shoulder: -40, elbow: -50, hand: "open" }} />
      <Person who="mary" x={1420} y={1015} scale={0.6} view="3q" expr="calm" flipX />
      <Pip x={1840} y={600} scale={0.34} view="3q" expr="curious" feet="tuck" wingL={40} wingR={35} flipX />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ (b) the manger
export const Sp01KeyManger: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <WorldPiece name="nativity/shelter-back" />
      <WorldPiece name="nativity/lamp-glow" x={700} y={560} opacity={0.75} />
      <WorldPiece name="nativity/straw-pile" x={300} y={900} />
      <Frame x={330} y={880} scale={0.9} flipX>
        <WorldPiece name="nativity/donkey-legs" />
        <WorldPiece name="nativity/donkey-body" />
        <WorldPiece name="nativity/donkey-head" />
      </Frame>
      <Frame x={1600} y={900} scale={0.9}>
        <WorldPiece name="nativity/cow-body" />
        <WorldPiece name="nativity/cow-head" />
      </Frame>
      <WorldPiece name="nativity/ledge" x={660} y={640} />
      <WorldPiece name="nativity/oil-lamp" x={660} y={634} />
      <WorldPiece name="nativity/lamp-flame" x={706} y={614} />
      <WorldPiece name="nativity/manger-back" x={960} y={930} />
      <WorldPiece name="cast/baby-sleep" x={960} y={930 - 150} scale={0.65} />
      <WorldPiece name="nativity/manger-front" x={960} y={930} />
      <Person who="mary" x={700} y={960} scale={0.8} view="3q" expr="tender" pose="kneel" armL={{ shoulder: -20, elbow: -60, hand: "open" }} />
      <Person who="joseph" x={1240} y={950} scale={0.8} view="3q" expr="happy" flipX />
      <WorldPiece name="nativity/shelter-front" />
      <Pip x={1750} y={760} scale={0.32} view="3q" expr="happy" feet="tuck" wingL={30} wingR={25} flipX />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ hillside
const Hillside: React.FC<{ startled?: boolean; host?: boolean }> = ({ startled = false, host = false }) => (
  <>
    <WorldPiece name="shepherds/hillside" />
    <WorldPiece name="shepherds/fold-wall" x={1650} y={880} />
    <WorldPiece name="shepherds/fire-glow" x={820} y={900} opacity={0.6} />
    <WorldPiece name="shepherds/campfire" x={820} y={930} />
    <WorldPiece name="shepherds/flame-a" x={820} y={916} />
    <WorldPiece name="shepherds/sheep-resting" x={1500} y={960} scale={0.9} />
    <WorldPiece name="shepherds/sheep-resting" x={1720} y={990} scale={0.8} flipX />
    <WorldPiece name="shepherds/rock-a" x={560} y={950} />
    {/* Ep01 lamb rig, reused: the boy's lamb (4.2) */}
    <Frame x={380} y={1010} scale={0.55}>
      <WorldPiece name="animals/lamb-legs" />
      <WorldPiece name="animals/lamb-body" />
      <WorldPiece name="animals/lamb-head" />
    </Frame>
    <Person
      who="shepherd-elder"
      x={540}
      y={960}
      scale={0.72}
      view="3q"
      expr={startled ? "startled" : host ? "awe" : "calm"}
      armL={{ shoulder: -30, elbow: -60, hand: "grip" }}
      crook="crook"
    />
    <Person
      who="shepherd-young"
      x={1050}
      y={990}
      scale={0.72}
      view="3q"
      expr={startled ? "startled" : host ? "happy" : "calm"}
      flipX
      armL={startled ? { shoulder: -60, elbow: -70, hand: "open" } : undefined}
    />
    <Person
      who="shepherd-boy"
      x={700}
      y={1010}
      scale={0.58}
      view="3q"
      expr={startled ? "startled" : host ? "awe" : "happy"}
      armL={host ? { shoulder: 150, elbow: 10, hand: "point" } : undefined}
    />
  </>
);

// (c) shepherds on the hillside at night
export const Sp01KeyHillside: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <NightSky />
      <WorldPiece name="shepherds/hills-far" />
      <WorldPiece name="shepherds/hills-mid" />
      <Hillside />
      <Pip x={1250} y={880} scale={0.3} view="3q" expr="neutral" feet="tuck" wingL={20} wingR={20} flipX />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// (d) the angel and the glory light; Pip at the side, never in the light's centre
export const ANGEL_AT: [number, number] = [1180, 660];
export const Sp01KeyAngel: React.FC = () => {
  const [ax, ay] = ANGEL_AT;
  return (
    <AbsoluteFill>
      <Camera zoom={1} x={960} y={540}>
        <NightSky />
        <WorldPiece name="shepherds/hills-far" />
        <WorldPiece name="shepherds/hills-mid" />
        <WorldPiece name="angels/glory-wash" />
        <WorldPiece name="angels/glory-rays" />
        <WorldPiece name="angels/angel-glow" x={ax} y={ay - 280} />
        <WorldPiece name="angels/angel-wing-L" x={ax - 40} y={ay - 400} />
        <WorldPiece name="angels/angel-wing-R" x={ax + 40} y={ay - 400} />
        <WorldPiece name="angels/angel-body" x={ax} y={ay} />
        <Hillside startled />
        <Pip x={1780} y={800} scale={0.32} view="3q" expr="amazed" feet="tuck" wingL={60} wingR={50} flipX />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};

// (e) the sky full of the heavenly host (deterministic scatter)
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const HOST_KINDS = ["angels/host-a", "angels/host-b", "angels/host-c", "angels/host-orb"];
export const HOST = (() => {
  const r = rng(4);
  return Array.from({ length: 36 }, () => ({
    name: HOST_KINDS[Math.floor(r() * 4)],
    x: 80 + r() * 1760,
    y: 60 + r() * 500,
    s: 0.6 + r() * 0.6,
    flip: r() < 0.5,
  }));
})();

export const Sp01KeyHost: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <NightSky />
      <WorldPiece name="shepherds/hills-far" />
      <WorldPiece name="shepherds/hills-mid" />
      {HOST.map((h, i) => (
        <WorldPiece key={i} name={h.name} x={h.x} y={h.y} scale={h.s} flipX={h.flip} />
      ))}
      <Hillside host />
      <Pip x={1300} y={870} scale={0.3} view="3q" expr="amazed" feet="tuck" wingL={70} wingR={60} flipX />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);
