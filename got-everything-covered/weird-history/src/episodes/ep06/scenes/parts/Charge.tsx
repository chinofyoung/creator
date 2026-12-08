import React from "react";
import { Rabbit, RabbitPose, RabbitTint } from "../../../../kit/figures/Rabbit";
import { rng } from "../../../ep01/scenes/parts/Backdrop";

/**
 * A perspective rabbit charge: rabbits pop out of crate doors far away, may loiter (sit, ears
 * twitching) and then hop and run toward the viewer, growing as they come. Pure geometry, no
 * contact: rabbits only ever hop, sit and run. Back-to-front sorted.
 */

export type ChargeRabbit = { key: number; x: number; y: number; s: number; facing: "left" | "right"; pose: RabbitPose; phase: number; tint: RabbitTint };

export type ChargeSpec = {
  /** Crate doors (screen points on the ground) the rabbits come out of. */
  doors: [number, number][];
  count: number;
  seed: number;
  /** Beat-local frame window over which rabbits emerge. */
  emerge: [number, number];
  /** Where the loiterers sit (a band around the doors): [x0, x1, y0, y1]. Omit: no loitering. */
  loiter?: [number, number, number, number];
  /** Beat-local frame window over which they set off in the charge. */
  charge: [number, number];
  /** Target band the charge heads for: [x0, x1, y0, y1] (put y beyond the frame to run them out). */
  target: [number, number, number, number];
  /** Charge duration range in frames. */
  dur?: [number, number];
  /** Perspective: rabbit scale at y = yFar and at y = yNear. */
  yFar: number;
  yNear: number;
  sFar: number;
  sNear: number;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const chargeRabbits = (spec: ChargeSpec, f: number): ChargeRabbit[] => {
  const r = rng(spec.seed * 7919 + 3);
  const [d0, d1] = spec.dur ?? [36, 52];
  const out: ChargeRabbit[] = [];
  for (let i = 0; i < spec.count; i++) {
    const door = spec.doors[Math.floor(r() * spec.doors.length) % spec.doors.length];
    const emergeAt = lerp(spec.emerge[0], spec.emerge[1], (i + r()) / spec.count);
    const lo = spec.loiter;
    const loiter: [number, number] = lo ? [lerp(lo[0], lo[1], r()), lerp(lo[2], lo[3], r())] : door;
    const chargeAt = Math.max(emergeAt + (lo ? 12 : 0), lerp(spec.charge[0], spec.charge[1], r()));
    const tgt: [number, number] = [lerp(spec.target[0], spec.target[1], r()), lerp(spec.target[2], spec.target[3], r())];
    const D = lerp(d0, d1, r());
    const run = r() < 0.35;
    const tint: RabbitTint = r() < 0.7 ? "khaki" : "paper";
    const off = r();
    const jit = 0.9 + r() * 0.2;
    if (f < emergeAt) continue;
    let x: number;
    let y: number;
    let pose: RabbitPose;
    let phase: number;
    let dirX: number;
    const E = lo ? 12 : 0;
    if (f < emergeAt + E) {
      const t = (f - emergeAt) / E;
      x = lerp(door[0], loiter[0], t);
      y = lerp(door[1], loiter[1], t);
      pose = "hop";
      phase = t % 1;
      dirX = loiter[0] - door[0];
    } else if (f < chargeAt) {
      x = loiter[0];
      y = loiter[1];
      pose = "sit";
      phase = ((f + off * 40) / 40) % 1;
      dirX = tgt[0] - loiter[0];
    } else {
      const u = (f - chargeAt) / D;
      if (u > 1) continue;
      const e = Math.pow(u, 1.5);
      x = lerp(loiter[0], tgt[0], e);
      y = lerp(loiter[1], tgt[1], e);
      pose = run ? "run" : "hop";
      phase = ((f - chargeAt) / (run ? 9 : 12) + off) % 1;
      dirX = tgt[0] - loiter[0];
    }
    const depth = (y - spec.yFar) / (spec.yNear - spec.yFar);
    const s = lerp(spec.sFar, spec.sNear, Math.max(0, Math.min(1.25, depth))) * jit;
    out.push({ key: i, x, y, s, facing: dirX < 0 ? "left" : "right", pose, phase, tint });
  }
  return out.sort((a, b) => a.y - b.y);
};

/** Draws a list of charge rabbits (lite below `liteBelow` scale). */
export const RabbitList: React.FC<{ items: ChargeRabbit[]; liteBelow?: number }> = ({ items, liteBelow = 0.45 }) => (
  <g>
    {items.map((b) => (
      <Rabbit key={b.key} x={b.x} y={b.y} scale={b.s} facing={b.facing} pose={b.pose} phase={b.phase} tint={b.tint} lite={b.s < liteBelow} />
    ))}
  </g>
);
