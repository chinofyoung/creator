import React from "react";
import { DeskStage, INK, PaperClip, PHOTO, MANILA, rng, Sheet, slideIn, SLATE_MID, SLOW_CAMERA, Stamp, TITLE, progressAt } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

type Slip = { x: number; y: number; w: number; h: number; rot: number; from: "left" | "right"; color: string; seed: number };
// Three clipped "SOLVED!" slips piling down the folder; each later one overlaps the one before.
const SLIPS: Slip[] = [
  { x: 110, y: 430, w: 620, h: 270, rot: -6, from: "left", color: PHOTO, seed: 31 },
  { x: 300, y: 720, w: 620, h: 270, rot: 4.5, from: "right", color: MANILA, seed: 47 },
  { x: 130, y: 1010, w: 620, h: 270, rot: -2.5, from: "left", color: PHOTO, seed: 53 },
];

/** Jagged scissor-cut outline as a CSS polygon (deterministic per slip). */
const jagged = (seed: number) => {
  const r = rng(seed);
  const pts: string[] = [];
  const n = 14;
  for (let i = 0; i <= n; i++) pts.push(`${((i / n) * 100).toFixed(1)}% ${(r() * 2.2).toFixed(1)}%`);
  for (let i = 1; i <= 6; i++) pts.push(`${(100 - r() * 1.4).toFixed(1)}% ${((i / 6) * 100).toFixed(1)}%`);
  for (let i = n - 1; i >= 0; i--) pts.push(`${((i / n) * 100).toFixed(1)}% ${(100 - r() * 2.2).toFixed(1)}%`);
  for (let i = 5; i >= 1; i--) pts.push(`${(r() * 1.4).toFixed(1)}% ${((i / 6) * 100).toFixed(1)}%`);
  return `polygon(${pts.join(", ")})`;
};

/** One clipped newspaper slip: a stencil "SOLVED!" headline over grey text bars (no names, no claims). */
const NewsSlip: React.FC<{ s: Slip; enter: number }> = ({ s, enter }) => {
  if (enter <= 0) return null;
  const m = slideIn(enter, s.from);
  return (
    <div
      style={{
        position: "absolute",
        left: s.x,
        top: s.y,
        width: s.w,
        height: s.h,
        transform: `${m.transform} rotate(${s.rot}deg)`,
        opacity: m.opacity,
        filter: `drop-shadow(0 ${10 + 12 * m.lift}px ${14 + 10 * m.lift}px rgba(0,0,0,0.55))`,
      }}
    >
      <Sheet x={0} y={0} w={s.w} h={s.h} color={s.color} shadow={0} style={{ clipPath: jagged(s.seed), boxShadow: "none" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 22, textAlign: "center", fontFamily: TITLE, fontWeight: 800, fontSize: 128, lineHeight: 1, color: INK, letterSpacing: 4 }}>
          SOLVED!
        </div>
        {[0, 1, 2].map((j) => (
          <div key={j} style={{ position: "absolute", left: 50, top: 172 + j * 24, width: j === 2 ? 300 : s.w - 100, height: 10, background: SLATE_MID, opacity: 0.75 }} />
        ))}
      </Sheet>
      <PaperClip x={s.w - 120} y={-26} rot={6} />
    </div>
  );
};

/**
 * Beat 10: on "Every few years someone claims they've cracked it" three clipped "SOLVED!" news slips
 * pile up on the folder, one per paper cue. On "None has convinced the experts" each is stamped
 * REJECTED in turn on its stamp cue. The slips name no claimant and show no decipherment. Slow camera.
 */
export const Beat10Claims: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const papers = sfxLocalAll(10, "paper"); // 0, 24, 40
  const stamps = sfxLocalAll(10, "stamp"); // 102, 120, 138
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} {...SLOW_CAMERA} seed={10.3}>
      <DeskBase />
      {SLIPS.map((s, i) => (
        <NewsSlip key={i} s={s} enter={progressAt(f, (papers[i] ?? i * 20) - 2, 18)} />
      ))}
      {/* stamps above every slip, on the text bars under the headline so both stay legible */}
      {SLIPS.map((s, i) => (
        <Stamp
          key={i}
          x={s.x + s.w * 0.6}
          y={s.y + s.h * 0.7}
          text="REJECTED"
          size={78}
          rot={s.rot - 7}
          dropScale={1.3}
          progress={progressAt(f, (stamps[i] ?? 100 + i * 18) - 7, 12)}
        />
      ))}
    </DeskStage>
  );
};
