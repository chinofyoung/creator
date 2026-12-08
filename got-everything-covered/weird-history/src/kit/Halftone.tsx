import React from "react";
import { ink } from "./palette";

const dots = (id: string, color: string, sp: number, r: number) => (
  <pattern id={id} width={sp} height={sp} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <circle cx={sp / 2} cy={sp / 2} r={r} fill={color} />
  </pattern>
);

/** SVG <defs> registering the halftone dot fills: ht-navy, ht-brick, ht-mustard, ht-khaki. */
export const HalftoneDefs: React.FC = () => (
  <defs>
    {dots("ht-navy", ink.navy, 10, 3)}
    {dots("ht-brick", ink.brick, 12, 3.4)}
    {dots("ht-mustard", ink.mustard, 10, 3)}
    {dots("ht-khaki", ink.khaki, 10, 3)}
  </defs>
);
