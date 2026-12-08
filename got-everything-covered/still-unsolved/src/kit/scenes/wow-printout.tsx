import React from "react";
import { RED, rng } from "../inks";
import { MARKER, TYPE } from "../fonts";
import { clamp01 } from "../anim";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { DeskLamp, FanfoldEdge, markerLoopPath } from "./wow-shapes";

/**
 * Beat 3: a stack of fanfold computer printout on a desk under a lamp, the continuous sheet still
 * running up out of frame. No people. drift 0..1 moves the lamp glow a touch.
 */
export const PrintoutStack: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("wowstack");
  // top face corners: back-left, back-right, front-right, front-left
  const bl: [number, number] = [300, 300];
  const br: [number, number] = [640, 276];
  const fr: [number, number] = [720, 356];
  const fl: [number, number] = [380, 384];
  const th = 110; // stack height
  const rows = Array.from({ length: 11 }).map((_, i) => i / 11);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("lamp")} cx={0.58 + drift * 0.02} cy="0.6" r="0.6">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D0} />
        </radialGradient>
        <linearGradient id={id("top")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={D5} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("lamp")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.4} />
      {/* desk edge */}
      <rect x={0} y={560} width={800} height={60} fill={D0} />
      {/* the continuous sheet rising from the back of the stack out of frame */}
      <path d={`M${bl[0]},${bl[1]} L${br[0]},${br[1]} L${br[0] + 70},-20 L${bl[0] + 40},-20 Z`} fill={D4} />
      <g stroke={D2} strokeWidth={1.6} opacity={0.7}>
        <line x1={bl[0] + 20} y1={160} x2={br[0] + 34} y2={150} />
        <line x1={bl[0] + 30} y1={40} x2={br[0] + 58} y2={30} />
      </g>
      <g fill={D2}>
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={i} cx={bl[0] + 12 + i * 2.8} cy={290 - i * 22} r={3} />
        ))}
      </g>
      {/* shadow */}
      <path d={`M${fl[0] - 40},${fl[1] + th + 10} L${fr[0] + 40},${fr[1] + th + 6} L${fr[0] + 60},${fr[1] + th + 40} L${fl[0] - 20},${fl[1] + th + 48} Z`} fill={D0} opacity={0.6} filter={`url(#${id("b")})`} />
      {/* left and front faces: folded layers */}
      <path d={`M${bl[0]},${bl[1]} L${fl[0]},${fl[1]} L${fl[0]},${fl[1] + th} L${bl[0]},${bl[1] + th} Z`} fill={D3} />
      <FanfoldEdge x={bl[0] + 4} y0={bl[1] + 4} y1={bl[1] + th - 4} d={8} pitch={7} stroke={D1} />
      <FanfoldEdge x={fl[0] - 12} y0={fl[1] + 4} y1={fl[1] + th - 4} d={8} pitch={7} stroke={D1} />
      <path d={`M${fl[0]},${fl[1]} L${fr[0]},${fr[1]} L${fr[0]},${fr[1] + th} L${fl[0]},${fl[1] + th} Z`} fill={D4} />
      <g stroke={D2} strokeWidth={1.4} opacity={0.8}>
        {Array.from({ length: 15 }).map((_, i) => {
          const y = 6 + i * 7;
          return <line key={i} x1={fl[0]} y1={fl[1] + y} x2={fr[0]} y2={fr[1] + y} />;
        })}
      </g>
      {/* top sheet with greenbar bands, printed rows and tractor holes */}
      <path d={`M${bl[0]},${bl[1]} L${br[0]},${br[1]} L${fr[0]},${fr[1]} L${fl[0]},${fl[1]} Z`} fill={`url(#${id("top")})`} />
      <g>
        {rows.map((t, i) => {
          const a: [number, number] = [bl[0] + (fl[0] - bl[0]) * t, bl[1] + (fl[1] - bl[1]) * t];
          const b: [number, number] = [br[0] + (fr[0] - br[0]) * t, br[1] + (fr[1] - br[1]) * t];
          const k = 1 / 11;
          return (
            <g key={i}>
              {i % 2 === 0 ? (
                <path
                  d={`M${a[0]},${a[1]} L${b[0]},${b[1]} L${b[0] + (fr[0] - br[0]) * k},${b[1] + (fr[1] - br[1]) * k} L${a[0] + (fl[0] - bl[0]) * k},${a[1] + (fl[1] - bl[1]) * k} Z`}
                  fill={D4}
                  opacity={0.45}
                />
              ) : null}
              <line x1={a[0] + 30} y1={a[1] + 4} x2={a[0] + 30 + (b[0] - a[0]) * (0.5 + ((i * 37) % 40) / 100)} y2={a[1] + 4 + (b[1] - a[1]) * (0.5 + ((i * 37) % 40) / 100)} stroke={D2} strokeWidth={2} strokeDasharray="5 4" />
            </g>
          );
        })}
      </g>
      <g fill={D2}>
        {Array.from({ length: 9 }).map((_, i) => {
          const t = (i + 0.5) / 9;
          return (
            <g key={i}>
              <circle cx={bl[0] + 12 + (fl[0] - bl[0]) * t} cy={bl[1] + 2 + (fl[1] - bl[1]) * t} r={3} />
              <circle cx={br[0] - 12 + (fr[0] - br[0]) * t} cy={br[1] + 2 + (fr[1] - br[1]) * t} r={3} />
            </g>
          );
        })}
      </g>
      {/* pencil on the stack */}
      <g transform="translate(520,350) rotate(-28)">
        <rect x={-90} y={-5} width={170} height={10} fill={D0} />
        <path d="M80,-5 L100,0 L80,5 Z" fill={D1} />
      </g>
      {/* the lamp, shining down onto the stack */}
      <g transform="translate(120,560)">
        <DeskLamp fill={D0} bulb={D6} />
      </g>
    </svg>
  );
};

// Printout grid: 12 columns x 10 rows, char size 40, in the 800 x 620 box.
const COL0 = 110;
const COL_PITCH = 52;
const ROW0 = 72;
const ROW_PITCH = 56;
const WOW_COL = 7;
const WOW_ROW0 = 2;
const WOW_CHARS = "6EQUJ5";
const CHAR = 40;
const colX = (c: number) => COL0 + c * COL_PITCH;
const rowY = (r: number) => ROW0 + r * ROW_PITCH;
const WOW_CX = colX(WOW_COL);
const WOW_CY = (rowY(WOW_ROW0) + rowY(WOW_ROW0 + WOW_CHARS.length - 1)) / 2 - CHAR * 0.36;
const WOW_RX = 58;
const WOW_RY = ((WOW_CHARS.length - 1) * ROW_PITCH) / 2 + 52;
const NOTE = { x: 158, y: 344 };

/**
 * Anchors in WowPrintout, fractions of the 800 x 620 viewBox. x/y/rx/ry = the "6EQUJ5" column (centre and
 * the radii of the red loop drawn round it); note = the left baseline of the "Wow!" written beside it.
 * Exact only in an 800:620 box: other aspects are cropped by `slice` (a Print image area shifts a few px).
 * Ep06 convention: use the built-in `circle` / `note` props, not kit MarkerCircle / MarkerNote overlays.
 */
export const WOW_COLUMN = {
  x: WOW_CX / 800,
  y: WOW_CY / 620,
  rx: WOW_RX / 800,
  ry: WOW_RY / 620,
  note: { x: NOTE.x / 800, y: NOTE.y / 620 },
};

const fillerGrid = () => {
  const r = rng(621);
  const grid: string[][] = [];
  for (let row = 0; row < 10; row++) {
    const line: string[] = [];
    for (let c = 0; c < 12; c++) {
      const v = r();
      line.push(v < 0.42 ? " " : v < 0.86 ? "1" : v < 0.96 ? "2" : "3");
    }
    grid.push(line);
  }
  // the famous column
  for (let i = 0; i < WOW_CHARS.length; i++) grid[WOW_ROW0 + i][WOW_COL] = WOW_CHARS[i];
  // isolate the column: blank its neighbours (cols 6 and 8) so the red loop strikes no filler
  for (let row = WOW_ROW0; row < WOW_ROW0 + WOW_CHARS.length; row++) {
    grid[row][WOW_COL - 1] = " ";
    grid[row][WOW_COL + 1] = " ";
  }
  // and the cells the loop's top and bottom pass through (the rows just above and below)
  for (const row of [WOW_ROW0 - 1, WOW_ROW0 + WOW_CHARS.length]) for (let c = WOW_COL - 1; c <= WOW_COL + 1; c++) grid[row][c] = " ";
  // keep the margin under the handwritten note clear, as on the original
  for (let row = 2; row <= 6; row++) for (let c = 1; c <= 5; c++) grid[row][c] = " ";
  return grid;
};

/**
 * Beat 4, the signature visual: a close-up of the fanfold printout, columns of typed characters with
 * "6EQUJ5" running down one column. Our own recreation: only "6EQUJ5" is the real sequence.
 * circle 0..1 draws the red marker loop round the column; note 0..1 writes "Wow!" beside it in red.
 */
export const WowPrintout: React.FC<SceneProps & { circle?: number; note?: number }> = ({ w, h, circle = 1, note = 1 }) => {
  const id = useIds("wowprint");
  const grid = fillerGrid();
  const c = clamp01(circle);
  const n = clamp01(note);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("paper")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={D6} />
          <stop offset="1" stopColor={D5} />
        </linearGradient>
        <clipPath id={id("note")}>
          <rect x={NOTE.x - 30} y={NOTE.y - 140} width={(260 + 30) * n} height={220} />
        </clipPath>
      </defs>
      <rect width={800} height={620} fill={`url(#${id("paper")})`} />
      {/* greenbar bands, two rows each */}
      <g fill={D4} opacity={0.32}>
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={60} y={rowY(i * 2) - CHAR * 0.95} width={680} height={ROW_PITCH} />
        ))}
      </g>
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={5} maxR={1.6} minR={0.3} color={D3} opacity={0.25} dir="up" />
      {/* tractor-feed strips with perforation */}
      {[30, 770].map((x) => (
        <g key={x}>
          <g fill={D2}>
            {Array.from({ length: 13 }).map((_, i) => (
              <circle key={i} cx={x} cy={22 + i * 48} r={9} />
            ))}
          </g>
          <line x1={x < 400 ? 60 : 740} y1={0} x2={x < 400 ? 60 : 740} y2={620} stroke={D3} strokeWidth={2} strokeDasharray="4 6" />
        </g>
      ))}
      {/* the typed columns */}
      <g fontFamily={TYPE} fontSize={CHAR} textAnchor="middle">
        {grid.map((line, row) =>
          line.map((ch, col) =>
            ch === " " ? null : (
              <text key={`${row}-${col}`} x={colX(col)} y={rowY(row)} fill={col === WOW_COL && row >= WOW_ROW0 && row < WOW_ROW0 + WOW_CHARS.length ? D0 : D1} opacity={col === WOW_COL && row >= WOW_ROW0 && row < WOW_ROW0 + WOW_CHARS.length ? 1 : 0.78}>
                {ch}
              </text>
            ),
          ),
        )}
      </g>
      {/* red pen: the loop, then the word */}
      {c > 0 ? (
        <path
          d={markerLoopPath(WOW_CX, WOW_CY, WOW_RX, WOW_RY, 2)}
          pathLength={1}
          fill="none"
          stroke={RED}
          strokeWidth={7}
          strokeLinecap="round"
          strokeDasharray={`${c} 2`}
          opacity={0.92}
          transform={`rotate(-3 ${WOW_CX} ${WOW_CY})`}
        />
      ) : null}
      {n > 0 ? (
        <g clipPath={`url(#${id("note")})`}>
          <text x={NOTE.x} y={NOTE.y} fontFamily={MARKER} fontSize={92} fill={RED} opacity={0.92} transform={`rotate(-9 ${NOTE.x} ${NOTE.y})`}>
            Wow!
          </text>
        </g>
      ) : null}
    </svg>
  );
};
