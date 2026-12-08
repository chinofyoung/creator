import { printPoint, RIVERBANK_BILLS, WA_MAP_POINTS } from "../../../../kit";

type Pr = { x: number; y: number; w: number; h: number; rot?: number; border?: number; bottom?: number };
const img = (pr: Pr) => {
  const b = pr.border ?? 26;
  return { w: pr.w - 2 * b, h: pr.h - b - (pr.bottom ?? b) };
};

/** Red marker ring round the search area of a WashingtonSearchMap print (frame coords). */
export const searchRing = (pr: Pr, pad = 18) => {
  const s = WA_MAP_POINTS.search;
  const [x, y] = printPoint(pr, s.x, s.y);
  const i = img(pr);
  return { x, y, rx: s.rx * i.w + pad, ry: s.ry * i.h + pad * 0.9 };
};

/** Red marker ring round the bills of a RiverbankBills print (frame coords). */
export const billsRing = (pr: Pr, pad = 10) => {
  const [x, y] = printPoint(pr, RIVERBANK_BILLS.x, RIVERBANK_BILLS.y);
  const i = img(pr);
  const rx = RIVERBANK_BILLS.r * i.w + pad;
  return { x, y, rx, ry: rx * 0.55 };
};
