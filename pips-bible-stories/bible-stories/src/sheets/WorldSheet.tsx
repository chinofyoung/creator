import React from "react";
import { AbsoluteFill } from "remotion";
import { Piece } from "../kit/Piece";
import { getPiece, isHidden, pieceNames } from "../kit/pieces";
import { stageScaleOf, WorldPiece } from "../kit/WorldPiece";
import { Frame } from "../kit/transform";

// World pieces kit (Task 5).
//   KitSheet    every world piece laid out with its name, plus the assembled rigs.
//   KitRebuild  the Creation style frame (D/style-frames/a-paper-diorama.html) rebuilt from pieces only,
//               to compare with docs/screenshots/kids-bible-styles/a-paper-diorama.png.

const FONT = "'Arial Rounded MT Bold','SF Pro Rounded',ui-rounded,'Nunito','Varela Round',system-ui,sans-serif";
export const WORLD_GROUPS = ["sky", "light", "water", "land", "plants", "sun", "moon", "fish", "birds", "animals", "ui"] as const;
const DARK_GROUPS = new Set(["sky", "light", "moon"]);
const SHEET_W = 3000;

/** One piece, fitted and centred in a cw x ch cell, with its name under it. */
const Cell: React.FC<{ name: string; cw: number; ch: number; dark: boolean }> = ({ name, cw, ch, dark }) => {
  const p = getPiece(name);
  if (isHidden(p)) return null;
  const ss = stageScaleOf(name);
  const natW = (p.w / 2) * ss;
  const natH = (p.h / 2) * ss;
  const fit = Math.min(1, (cw - 16) / natW, (ch - 44) / natH);
  const S = ss * fit;
  const cx = cw / 2;
  const cy = (ch - 30) / 2;
  const x = cx - S * (p.w / 4 - p.pivot[0] / 2);
  const y = cy - S * (p.h / 4 - p.pivot[1] / 2);
  return (
    <div
      style={{
        position: "relative",
        width: cw,
        height: ch,
        borderRadius: 14,
        background: dark ? "#3B4A7A" : "#F3E8D2",
        overflow: "hidden",
      }}
    >
      <Piece name={name} x={x} y={y} scale={S} />
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 6,
          width: cw,
          textAlign: "center",
          fontFamily: FONT,
          fontSize: 17,
          color: dark ? "#F3E8D2" : "#6B4A35",
        }}
      >
        {name}
        {fit < 0.999 ? ` (x${fit.toFixed(2)})` : ""}
      </div>
    </div>
  );
};

const BIG = /^(sky\/(night-void|dawn|day|stars)|light\/|water\/|land\/(?!contact)|ui\/(title-plate|verse-card|end-plate|title-channel|title-ep01|end-tease-ep02))/;

const Section: React.FC<{ group: string }> = ({ group }) => {
  const names = pieceNames(group + "/");
  const dark = DARK_GROUPS.has(group);
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ fontFamily: FONT, fontSize: 34, color: "#5E321F", margin: "0 0 10px 6px", letterSpacing: 2 }}>{group}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {names.map((n) =>
          BIG.test(n) ? <Cell key={n} name={n} cw={576} ch={340} dark={dark} /> : <Cell key={n} name={n} cw={282} ch={250} dark={dark} />,
        )}
      </div>
    </div>
  );
};

const RIGS: { label: string; parts: string[]; x: number; y: number; scale?: number; flipX?: boolean }[] = [
  { label: "lion cub", parts: ["lion-tail", "lion-body", "lion-head"].map((n) => "animals/" + n), x: 150, y: 330 },
  { label: "lamb", parts: ["lamb-legs", "lamb-body", "lamb-head"].map((n) => "animals/" + n), x: 420, y: 330 },
  { label: "rabbit", parts: ["rabbit-ears", "rabbit-body", "rabbit-head"].map((n) => "animals/" + n), x: 640, y: 330 },
  {
    label: "elephant",
    parts: ["elephant-tail", "elephant-legs-far", "elephant-body", "elephant-legs", "elephant-head"].map((n) => "animals/" + n),
    x: 880,
    y: 330,
  },
  {
    label: "giraffe",
    parts: ["giraffe-legs-far", "giraffe-tail", "giraffe-neck", "giraffe-body", "giraffe-legs", "giraffe-head"].map((n) => "animals/" + n),
    x: 1120,
    y: 330,
  },
  { label: "fruit tree", parts: ["plants/tree-trunk", "plants/tree-canopy"], x: 1420, y: 330, scale: 0.6 },
  { label: "sun", parts: ["sun/rays", "sun/petals", "sun/disc"], x: 1700, y: 190, scale: 0.75 },
  { label: "whale", parts: ["fish/whale-spout", "fish/whale-tail", "fish/whale-body"], x: 2100, y: 220, scale: 0.75 },
  {
    label: "turtle",
    parts: ["fish/turtle-flipper-back", "fish/turtle-flipper-front", "fish/turtle-body"],
    x: 2450,
    y: 200,
    scale: 0.9,
  },
  { label: "fish a-d", parts: ["fish/fish-a-tail", "fish/fish-a-body"], x: 2700, y: 140 },
  { label: "", parts: ["fish/fish-b-tail", "fish/fish-b-body"], x: 2880, y: 140 },
  { label: "", parts: ["fish/fish-c-tail", "fish/fish-c-body"], x: 2700, y: 290 },
  { label: "", parts: ["fish/fish-d-tail", "fish/fish-d-body"], x: 2880, y: 290 },
];

const Rigs: React.FC = () => (
  <div style={{ position: "relative", width: SHEET_W - 80, height: 400, borderRadius: 14, background: "#F3E8D2", marginBottom: 22 }}>
    <div style={{ position: "absolute", left: 16, top: 10, fontFamily: FONT, fontSize: 26, color: "#5E321F" }}>
      assembled rigs (every part at the same origin)
    </div>
    {RIGS.map((r, i) => (
      <React.Fragment key={i}>
        <Frame x={r.x} y={r.y} scale={r.scale ?? 1} flipX={r.flipX}>
          {r.parts.map((n) => (
            <WorldPiece key={n} name={n} />
          ))}
        </Frame>
        {r.label ? (
          <div style={{ position: "absolute", left: r.x - 100, top: 360, width: 200, textAlign: "center", fontFamily: FONT, fontSize: 18, color: "#6B4A35" }}>
            {r.label}
          </div>
        ) : null}
      </React.Fragment>
    ))}
  </div>
);

export const KIT_SHEET_H = 7600;

export const KitSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#E6D7BC" }}>
    <div style={{ position: "absolute", left: 40, top: 30, width: SHEET_W - 80, display: "block" }}>
      <div style={{ fontFamily: FONT, fontSize: 48, color: "#5E321F", marginBottom: 18 }}>
        Pip&apos;s Bible Stories · Ep01 world pieces kit
      </div>
      <Rigs />
      {WORLD_GROUPS.map((g) => (
        <Section key={g} group={g} />
      ))}
    </div>
  </AbsoluteFill>
);

// ------------------------------------------------------------------ Creation frame rebuild
const STARS: [number, number, number, number][] = [
  [120, 96, 0.9, 0.85],
  [300, 170, 0.55, 0.6],
  [430, 70, 0.7, 0.7],
  [70, 290, 0.45, 0.45],
  [600, 140, 0.4, 0.4],
  [215, 40, 0.35, 0.55],
];
// frame daisy heads (x, y, scale, colour); the world flowers have a 30 px stem, so the base goes 30*s lower
const DAISIES: [number, number, number, "white" | "pink"][] = [
  [1440, 860, 0.9, "white"],
  [1580, 885, 0.8, "pink"],
  [1790, 820, 1, "white"],
  [1860, 870, 0.75, "pink"],
  [1210, 800, 0.7, "white"],
  [720, 815, 0.75, "pink"],
  [950, 860, 0.8, "white"],
  [1650, 950, 0.95, "white"],
];

const Daisy: React.FC<{ d: [number, number, number, "white" | "pink"] }> = ({ d: [x, y, s, c] }) => (
  <WorldPiece name={`plants/flower-${c}`} x={x} y={y + 30 * s} scale={s} />
);

export const CreationScene: React.FC = () => (
  <>
    <WorldPiece name="sky/dawn" />
    {STARS.map(([x, y, s, o], i) => (
      <WorldPiece key={i} name="sky/star-small" x={x} y={y} scale={s} opacity={o} />
    ))}
    <WorldPiece name="light/glow-disc" x={1180} y={330} />
    <WorldPiece name="light/beams" opacity={0.5} />
    <WorldPiece name="sun/rays" x={1180} y={330} />
    <WorldPiece name="sun/petals" x={1180} y={330} />
    <WorldPiece name="sun/disc" x={1180} y={330} />
    <WorldPiece name="sky/cloud-a" />
    <WorldPiece name="sky/cloud-b" />
    <WorldPiece name="sky/cloud-c" />
    <WorldPiece name="birds/coral-a" x={690} y={300} rotate={-8} />
    <WorldPiece name="birds/teal-b" x={800} y={240} rotate={-14} scale={0.78} />
    <WorldPiece name="birds/gold-a" x={905} y={285} rotate={-4} scale={0.6} />
    <WorldPiece name="land/mountains" />
    <WorldPiece name="land/hills-far" />
    <WorldPiece name="land/hills-mid" />
    <WorldPiece name="land/stream" />
    <WorldPiece name="land/hills-near" />
    <WorldPiece name="plants/tree-trunk" x={1680} y={760} />
    <WorldPiece name="plants/tree-canopy" x={1680} y={760} />
    <WorldPiece name="plants/fruit" x={1600} y={770} rotate={20} />
    <WorldPiece name="land/contact-shadow" x={830} y={872} scale={0.95} />
    <WorldPiece name="land/contact-shadow" x={1490} y={868} />
    <WorldPiece name="land/contact-shadow" x={1340} y={964} scale={0.62} />
    {["lion-tail", "lion-body", "lion-head"].map((n) => (
      <WorldPiece key={n} name={`animals/${n}`} x={830} y={878} />
    ))}
    {["lamb-legs", "lamb-body", "lamb-head"].map((n) => (
      <WorldPiece key={n} name={`animals/${n}`} x={1490} y={868} />
    ))}
    {["rabbit-ears", "rabbit-body", "rabbit-head"].map((n) => (
      <WorldPiece key={n} name={`animals/${n}`} x={1340} y={960} />
    ))}
    {DAISIES.map((d, i) => (
      <Daisy key={i} d={d} />
    ))}
    <WorldPiece name="land/foreground" />
    <Daisy d={[1700, 1010, 1.3, "white"]} />
    <Daisy d={[1840, 1030, 1.1, "pink"]} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, mixBlendMode: "soft-light" }}>
      <WorldPiece name="light/warm-wash" />
    </div>
    <WorldPiece name="light/vignette" />
  </>
);

export const KitRebuild: React.FC = () => (
  <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <CreationScene />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ mini scenes (kit check)
// Four 960x540 quadrants, each a 1920x1080 stage drawn at 0.5: the calm Before, Day 1 light,
// Day 5 sea life, and the title card on the meadow.
const Quad: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 960, height: 540, overflow: "hidden" }}>
    <Frame scale={0.5}>{children}</Frame>
  </div>
);

export const BeforeScene: React.FC = () => (
  <>
    <WorldPiece name="sky/night-void" />
    <WorldPiece name="sky/stars" opacity={0.35} />
    <WorldPiece name="water/deep" />
    <WorldPiece name="light/glow-disc" x={960} y={430} scale={0.28} />
    <WorldPiece name="sky/star-bright" x={960} y={430} />
    <WorldPiece name="light/vignette" />
  </>
);

export const Day1Scene: React.FC = () => (
  <>
    <WorldPiece name="sky/night-void" />
    <WorldPiece name="water/deep" />
    <WorldPiece name="light/glow-disc" x={1240} y={380} scale={1.1} />
    <WorldPiece name="light/ray-fan" x={1240} y={380} rotate={6} opacity={0.85} />
    <WorldPiece name="light/light-sweep" x={1500} y={540} opacity={0.6} />
    <WorldPiece name="ui/day-1" x={480} y={250} rotate={-4} />
    <WorldPiece name="light/vignette" />
  </>
);

const SeaFish: React.FC<{ k: string; x: number; y: number; s?: number; flip?: boolean; tail?: number }> = ({ k, x, y, s = 1, flip, tail = 0 }) => (
  <Frame x={x} y={y} scale={s} flipX={flip}>
    <WorldPiece name={`fish/fish-${k}-tail`} rotate={tail} />
    <WorldPiece name={`fish/fish-${k}-body`} />
  </Frame>
);

export const Day5Scene: React.FC = () => (
  <>
    <WorldPiece name="sky/day" />
    <WorldPiece name="sky/cloud-b" />
    <WorldPiece name="sky/cloud-d" />
    <WorldPiece name="birds/dove-a" x={420} y={260} rotate={-6} />
    <WorldPiece name="birds/teal-b" x={560} y={210} rotate={-10} scale={0.8} />
    <WorldPiece name="birds/gold-a" x={660} y={290} scale={0.7} />
    <WorldPiece name="water/sea-plate" />
    <Frame x={1300} y={700} scale={1}>
      <WorldPiece name="fish/whale-spout" />
      <WorldPiece name="fish/whale-tail" rotate={-8} />
      <WorldPiece name="fish/whale-body" />
    </Frame>
    <WorldPiece name="water/wave-1" />
    <SeaFish k="b" x={420} y={830} tail={10} />
    <SeaFish k="d" x={800} y={820} flip />
    <WorldPiece name="water/wave-2" />
    <Frame x={1450} y={940}>
      <WorldPiece name="fish/turtle-flipper-back" />
      <WorldPiece name="fish/turtle-flipper-front" rotate={-12} />
      <WorldPiece name="fish/turtle-body" />
    </Frame>
    <SeaFish k="a" x={300} y={950} tail={-12} />
    <SeaFish k="c" x={980} y={960} flip />
    <WorldPiece name="water/wave-3" />
    <WorldPiece name="light/vignette" />
  </>
);

export const TitleScene: React.FC = () => (
  <>
    <WorldPiece name="sky/day" />
    <WorldPiece name="light/glow-disc" x={960} y={420} scale={0.9} opacity={0.7} />
    <WorldPiece name="sky/cloud-a" />
    <WorldPiece name="sky/cloud-b" />
    <WorldPiece name="land/meadow" />
    <WorldPiece name="ui/title-plate" x={960} y={450} />
    <WorldPiece name="ui/title-channel" x={960} y={340} />
    <WorldPiece name="ui/title-ep01" x={960} y={520} />
    <WorldPiece name="light/vignette" />
  </>
);

export const KitScenes: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Quad x={0} y={0}>
      <BeforeScene />
    </Quad>
    <Quad x={960} y={0}>
      <Day1Scene />
    </Quad>
    <Quad x={0} y={540}>
      <Day5Scene />
    </Quad>
    <Quad x={960} y={540}>
      <TitleScene />
    </Quad>
  </AbsoluteFill>
);
