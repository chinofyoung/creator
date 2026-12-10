import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../kit/Camera";
import { Piece } from "../kit/Piece";
import { ArmPose, PersonExpr, PersonView, ShouldersUpPerson } from "../kit/ShouldersUpPerson";
import { Frame } from "../kit/transform";

// Adam and Eve design sheet (Task 6, CHECKPOINT 2).
//   AdamEveSheet    1920x1620 still: (a) the Day 6 key shot at 1920x1080, (b) two close-ups
//                   (wonder, then smiling at each other), each a 960x540 frame at camera zoom 1.6.
//   AdamEveKeyShot  1920x1080 still of the key shot through the kit <Camera>; props { zoom }.
//                   Rendered at zoom 1.0 / 1.3 / 1.6 to check the clip holds during a push-in.
//   AdamEveClipTest 1920x1080 still: both people with arms hanging straight down, a big head tilt
//                   and the magenta clip probe, NO foliage. Only a 30 px probe band may show.
// Stage = 1920x1080 px. People are shoulders up only; foliage in front only hides the cut edge.

const FONT = "'Arial Rounded MT Bold','SF Pro Rounded',ui-rounded,'Nunito','Varela Round',system-ui,sans-serif";

type PersonSetup = {
  x: number;
  y: number;
  scale?: number;
  view: PersonView;
  expr: PersonExpr;
  flipX?: boolean;
  headTilt?: number;
  armL?: ArmPose | null;
  armR?: ArmPose | null;
};

type Staging = {
  adam: PersonSetup;
  eve: PersonSetup;
  birdAt: [number, number, number]; // x, y, rotate
  butterflyAt: [number, number, number];
  probe?: boolean;
  noFoliage?: boolean;
};

// (a) key shot: Adam looks around in wonder, a bird by his raised hand; Eve smiles at a butterfly
export const KEY: Staging = {
  adam: { x: 760, y: 730, view: "3q", expr: "wonder", armL: { shoulder: 55, elbow: 125, hand: "reach" } },
  eve: { x: 1170, y: 736, view: "3q", expr: "smile", flipX: true, headTilt: -3, armL: { shoulder: 60, elbow: 125, hand: "open" } },
  birdAt: [520, 548, -8],
  butterflyAt: [1392, 560, 12],
};

// (b) close-ups: facing each other, nearer together
const CLOSE_WONDER: Staging = {
  adam: { x: 790, y: 738, scale: 1.2, view: "3q", expr: "wonder", headTilt: -6 },
  eve: { x: 1135, y: 744, scale: 1.2, view: "3q", expr: "wonder", flipX: true, headTilt: -6 },
  birdAt: [960, 430, -10],
  butterflyAt: [1500, 400, 12],
};
const CLOSE_SMILE: Staging = {
  adam: { x: 790, y: 738, scale: 1.2, view: "3q", expr: "smile", headTilt: 4 },
  eve: { x: 1135, y: 744, scale: 1.2, view: "3q", expr: "smile", flipX: true, headTilt: 4 },
  birdAt: [960, 360, -10],
  butterflyAt: [1500, 400, 12],
};

const Flowers: React.FC<{ at: [number, number, number, "white" | "pink"][] }> = ({ at }) => (
  <>
    {at.map(([x, y, s, c], i) => (
      <Piece key={`f${i}`} name={`people-props/daisy-${c}`} x={x} y={y} scale={s} />
    ))}
  </>
);

/** The Day 6 world around the people, in stage px. */
export const Day6Scene: React.FC<{ st: Staging }> = ({ st }) => {
  const person = (who: "adam" | "eve", p: PersonSetup) => (
    <ShouldersUpPerson
      who={who}
      x={p.x}
      y={p.y}
      scale={p.scale}
      view={p.view}
      expr={p.expr}
      flipX={p.flipX}
      headTilt={p.headTilt}
      armL={p.armL}
      armR={p.armR}
      clipProbe={st.probe}
    />
  );
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }}>
      <Piece name="people-props/backdrop" x={960} y={540} scale={2} />
      {/* midground: tree, animals, meadow flowers */}
      <Piece name="people-props/tree" x={1760} y={826} scale={0.95} />
      <Flowers
        at={[
          [250, 846, 1.1, "white"],
          [470, 830, 0.9, "pink"],
          [1480, 832, 0.9, "white"],
          [1700, 860, 1.0, "pink"],
          [1840, 900, 1.1, "white"],
          [130, 900, 0.9, "pink"],
        ]}
      />
      <Piece name="people-props/bird-gold" x={560} y={300} scale={0.9} rotate={-6} flipX />
      {/* the people, shoulders up */}
      {person("adam", st.adam)}
      {person("eve", st.eve)}
      <Piece name="people-props/bird" x={st.birdAt[0]} y={st.birdAt[1]} rotate={st.birdAt[2]} scale={1.15} />
      <Piece name="people-props/butterfly" x={st.butterflyAt[0]} y={st.butterflyAt[1]} rotate={st.butterflyAt[2]} scale={0.95} />
      {st.noFoliage ? null : (
        <>
          {/* foreground foliage: hides the straight cut edge below the shoulders */}
          <Piece name="people-props/bush-a" x={690} y={1108} scale={1.75} />
          <Piece name="people-props/bush-a" x={1290} y={1112} scale={1.75} flipX />
          <Piece name="people-props/bush-b" x={990} y={1084} scale={1.7} flipX />
          <Piece name="people-props/leaf-big" x={120} y={1130} rotate={34} scale={1.7} />
          <Piece name="people-props/bush-b" x={300} y={1150} scale={1.45} />
          <Piece name="people-props/bush-b" x={1660} y={1150} scale={1.45} flipX />
          <Piece name="people-props/bush-b" x={1000} y={1200} scale={1.5} />
          <Piece name="people-props/leaf-big" x={1830} y={1140} rotate={-32} scale={1.7} />
          <Piece name="people-props/leaf-big" x={1900} y={1110} rotate={-62} scale={1.3} />
          {/* animals gathering round, in front of the foliage */}
          <Piece name="people-props/lamb" x={300} y={1024} scale={0.95} />
          <Piece name="people-props/lion-cub" x={1640} y={1030} scale={0.85} flipX />
          <Piece name="people-props/rabbit" x={1430} y={1074} scale={0.8} />
          <Flowers
            at={[
              [860, 1040, 1.3, "white"],
              [1150, 1060, 1.2, "pink"],
              [520, 1060, 1.2, "pink"],
            ]}
          />
        </>
      )}
      {/* atmosphere: warm sunrise wash from the sun, soft vignette (as the style frames' L12) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          background: "radial-gradient(circle at 960px 300px, rgba(255,201,138,0.30) 0px, rgba(255,201,138,0) 1300px)",
          mixBlendMode: "soft-light",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          background: "radial-gradient(circle at 960px 520px, rgba(58,30,34,0) 630px, rgba(58,30,34,0.36) 1150px)",
        }}
      />
    </div>
  );
};

/** A stage viewed through a fixed camera (zoom about look-at), inside a w x h box. */
const StageView: React.FC<{ left: number; top: number; w: number; h: number; zoom: number; look: [number, number]; st: Staging }> = ({
  left,
  top,
  w,
  h,
  zoom,
  look,
  st,
}) => {
  const k = w / 1920; // the box shows a 1920x1080 frame scaled to fit
  return (
    <div style={{ position: "absolute", left, top, width: w, height: h, overflow: "hidden", background: "#2A1B16" }}>
      <Frame x={w / 2 - look[0] * zoom * k} y={h / 2 - look[1] * zoom * k} scale={zoom * k}>
        <Day6Scene st={st} />
      </Frame>
    </div>
  );
};

const Tag: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      padding: "7px 16px",
      borderRadius: 14,
      background: "rgba(251,244,228,0.92)",
      boxShadow: "-2px 4px 10px rgba(107,74,48,0.25)",
      fontFamily: FONT,
      fontSize: 19,
      letterSpacing: 1.5,
      color: "#6B4A35",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);

export const AdamEveSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#F1E5CC" }}>
    <StageView left={0} top={0} w={1920} h={1080} zoom={1} look={[960, 540]} st={KEY} />
    <StageView left={0} top={1080} w={960} h={540} zoom={1.6} look={[962, 548]} st={CLOSE_WONDER} />
    <StageView left={960} top={1080} w={960} h={540} zoom={1.6} look={[962, 548]} st={CLOSE_SMILE} />
    <div style={{ position: "absolute", left: 958, top: 1080, width: 4, height: 540, background: "#F1E5CC" }} />
    <div style={{ position: "absolute", left: 0, top: 1078, width: 1920, height: 4, background: "#F1E5CC" }} />
    <Tag x={24} y={22}>(a) Day 6 key shot · 1920×1080 · shoulders up only, clipped at the collarbone</Tag>
    <Tag x={24} y={1100}>(b) close-up · wonder</Tag>
    <Tag x={984} y={1100}>(b) close-up · smiling at each other</Tag>
  </AbsoluteFill>
);

/** The key shot through the kit camera; zoom pushes in toward the two faces. */
export const AdamEveKeyShot: React.FC<{ zoom?: number }> = ({ zoom = 1 }) => {
  const t = Math.max(0, Math.min(1, (zoom - 1) / 0.6));
  const look: [number, number] = [960 + (962 - 960) * t, 540 + (600 - 540) * t];
  return (
    <AbsoluteFill style={{ background: "#2A1B16" }}>
      <Camera zoom={zoom} x={look[0]} y={look[1]}>
        <Day6Scene st={KEY} />
      </Camera>
    </AbsoluteFill>
  );
};

const CLIP_TEST: Staging = {
  adam: { x: 620, y: 620, view: "front", expr: "calm", headTilt: 25, armL: { shoulder: 0, elbow: 0, hand: "open" }, armR: { shoulder: -20, elbow: 10, hand: "reach" } },
  eve: { x: 1300, y: 620, view: "3q", expr: "calm", flipX: true, headTilt: -25, armL: { shoulder: 5, elbow: -5, hand: "open" }, armR: { shoulder: -10, elbow: 30, hand: "open" } },
  birdAt: [960, 200, 0],
  butterflyAt: [960, 300, 0],
  probe: true,
  noFoliage: true,
};

/** Clip test: arms hanging straight down (below the cut), big head tilts, the magenta probe, no foliage. */
export const AdamEveClipTest: React.FC = () => (
  <AbsoluteFill style={{ background: "#2A1B16" }}>
    <Camera zoom={1.6} x={960} y={640}>
      <Day6Scene st={CLIP_TEST} />
    </Camera>
  </AbsoluteFill>
);
