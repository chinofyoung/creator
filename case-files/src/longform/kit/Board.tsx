import React from "react";
import { INK, SLATE } from "../../kit/inks";
import { clamp01, seg, SlideFrom, useSvgId } from "../../kit/anim";
import { IndexCard, Pin, Print } from "../../kit/paper";
import { RedString as KitRedString } from "../../kit/marks";
import { rotPt } from "../../kit/deskProps";
import { Typed } from "../../kit/type";
import { LH, LW } from "./frame";

type Pt = [number, number];

/**
 * One exhibit pinned to the board. (x, y) = top-left at rest in board coords.
 * kind "print" (default): a duotone print, `content` = a scene from src/kit/scenes, `label` typed below.
 * kind "card": a ruled index card with `title` and typed `lines`.
 * Every exhibit is held by a red pin at its top centre; strings tie to that pin (see boardAnchor).
 */
export type BoardPin = {
  id: string;
  /** Chapter stage at which this exhibit goes up (0-5). */
  stage: number;
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  kind?: "print" | "card";
  label?: string;
  labelSize?: number;
  content?: React.ReactNode;
  title?: string;
  lines?: string[];
  cardSize?: number;
  from?: SlideFrom;
};

/** A red string between two exhibits' pins, drawn when the board reaches `stage`. */
export type BoardString = { from: string; to: string; stage: number; sag?: number };

/** Pin position (board coords) of an exhibit at rest. */
export const boardAnchor = (p: Pick<BoardPin, "x" | "y" | "w" | "h" | "rot">): Pt =>
  rotPt([p.x + p.w / 2, p.y + 16], [p.x + p.w / 2, p.y + p.h / 2], p.rot ?? 0);

/** The bare board: slate felt in a dark wooden frame, sized w x h. */
export const BoardSurface: React.FC<{ w: number; h: number; frame?: number }> = ({ w, h, frame = 30 }) => {
  const id = useSvgId("felt");
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "#0d0e10" }}>
      <div
        style={{
          position: "absolute",
          left: frame,
          top: frame,
          width: w - 2 * frame,
          height: h - 2 * frame,
          background: `radial-gradient(ellipse at 50% 40%, #263241 0%, ${SLATE} 60%, #141b23 100%)`,
          boxShadow: "inset 0 0 40px rgba(0,0,0,0.75), inset 0 0 6px rgba(0,0,0,0.9)",
          overflow: "hidden",
        }}
      >
        <svg width={w - 2 * frame} height={h - 2 * frame} style={{ position: "absolute", inset: 0, opacity: 0.55, mixBlendMode: "overlay" }}>
          <filter id={id}>
            <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={3} seed={11} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${id})`} />
        </svg>
        {/* old pin holes */}
        {Array.from({ length: 26 }).map((_, i) => {
          const px = ((i * 397) % 1000) / 1000;
          const py = ((i * 613) % 1000) / 1000;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: px * (w - 2 * frame),
                top: py * (h - 2 * frame),
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "rgba(0,0,0,0.6)",
              }}
            />
          );
        })}
      </div>
      {/* frame bevel */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          border: `${frame}px solid #2c2924`,
          boxShadow: `inset 0 0 0 2px ${INK}, inset 0 2px 0 ${frame}px rgba(255,235,200,0.06)`,
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/**
 * The evidence board that fills up chapter by chapter. Exhibits with stage <= `stage` are up;
 * those of exactly `stage` enter as `reveal` goes 0 -> 1 (staggered over the first 70%), and that
 * stage's strings draw over the last 40%. Earlier stages are fully up, later stages hidden.
 * Board coords span w x h (default 1920x1080); put it under a <Camera> to push in on an exhibit.
 * `title` types a slip in the top-left corner; children render on top (marker notes, stamps).
 */
export const Board: React.FC<{
  pins: BoardPin[];
  strings?: BoardString[];
  stage: number;
  reveal?: number;
  w?: number;
  h?: number;
  title?: string;
  children?: React.ReactNode;
}> = ({ pins, strings = [], stage, reveal = 1, w = LW, h = LH, title, children }) => {
  const byId = new Map(pins.map((p) => [p.id, p]));
  const fresh = pins.filter((p) => p.stage === stage);
  const enterOf = (p: BoardPin) => {
    if (p.stage < stage) return 1;
    if (p.stage > stage) return 0;
    const k = fresh.indexOf(p);
    const n = fresh.length;
    const a = n > 1 ? (k / (n - 1)) * 0.35 : 0;
    return seg(reveal, a, a + 0.35);
  };
  const stringP = (s: BoardString) => (s.stage < stage ? 1 : s.stage > stage ? 0 : seg(reveal, 0.6, 1));
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h }}>
      <BoardSurface w={w} h={h} />
      {title ? (
        <div
          style={{
            position: "absolute",
            left: 120,
            top: 72,
            padding: "10px 22px",
            background: "#efe9dc",
            transform: "rotate(-1.5deg)",
            boxShadow: "0 8px 14px rgba(0,0,0,0.55)",
          }}
        >
          <Typed text={title} size={34} lh={1.2} />
        </div>
      ) : null}
      {pins.map((p) => {
        const enter = enterOf(p);
        if (enter <= 0) return null;
        if (p.kind === "card") {
          return (
            <IndexCard
              key={p.id}
              x={p.x}
              y={p.y}
              w={p.w}
              h={p.h}
              rot={p.rot}
              title={p.title ?? ""}
              lines={p.lines}
              size={p.cardSize ?? 36}
              titleSize={Math.min(34, p.cardSize ?? 34)}
              enter={enter}
              from={p.from ?? "left"}
              typeProgress={seg(enter, 0.8, 1)}
              pin={{ x: p.w / 2, y: 16 }}
            />
          );
        }
        return (
          <Print
            key={p.id}
            x={p.x}
            y={p.y}
            w={p.w}
            h={p.h}
            rot={p.rot}
            enter={enter}
            from={p.from ?? "right"}
            label={p.label}
            labelSize={p.labelSize ?? 34}
            labelProgress={seg(enter, 0.85, 1)}
            pin={{ x: p.w / 2, y: 16 }}
          >
            {p.content}
          </Print>
        );
      })}
      {strings.map((s, i) => {
        const a = byId.get(s.from);
        const b = byId.get(s.to);
        const pr = stringP(s);
        if (!a || !b || pr <= 0) return null;
        return <KitRedString key={i} from={boardAnchor(a)} to={boardAnchor(b)} sag={s.sag ?? 30} progress={clamp01(pr)} w={w} h={h} />;
      })}
      {/* pins again above the strings, so each string runs into its pin head */}
      {strings.length
        ? pins.map((p) => {
            if (enterOf(p) < 1) return null;
            const [ax, ay] = boardAnchor(p);
            return <Pin key={`pin-${p.id}`} x={ax} y={ay} />;
          })
        : null}
      {children}
    </div>
  );
};
