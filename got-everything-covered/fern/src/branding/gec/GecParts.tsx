import React from "react";
import { colors, displayFont, fadeInk } from "../../theme";

// "Got Everything Covered" channel identity: shared building blocks.
// Same flat-cartoon language as the episodes (thick ink outlines, bright
// fills), extended with a few extra hues for the scattered topic icons. The
// umbrella and wordmark stay strictly two-tone (coral / sky blue).

export const INK = colors.ink;

export const gec = {
  ...colors,
  orange: "#ff9a3c",
  orangeDeep: "#e07a1c",
  grape: "#8e6cf0",
  grapeLight: "#b9a2ff",
  grapeDeep: "#6a4bd0",
  pink: "#ff7eb6",
  pinkLight: "#ffb3d4",
  teal: "#22b8a8",
  tealLight: "#7fe0d4",
  night: "#173a63",
};

/**
 * Canopy panel colours, left to right: a classic two-tone beach umbrella
 * (coral / sky blue alternating). Deliberately NOT a spectral sequence.
 */
export const PANEL_COLORS = [gec.coral, gec.sky, gec.coral, gec.sky, gec.coral, gec.sky, gec.coral];

// ---------------------------------------------------------------------------
// Topic icons. Each is drawn centred on (0, 0), about 100 units across.
// ---------------------------------------------------------------------------
const OW = 6;

export type TopicKind = "atom" | "globe" | "book" | "bulb" | "paw" | "rocket" | "palette" | "coin" | "note" | "leafy";

const Atom: React.FC = () => (
  <g>
    {[0, 60, 120].map((a) => (
      <ellipse key={a} cx={0} cy={0} rx={50} ry={19} transform={`rotate(${a})`} fill="none" stroke={INK} strokeWidth={OW + 6} />
    ))}
    {[0, 60, 120].map((a) => (
      <ellipse key={`c${a}`} cx={0} cy={0} rx={50} ry={19} transform={`rotate(${a})`} fill="none" stroke={gec.sky} strokeWidth={6} />
    ))}
    <circle cx={0} cy={0} r={14} fill={gec.coral} stroke={INK} strokeWidth={OW} />
    <circle cx={-4} cy={-4} r={4} fill={gec.coralLight} />
    {/* electrons: keeps it a generic atom rather than a logo look-alike */}
    {[
      [0, 50],
      [60, -50],
      [120, 50],
    ].map(([a, x]) => (
      <circle key={a} cx={x} cy={0} r={8} transform={`rotate(${a})`} fill={gec.sun} stroke={INK} strokeWidth={4.5} />
    ))}
  </g>
);

const Globe: React.FC = () => (
  <g>
    <circle cx={0} cy={0} r={46} fill={gec.sky} stroke={INK} strokeWidth={OW} />
    <path d="M -30 -30 C -14 -36 -2 -28 -8 -16 C -14 -6 -2 2 -10 12 C -18 20 -30 10 -36 0 C -42 -12 -38 -24 -30 -30 Z" fill={gec.leaf} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 10 -14 C 24 -20 40 -10 42 4 C 40 20 30 34 18 38 C 10 30 16 20 8 12 C 0 4 2 -8 10 -14 Z" fill={gec.leaf} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -22 30 C -12 26 -4 32 -8 40" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <path d="M -26 -26 A 34 34 0 0 1 -6 -38" fill="none" stroke={gec.white} strokeWidth={6} strokeLinecap="round" opacity={0.85} />
    <circle cx={0} cy={0} r={46} fill="none" stroke={INK} strokeWidth={OW} />
  </g>
);

const Book: React.FC = () => (
  <g>
    {/* cover */}
    <path d="M -54 -24 L -54 34 Q -28 26 0 38 Q 28 26 54 34 L 54 -24 Z" fill={gec.coral} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    {/* pages */}
    <path d="M 0 -26 Q -24 -40 -48 -32 L -48 24 Q -24 18 0 30 Z" fill={gec.white} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <path d="M 0 -26 Q 24 -40 48 -32 L 48 24 Q 24 18 0 30 Z" fill={gec.cream} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    {[-14, -2, 10].map((y) => (
      <g key={y}>
        <path d={`M -38 ${y - 4} Q -22 ${y - 10} -10 ${y - 2}`} fill="none" stroke={gec.skyLight} strokeWidth={4} strokeLinecap="round" />
        <path d={`M 10 ${y - 2} Q 22 ${y - 10} 38 ${y - 4}`} fill="none" stroke={gec.skyLight} strokeWidth={4} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

const Bulb: React.FC = () => (
  <g>
    {[-60, -30, 0, 30, 60].map((a) => (
      <path key={a} d="M 0 -60 L 0 -74" transform={`rotate(${a} 0 -10)`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    ))}
    <path d="M -34 -10 A 38 38 0 1 1 34 -10 Q 26 6 20 22 L -20 22 Q -26 6 -34 -10 Z" fill={gec.sunLight} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <path d="M -20 -26 A 22 22 0 0 1 -2 -40" fill="none" stroke={gec.white} strokeWidth={7} strokeLinecap="round" />
    <rect x={-20} y={22} width={40} height={24} rx={5} fill={gec.skyLight} stroke={INK} strokeWidth={OW} />
    <path d="M -20 34 L 20 34" stroke={INK} strokeWidth={4} />
  </g>
);

const Paw: React.FC = () => (
  <g>
    <path d="M -30 22 C -32 2 -14 -6 0 -6 C 14 -6 32 2 30 22 C 28 40 12 42 0 36 C -12 42 -28 40 -30 22 Z" fill={gec.orange} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    {[
      [-38, -14, -20],
      [-14, -36, -6],
      [14, -36, 6],
      [38, -14, 20],
    ].map(([x, y, r], i) => (
      <ellipse key={i} cx={x} cy={y} rx={12} ry={15} transform={`rotate(${r} ${x} ${y})`} fill={gec.orange} stroke={INK} strokeWidth={OW} />
    ))}
  </g>
);

const Rocket: React.FC = () => (
  <g transform="rotate(35)">
    <path d="M -10 34 Q 0 70 10 34 Z" fill={gec.sun} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -18 10 L -34 34 L -16 30 Z M 18 10 L 34 34 L 16 30 Z" fill={gec.coral} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <path d="M 0 -54 C 22 -36 24 0 16 34 L -16 34 C -24 0 -22 -36 0 -54 Z" fill={gec.white} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <path d="M 0 -54 C 10 -46 15 -38 18 -30 L -18 -30 C -15 -38 -10 -46 0 -54 Z" fill={gec.coral} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={0} cy={-6} r={10} fill={gec.sky} stroke={INK} strokeWidth={5} />
  </g>
);

const Palette: React.FC = () => (
  <g>
    <path d="M 0 -42 C 34 -42 54 -20 50 6 C 46 26 30 22 22 24 C 12 26 14 40 6 44 C -26 50 -52 26 -50 -2 C -48 -26 -26 -42 0 -42 Z" fill={gec.cream} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <circle cx={14} cy={8} r={8} fill={gec.white} stroke={INK} strokeWidth={5} />
    <circle cx={-26} cy={-6} r={9} fill={gec.coral} stroke={INK} strokeWidth={4} />
    <circle cx={-12} cy={-26} r={9} fill={gec.sun} stroke={INK} strokeWidth={4} />
    <circle cx={14} cy={-26} r={9} fill={gec.sky} stroke={INK} strokeWidth={4} />
    <circle cx={-20} cy={18} r={9} fill={gec.leaf} stroke={INK} strokeWidth={4} />
  </g>
);

const Coin: React.FC = () => (
  <g>
    <circle cx={4} cy={4} r={42} fill={gec.sunDeep} stroke={INK} strokeWidth={OW} />
    <circle cx={0} cy={0} r={42} fill={gec.sun} stroke={INK} strokeWidth={OW} />
    <circle cx={0} cy={0} r={31} fill="none" stroke={gec.sunDeep} strokeWidth={4} />
    <path d="M 0 -18 L 6 -6 L 19 -5 L 9 4 L 12 17 L 0 10 L -12 17 L -9 4 L -19 -5 L -6 -6 Z" fill={gec.sunLight} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

const Note: React.FC = () => (
  <g>
    <path d="M -14 26 L -14 -34 L 34 -46 L 34 16" fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
    <path d="M -14 -34 L 34 -46 L 34 -30 L -14 -18 Z" fill={INK} />
    <ellipse cx={-26} cy={28} rx={16} ry={12} transform="rotate(-20 -26 28)" fill={gec.grape} stroke={INK} strokeWidth={OW} />
    <ellipse cx={22} cy={18} rx={16} ry={12} transform="rotate(-20 22 18)" fill={gec.grape} stroke={INK} strokeWidth={OW} />
  </g>
);

const Leafy: React.FC = () => (
  <g>
    <path d="M -36 40 C -50 -10 -10 -46 44 -44 C 46 10 10 50 -36 40 Z" fill={gec.leafLight} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <path d="M -44 50 L -30 30 C -6 4 14 -14 34 -34" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
  </g>
);

export const TopicIcon: React.FC<{ kind: TopicKind; x: number; y: number; size?: number; rotate?: number; opacity?: number }> = ({
  kind,
  x,
  y,
  size = 1,
  rotate = 0,
  opacity = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size})`} opacity={opacity}>
    {kind === "atom" && <Atom />}
    {kind === "globe" && <Globe />}
    {kind === "book" && <Book />}
    {kind === "bulb" && <Bulb />}
    {kind === "paw" && <Paw />}
    {kind === "rocket" && <Rocket />}
    {kind === "palette" && <Palette />}
    {kind === "coin" && <Coin />}
    {kind === "note" && <Note />}
    {kind === "leafy" && <Leafy />}
  </g>
);

export type IconSpec = { kind: TopicKind; x: number; y: number; size?: number; rotate?: number; opacity?: number };

// ---------------------------------------------------------------------------
// The umbrella mark. Origin = centre of the canopy's bottom edge.
// Canopy spans x in [-R, R], apex at y = -H.
// ---------------------------------------------------------------------------
export const UMB = { R: 300, H: 210, scallop: 30 };

const canopyGeometry = (n: number) => {
  const { R, H } = UMB;
  const xs = Array.from({ length: n + 1 }).map((_, i) => -R + (2 * R * i) / n);
  // rib from apex down to tip i (and back up)
  const ribDown = (x: number) => `C ${x * 0.62} ${-H} ${x} ${-H * 0.52} ${x} 0`;
  const ribUp = (x: number) => `C ${x} ${-H * 0.52} ${x * 0.62} ${-H} 0 ${-H}`;
  const scallop = (a: number, b: number) => `Q ${(a + b) / 2} ${-UMB.scallop} ${b} 0`;
  const panels = xs.slice(0, n).map((x, i) => `M 0 ${-H} ${ribDown(x)} ${scallop(x, xs[i + 1])} ${ribUp(xs[i + 1])} Z`);
  const outline = `M 0 ${-H} ${ribDown(-R)} ${xs
    .slice(0, n)
    .map((x, i) => scallop(x, xs[i + 1]))
    .join(" ")} ${ribUp(R)} Z`;
  return { xs, panels, outline };
};

export const Umbrella: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  panelColors?: string[];
  /** shaft length below the canopy edge (in umbrella units) */
  shaft?: number;
  /** things to draw between the shaft and the canopy, in umbrella units */
  children?: React.ReactNode;
  ow?: number;
}> = ({ x, y, scale = 1, rotate = 0, panelColors = PANEL_COLORS, shaft = 300, children, ow = 12 }) => {
  const n = panelColors.length;
  const { xs, panels, outline } = canopyGeometry(n);
  const { H } = UMB;
  const hookY = shaft;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* shaft + J handle */}
      <path d={`M 0 ${-H} L 0 ${hookY} A 34 34 0 0 1 -68 ${hookY} L -68 ${hookY - 14}`} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 0 ${-H} L 0 ${hookY} A 34 34 0 0 1 -68 ${hookY} L -68 ${hookY - 14}`} fill="none" stroke={gec.cream} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 0 ${hookY - 70} L 0 ${hookY} A 34 34 0 0 1 -68 ${hookY} L -68 ${hookY - 14}`} fill="none" stroke={gec.coral} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      {children}
      {/* soft shadow under the canopy edge */}
      <path d={outline} fill={fadeInk(0.18)} transform="translate(0 16)" />
      {/* panels */}
      {panels.map((d, i) => (
        <path key={i} d={d} fill={panelColors[i]} />
      ))}
      {/* shading: darker lower band on every panel for depth */}
      <clipPath id={`umbClip${n}`}>
        <path d={outline} />
      </clipPath>
      <g clipPath={`url(#umbClip${n})`}>
        <ellipse cx={0} cy={40} rx={UMB.R * 1.25} ry={90} fill={fadeInk(0.14)} />
        {/* glossy highlight */}
        <path d={`M ${-UMB.R * 0.62} ${-H * 0.42} C ${-UMB.R * 0.5} ${-H * 0.8} ${-UMB.R * 0.25} ${-H * 0.95} ${-UMB.R * 0.05} ${-H * 0.97}`} fill="none" stroke="#ffffff" strokeWidth={16} strokeLinecap="round" opacity={0.45} />
      </g>
      {/* ribs + outline */}
      {xs.slice(1, n).map((xx, i) => (
        <path key={i} d={`M 0 ${-H} C ${xx * 0.62} ${-H} ${xx} ${-H * 0.52} ${xx} 0`} fill="none" stroke={INK} strokeWidth={ow * 0.7} strokeLinecap="round" />
      ))}
      <path d={outline} fill="none" stroke={INK} strokeWidth={ow} strokeLinejoin="round" />
      {/* rib tips */}
      {xs.map((xx, i) => (
        <circle key={i} cx={xx} cy={0} r={ow * 0.85} fill={INK} />
      ))}
      {/* finial */}
      <rect x={-9} y={-H - 34} width={18} height={30} rx={6} fill={gec.cream} stroke={INK} strokeWidth={ow * 0.6} />
      <circle cx={0} cy={-H - 40} r={13} fill={gec.coral} stroke={INK} strokeWidth={ow * 0.6} />
    </g>
  );
};

// ---------------------------------------------------------------------------
// Wordmark: small "GOT EVERYTHING" over a big two-tone "COVERED".
// (cx, top) = centre-top in px; `s` = scale (1 => COVERED is 220px tall type).
// ---------------------------------------------------------------------------
// Alternates the umbrella's coral / sky blue so the wordmark ties to the mark.
const COVERED_COLORS = [gec.coral, gec.sky, gec.coral, gec.sky, gec.coral, gec.sky, gec.coral];

export const Wordmark: React.FC<{ cx: number; top: number; s?: number; align?: "center" | "left" }> = ({ cx, top, s = 1, align = "center" }) => {
  const left = align === "center" ? cx - 1500 : cx;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: 3000,
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-start",
        fontFamily: displayFont,
        fontWeight: 800,
        lineHeight: 1,
      }}
    >
      <div
        style={{
          fontSize: 76 * s,
          letterSpacing: 6 * s,
          color: gec.white,
          WebkitTextStroke: `${12 * s}px ${INK}`,
          paintOrder: "stroke fill",
          filter: `drop-shadow(0 ${6 * s}px 0 ${fadeInk(0.3)})`,
          marginLeft: align === "left" ? 8 * s : 0,
          marginBottom: -34 * s,
        }}
      >
        GOT EVERYTHING
      </div>
      <div
        style={{
          fontSize: 230 * s,
          letterSpacing: 2 * s,
          display: "flex",
          filter: `drop-shadow(0 ${12 * s}px 0 ${fadeInk(0.3)})`,
        }}
      >
        {"COVERED".split("").map((ch, i) => (
          <span
            key={i}
            style={{
              color: COVERED_COLORS[i],
              WebkitTextStroke: `${22 * s}px ${INK}`,
              paintOrder: "stroke fill",
              display: "inline-block",
              transform: `translateY(${(i % 2 === 0 ? -1 : 1) * 5 * s}px) rotate(${(i % 2 === 0 ? -1 : 1) * 2}deg)`,
            }}
          >
            {ch}
          </span>
        ))}
      </div>
    </div>
  );
};

/** Rounded white pill with ink border. */
export const Pill: React.FC<{ cx: number; top: number; s?: number; children: React.ReactNode; bg?: string; color?: string; align?: "center" | "left" }> = ({
  cx,
  top,
  s = 1,
  children,
  bg = gec.white,
  color = INK,
  align = "center",
}) => (
  <div style={{ position: "absolute", left: align === "center" ? cx - 1500 : cx, width: 3000, top, display: "flex", justifyContent: align === "center" ? "center" : "flex-start" }}>
    <div
      style={{
        fontFamily: displayFont,
        fontWeight: 700,
        fontSize: 40 * s,
        lineHeight: 1,
        color,
        background: bg,
        border: `${6 * s}px solid ${INK}`,
        borderRadius: 999,
        padding: `${14 * s}px ${32 * s}px ${9 * s}px`,
        boxShadow: `0 ${7 * s}px 0 ${fadeInk(0.25)}`,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </div>
  </div>
);

/** Background sunburst rays. */
export const Rays: React.FC<{ cx: number; cy: number; r: number; n: number; opacity?: number; color?: string }> = ({ cx, cy, r, n, opacity = 0.18, color = "#ffffff" }) => {
  const d = Array.from({ length: n })
    .map((_, i) => {
      const a0 = (i / n) * Math.PI * 2;
      const a1 = a0 + Math.PI / n;
      return `M ${cx} ${cy} L ${cx + Math.cos(a0) * r} ${cy + Math.sin(a0) * r} L ${cx + Math.cos(a1) * r} ${cy + Math.sin(a1) * r} Z`;
    })
    .join(" ");
  return <path d={d} fill={color} opacity={opacity} />;
};

/** Raindrop (for the "it's raining topics" background). */
export const Drop: React.FC<{ x: number; y: number; s?: number; fill?: string; opacity?: number }> = ({ x, y, s = 1, fill = gec.white, opacity = 1 }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M 0 -26 C 9 -12 18 -2 18 9 C 18 20 9 26 0 26 C -9 26 -18 20 -18 9 C -18 -2 -9 -12 0 -26 Z"
    fill={fill}
    stroke={INK}
    strokeWidth={5}
    strokeLinejoin="round"
    opacity={opacity}
  />
);

export const Sparkle: React.FC<{ x: number; y: number; s?: number; fill?: string }> = ({ x, y, s = 1, fill = gec.white }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M 0 -30 Q 5 -5 30 0 Q 5 5 0 30 Q -5 5 -30 0 Q -5 -5 0 -30 Z"
    fill={fill}
    stroke={INK}
    strokeWidth={4}
    strokeLinejoin="round"
  />
);
