import React from "react";
import { interpolate } from "remotion";
import { Dancer, DancerTint } from "../../../../kit/figures/Dancer";
import { enter, rng } from "../../../ep01/scenes/parts/Backdrop";
import { dancePhase } from "../../timeline";

export type CrowdMember = {
  x: number;
  y: number;
  scale: number;
  variant: "woman" | "man";
  tint: DancerTint;
  facing: "left" | "right";
  /** Frame offset into the dance loop, so the crowd is not in lockstep. */
  offset: number;
  /** Loop length in frames (18–24). */
  period: number;
  /** Beat-local frame the dancer pops in. */
  at: number;
};

const TINTS: DancerTint[] = ["khaki", "brick", "navy2", "mustard"];

/**
 * A perspective row of crowd dancers between x0 and x1 on ground y, popping in one by one
 * from `at`, `gap` frames apart (in a shuffled order, so the row fills unevenly).
 */
export const crowdRow = (opts: {
  y: number;
  x0: number;
  x1: number;
  n: number;
  scale: number;
  at: number;
  gap: number;
  seed: number;
  skip?: [number, number];
}): CrowdMember[] => {
  const r = rng(opts.seed);
  const order = Array.from({ length: opts.n }, (_, i) => i).sort(() => r() - 0.5);
  const out: CrowdMember[] = [];
  for (let i = 0; i < opts.n; i++) {
    const t = opts.n === 1 ? 0.5 : i / (opts.n - 1);
    const x = opts.x0 + (opts.x1 - opts.x0) * t + (r() - 0.5) * 30;
    if (opts.skip && x > opts.skip[0] && x < opts.skip[1]) continue;
    out.push({
      x,
      y: opts.y + (r() - 0.5) * 14,
      scale: opts.scale * (0.94 + r() * 0.12),
      variant: r() < 0.5 ? "woman" : "man",
      tint: TINTS[Math.floor(r() * TINTS.length)],
      facing: r() < 0.5 ? "left" : "right",
      offset: Math.floor(r() * 40),
      period: 18 + Math.floor(r() * 6),
      at: opts.at + order[i] * opts.gap,
    });
  }
  return out;
};

/** One crowd dancer: pops up from its feet at `m.at`, then dances on its own loop. */
export const CrowdDancer: React.FC<{ m: CrowdMember; f: number; slow?: number }> = ({ m, f, slow = 1 }) => {
  if (f < m.at) return null;
  const p = enter(f, m.at, 9, 200);
  const s = interpolate(p, [0, 1], [0.2, 1]);
  return (
    <g transform={`translate(${m.x},${m.y}) scale(${s}) translate(${-m.x},${-m.y})`}>
      <Dancer
        x={m.x}
        y={m.y}
        scale={m.scale}
        variant={m.variant}
        tint={m.tint}
        facing={m.facing}
        pose="dance"
        phase={dancePhase(f, m.offset, m.period * slow)}
        // small men read better "dazed" than "weary" (weary lids look like sunglasses at crowd size)
        expression={m.variant === "man" || m.scale < 0.5 ? "dazed" : "weary"}
      />
    </g>
  );
};
