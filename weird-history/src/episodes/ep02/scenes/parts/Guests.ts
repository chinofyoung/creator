import { DealerTint, GentlemanExpression, GentlemanVariant } from "../../../../kit/figures/Gentleman";

export type Guest = { x: number; variant: GentlemanVariant; tint?: DealerTint; facing: "left" | "right"; ex: GentlemanExpression };

/** The scrap dealers around the table, left to right (Poisson is one of them, index 2). */
export const GUESTS: Guest[] = [
  { x: 135, variant: "dealer", tint: "khaki", facing: "right", ex: "neutral" },
  { x: 300, variant: "dealer", tint: "brick", facing: "right", ex: "smug" },
  { x: 475, variant: "poisson", facing: "right", ex: "eager" },
  { x: 650, variant: "dealer", tint: "navy2", facing: "left", ex: "neutral" },
  { x: 815, variant: "dealer", tint: "khaki", facing: "left", ex: "smug" },
];
