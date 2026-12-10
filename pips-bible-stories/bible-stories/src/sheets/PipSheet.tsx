import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Pip, PipView } from "../kit/Pip";
import { Expr } from "../kit/pipExpressions";

// Pip rebuilt from pre-rendered paper pieces. The TURNAROUND and EXPRESSIONS cards sit at the
// same coordinates and sizes as D/characters/pip-sheet.html so the two can be compared 1:1.
// Sheet scale s -> <Pip scale={s / 1.5}> (1 sheet unit = 1.5 px at Pip scale 1).

const FONT = "'Arial Rounded MT Bold','SF Pro Rounded',ui-rounded,'Nunito','Varela Round',system-ui,sans-serif";
const SCARF = "#B5413A";

const Label: React.FC<{ x: number; y: number; size?: number; color?: string; align?: "center" | "left" | "right"; children: React.ReactNode }> = ({
  x,
  y,
  size = 15,
  color = "#6B4A35",
  align = "center",
  children,
}) => (
  <div
    style={{
      position: "absolute",
      left: align === "center" ? x - 300 : align === "right" ? x - 600 : x,
      top: y - size,
      width: 600,
      textAlign: align,
      fontFamily: FONT,
      fontSize: size,
      color,
      letterSpacing: 2,
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);

const Card: React.FC<{ x: number; y: number; w: number; h: number; title?: string }> = ({ x, y, w, h, title }) => (
  <>
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 22,
        background: "#FBF4E4",
        boxShadow: "-3px 6px 14px rgba(107,74,48,0.22)",
      }}
    />
    {title ? (
      <div
        style={{
          position: "absolute",
          left: x + 22,
          top: y - 14,
          height: 30,
          padding: "0 17px",
          borderRadius: 15,
          background: SCARF,
          color: "#FFF4E2",
          fontFamily: FONT,
          fontSize: 15,
          letterSpacing: 2.5,
          lineHeight: "30px",
          boxShadow: "-2px 4px 7px rgba(58,36,24,0.38)",
        }}
      >
        {title}
      </div>
    ) : null}
  </>
);

const Ground: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <div
    style={{
      position: "absolute",
      left: x - w,
      top: y - w * 0.13,
      width: w * 2,
      height: w * 0.26,
      borderRadius: "50%",
      background: "#5A3E28",
      opacity: 0.16,
      filter: "blur(2px)",
    }}
  />
);

const Clip: React.FC<{ x: number; y: number; w: number; h: number; bg?: string; children: React.ReactNode }> = ({
  x,
  y,
  w,
  h,
  bg = "#F3E6CC",
  children,
}) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 16, background: bg, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -x, top: -y }}>{children}</div>
  </div>
);

const TURN: [PipView, string][] = [
  ["front", "FRONT"],
  ["3q", "3/4"],
  ["side", "SIDE"],
  ["back", "BACK"],
];

const EXPRS: { e: Expr; v: PipView; label: string; wingL?: number; wingR?: number }[] = [
  { e: "curious", v: "3q", label: "CURIOUS" },
  { e: "amazed", v: "front", label: "AMAZED", wingL: 60, wingR: 60 },
  { e: "giggling", v: "front", label: "GIGGLING", wingL: -18, wingR: -18 },
  { e: "worried", v: "front", label: "WORRIED", wingL: -34, wingR: -34 },
  { e: "thinking", v: "3q", label: "THINKING", wingL: -100 },
  { e: "happy", v: "front", label: "HAPPY", wingL: 30, wingR: 30 },
];

export const PipSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 39%, #F7EDD8 0%, #EAD9B9 100%)" }}>
    <Label x={40} y={56} size={30} color={SCARF} align="left">
      PIP
    </Label>
    <Label x={112} y={54} size={17} color="#8A6A50" align="left">
      · PUPPET SHEET · rebuilt from pre-rendered paper pieces (pieces/pip/*.png)
    </Label>
    <Label x={1880} y={54} size={15} color="#A08468" align="right">
      EP01 · TASK 4 · REMOTION PIECES
    </Label>

    {/* TURNAROUND, same layout as the sheet */}
    <Card x={620} y={90} w={1270} h={300} title="TURNAROUND" />
    {TURN.map(([v, label], i) => {
      const cx = 620 + 160 + i * 317;
      return (
        <React.Fragment key={v}>
          <Ground x={cx} y={348} w={80} />
          <Pip x={cx} y={346} scale={1.3 / 1.5} view={v} expr="neutral" />
          <Label x={cx} y={380}>
            {label}
          </Label>
        </React.Fragment>
      );
    })}

    {/* EXPRESSIONS, same layout as the sheet */}
    <Card x={620} y={410} w={1270} h={290} title="EXPRESSIONS" />
    {EXPRS.map(({ e, v, label, wingL, wingR }, i) => {
      const cx = 620 + 112 + i * 209;
      return (
        <React.Fragment key={e}>
          <Clip x={cx - 96} y={428} w={192} h={234}>
            <Pip x={cx} y={712} scale={1} view={v} expr={e} wingL={wingL} wingR={wingR} />
          </Clip>
          <Label x={cx} y={689}>
            {label}
          </Label>
        </React.Fragment>
      );
    })}

    {/* JOINT TEST: head tilt +-15, wings rotated far from rest */}
    <Card x={30} y={90} w={560} h={960} title="JOINT TEST" />
    {(
      [
        { x: 170, y: 520, v: "front", e: "neutral", headTilt: -15, wingL: 150, wingR: 150, label: "TILT -15 · WINGS 150" },
        { x: 450, y: 520, v: "front", e: "happy", headTilt: 15, wingL: -40, wingR: 95, label: "TILT +15 · WINGS -40/95" },
        { x: 170, y: 960, v: "3q", e: "curious", headTilt: 15, wingL: 14, wingR: 125, label: "3/4 TILT +15 · WING 125" },
        { x: 450, y: 960, v: "side", e: "neutral", headTilt: -15, wingL: 100, wingR: 70, label: "SIDE TILT -15 · FAR WING" },
      ] as const
    ).map((p) => (
      <React.Fragment key={p.label}>
        <Ground x={p.x} y={p.y + 2} w={70} />
        <Pip x={p.x} y={p.y} scale={1.05} view={p.v} expr={p.e} headTilt={p.headTilt} wingL={p.wingL} wingR={p.wingR} />
        <Label x={p.x} y={p.y + 40} size={13}>
          {p.label}
        </Label>
      </React.Fragment>
    ))}

    {/* BEAK + BLINK + SCARF */}
    <Card x={620} y={720} w={1270} h={330} title="BEAK · BLINK · SCARF · FLIP" />
    {(
      [
        { v: "front", e: "neutral", mouth: 0, label: "MOUTH 0" },
        { v: "front", e: "neutral", mouth: 0.5, label: "MOUTH 0.5" },
        { v: "front", e: "neutral", mouth: 1, label: "MOUTH 1" },
        { v: "3q", e: "happy", mouth: 1, label: "3/4 MOUTH 1" },
        { v: "side", e: "neutral", mouth: 1, label: "SIDE MOUTH 1" },
        { v: "front", e: "neutral", blink: true, label: "BLINK" },
        { v: "3q", e: "neutral", scarfAngle: 60, flipX: true, label: "FLIP · SCARF 60" },
      ] as const
    ).map((p, i) => {
      const cx = 620 + 95 + i * 180;
      return (
        <React.Fragment key={p.label}>
          <Ground x={cx} y={992} w={60} />
          <Pip
            x={cx}
            y={990}
            scale={0.78}
            view={p.v}
            expr={p.e}
            mouth={"mouth" in p ? p.mouth : undefined}
            blink={"blink" in p ? p.blink : undefined}
            scarfAngle={"scarfAngle" in p ? p.scarfAngle : undefined}
            flipX={"flipX" in p ? p.flipX : undefined}
          />
          <Label x={cx} y={1032} size={13}>
            {p.label}
          </Label>
        </React.Fragment>
      );
    })}
  </AbsoluteFill>
);

/** 3 s rig test: wing flap, head tilt, blink and a sine-driven beak. */
export const PipTest: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const flap = 70 + 70 * Math.sin(t * Math.PI * 2 * 1.5);
  const tilt = 15 * Math.sin(t * Math.PI * 2 * 0.5);
  const mouth = Math.max(0, Math.sin(t * Math.PI * 2 * 3));
  const blink = f % 45 >= 40;
  const scarf = interpolate(Math.sin(t * Math.PI * 2), [-1, 1], [-10, 30]);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #F7EDD8 0%, #EAD9B9 100%)" }}>
      <Ground x={560} y={872} w={130} />
      <Pip x={560} y={870} scale={2.2} view="front" expr="neutral" wingL={flap} wingR={flap} headTilt={tilt} mouth={mouth} blink={blink} scarfAngle={scarf} />
      <Ground x={1360} y={872} w={130} />
      <Pip x={1360} y={870} scale={2.2} view="3q" expr="happy" wingL={10} wingR={flap} headTilt={-tilt} mouth={mouth} blink={blink} scarfAngle={scarf} />
    </AbsoluteFill>
  );
};
