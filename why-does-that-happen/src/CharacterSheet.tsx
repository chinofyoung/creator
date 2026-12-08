import React from "react";
import { AbsoluteFill } from "remotion";
import { Character } from "./characters/Character";
import { CharacterId } from "./characters/cast";
import { Fern, FernExpression, FernPose } from "./characters/Fern";
import { Expression, Pose } from "./characters/poses";
import { colors, displayFont } from "./theme";

type HumanCell = { kind: "human"; id: CharacterId; pose: Pose; expression: Expression; label: string; mouthOpen?: number };
type FernCell = { kind: "fern"; pose: FernPose; expression: FernExpression; label: string; yawn?: number; mouthOpen?: number };
type Cell = HumanCell | FernCell;

type Row = { name: string; role: string; color: string; cells: Cell[] };

const rows: Row[] = [
  {
    name: "Jess",
    role: "asks the question",
    color: colors.coral,
    cells: [
      { kind: "human", id: "jess", pose: "idle", expression: "curious", label: "idle · curious" },
      { kind: "human", id: "jess", pose: "point", expression: "amazed", label: "point · amazed" },
      { kind: "human", id: "jess", pose: "think", expression: "confused", label: "think · confused" },
      { kind: "human", id: "jess", pose: "celebrate", expression: "laughing", label: "celebrate · laughing" },
      { kind: "human", id: "jess", pose: "wave", expression: "happy", label: "wave · happy" },
      { kind: "human", id: "jess", pose: "shrug", expression: "neutral", label: "shrug · neutral" },
      { kind: "human", id: "jess", pose: "idle", expression: "amazed", label: "talking", mouthOpen: 0.7 },
    ],
  },
  {
    name: "Max",
    role: "answers first (and wrong)",
    color: colors.skyDeep,
    cells: [
      { kind: "human", id: "max", pose: "idle", expression: "smug", label: "idle · smug" },
      { kind: "human", id: "max", pose: "point", expression: "smug", label: "point · smug" },
      { kind: "human", id: "max", pose: "shrug", expression: "shocked", label: "shrug · shocked" },
      { kind: "human", id: "max", pose: "celebrate", expression: "laughing", label: "celebrate · laughing" },
      { kind: "human", id: "max", pose: "wave", expression: "happy", label: "wave · happy" },
      { kind: "human", id: "max", pose: "think", expression: "thinking", label: "think · thinking" },
      { kind: "human", id: "max", pose: "idle", expression: "shocked", label: "idle · shocked" },
    ],
  },
  {
    name: "Fern",
    role: "knows the real science",
    color: colors.leafDeep,
    cells: [
      { kind: "fern", pose: "idle", expression: "sleepy", label: "idle · sleepy", yawn: 0 },
      { kind: "fern", pose: "idle", expression: "sleepy", label: "yawn", yawn: 1 },
      { kind: "fern", pose: "explain", expression: "explaining", label: "explain · explaining", yawn: 0 },
      { kind: "fern", pose: "idle", expression: "unimpressed", label: "unimpressed", yawn: 0 },
      { kind: "fern", pose: "point", expression: "explaining", label: "point · explaining", yawn: 0, mouthOpen: 0.6 },
      { kind: "fern", pose: "shrug", expression: "unimpressed", label: "shrug · unimpressed", yawn: 0 },
      { kind: "fern", pose: "idle", expression: "happy", label: "happy", yawn: 0 },
    ],
  },
];

const HEADER_H = 76;
const ROW_H = (1080 - HEADER_H) / 3;
const LABEL_W = 230;
const COL_W = (1920 - LABEL_W - 10) / 7;
const HUMAN_SCALE = 0.43;
const FERN_SCALE = 0.56;

export const CharacterSheet: React.FC = () => (
  <AbsoluteFill style={{ background: colors.skyPale, fontFamily: displayFont }}>
    {/* header */}
    <div style={{ position: "absolute", left: 40, top: 12, fontSize: 44, fontWeight: 800, color: colors.ink }}>
      Why Does That Happen? <span style={{ color: colors.skyDeep, fontWeight: 700 }}>· cast sheet</span>
    </div>
    <div style={{ position: "absolute", right: 40, top: 24, display: "flex", gap: 10 }}>
      {[colors.sky, colors.sun, colors.ink, colors.leaf, colors.coral, colors.cream].map((c) => (
        <div key={c} style={{ width: 34, height: 34, borderRadius: 17, background: c, border: `4px solid ${colors.ink}` }} />
      ))}
    </div>
    {rows.map((row, r) => {
      const top = HEADER_H + r * ROW_H;
      const feetY = top + ROW_H - 44;
      return (
        <React.Fragment key={row.name}>
          <div style={{ position: "absolute", left: 16, right: 16, top: top + 4, height: ROW_H - 8, borderRadius: 28, background: r % 2 === 0 ? colors.white : "#f3faff" }} />
          <div style={{ position: "absolute", left: 40, top: top + ROW_H / 2 - 56, width: LABEL_W - 40 }}>
            <div style={{ fontSize: 60, fontWeight: 800, color: row.color, lineHeight: 1 }}>{row.name}</div>
            <div style={{ fontSize: 24, fontWeight: 600, color: colors.inkSoft, lineHeight: 1.1, marginTop: 6 }}>{row.role}</div>
          </div>
          {row.cells.map((c, i) => {
            const cx = LABEL_W + COL_W * i + COL_W / 2;
            return (
              <React.Fragment key={c.label + i}>
                {c.kind === "human" ? (
                  <Character id={c.id} pose={c.pose} expression={c.expression} facing="right" mouthOpen={c.mouthOpen ?? 0}
                    scale={HUMAN_SCALE} x={cx - 6} y={feetY} animOffset={i * 13 + 20} />
                ) : (
                  <Fern pose={c.pose} expression={c.expression} yawn={c.yawn} mouthOpen={c.mouthOpen ?? 0}
                    scale={FERN_SCALE} x={cx} y={feetY} animOffset={i * 11} />
                )}
                <div style={{ position: "absolute", left: cx - COL_W / 2, width: COL_W, top: feetY + 6, textAlign: "center", fontSize: 22, fontWeight: 700, color: colors.ink }}>
                  {c.label}
                </div>
              </React.Fragment>
            );
          })}
        </React.Fragment>
      );
    })}
  </AbsoluteFill>
);
