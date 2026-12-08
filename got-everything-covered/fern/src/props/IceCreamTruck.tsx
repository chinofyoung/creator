import React from "react";
import { colors, displayFont } from "../theme";

const INK = colors.ink;
const st = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };

/**
 * Generic cartoon ice cream truck (no brands), facing left (cab on the left).
 * Local px: (0, 0) = ground under the middle of the truck, ~650 x 560 px
 * (plus the giant soft-serve on the roof, up to y ≈ -720).
 * - `driven`: distance driven (px) -> wheel spin
 * - `bounce`: suspension bob (px, + = down)
 * - `awning` 0..1: serving-window awning flips open
 * - `notes` 0..1: music notes from the roof speaker (the chime)
 * - `counter`: something standing on the serving counter (counter-top centre at 0, 0)
 */
export const IceCreamTruckGlyph: React.FC<{
  frame: number; driven?: number; bounce?: number; awning?: number; notes?: number; counter?: React.ReactNode;
}> = ({ frame, driven = 0, bounce = 0, awning = 1, notes = 0, counter }) => {
  const rot = (driven / 56) * (180 / Math.PI);
  const wheel = (x: number) => (
    <g transform={`translate(${x} -56)`}>
      <circle r={58} fill={INK} />
      <circle r={30} fill={colors.skyPale} stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${rot})`}>
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 17} cy={Math.sin((a * Math.PI) / 180) * 17} r={5} fill={colors.inkSoft} />
        ))}
      </g>
    </g>
  );
  return (
    <g>
      <ellipse cx={0} cy={4} rx={340} ry={22} fill="rgba(13,42,68,0.18)" />
      <g transform={`translate(0 ${bounce})`}>
        {/* giant soft-serve on the roof */}
        <g transform="translate(90 -486)">
          <path d="M -54 0 L 54 0 L 0 120 Z" transform="translate(0 -110)" fill={colors.sunDeep} {...st} />
          <path d="M -36 -96 L 18 -40 M -14 -110 L 38 -58 M 26 -110 L -22 -60" stroke={INK} strokeWidth={4} opacity={0.5} />
          <path d="M -70 -110 Q -84 -150 -40 -160 Q -60 -200 -10 -210 Q -20 -250 20 -258 Q 10 -220 50 -206 Q 80 -190 60 -160 Q 96 -150 76 -110 Z"
            fill={colors.white} {...st} />
          <path d="M -50 -150 Q 0 -134 50 -150 M -30 -196 Q 10 -184 40 -198" fill="none" stroke={colors.coralLight} strokeWidth={8} strokeLinecap="round" />
          <circle cx={30} cy={-252} r={14} fill={colors.coral} {...st} strokeWidth={5} />
        </g>
        {/* roof speaker */}
        <g transform="translate(-110 -486)">
          <rect x={-10} y={-30} width={20} height={30} fill={colors.inkSoft} {...st} strokeWidth={5} />
          <path d="M -6 -30 L -50 -70 L -50 -14 Z" fill={colors.sunLight} {...st} strokeWidth={5} />
        </g>
        {notes > 0 &&
          [0, 1, 2, 3].map((i) => {
            const t = ((frame / 34 + i / 4) % 1 + 1) % 1;
            return (
              <g key={i} transform={`translate(${-170 - t * 160 + Math.sin(t * 9 + i) * 24} ${-540 - t * 220}) rotate(${Math.sin(t * 6) * 15}) scale(${1 + t * 0.6})`}
                opacity={notes * (t < 0.85 ? 1 : (1 - t) / 0.15)}>
                <path d="M 0 0 L 0 -46 L 26 -54 L 26 -12" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                <ellipse cx={-8} cy={2} rx={11} ry={8} fill={i % 2 ? colors.coral : colors.skyDeep} stroke={INK} strokeWidth={4} />
                <ellipse cx={18} cy={-10} rx={11} ry={8} fill={i % 2 ? colors.coral : colors.skyDeep} stroke={INK} strokeWidth={4} />
              </g>
            );
          })}
        {/* box body */}
        <rect x={-160} y={-486} width={490} height={420} rx={34} fill={colors.cream} {...st} />
        <rect x={-160} y={-170} width={490} height={46} fill={colors.skyLight} stroke={INK} strokeWidth={6} />
        <path d="M -160 -124 L 330 -124" stroke={INK} strokeWidth={6} />
        {/* polka dots on the lower body */}
        {[-100, 0, 100, 200, 290].map((x, i) => (
          <circle key={x} cx={x} cy={-96} r={10} fill={i % 2 ? colors.coralLight : colors.sunLight} stroke={INK} strokeWidth={3} />
        ))}
        {/* sign band */}
        <rect x={-120} y={-470} width={420} height={66} rx={33} fill={colors.coral} {...st} />
        <text x={90} y={-420} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={48} fill={colors.white}
          stroke={INK} strokeWidth={8} paintOrder="stroke fill">ICE CREAM</text>
        {/* serving window */}
        <rect x={-100} y={-382} width={360} height={176} rx={14} fill={colors.inkSoft} {...st} />
        <rect x={-88} y={-370} width={336} height={70} fill={colors.skyDeep} opacity={0.35} />
        {/* shelves inside: tubs */}
        {[-50, 20, 90, 160, 220].map((x, i) => (
          <rect key={x} x={x - 22} y={-286} width={44} height={36} rx={6} fill={[colors.coralLight, colors.white, colors.sunLight, colors.leafLight, colors.skyLight][i]} stroke={INK} strokeWidth={4} />
        ))}
        {/* counter ledge */}
        <rect x={-116} y={-214} width={392} height={26} rx={8} fill={colors.white} {...st} />
        {counter && <g transform="translate(80 -214)">{counter}</g>}
        {/* striped awning: hinged at the top of the window, flips down/out */}
        <g transform={`translate(80 -392) scale(1 ${0.2 + 0.8 * awning})`}>
          <path d="M -210 0 L 210 0 L 230 70 L -230 70 Z" fill={colors.white} {...st} />
          {[-4, -2, 0, 2, 4].map((k) => (
            <path key={k} d={`M ${k * 42 - 21} 0 L ${k * 42 + 21} 0 L ${k * 46 + 23} 70 L ${k * 46 - 23} 70 Z`} fill={colors.coral} />
          ))}
          <path d="M -210 0 L 210 0 L 230 70 L -230 70 Z" fill="none" {...st} />
          <path d={Array.from({ length: 10 }, (_, i) => `${i ? "" : "M -230 70 "}Q ${-230 + i * 46 + 23} 100 ${-230 + (i + 1) * 46} 70`).join(" ")} fill={colors.coral} {...st} strokeWidth={6} />
        </g>
        {/* cab */}
        <path d="M -160 -336 L -250 -336 Q -290 -334 -306 -270 L -330 -170 Q -336 -120 -320 -86 L -160 -86 Z" fill={colors.cream} {...st} />
        <path d="M -176 -318 L -246 -318 Q -276 -316 -288 -270 L -300 -220 L -176 -220 Z" fill={colors.skyLight} {...st} strokeWidth={6} />
        <path d="M -270 -300 L -296 -244" stroke={colors.white} strokeWidth={8} strokeLinecap="round" opacity={0.8} />
        <rect x={-338} y={-176} width={30} height={34} rx={10} fill={colors.sunLight} {...st} strokeWidth={5} />
        <rect x={-346} y={-110} width={120} height={28} rx={12} fill={colors.skyDeep} {...st} strokeWidth={5} />
        <path d="M -200 -200 L -180 -200" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <rect x={-160} y={-110} width={490} height={28} rx={10} fill={colors.skyDeep} {...st} strokeWidth={5} />
      </g>
      {wheel(-220)}
      {wheel(200)}
    </g>
  );
};
