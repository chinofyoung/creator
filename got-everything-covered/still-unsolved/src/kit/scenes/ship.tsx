import React from "react";
import { rng } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

/**
 * Flat brigantine silhouette, waterline at y=0, bow to the right (x ~ +330 bowsprit tip,
 * stern x ~ -220, masthead y ~ -404). ragged = blown-out / torn sails (the derelict).
 */
export const ShipSilhouette: React.FC<{ ragged?: boolean; fill?: string; sail?: string; rigging?: boolean }> = ({
  ragged = false,
  fill = D0,
  sail,
  rigging = true,
}) => {
  const sf = sail ?? fill;
  return (
    <g>
      {rigging ? (
        <g stroke={fill} strokeWidth={2.2} fill="none">
          <path d="M110,-402 L330,-96" />
          <path d="M110,-402 L-60,-382" />
          <path d="M-60,-382 L-228,-48" />
          <path d="M110,-402 L60,-46 M110,-402 L160,-48" />
          <path d="M-60,-382 L-110,-44 M-60,-382 L-12,-46" />
        </g>
      ) : null}
      {/* gaff mainsail + gaff topsail */}
      <path d="M-63,-330 L-202,-292 Q-226,-180 -236,-62 L-63,-70 Q-78,-200 -63,-330 Z" fill={sf} />
      <path d="M-63,-372 L-63,-334 L-176,-300 Z" fill={sf} />
      <path d="M-60,-332 L-206,-290" stroke={fill} strokeWidth={5} />
      <path d="M-60,-70 L-240,-60" stroke={fill} strokeWidth={5} />
      {/* jibs */}
      <path d="M108,-372 L322,-98 Q240,-82 178,-60 Q150,-210 108,-372 Z" fill={sf} />
      {ragged ? null : <path d="M108,-300 L250,-76 L152,-56 Q138,-180 108,-300 Z" fill={sf} />}
      {/* masts + bowsprit */}
      <rect x={106} y={-404} width={8} height={360} fill={fill} />
      <rect x={-64} y={-384} width={8} height={340} fill={fill} />
      <path d="M200,-46 L332,-97" stroke={fill} strokeWidth={8} strokeLinecap="round" />
      {/* foremast square sails */}
      <path d="M54,-306 L166,-312" stroke={fill} strokeWidth={9} strokeLinecap="round" />
      <path d="M40,-252 L180,-258" stroke={fill} strokeWidth={5} strokeLinecap="round" />
      <path d="M24,-196 L196,-203" stroke={fill} strokeWidth={6} strokeLinecap="round" />
      <path d="M4,-118 L214,-124" stroke={fill} strokeWidth={6} strokeLinecap="round" />
      {ragged ? (
        <g fill={sf}>
          <path d="M46,-252 L70,-252 L62,-212 L56,-226 L50,-196 Z" />
          <path d="M150,-256 L176,-257 L170,-226 L163,-236 L158,-205 L154,-232 Z" />
          <path d="M28,-196 L192,-202 Q206,-160 196,-128 L24,-122 Q14,-160 28,-196 Z" />
          <path d="M14,-118 L44,-119 L36,-90 L28,-100 L22,-74 Z" />
          <path d="M186,-123 L210,-124 L204,-84 L196,-96 L192,-70 Z" />
          <path d="M-56,-296 L40,-180 L22,-170 L44,-150 L4,-150 Q-30,-210 -56,-296 Z" />
        </g>
      ) : (
        <g fill={sf}>
          <path d="M54,-306 L166,-312 Q176,-286 170,-262 L50,-256 Q44,-282 54,-306 Z" />
          <path d="M40,-252 L180,-258 Q192,-230 186,-206 L36,-200 Q28,-226 40,-252 Z" />
          <path d="M28,-196 L192,-202 Q206,-160 196,-128 L24,-122 Q14,-160 28,-196 Z" />
          <path d="M10,-118 L210,-124 Q224,-92 214,-62 L14,-58 Q2,-90 10,-118 Z" />
        </g>
      )}
      {/* hull */}
      <path d="M-218,-40 L192,-50 Q208,-49 214,-44 L178,8 Q0,18 -192,8 Q-214,-12 -218,-40 Z" fill={fill} />
      <rect x={-150} y={-62} width={56} height={22} fill={fill} />
    </g>
  );
};

/**
 * Exhibit A: the Dei Gratia (big foreground silhouette, full sail, bow to the right)
 * comes up on the Mary Celeste, small and pale on the horizon at left, sails ragged.
 */
export const TwoShipsFog: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("two");
  const r = rng(23);
  const dx = drift * 60;
  const waves = Array.from({ length: 80 }).map(() => {
    const y = 412 + Math.pow(r(), 1.5) * 210;
    const k = (y - 405) / 215;
    return { x: r() * 840 - 20, y, w: 12 + k * 80 + r() * 30, o: 0.12 + k * 0.3 };
  });
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="0.55" stopColor={D4} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="0.4" stopColor={D2} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <Blur id={id("b14")} sd={14} />
        <Blur id={id("b3")} sd={2.2} />
      </defs>
      <rect width={800} height={410} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={260} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.5} />
      <ellipse cx={260} cy={300} rx={420} ry={140} fill={D6} opacity={0.45} filter={`url(#${id("b14")})`} />

      {/* distant derelict on the horizon */}
      <g transform="translate(170,404) scale(0.34)" filter={`url(#${id("b3")})`} opacity={0.9}>
        <ShipSilhouette ragged fill={D3} rigging={false} />
      </g>
      <ellipse cx={170 + dx} cy={400} rx={200} ry={20} fill={D6} opacity={0.75} filter={`url(#${id("b14")})`} />

      {/* sea */}
      <rect y={404} width={800} height={216} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("seaht")} x={0} y={404} w={800} h={216} bands={5} maxR={2.6} minR={0.7} color={D0} opacity={0.5} dir="up" />
      {waves.map((v, i) => (
        <rect key={i} x={v.x} y={v.y} width={v.w} height={2.2} rx={1} fill={D5} opacity={v.o} />
      ))}

      {/* Dei Gratia, foreground */}
      <g transform="translate(470,562) scale(0.92)">
        <path d="M-220,6 L200,6 L170,46 L-190,46 Z" fill={D0} opacity={0.35} filter={`url(#${id("b3")})`} />
        <ShipSilhouette fill={D0} />
      </g>
      {/* bow wave */}
      <path d="M760,520 Q790,528 800,540" stroke={D5} strokeWidth={4} fill="none" opacity={0.6} />

      {/* drifting fog */}
      <ellipse cx={420 + dx} cy={560} rx={330} ry={24} fill={D5} opacity={0.55} filter={`url(#${id("b14")})`} />
      <ellipse cx={120 - dx} cy={470} rx={240} ry={22} fill={D5} opacity={0.45} filter={`url(#${id("b14")})`} />
      <ellipse cx={600 + dx * 1.4} cy={260} rx={260} ry={18} fill={D5} opacity={0.3} filter={`url(#${id("b14")})`} />
    </svg>
  );
};
