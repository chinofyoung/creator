import React from "react";
import { clamp01, easeOutCubic, KRYPTOS_BANDS, LetterTexture, MARKER, PHOTO, RED } from "../../../../kit";

/**
 * Beat 3/4 letter print scene: the kit LetterTexture (pale built-in brackets and tags OFF) with four
 * red marker brackets drawn over it in the same 0 0 800 620 box, one per KRYPTOS_BANDS band.
 * `brackets[i]` 0..1 draws bracket i (down the left edge, then the foot flick). `tags[i]` 0..1 pops in its
 * "K1".."K4" marker tag (40 px on a paper scrap, >= 32 px at the 800-wide image area); a tag never
 * shows before its bracket is complete (default: shown once the bracket is complete).
 * Red stroke is drawn without multiply so it reads on the dark plate.
 */
export const LetterBands: React.FC<{ brackets: number[]; tags?: number[]; drift?: number }> = ({ brackets, tags, drift = 0 }) => (
  <>
    <LetterTexture bands={0} labels={false} drift={drift} />
    <svg viewBox="0 0 800 620" style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", overflow: "visible" }}>
      {KRYPTOS_BANDS.map((b, i) => {
        const p = clamp01(brackets[i] ?? 0);
        if (p <= 0) return null;
        const y0 = b.y0 * 620 + 5;
        const y1 = b.y1 * 620 - 5;
        const cy = b.cy * 620;
        // marker bracket: top flick in, slight bow down the spine, foot flick out
        const d = `M116,${y0 + 2} C108,${y0 - 1} 100,${y0} 98,${y0 + 6} C95,${cy - 4} 101,${cy + 4} 97,${y1 - 6} C99,${y1} 108,${y1 + 1} 117,${y1 - 2}`;
        const tag = p >= 1 ? clamp01(tags ? tags[i] ?? 1 : 1) : 0;
        return (
          <g key={i}>
            <path d={d} pathLength={1} fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" strokeDasharray={`${p} 2`} opacity={0.95} />
            {tag > 0 ? (
              <g transform={`translate(48 ${cy}) rotate(${-6 + 3 * i}) scale(${0.6 + 0.4 * easeOutCubic(tag)})`} opacity={Math.min(1, tag * 2)}>
                <rect x={-36} y={-26} width={72} height={52} fill={PHOTO} opacity={0.96} />
                <text x={0} y={14} textAnchor="middle" fontFamily={MARKER} fontSize={40} fill={RED}>
                  {`K${i + 1}`}
                </text>
              </g>
            ) : null}
          </g>
        );
      })}
    </svg>
  </>
);
