import React from "react";
import { useLayoutEffect, useState } from "react";
import { continueRender, delayRender, useCurrentFrame } from "remotion";
import { TITLE } from "../../kit/fonts";
import { INK, RED } from "../../kit/inks";
import { easeOutCubic, progressAt } from "../../kit/anim";
import { Folder, TabLabel } from "../../kit/paper";
import { StencilTitle } from "../../kit/type";
import { DeskWide } from "./DeskWide";
import { wrapLines } from "./wrap";

/**
 * Chapter card: a fresh manila folder slides off a stack onto the desk; its tab label types
 * `number` ("CHAPTER 2"), then the stencil `title` thuds onto the cover in ink, with a red rule.
 *
 * Long single-line titles ("THE MANHUNT") are measured in the loaded stencil face and shrunk to fit the
 * cover (COVER_TEXT_W); titles that already fit keep their size.
 *
 * Timing from enterFrame: folder settled f14, tab label typed f4-20 (so it is complete before the
 * 50% frame of any card 42 frames or longer), title f12-34. Titles wrap at ~13 characters.
 */
/** Usable title width on the cover: folder 1420 wide, title at x 96, the same 96 margin on the right. */
const COVER_TEXT_W = 1420 - 2 * 96;

/** Rough advance of a Big Shoulders Stencil 800 glyph (em fraction, spaces included); fallback only. */
const EST_EM = 0.5;

/**
 * Widest line at `size` px in Big Shoulders Stencil 800, measured in the DOM once the face is really in use
 * (null until then). The face counts as active only when a probe set in it measures differently from the same
 * probe in a fallback font; until then we keep polling (up to ~6 s), then fall back to a per-glyph estimate.
 */
const useWidestLine = (lines: string[], size: number): number | null => {
  const key = lines.join("\n");
  const [w, setW] = useState<number | null>(null);
  useLayoutEffect(() => {
    const handle = delayRender(`ChapterCard: measure "${key}"`);
    let alive = true;
    const font = `800 ${size}px "${TITLE}"`;
    const measure = (family: string) => {
      const probe = document.createElement("div");
      Object.assign(probe.style, { position: "absolute", left: "-99999px", top: "0", visibility: "hidden", whiteSpace: "nowrap", display: "inline-block", fontFamily: family, fontWeight: "800", fontSize: `${size}px`, letterSpacing: size > 140 ? "0px" : "1px" });
      document.body.appendChild(probe);
      let widest = 0;
      for (const l of key.split("\n")) {
        probe.textContent = l;
        widest = Math.max(widest, probe.offsetWidth);
      }
      probe.remove();
      return widest;
    };
    const run = async () => {
      await document.fonts.load(font, key).catch(() => undefined);
      for (let i = 0; i < 120 && alive; i++) {
        const a = measure(`"${TITLE}", monospace`);
        const b = measure(`"${TITLE}", serif`);
        // same width under two different fallbacks = the stencil face is the one being used
        if (document.fonts.check(font, key) && a === b && a > 0) return a;
        await new Promise((r) => setTimeout(r, 50));
      }
      return Math.max(...key.split("\n").map((l) => l.length)) * size * EST_EM;
    };
    run()
      .then((v) => {
        if (alive) setW(v);
      })
      .finally(() => continueRender(handle));
    return () => {
      alive = false;
    };
  }, [key, size]);
  return w;
};

export const ChapterCard: React.FC<{ number: string; title: string; enterFrame?: number }> = ({ number, title, enterFrame = 0 }) => {
  const t = useCurrentFrame() - enterFrame;
  const slide = easeOutCubic(progressAt(t, 0, 14));
  const lines = wrapLines(title.toUpperCase(), 13);
  const n = lines.length;
  const base = n <= 1 ? 250 : n === 2 ? 200 : 158;
  const widest = useWidestLine(lines, base);
  const size = widest && widest > COVER_TEXT_W ? Math.floor((base * COVER_TEXT_W) / widest) : base;
  const top = n <= 1 ? 150 : n === 2 ? 96 : 70;
  const label = number.toUpperCase();
  return (
    <DeskWide lampX={980} lampY={560}>
      {/* the stack the folder comes off: two older files, offset and darker */}
      <Folder x={300} y={250} w={1380} h={600} rot={2.4} tabX={860} tabW={360} open={0} cover={<div style={{ position: "absolute", inset: 0, background: "rgba(10,10,12,0.42)" }} />} />
      <Folder x={270} y={262} w={1380} h={600} rot={-2.2} tabX={480} tabW={360} open={0} cover={<div style={{ position: "absolute", inset: 0, background: "rgba(10,10,12,0.28)" }} />} />
      <div style={{ position: "absolute", inset: 0, transform: `translate(${(1 - slide) * -140}px, ${(1 - slide) * 30}px)`, opacity: Math.min(1, slide * 3) }}>
        <Folder
          x={250}
          y={300}
          w={1420}
          h={620}
          rot={-0.8}
          tabX={70}
          tabW={Math.max(380, label.length * 26 + 120)}
          open={0}
          label={<TabLabel text={label} size={40} progress={progressAt(t, 4, 16)} />}
          cover={
            <>
              <div style={{ position: "absolute", left: 96, right: 96, top: 56, height: 4, background: RED, opacity: 0.8 }} />
              <StencilTitle lines={lines} x={96} y={top + (base - size) * 0.45} size={size} progress={progressAt(t, 12, 22)} color={INK} lh={0.92} />
            </>
          }
        />
      </div>
    </DeskWide>
  );
};
