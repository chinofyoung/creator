import React, { createContext, useContext } from "react";

/**
 * Linear part of the accumulated transform from a piece's local frame to the screen.
 * [a, b, c, d] maps a local vector (x, y) to (a*x + c*y, b*x + d*y).
 * <Piece> uses it to counter-rotate its baked shadow offset so shadows always fall
 * the same way on screen, whatever the rotation / flip of the piece and its parents.
 */
export type Lin = [number, number, number, number];

export const IDENTITY: Lin = [1, 0, 0, 1];
export const XformContext = createContext<Lin>(IDENTITY);
export const useXform = () => useContext(XformContext);

export function mul(m: Lin, n: Lin): Lin {
  const [a, b, c, d] = m;
  const [e, f, g, h] = n;
  return [a * e + c * f, b * e + d * f, a * g + c * h, b * g + d * h];
}

export function rotation(deg: number): Lin {
  const r = (deg * Math.PI) / 180;
  const cs = Math.cos(r);
  const sn = Math.sin(r);
  return [cs, sn, -sn, cs];
}

export function scaling(sx: number, sy: number): Lin {
  return [sx, 0, 0, sy];
}

/** The local-frame offset that shows up on screen as `screen` scaled by the frame's overall size. */
export function screenFixedOffset(m: Lin, v: [number, number]): [number, number] {
  const [a, b, c, d] = m;
  const det = a * d - b * c;
  if (Math.abs(det) < 1e-9) return [0, 0];
  const k = Math.sqrt(Math.abs(det));
  const x = v[0] * k;
  const y = v[1] * k;
  return [(d * x - c * y) / det, (-b * x + a * y) / det];
}

export type FrameProps = {
  x?: number;
  y?: number;
  rotate?: number;
  scale?: number;
  flipX?: boolean;
  opacity?: number;
  children?: React.ReactNode;
};

/**
 * A transform group: its origin sits at (x, y) in the parent; children are placed relative
 * to that origin, then rotated (deg) and scaled about it.
 */
export const Frame: React.FC<FrameProps> = ({ x = 0, y = 0, rotate = 0, scale = 1, flipX = false, opacity, children }) => {
  const parent = useXform();
  const sx = scale * (flipX ? -1 : 1);
  const m = mul(parent, mul(rotation(rotate), scaling(sx, scale)));
  return (
    <XformContext.Provider value={m}>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: 0,
          height: 0,
          transformOrigin: "0 0",
          transform: `rotate(${rotate}deg) scale(${sx}, ${scale})`,
          opacity,
        }}
      >
        {children}
      </div>
    </XformContext.Provider>
  );
};
