import React from "react";
import { Stamp } from "../../kit/Stamp";
import { ink } from "../../kit/palette";

/**
 * Rubber stamp on a document ("BANK OF POYAIS", "CLOSED"): the kit Stamp thump (scale 1.6 -> 1,
 * small shake), centred on (x, y) in frame pixels, tilted by `rotate` degrees.
 */
export const DocStamp: React.FC<{
  text: string;
  x: number;
  y: number;
  rotate?: number;
  enterFrame?: number;
  color?: string;
  fontSize?: number;
}> = ({ text, x, y, rotate = -8, enterFrame = 0, color = ink.brick, fontSize = 84 }) => (
  <Stamp text={text} x={x} y={y} rotateDeg={rotate} enterFrame={enterFrame} color={color} fontSize={fontSize} />
);
