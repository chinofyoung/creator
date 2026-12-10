import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../kit/Camera";
import { Piece } from "../kit/Piece";
import { Pip } from "../kit/Pip";
import { getPiece, isHidden, pieceNames } from "../kit/pieces";
import { PersonExpr, ShouldersUpPerson } from "../kit/ShouldersUpPerson";
import { stageScaleOf, WorldPiece } from "../kit/WorldPiece";
import { Frame } from "../kit/transform";

// Ep02 "The Very First Garden" design sheets (Task 2): the new pieces (D/pieces/episodes/ep02.py, people.py additions)
// and five key shots that prove the look before the scenes are built:
//   Ep02Pieces       contact sheet of every Ep02 piece + the new Adam / Eve faces, tunics and fig leaves
//   Ep02KeyGarden    (a) the garden: the tree of life and the tree of knowledge in the middle, the river parting in four
//   Ep02KeySerpent   (b) the serpent on the tree-of-knowledge branch with Pip beside it (scale / not-scary check)
//   Ep02KeyHiding    (c) Adam and Eve peeking from behind the big leaves (3:8)
//   Ep02KeyLeaving   (d) Adam and Eve in the 3:21 tunics at the garden's edge, sunrise
//   Ep02KeyFigLeaves (e) the fig-leaf coverings framing (3:7)
//   Ep02KeyDust      (extra) 2:6-7: bare land, rising mist, the earth mound, Adam waking under light from above
// Scene tasks: copy the staging numbers from here.

const FONT = "'Arial Rounded MT Bold','SF Pro Rounded',ui-rounded,'Nunito','Varela Round',system-ui,sans-serif";

// ------------------------------------------------------------------ contact sheet
const Cell: React.FC<{ name: string; cw: number; ch: number; dark?: boolean }> = ({ name, cw, ch, dark }) => {
  const p = getPiece(name);
  if (isHidden(p)) return null;
  const ss = stageScaleOf(name);
  const natW = (p.w / 2) * ss;
  const natH = (p.h / 2) * ss;
  const fit = Math.min(1, (cw - 16) / natW, (ch - 44) / natH);
  const S = ss * fit;
  const x = cw / 2 - S * (p.w / 4 - p.pivot[0] / 2);
  const y = (ch - 30) / 2 - S * (p.h / 4 - p.pivot[1] / 2);
  return (
    <div style={{ position: "relative", width: cw, height: ch, borderRadius: 14, background: dark ? "#3B4A7A" : "#F3E8D2", overflow: "hidden" }}>
      <Piece name={name} x={x} y={y} scale={S} />
      <div style={{ position: "absolute", left: 0, bottom: 6, width: cw, textAlign: "center", fontFamily: FONT, fontSize: 17, color: "#6B4A35" }}>
        {name}
        {fit < 0.999 ? ` (x${fit.toFixed(2)})` : ""}
      </div>
    </div>
  );
};

const BIG = /^(garden\/(river-four|ground|bare-land|sunrise-sky|path|edge-glow|garden-wall|leaf-clump)|ui\/)/;
const EP02_UI = ["ui/title-ep02", "ui/verse-card-ep02", "ui/end-tease-ep03"];

const Section: React.FC<{ title: string; names: string[] }> = ({ title, names }) => (
  <div style={{ marginBottom: 20 }}>
    <div style={{ fontFamily: FONT, fontSize: 32, color: "#5E321F", margin: "0 0 10px 6px" }}>{title}</div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      {names.map((n) => (BIG.test(n) ? <Cell key={n} name={n} cw={576} ch={340} /> : <Cell key={n} name={n} cw={282} ch={250} />))}
    </div>
  </div>
);

const FACES: PersonExpr[] = ["calm", "sleep", "waking", "worried", "ashamed", "sad", "smile"];

const Faces: React.FC = () => (
  <div style={{ position: "relative", width: 2920, height: 760, borderRadius: 14, background: "#F3E8D2", marginBottom: 20 }}>
    <div style={{ position: "absolute", left: 16, top: 8, fontFamily: FONT, fontSize: 26, color: "#5E321F" }}>
      Adam / Eve: Ep02 expressions ({FACES.join(", ")}), 3:21 tunics, 3:7 fig leaves
    </div>
    {FACES.map((e, i) => (
      <React.Fragment key={e}>
        <ShouldersUpPerson who="adam" view="front" expr={e} x={150 + i * 300} y={330} scale={0.8} />
        <div style={{ position: "absolute", left: 50 + i * 300, top: 372, width: 200, textAlign: "center", fontFamily: FONT, fontSize: 18, color: "#6B4A35" }}>
          {e}
        </div>
        <ShouldersUpPerson who="eve" view="3q" expr={e} x={150 + i * 300} y={650} scale={0.8} />
      </React.Fragment>
    ))}
    <ShouldersUpPerson who="adam" view="front" expr="calm" x={2280} y={330} scale={0.8} clothes />
    <ShouldersUpPerson who="eve" view="front" expr="smile" x={2580} y={330} scale={0.8} clothes />
    <ShouldersUpPerson who="adam" view="3q" expr="ashamed" x={2280} y={600} scale={0.8} figLeaves />
    <ShouldersUpPerson who="eve" view="3q" expr="worried" x={2580} y={600} scale={0.8} figLeaves />
  </div>
);

const RIGS: { label: string; parts: string[]; x: number; y: number; scale: number }[] = [
  { label: "fruit tree A", parts: ["garden/fruit-tree-a-trunk", "garden/fruit-tree-a-canopy"], x: 200, y: 640, scale: 0.8 },
  { label: "fruit tree B", parts: ["garden/fruit-tree-b-trunk", "garden/fruit-tree-b-canopy"], x: 560, y: 640, scale: 0.8 },
  { label: "fruit tree C", parts: ["garden/fruit-tree-c-trunk", "garden/fruit-tree-c-canopy"], x: 960, y: 640, scale: 0.8 },
  { label: "tree of life", parts: ["garden/tree-life-trunk", "garden/tree-life-canopy"], x: 1440, y: 640, scale: 0.8 },
  {
    label: "tree of knowledge + branch",
    parts: ["garden/tree-knowledge-trunk", "garden/tree-knowledge-canopy", "garden/tree-knowledge-branch"],
    x: 1960,
    y: 640,
    scale: 0.8,
  },
  { label: "serpent: slink", parts: ["serpent/slink-body", "serpent/head"], x: 2700, y: 300, scale: 1 },
  { label: "serpent: coil", parts: ["serpent/coil-body", "serpent/head"], x: 2700, y: 500, scale: 1 },
];

const Rigs: React.FC = () => (
  <div style={{ position: "relative", width: 2920, height: 720, borderRadius: 14, background: "#F3E8D2", marginBottom: 20 }}>
    {RIGS.map((r) => (
      <React.Fragment key={r.label}>
        <Frame x={r.x} y={r.y} scale={r.scale}>
          {r.parts.map((n) => (
            <WorldPiece key={n} name={n} />
          ))}
        </Frame>
        <div style={{ position: "absolute", left: r.x - 160, top: r.y + 20, width: 320, textAlign: "center", fontFamily: FONT, fontSize: 18, color: "#6B4A35" }}>
          {r.label}
        </div>
      </React.Fragment>
    ))}
  </div>
);

export const EP02_SHEET_H = 4300;

export const Ep02Pieces: React.FC = () => {
  const garden = pieceNames("garden/");
  return (
    <AbsoluteFill style={{ background: "#E6D7BC" }}>
      <div style={{ position: "absolute", left: 40, top: 30, width: 2920 }}>
        <div style={{ fontFamily: FONT, fontSize: 46, color: "#5E321F", marginBottom: 16 }}>Pip&apos;s Bible Stories · Ep02 pieces</div>
        <Rigs />
        <Faces />
        <Section title="garden" names={garden.filter((n) => BIG.test(n))} />
        <Section title="garden (props)" names={garden.filter((n) => !BIG.test(n))} />
        <Section title="serpent" names={pieceNames("serpent/")} />
        <Section title="ui (Ep02)" names={EP02_UI} />
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ key shots
const Tree: React.FC<{ kind: string; x: number; y: number; scale?: number; branch?: boolean }> = ({ kind, x, y, scale = 1, branch }) => (
  <Frame x={x} y={y} scale={scale}>
    <WorldPiece name={`garden/${kind}-trunk`} />
    <WorldPiece name={`garden/${kind}-canopy`} />
    {branch ? <WorldPiece name="garden/tree-knowledge-branch" /> : null}
  </Frame>
);

/** The garden: shared backdrop for the key shots. */
export const GardenBackdrop: React.FC<{ serpentBranch?: boolean }> = () => (
  <>
    <WorldPiece name="sky/day" />
    <WorldPiece name="sky/cloud-a" />
    <WorldPiece name="sky/cloud-b" />
    <WorldPiece name="land/mountains" />
    <WorldPiece name="land/hills-far" />
    <WorldPiece name="garden/ground" />
    <WorldPiece name="garden/river-four" />
    <Tree kind="fruit-tree-c" x={330} y={720} scale={0.55} />
    <Tree kind="fruit-tree-b" x={1700} y={708} scale={0.45} />
    <Tree kind="fruit-tree-a" x={1840} y={740} scale={0.6} />
    <Tree kind="tree-life" x={690} y={800} scale={0.95} />
    <Tree kind="tree-knowledge" x={1250} y={800} scale={0.95} branch />
    <Tree kind="fruit-tree-a" x={90} y={1030} scale={0.8} />
    <Tree kind="fruit-tree-b" x={1900} y={930} scale={0.8} />
    <WorldPiece name="plants/bush-b" x={420} y={1010} scale={0.9} />
    <WorldPiece name="plants/bush-a" x={1560} y={1020} scale={1.1} />
    <WorldPiece name="plants/flower-white" x={560} y={960} />
    <WorldPiece name="plants/flower-pink" x={610} y={990} />
    <WorldPiece name="plants/flower-yellow" x={1420} y={960} />
    <WorldPiece name="plants/flower-white" x={1350} y={1000} />
    <WorldPiece name="plants/grass-2" x={60} y={1080} />
    <WorldPiece name="plants/grass-1" x={1860} y={1080} />
  </>
);

const Vignette: React.FC = () => <WorldPiece name="light/vignette" />;

export const Ep02KeyGarden: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <GardenBackdrop />
      <Pip x={1010} y={600} scale={0.42} view="3q" expr="amazed" feet="tuck" wingL={60} wingR={50} />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

// tree of knowledge at (1250, 800) scale 0.95: serpent neck at tree + 0.95 * (230, -232)
export const SERPENT_ON_BRANCH = { tree: [1250, 800] as [number, number], scale: 0.95, neck: [230, -232] as [number, number] };

export const Ep02KeySerpent: React.FC = () => {
  const { tree, scale, neck } = SERPENT_ON_BRANCH;
  const nx = tree[0] + neck[0] * scale;
  const ny = tree[1] + neck[1] * scale;
  return (
    <AbsoluteFill>
      <Camera zoom={1.6} x={1360} y={600}>
        <GardenBackdrop />
        <Frame x={nx} y={ny} scale={scale}>
          <WorldPiece name="serpent/coil-body" />
          <WorldPiece name="serpent/head" rotate={-4} />
        </Frame>
        <Pip x={1660} y={560} scale={0.5} view="3q" expr="worried" feet="tuck" wingL={70} wingR={55} flipX />
      </Camera>
      <Vignette />
    </AbsoluteFill>
  );
};

/** soft foliage along the bottom, in front of every person's cut line */
const FrontFoliage: React.FC = () => (
  <>
    <Piece name="people-props/bush-a" x={640} y={1120} scale={1.7} />
    <Piece name="people-props/bush-b" x={1000} y={1110} scale={1.6} flipX />
    <Piece name="people-props/bush-a" x={1340} y={1124} scale={1.7} flipX />
    <Piece name="people-props/bush-b" x={260} y={1150} scale={1.4} />
    <Piece name="people-props/bush-b" x={1700} y={1150} scale={1.4} flipX />
  </>
);

export const Ep02KeyHiding: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1.2} x={960} y={600}>
      <GardenBackdrop />
      {/* "in the cool of the day": warm light moving through the trees (God only as light), never on a person */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, background: "#5A6FA0", opacity: 0.12 }} />
      <WorldPiece name="light/light-sweep" x={1500} y={380} opacity={0.55} />
      <WorldPiece name="garden/big-leaf-b" x={520} y={1080} rotate={-22} scale={1.1} />
      <ShouldersUpPerson who="adam" view="3q" expr="ashamed" x={760} y={900} figLeaves />
      <ShouldersUpPerson who="eve" view="3q" expr="worried" x={1120} y={910} figLeaves flipX />
      <WorldPiece name="garden/leaf-clump" x={940} y={1190} scale={1.15} />
      <WorldPiece name="garden/big-leaf-a" x={560} y={1170} rotate={-14} scale={1.05} />
      <WorldPiece name="garden/big-leaf-c" x={1330} y={1170} rotate={18} scale={1.2} />
      <WorldPiece name="garden/big-leaf-a" x={1460} y={1160} rotate={30} scale={0.95} />
      <WorldPiece name="garden/big-leaf-c" x={380} y={1160} rotate={-34} scale={1.1} />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

export const Ep02KeyLeaving: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1} x={960} y={540}>
      <WorldPiece name="garden/sunrise-sky" />
      <WorldPiece name="land/mountains" />
      <WorldPiece name="sun/rays" x={1720} y={610} scale={0.6} />
      <WorldPiece name="sun/petals" x={1720} y={610} scale={0.6} />
      <WorldPiece name="sun/disc" x={1720} y={610} scale={0.6} />
      <WorldPiece name="garden/edge-glow" x={440} y={600} scale={1.2} />
      <WorldPiece name="garden/garden-wall" x={420} y={760} scale={0.95} />
      <WorldPiece name="land/hills-far" y={60} />
      <WorldPiece name="garden/ground" y={40} />
      <ShouldersUpPerson who="eve" view="3q" expr="calm" x={960} y={790} scale={1.15} clothes />
      <ShouldersUpPerson who="adam" view="3q" expr="smile" x={1300} y={772} scale={1.15} clothes />
      <Frame x={0} y={45}>
        <FrontFoliage />
        <Piece name="people-props/bush-b" x={900} y={1080} scale={1.5} />
        <Piece name="people-props/bush-b" x={1280} y={1086} scale={1.5} flipX />
      </Frame>
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

export const Ep02KeyFigLeaves: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1.35} x={960} y={640}>
      <GardenBackdrop />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, background: "#6C82B4", opacity: 0.14 }} />
      <ShouldersUpPerson who="adam" view="3q" expr="ashamed" x={800} y={900} figLeaves />
      <ShouldersUpPerson who="eve" view="3q" expr="sad" x={1130} y={906} figLeaves flipX />
      {/* the fig leaves themselves cover the cut line here (they run off the bottom of the frame); side bushes only */}
      <Piece name="people-props/bush-b" x={330} y={1130} scale={1.4} />
      <Piece name="people-props/bush-b" x={1620} y={1130} scale={1.4} flipX />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);

export const Ep02KeyDust: React.FC = () => (
  <AbsoluteFill>
    <Camera zoom={1.1} x={960} y={600}>
      <WorldPiece name="sky/dawn" />
      <WorldPiece name="land/mountains" />
      <WorldPiece name="garden/bare-land" />
      {/* God only as light: a soft glow from above, never on a figure-shaped source */}
      <WorldPiece name="light/glow-disc" x={960} y={60} scale={0.9} opacity={0.85} />
      <WorldPiece name="garden/mist-a" x={520} y={860} />
      <ShouldersUpPerson who="adam" view="front" expr="waking" x={960} y={900} />
      <WorldPiece name="garden/earth-mound" x={960} y={1085} scale={1.3} />
      <WorldPiece name="garden/mist-b" x={1400} y={930} />
      <WorldPiece name="garden/mist-a" x={900} y={1060} scale={1.2} />
    </Camera>
    <Vignette />
  </AbsoluteFill>
);
