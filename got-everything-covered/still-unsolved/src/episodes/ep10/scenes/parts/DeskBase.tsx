import React from "react";
import { CoffeeRing, Folder, FountainPen, TabLabel } from "../../../../kit";

/** No month: the legend gives only the year (controller ruling), and the year itself is legend. */
export const CASE_LABEL = "CASE NO. 1795 · OAK ISLAND";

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
