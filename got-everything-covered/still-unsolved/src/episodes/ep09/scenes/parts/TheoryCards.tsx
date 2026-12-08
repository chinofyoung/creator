import React from "react";
import { IndexCard, Stamp } from "../../../../kit";

type Box = { x: number; y: number; w: number; h: number; rot: number };
/** The two theory cards (as Ep08 beat 10). Lines are questions: theories, not findings. */
export const CARDS: { box: Box; title: string; line: string; from: "left" | "right" }[] = [
  { box: { x: 74, y: 430, w: 842, h: 330, rot: -1.3 }, title: "THEORY 1 · A FINAL LOCATION", line: "A PLACE STILL TO BE FOUND?", from: "right" },
  { box: { x: 84, y: 820, w: 832, h: 330, rot: 1.1 }, title: "THEORY 2 · A BERLIN STORY", line: "A TALE SET IN BERLIN?", from: "left" },
];

/**
 * Card i: `enter` slides it in, `type` types it, `stamp` drops its UNPROVEN stamp (impact at 0.6).
 * Stamp 64 px centred at card x 540: settled ~380 px wide; at dropScale 1.3 its right edge stays
 * <= ~880 in frame coords (card x 74 / 84), >= 20 px clear of x 950.
 */
export const TheoryCard: React.FC<{ i: number; enter?: number; type?: number; stamp?: number }> = ({ i, enter = 1, type = 1, stamp = 1 }) => {
  const c = CARDS[i];
  return (
    <IndexCard
      {...c.box}
      title={c.title}
      titleSize={40}
      lines={[c.line]}
      size={38}
      enter={enter}
      typeProgress={type}
      from={c.from}
      pin={{ x: c.box.w - 56, y: 24 }}
    >
      <Stamp x={540} y={236} text="UNPROVEN" size={64} rot={-8} dropScale={1.3} progress={stamp} />
    </IndexCard>
  );
};
