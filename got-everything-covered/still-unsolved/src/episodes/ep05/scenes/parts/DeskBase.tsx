import React from "react";
import { CoffeeRing, Folder, FountainPen, TabLabel } from "../../../../kit";

export const CASE_LABEL = "CASE NO. 1971-11 · NORJAK";

/** The open case folder every evidence beat (2-11) is laid out on. Body top-left (46, 330). Wider tab for the longer label. */
export const FOLDER = { x: 46, y: 330, w: 990, h: 1240, rot: -1.2, tabX: 40, tabW: 720 } as const;

/**
 * Desk props + the open case folder with its typed tab label. `tab` 0..1 types the label
 * (beat 2 types it; later beats pass 1). Children render inside the folder body (folder coords).
 */
export const DeskBase: React.FC<{ tab?: number; pen?: boolean; children?: React.ReactNode }> = ({ tab = 1, pen = true, children }) => (
  <>
    <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
    <Folder {...FOLDER} label={<TabLabel text={CASE_LABEL} size={32} progress={tab} />}>
      {children}
    </Folder>
    {pen ? <FountainPen /> : null}
  </>
);

/**
 * Full-size evidence print slot (frame coords). Image area 880 x 682 = 800:620, so the scene anchors
 * (TICKET_FIELDS, AIRSTAIR_FIGURE, ...) map exactly via printPoint. Label margin 72.
 */
export const BIG_PRINT = { x: 74, y: 372, w: 932, h: 780, border: 26, bottom: 72 } as const;

/** The hook jet print, resting in the folder under the beat 2 ticket. */
export const JET_REST = { x: 90, y: 420, w: 680, h: 520, rot: 2.4, border: 24 } as const;
