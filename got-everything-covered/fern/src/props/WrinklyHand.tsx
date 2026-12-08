import React from "react";
import { colors } from "../theme";

const INK = colors.ink;

export type SkinTone = { skin: string; shade: string };
export const JESS_SKIN: SkinTone = { skin: "#c98d63", shade: "#ad7149" };

/**
 * One finger, pad side toward the viewer, base at (0, 0) pointing up (-y).
 * `wrinkle` 0..1 bumps the outline near the tip and draws curved ridges across
 * the fingertip (water-wrinkled "raisin" skin).
 */
export const WrinklyFinger: React.FC<{ w?: number; len: number; wrinkle?: number; tone?: SkinTone; stroke?: number; frame?: number }> = ({
  w = 64, len, wrinkle = 1, tone = JESS_SKIN, stroke = 7, frame = 0,
}) => {
  const hw = w / 2;
  const tipStart = len * 0.52; // wrinkles cover the top ~half
  const bump = (y: number) => {
    const d = -y; // distance from base, up
    if (d < tipStart) return 0;
    const k = Math.min(1, (d - tipStart) / 30);
    return wrinkle * k * 4.5 * Math.abs(Math.sin((d / 17) * Math.PI));
  };
  // outline: right edge up, tip arc, left edge down (bumpy near the tip)
  const pts: string[] = [];
  for (let d = 0; d <= len - hw; d += 6) pts.push(`${hw + bump(-d)},${-d}`);
  for (let i = 0; i <= 20; i++) {
    const a = (i / 20) * Math.PI;
    const r = hw + wrinkle * 3 * Math.abs(Math.sin(a * 4));
    pts.push(`${Math.cos(a) * r},${-(len - hw) - Math.sin(a) * r}`);
  }
  for (let d = len - hw; d >= 0; d -= 6) pts.push(`${-hw - bump(-d)},${-d}`);
  const path = `M ${pts.join(" L ")} Z`;
  const ridges = Math.round(5 * Math.min(1, wrinkle * 1.4));
  const wob = Math.sin(frame * 0.2) * 1.5;
  return (
    <g>
      <path d={path} fill={tone.skin} stroke={INK} strokeWidth={stroke} strokeLinejoin="round" />
      {/* knuckle creases */}
      <path d={`M ${-hw * 0.5} ${-len * 0.3} Q 0 ${-len * 0.3 + 5} ${hw * 0.5} ${-len * 0.3}`} fill="none" stroke={tone.shade} strokeWidth={4.5} strokeLinecap="round" />
      <path d={`M ${-hw * 0.45} ${-len * 0.48} Q 0 ${-len * 0.48 + 4} ${hw * 0.45} ${-len * 0.48}`} fill="none" stroke={tone.shade} strokeWidth={4} strokeLinecap="round" />
      {/* fingertip ridges */}
      {Array.from({ length: ridges }).map((_, i) => {
        const y = -tipStart - 12 - i * ((len - tipStart - 18) / 5);
        const sag = (i % 2 ? 7 : -6) + wob;
        return (
          <path key={i} d={`M ${-hw + 9} ${y} Q ${-hw * 0.3} ${y - sag} 0 ${y + 2} Q ${hw * 0.3} ${y + sag} ${hw - 9} ${y}`}
            fill="none" stroke={tone.shade} strokeWidth={5} strokeLinecap="round" opacity={Math.min(1, wrinkle * 1.5)} />
        );
      })}
      {/* shine of water on the tip */}
      <path d={`M ${-hw * 0.45} ${-len + hw * 0.7} Q ${-hw * 0.2} ${-len + hw * 0.25} ${hw * 0.15} ${-len + hw * 0.3}`} fill="none" stroke={colors.white} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

/**
 * Big cartoon hand (palm toward the viewer, fingers up), palm centre at (0, 0),
 * forearm running down off the bottom. ~460 px wide at s = 1.
 */
export const WrinklyHand: React.FC<{ wrinkle?: number; tone?: SkinTone; frame?: number; spread?: number; drips?: boolean }> = ({
  wrinkle = 1, tone = JESS_SKIN, frame = 0, spread = 1, drips = true,
}) => {
  const fingers = [
    { x: -118, len: 200, rot: -12 },
    { x: -42, len: 236, rot: -4 },
    { x: 36, len: 226, rot: 4 },
    { x: 108, len: 178, rot: 12 },
  ];
  return (
    <g>
      {/* forearm */}
      <path d="M -105 120 L -120 700 L 120 700 L 105 120 Z" fill={tone.skin} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {/* fingers (behind the palm top) */}
      {fingers.map((f, i) => (
        <g key={i} transform={`translate(${f.x} -88) rotate(${f.rot * spread})`}>
          <WrinklyFinger len={f.len} w={68} wrinkle={wrinkle} tone={tone} frame={frame + i * 5} />
        </g>
      ))}
      {/* thumb */}
      <g transform="translate(130 60) rotate(38)">
        <WrinklyFinger len={170} w={74} wrinkle={wrinkle} tone={tone} frame={frame + 20} />
      </g>
      {/* palm */}
      <path d="M -160 -110 Q -170 60 -110 150 Q 0 190 110 150 Q 170 60 160 -110 Q 0 -140 -160 -110 Z" fill={tone.skin} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {/* cover the finger bases */}
      <path d="M -150 -100 Q 0 -128 150 -100" fill="none" stroke={tone.skin} strokeWidth={14} />
      {/* palm lines */}
      <path d="M -120 -40 Q -20 -10 110 -50" fill="none" stroke={tone.shade} strokeWidth={6} strokeLinecap="round" />
      <path d="M -110 20 Q 0 30 80 0" fill="none" stroke={tone.shade} strokeWidth={6} strokeLinecap="round" />
      <path d="M 40 130 Q 10 60 60 -20" fill="none" stroke={tone.shade} strokeWidth={5} strokeLinecap="round" />
      {drips &&
        [-118, -42, 36, 108].map((x, i) => {
          const t = (((frame + i * 11) % 26) + 26) % 26 / 26;
          return (
            <path key={i} transform={`translate(${x + 10} ${-40 + t * t * 160})`} opacity={1 - t}
              d="M 0 -14 Q 8 -3 8 3 A 8 8 0 1 1 -8 3 Q -8 -3 0 -14 Z" fill={colors.skyLight} stroke={INK} strokeWidth={4} />
          );
        })}
    </g>
  );
};
