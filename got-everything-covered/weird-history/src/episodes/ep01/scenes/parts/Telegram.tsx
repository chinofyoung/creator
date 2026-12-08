import React from "react";
import { bodyFont, titleFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";

export const SLIP_W = 780;
/** Tall enough to leave a clear strip under the message for the DENIED stamp. */
export const SLIP_H = 350;

/**
 * A 1930s telegram slip, centred at (0, 0) of its group: brick "TELEGRAM" header with the
 * year, a "TO:" line and a pasted-strip message in capitals.
 */
export const TelegramSlip: React.FC<{ year: string; to: string; message: string }> = ({ year, to, message }) => {
  const x0 = -SLIP_W / 2;
  const y0 = -SLIP_H / 2;
  return (
    <g>
      <rect x={x0 + 12} y={y0 + 14} width={SLIP_W} height={SLIP_H} fill={ink.outline} />
      <rect x={x0} y={y0} width={SLIP_W} height={SLIP_H} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
      <rect x={x0} y={y0} width={SLIP_W} height={SLIP_H} fill="url(#ht-mustard)" opacity={0.25} />
      {/* header */}
      <rect x={x0} y={y0} width={SLIP_W} height={78} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
      <text x={x0 + 32} y={y0 + 62} fontFamily={titleFont} fontSize={62} letterSpacing={4} fill={ink.paper}>
        TELEGRAM
      </text>
      <text x={x0 + SLIP_W - 32} y={y0 + 56} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={40} letterSpacing={3} fill={ink.mustard}>
        {year}
      </text>
      <text x={x0 + 32} y={y0 + 130} fontFamily={bodyFont} fontWeight={500} fontSize={30} letterSpacing={2} fill={ink.navy}>
        {to}
      </text>
      <path d={`M${x0 + 32},${y0 + 146} L${x0 + SLIP_W - 32},${y0 + 146}`} stroke={ink.navy} strokeWidth={3} strokeDasharray="10 8" />
      {/* the pasted ticker-tape message strip */}
      <rect x={x0 + 28} y={y0 + 172} width={SLIP_W - 56} height={70} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
      <text
        x={0}
        y={y0 + 224}
        textAnchor="middle"
        fontFamily={bodyFont}
        fontWeight={700}
        fontSize={42}
        letterSpacing={2}
        fill={ink.outline}
        textLength={SLIP_W - 100}
        lengthAdjust="spacingAndGlyphs"
      >
        {message}
      </text>
    </g>
  );
};
