import React from "react";
import { INK, MANILA, PHOTO, rng } from "../../kit/inks";
import { CAPTION, TYPE } from "../../kit/fonts";
import { clamp01, easeInOutCubic, useSvgId } from "../../kit/anim";
import { Fibres } from "../../kit/desk";
import { Typed } from "../../kit/type";
import { Jet727 } from "../../kit/scenes/cooper-shapes";
import { D0, D1, D2, D3, HalftoneBands } from "./common";

// Paper props for the desk and the board: the note, the ticket, an FBI memo, a newspaper clipping.
// All are absolutely positioned in frame px and CENTRED on (x, y) (like TypedTag); scale and rot
// apply about the centre. typed 0..1 types the text on (drive it from the frame).

type Lines = string | string[];
const toLines = (t: Lines) => (Array.isArray(t) ? t : t.split("\n"));

const paperShadow = "0 12px 22px rgba(0,0,0,0.55), 0 1px 2px rgba(0,0,0,0.4)";

const Centred: React.FC<{ x: number; y: number; w: number; h: number; scale: number; rot: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  x,
  y,
  w,
  h,
  scale,
  rot,
  children,
  style,
}) => (
  <div
    style={{
      position: "absolute",
      left: x - w / 2,
      top: y - h / 2,
      width: w,
      height: h,
      transform: `rotate(${rot}deg) scale(${scale})`,
      transformOrigin: "50% 50%",
      ...style,
    }}
  >
    {children}
  </div>
);

/**
 * The hijacker's note: a small slip of paper, typed capitals. folded 0..1 folds the bottom half up
 * over the top (1 = folded in half, text hidden, as it went into her bag; animate 1 -> 0 to unfold).
 * text: string (use \n) or lines. typed 0..1 types it on.
 */
export const Note: React.FC<{ x: number; y: number; text: Lines; folded?: number; scale?: number; rot?: number; typed?: number; size?: number }> = ({
  x,
  y,
  text,
  folded = 0,
  scale = 1,
  rot = -3,
  typed = 1,
  size = 34,
}) => {
  const W = 560;
  const H = 320;
  const half = H / 2;
  const f = easeInOutCubic(clamp01(folded));
  const lines = toLines(text);
  const body = (
    <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H }}>
      <Fibres w={W} h={H} strength={0.4} />
      <Typed lines={lines} x={44} y={H / 2 - (lines.length * size * 1.4) / 2} size={size} lh={1.4} progress={typed} caret={typed < 1} />
    </div>
  );
  return (
    <Centred x={x} y={y} w={W} h={H} scale={scale} rot={rot}>
      <div style={{ position: "absolute", inset: 0, perspective: 1400 }}>
        {/* top half */}
        <div style={{ position: "absolute", left: 0, top: 0, width: W, height: half, overflow: "hidden", background: PHOTO, boxShadow: paperShadow }}>{body}</div>
        {/* bottom half, hinged on the crease */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: half,
            width: W,
            height: half,
            transformOrigin: "50% 0%",
            transform: `rotateX(${180 * f}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: PHOTO, backfaceVisibility: "hidden", boxShadow: f < 0.05 ? paperShadow : undefined }}>
            <div style={{ position: "absolute", left: 0, top: -half, width: W, height: H }}>{body}</div>
            <div style={{ position: "absolute", left: 0, top: 0, width: W, height: half, background: `linear-gradient(180deg, rgba(0,0,0,${0.12 + 0.3 * f}) 0%, rgba(0,0,0,0) 30%)` }} />
          </div>
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(rgba(0,0,0,0.07), rgba(0,0,0,0.07)), ${PHOTO}`, backfaceVisibility: "hidden", transform: "rotateX(180deg)", overflow: "hidden" }}>
            <Fibres w={W} h={half} strength={0.5} />
          </div>
        </div>
        {/* crease line */}
        <div style={{ position: "absolute", left: 0, top: half - 1, width: W, height: 2, background: "rgba(0,0,0,0.12)" }} />
      </div>
    </Centred>
  );
};

/**
 * A 1971 airline passenger ticket coupon (generic, no airline logo): perforated stub, printed field
 * grid, typed entries. text = typed lines (e.g. "NORTHWEST ORIENT · FLT 305", "PDX → SEA · $20 CASH",
 * "PASSENGER: DAN COOPER"). typed 0..1 types them on.
 */
export const Ticket: React.FC<{ x: number; y: number; text: Lines; scale?: number; rot?: number; typed?: number; size?: number }> = ({
  x,
  y,
  text,
  scale = 1,
  rot = -2,
  typed = 1,
  size = 28,
}) => {
  const W = 760;
  const H = 330;
  const lines = toLines(text);
  return (
    <Centred x={x} y={y} w={W} h={H} scale={scale} rot={rot} style={{ background: PHOTO, boxShadow: paperShadow }}>
      <Fibres w={W} h={H} strength={0.4} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {/* stub and perforation */}
        <rect x={0} y={0} width={150} height={H} fill={MANILA} opacity={0.6} />
        {Array.from({ length: 22 }).map((_, i) => (
          <circle key={i} cx={150} cy={10 + i * 15} r={3} fill={D3} />
        ))}
        <circle cx={75} cy={H - 60} r={16} fill={D1} opacity={0.85} />
        {/* printed header band and field grid */}
        <rect x={170} y={18} width={W - 190} height={40} fill={D2} opacity={0.9} />
        <text x={186} y={46} fontFamily={TYPE} fontSize={20} fill={PHOTO} letterSpacing={3}>
          PASSENGER TICKET AND BAGGAGE CHECK
        </text>
        <g stroke={D3} strokeWidth={1.5} fill="none">
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={170} y1={110 + i * 56} x2={W - 20} y2={110 + i * 56} />
          ))}
          <line x1={640} y1={58} x2={640} y2={H - 20} />
        </g>
        <g fontFamily={TYPE} fontSize={11} fill={D2} letterSpacing={1.2}>
          <text x={176} y={122}>CARRIER · FLIGHT</text>
          <text x={176} y={178}>FROM · TO</text>
          <text x={176} y={234}>NAME OF PASSENGER</text>
          <text x={648} y={122}>FARE</text>
          <text x={648} y={178}>PAYMENT</text>
        </g>
        <g fontFamily={TYPE} fontSize={13} fill={D2} letterSpacing={1.5}>
          <text x={18} y={36}>COUPON</text>
          <text x={18} y={54}>No. 1</text>
        </g>
      </svg>
      <Typed lines={lines} x={180} y={64} size={size} lh={56 / size} progress={typed} caret={typed < 1} />
    </Centred>
  );
};

/**
 * A typed FBI memorandum page (plain, no seal): bureau name, MEMORANDUM, TO / FROM / RE fields,
 * the body typed line by line. text = body lines. subject defaults to "NORJAK". redact adds a couple of
 * blacked-out lines between the body lines (purely visual).
 */
export const FBIMemo: React.FC<{
  x: number;
  y: number;
  text: Lines;
  subject?: string;
  date?: string;
  to?: string;
  from?: string;
  scale?: number;
  rot?: number;
  typed?: number;
  size?: number;
  redact?: boolean;
}> = ({ x, y, text, subject = "NORJAK", date = "", to = "DIRECTOR, FBI", from = "SAC, SEATTLE", scale = 1, rot = 1.5, typed = 1, size = 30, redact = false }) => {
  const W = 720;
  const lines = toLines(text);
  const H = 330 + lines.length * size * 1.5 + (redact ? 60 : 0);
  return (
    <Centred x={x} y={y} w={W} h={H} scale={scale} rot={rot} style={{ background: PHOTO, boxShadow: paperShadow }}>
      <Fibres w={W} h={H} strength={0.35} />
      <div style={{ position: "absolute", left: 0, top: 34, width: W, textAlign: "center", fontFamily: TYPE, fontSize: 22, letterSpacing: 4, color: INK, opacity: 0.85 }}>
        FEDERAL BUREAU OF INVESTIGATION
      </div>
      <div style={{ position: "absolute", left: 0, top: 70, width: W, textAlign: "center", fontFamily: TYPE, fontSize: 40, letterSpacing: 10, color: INK }}>MEMORANDUM</div>
      <div style={{ position: "absolute", left: 60, top: 136, width: W - 120, height: 2, background: INK, opacity: 0.6 }} />
      <Typed lines={[`TO      : ${to}`, `FROM    : ${from}`, `RE      : ${subject}`, ...(date ? [`DATE    : ${date}`] : [])]} x={60} y={150} size={22} lh={1.45} progress={1} caret={false} style={{ opacity: 0.85 }} />
      <div style={{ position: "absolute", left: 60, top: date ? 286 : 256, width: W - 120, height: 1.5, background: INK, opacity: 0.4 }} />
      <Typed lines={lines} x={60} y={date ? 304 : 274} size={size} lh={1.5} progress={typed} caret={typed < 1} />
      {redact ? (
        <div style={{ position: "absolute", left: 60, top: H - 80, width: W - 120 }}>
          <div style={{ height: 18, width: "72%", background: INK, marginBottom: 12 }} />
          <div style={{ height: 18, width: "48%", background: INK }} />
        </div>
      ) : null}
    </Centred>
  );
};

/**
 * A torn newspaper clipping (period look; the masthead and copy are generic, nothing real is
 * reproduced). headline in heavy condensed caps (Oswald 700), an optional deck line, a halftone photo
 * of a 727, grey column text. illustrative (default true) adds a small typed "ILLUSTRATIVE" slip,
 * because the "D.B." headline is a reconstruction.
 */
export const NewspaperClip: React.FC<{
  x: number;
  y: number;
  headline: string;
  deck?: string;
  dateline?: string;
  scale?: number;
  rot?: number;
  photo?: boolean;
  illustrative?: boolean;
  w?: number;
  headlineSize?: number;
}> = ({ x, y, headline, deck, dateline = "", scale = 1, rot = -2.5, photo = true, illustrative = true, w = 640, headlineSize = 76 }) => {
  const W = w;
  const H = 640;
  const id = useSvgId("lfnews");
  const r = rng(headline.length * 13 + 7);
  const torn: string[] = [];
  const N = 22;
  for (let i = 0; i <= N; i++) torn.push(`${((i / N) * 100).toFixed(1)}% ${(r() * 1.6).toFixed(1)}%`);
  for (let i = 0; i <= 14; i++) torn.push(`${(100 - r() * 1.4).toFixed(1)}% ${((i / 14) * 100).toFixed(1)}%`);
  for (let i = N; i >= 0; i--) torn.push(`${((i / N) * 100).toFixed(1)}% ${(100 - r() * 2.2).toFixed(1)}%`);
  for (let i = 14; i >= 0; i--) torn.push(`${(r() * 1.4).toFixed(1)}% ${((i / 14) * 100).toFixed(1)}%`);
  const col = (cx: number, cy: number, cw: number, n: number) =>
    Array.from({ length: n }).map((_, i) => <rect key={i} x={cx} y={cy + i * 15} width={i % 7 === 6 ? cw * 0.55 : cw} height={7} fill={D3} opacity={0.55} />);
  // fit the headline: shrink until it takes at most 3 lines (Oswald 700 caps ~0.5em per char)
  const usable = W - 56;
  let hs = headlineSize;
  const linesAt = (sz: number) => Math.ceil((headline.length * sz * 0.5) / usable);
  while (linesAt(hs) > 3 && hs > 40) hs -= 2;
  const headTop = dateline ? 56 : 30;
  const photoTop = headTop + linesAt(hs) * hs * 0.98 + (deck ? 52 : 18);
  const ph = Math.min(220, H - photoTop - 140);
  return (
    <Centred x={x} y={y} w={W} h={H} scale={scale} rot={rot}>
      <div style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.55))" }}>
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(rgba(60,50,30,0.1), rgba(60,50,30,0.1)), ${PHOTO}`, clipPath: `polygon(${torn.join(",")})` }}>
          <Fibres w={W} h={H} strength={0.5} />
          {dateline ? (
            <div style={{ position: "absolute", left: 28, top: 22, right: 28, fontFamily: TYPE, fontSize: 16, letterSpacing: 2, color: INK, opacity: 0.7, borderBottom: `1.5px solid ${INK}`, paddingBottom: 6 }}>
              {dateline}
            </div>
          ) : null}
          <div
            style={{
              position: "absolute",
              left: 28,
              right: 28,
              top: headTop,
              fontFamily: CAPTION,
              fontWeight: 700,
              fontSize: hs,
              lineHeight: 0.98,
              textTransform: "uppercase",
              color: INK,
              letterSpacing: -0.5,
            }}
          >
            {headline}
          </div>
          {deck ? (
            <div style={{ position: "absolute", left: 28, right: 28, top: photoTop - 46, fontFamily: CAPTION, fontWeight: 600, fontSize: 24, color: INK, opacity: 0.85 }}>{deck}</div>
          ) : null}
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            {photo ? (
              <g>
                <rect x={28} y={photoTop} width={W * 0.55} height={ph} fill={D3} />
                <HalftoneBands id={`${id}ph`} x={28} y={photoTop} w={W * 0.55} h={ph} bands={5} maxR={3.4} minR={1} color={D0} opacity={0.6} />
                <g transform={`translate(${28 + W * 0.275},${photoTop + ph / 2 + 20}) scale(${(W * 0.55) / 760})`}>
                  <Jet727 fill={D0} edge={D2} />
                </g>
                {col(28, photoTop + ph + 12, W * 0.55, 6)}
                {col(28 + W * 0.55 + 18, photoTop, W - (28 + W * 0.55 + 18) - 28, 22)}
              </g>
            ) : (
              <g>
                {col(28, photoTop, (W - 74) / 2, 24)}
                {col(46 + (W - 74) / 2, photoTop, (W - 74) / 2, 24)}
              </g>
            )}
          </svg>
        </div>
      </div>
      {illustrative ? (
        <div
          style={{
            position: "absolute",
            right: 18,
            bottom: 30,
            padding: "4px 10px",
            background: PHOTO,
            fontFamily: TYPE,
            fontSize: 18,
            letterSpacing: 2,
            color: INK,
            boxShadow: "0 3px 6px rgba(0,0,0,0.4)",
            transform: "rotate(3deg)",
          }}
        >
          ILLUSTRATIVE
        </div>
      ) : null}
    </Centred>
  );
};

