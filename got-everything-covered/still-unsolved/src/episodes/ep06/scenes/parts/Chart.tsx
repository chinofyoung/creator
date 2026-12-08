import { SAGITTARIUS_POINTS, printPoint } from "../../../../kit";
import { BIG_PRINT } from "./DeskBase";

/** The beat 7 Sagittarius chart print (full-size slot, exact 800:620 image), resting in beats 8 and 10. */
export const CHART_PRINT = { ...BIG_PRINT, rot: -1 } as const;
export const CHART_LABEL = "EXHIBIT E · SAGITTARIUS";
/** Frame coords of the signal direction on the resting chart (the red pin target). */
export const CHART_SOURCE = printPoint(CHART_PRINT, SAGITTARIUS_POINTS.source.x, SAGITTARIUS_POINTS.source.y);
