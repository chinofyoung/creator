import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { ink } from "../../../kit/palette";
import { Emu } from "../../../kit/figures/Emu";
import { BeatProps, segLocal } from "../timeline";
import { Dust, enter, Field, Layer, PanelFrame, PushIn, raysDeg, rng, Ridge, SkyBands, SkyDefs, WheatStalk } from "./parts/Backdrop";

const HORIZON = 700;

type Marcher = { x0: number; appear: number; speed: number; lane: number; phase: number };

/** The flock: each emu pops up over the ridge at `appear` and runs down-left toward us. */
const MARCHERS: Marcher[] = (() => {
  const r = rng(303);
  const out: Marcher[] = [];
  const n = 84;
  for (let i = 0; i < n; i++) {
    out.push({
      x0: 120 + r() * 1000,
      appear: Math.floor(Math.pow(i / n, 0.9) * 52 + r() * 6),
      speed: 0.75 + r() * 0.5,
      lane: r(),
      phase: r(),
    });
  }
  return out;
})();

const marcherState = (m: Marcher, f: number) => {
  const t = Math.max(0, f - m.appear);
  // progress toward the viewer: 0 on the ridge, growing with time
  const p = Math.min(1, (t * m.speed) / 95);
  const y = HORIZON + 8 + p * (520 + m.lane * 160);
  const scale = 0.11 + p * 0.32;
  const x = m.x0 - t * m.speed * (2.2 + p * 2.5);
  // rising over the ridge in the first few frames
  const rise = interpolate(t, [0, 6], [40, 0], { extrapolateRight: "clamp" });
  return { x, y: y + rise, scale, t };
};

/** Tiny silhouettes lining the horizon, filling in from both edges toward the middle. */
const HORIZON_ROW: { x: number; appear: number; phase: number }[] = (() => {
  const r = rng(77);
  const out: { x: number; appear: number; phase: number }[] = [];
  for (let x = 30; x < 1060; x += 16 + r() * 10) {
    const fromEdge = Math.min(x, 1080 - x);
    out.push({ x, appear: Math.floor(fromEdge / 11 + r() * 6), phase: r() });
  }
  return out;
})();

type Stalk = { x: number; h: number; eatAt: number };
const PANEL = { x: 56, y: 770, w: 846, h: 500 };
const PANEL_GROUND = PANEL.y + PANEL.h - 70;

const PANEL_STALKS: Stalk[] = (() => {
  const r = rng(9);
  const out: Stalk[] = [];
  for (let x = PANEL.x + 20; x < PANEL.x + PANEL.w; x += 38 + r() * 18) {
    out.push({ x, h: 150 + r() * 70, eatAt: 0 });
  }
  return out;
})();

/**
 * Beat 3: "Then twenty thousand emus showed up. And ate it." The horizon fills with
 * emus marching in; then a close-up panel slides up: munching emus, wheat vanishing,
 * a smug emu chewing.
 */
export const Beat03Invasion: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const ateIt = segLocal(3, 1); // "And ate it."
  const panelAt = ateIt - 18;
  const pPanel = enter(f, panelAt, 13, 130);
  const panelDy = interpolate(pPanel, [0, 1], [900, 0]);
  const cycle = (f / 10) % 1;
  const visible = MARCHERS.filter((m) => f >= m.appear)
    .map((m) => ({ m, s: marcherState(m, f) }))
    .sort((a, b) => a.s.y - b.s.y);
  // stalks get eaten one by one, outward from the hero emu
  const eatStart = panelAt + 16;
  const stalkGrow = (s: Stalk) => {
    const d = Math.abs(s.x - 480);
    const at = eatStart + d / 14;
    return interpolate(f, [at, at + 5], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  };
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, HORIZON]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <Sunburst cx={475} cy={HORIZON} rays={26} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f, -1)} />
          <SkyBands y0={420} y1={HORIZON} opacity={0.85} />
          {/* the far flock appears behind the ridge line */}
          <Ridge y={HORIZON} seed={8} amp={30} />
          <Field horizon={HORIZON + 10} stalks={200} />
          <g filter="url(#silhouette)">
            {HORIZON_ROW.filter((h) => f >= h.appear).map((h, i) => (
              <Emu
                key={i}
                x={h.x - (f - h.appear) * 0.8}
                y={HORIZON + 6 + interpolate(f - h.appear, [0, 5], [30, 0], { extrapolateRight: "clamp" })}
                scale={0.085}
                facing="left"
                pose="run"
                cycle={(cycle + h.phase) % 1}
              />
            ))}
          </g>
          {visible.map(({ m, s }, i) => (
            <g key={i}>
              {s.scale > 0.22 && <Dust x={s.x + 60 * s.scale * 2} y={s.y + 2} r={20 * s.scale * 2} opacity={0.8} />}
              <Emu x={s.x} y={s.y} scale={s.scale} facing="left" pose="run" expression={s.scale > 0.3 ? "smug" : "neutral"} cycle={(cycle + m.phase) % 1} />
            </g>
          ))}
        </Layer>
      </PushIn>
      {f >= panelAt && (
        <Layer style={{ transform: `translateY(${panelDy}px) rotate(-1.5deg)`, transformOrigin: "475px 1020px" }}>
          <HalftoneDefs />
          <SkyDefs />
          <defs>
            <clipPath id="b3-panel">
              <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} />
            </clipPath>
          </defs>
          <PanelFrame x={PANEL.x} y={PANEL.y} w={PANEL.w} h={PANEL.h} fill={ink.paper} />
          <g clipPath="url(#b3-panel)">
            <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} fill="url(#ht-mustard)" opacity={0.6} />
            <Sunburst cx={480} cy={PANEL_GROUND - 120} rays={22} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} radius={900} />
            <rect x={PANEL.x} y={PANEL_GROUND} width={PANEL.w} height={80} fill={ink.khaki} />
            <rect x={PANEL.x} y={PANEL_GROUND} width={PANEL.w} height={80} fill="url(#ht-navy)" opacity={0.5} />
            <path d={`M${PANEL.x},${PANEL_GROUND} L${PANEL.x + PANEL.w},${PANEL_GROUND}`} stroke={ink.outline} strokeWidth={6} />
            {PANEL_STALKS.map((s, i) => (
              <WheatStalk key={i} x={s.x} y={PANEL_GROUND + 6} h={s.h} sway={Math.sin(f / 9 + i) * 6} grow={stalkGrow(s)} w={5} />
            ))}
            {/* crumbs where stalks were just eaten */}
            {PANEL_STALKS.map((s, i) => {
              const g = stalkGrow(s);
              if (g >= 1 || g <= 0) return null;
              return <Dust key={`c${i}`} x={s.x} y={PANEL_GROUND - 10} r={16} opacity={0.9} />;
            })}
            <Emu x={200} y={PANEL_GROUND + 20} scale={0.68} facing="right" pose="peck" expression="chewing" cycle={(f / 12) % 1} />
            <Emu x={760} y={PANEL_GROUND + 20} scale={0.68} facing="left" pose="peck" expression="chewing" cycle={(f / 12 + 0.4) % 1} />
            <Emu x={480} y={PANEL_GROUND + 30} scale={0.98} facing="right" pose="stand" expression="chewing" cycle={(f / 12) % 1} />
          </g>
        </Layer>
      )}
    </Paper>
  );
};
