import React from "react";
import { CarvedStone, LogShaftSection, PHOTO, Pin, Print, Sheet, Typed } from "../../../../kit";
import { SHAFT_LABEL, SHAFT_PRINT, STONE_LABEL, STONE_PRINT } from "./Prints";

/** "First printed accounts" slip (frame coords), left of the stone print (its left edge is ~x 497), below the Exhibit C label. */
export const ACCOUNTS_SLIP = { x: 66, y: 1090, w: 410, h: 250, rot: -1.6 } as const;
const ACCOUNTS = ["FIRST PRINTED", "ACCOUNTS", "1850s–60s"];
/** UNVERIFIED stamp centre and size (frame coords): on the stone print, clear of the slip text. */
export const UNVERIFIED_AT = { x: 674, y: 1112 } as const;
export const UNVERIFIED_SIZE = 58;

/** The log-shaft print (beat 4 slides it in; rests in 5 and 6). `layers` 0..1 builds the platforms. */
export const ShaftPrint: React.FC<{ layers?: number; enter?: number }> = ({ layers = 1, enter = 1 }) => (
  <Print {...SHAFT_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={SHAFT_LABEL} scene={<LogShaftSection layers={layers} />} />
);

/** The carved-stone print. `dim` 0..1 greys and darkens it (no opacity, so the shaft never shows through) ("that stone is long lost"). */
export const StonePrint: React.FC<{ enter?: number; dim?: number }> = ({ enter = 1, dim = 0 }) => (
  <div style={{ position: "absolute", inset: 0, filter: dim > 0 ? `grayscale(${0.8 * dim}) brightness(${1 - 0.12 * dim})` : undefined }}>
    <Print {...STONE_PRINT} enter={enter} from="right" clip={{ x: 300, rot: 8 }} label={STONE_LABEL} labelSize={34} scene={<CarvedStone />} />
  </div>
);

/** The typed "FIRST PRINTED ACCOUNTS · 1850s–60s" slip. */
export const AccountsSlip: React.FC<{ type?: number; pin?: number; caret?: boolean; lift?: number; transform?: string; opacity?: number }> = ({
  type = 1,
  pin = 1,
  caret = false,
  lift,
  transform,
  opacity,
}) => (
  <Sheet {...ACCOUNTS_SLIP} color={PHOTO} shadow={lift} transform={transform} opacity={opacity}>
    <Typed lines={ACCOUNTS} x={38} y={28} size={46} lh={1.45} progress={type} caret={caret} />
    <Pin x={ACCOUNTS_SLIP.w - 46} y={22} size={30} progress={pin} />
  </Sheet>
);
