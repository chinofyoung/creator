import React from "react";
import { colors } from "../theme";

const INK = colors.ink;
const TEAR = colors.skyLight;

export const tearPath = (x: number, y: number, r: number) =>
  `M ${x} ${y - r * 2.1} Q ${x + r * 1.05} ${y - r * 0.6} ${x + r} ${y} A ${r} ${r} 0 1 1 ${x - r} ${y} Q ${x - r * 1.05} ${y - r * 0.6} ${x} ${y - r * 2.1} Z`;

/** A single tear drop (SVG <g>), point up, centred on the round part. */
export const TearDrop: React.FC<{ x: number; y: number; r?: number; opacity?: number }> = ({ x, y, r = 7, opacity = 1 }) => (
  <path d={tearPath(x, y, r)} fill={TEAR} stroke={INK} strokeWidth={Math.max(2.5, r * 0.45)} strokeLinejoin="round" opacity={opacity} />
);

/**
 * Cartoon tears for one face (SVG <g> in the head's local coordinates):
 * a glossy stream running down from under each eye plus drops that roll down
 * and fall off. `amount` 0..1, `frame` drives the loop.
 */
export const TearStreams: React.FC<{
  eyes: { x: number; y: number }[];
  amount: number;
  frame: number;
  length?: number;
  squirt?: boolean;
}> = ({ eyes, amount, frame, length = 70, squirt = false }) => {
  if (amount <= 0.01) return null;
  return (
    <g opacity={Math.min(1, amount * 1.6)}>
      {eyes.map((e, i) => {
        const L = length * Math.min(1, amount * 1.3);
        const side = i === 0 ? -1 : 1;
        const sx = e.x + side * 4;
        const stream = `M ${sx - 6} ${e.y} Q ${sx - 7} ${e.y + L * 0.6} ${sx - 3} ${e.y + L} L ${sx + 5} ${e.y + L} Q ${sx + 8} ${e.y + L * 0.6} ${sx + 6} ${e.y} Z`;
        const drops = [0, 0.5].map((ph) => {
          const t = ((frame / 22 + ph + i * 0.27) % 1 + 1) % 1;
          return { y: e.y + 8 + t * (L + 26), o: t < 0.85 ? 1 : (1 - t) / 0.15, r: 6 + t * 2 };
        });
        return (
          <g key={i}>
            <path d={stream} fill={TEAR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
            <path d={`M ${sx - 1} ${e.y + 6} L ${sx - 1} ${e.y + L * 0.7}`} stroke={colors.white} strokeWidth={3} strokeLinecap="round" opacity={0.85} />
            {drops.map((d, k) => (
              <TearDrop key={k} x={sx + 1} y={d.y} r={d.r} opacity={d.o} />
            ))}
            {squirt &&
              [0, 1, 2].map((k) => {
                const t = ((frame / 14 + k / 3 + i * 0.4) % 1 + 1) % 1;
                const dx = side * (20 + t * 70);
                const dy = -10 - Math.sin(t * Math.PI) * 40 + t * t * 50;
                return <TearDrop key={`s${k}`} x={e.x + dx} y={e.y + dy} r={5 + (1 - t) * 3} opacity={1 - t * 0.7} />;
              })}
          </g>
        );
      })}
    </g>
  );
};
